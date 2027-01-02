import { expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { localPath, test } from './browser.mjs';
import { courses, files, pages, root } from './site.mjs';

function pythonBlocks(markdown) {
  return Array.from(markdown.matchAll(/^```python\n([\s\S]*?)\n```$/gm), match => match[1]);
}

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, '\n');
}

function texFormulas(markdown) {
  // Code samples can contain dollar-prefixed identifiers such as MIPS `$f0`.
  // They are rendered as code, so exclude them before collecting rendered TeX.
  const prose = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`\r\n]*`/g, '');
  return Array.from(prose.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g), match =>
    (match[1] ?? match[2]).trim());
}

test('every page has unique IDs and valid local links, assets and fragments', async ({ page, baseURL }) => {
  const ids = new Map();
  const links = [];
  for (const { path } of pages) {
    await page.goto('/' + path);
    const result = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll('[id]'), el => el.id),
      refs: Array.from(document.querySelectorAll('[href], [src]'), el =>
        el.getAttribute('href') ?? el.getAttribute('src')),
      // Public covers load lazily and are blocked by the local fixture. Exercise
      // them with deterministic image responses in the gallery tests.
      brokenImages: [...document.images].filter(image =>
        !image.matches('.gallery .poster img:is([src^="https://lain.bgm.tv/"], [src^="https://medium-media.vgm.io/"])') &&
        (!image.naturalWidth || !image.naturalHeight))
        .map(image => image.getAttribute('src')),
      headings: document.querySelectorAll('main h1').length,
      current: document.querySelectorAll('#navigation [aria-current]').length,
      unnamed: [...document.querySelectorAll('button,input,select,textarea')]
        .filter(el => !(el.getAttribute('aria-label') || el.labels?.length || el.textContent.trim()))
        .map(el => el.outerHTML),
    }));
    expect(result.brokenImages, path).toEqual([]);
    expect(result.headings, path).toBe(1);
    expect(result.current, path).toBe(1);
    expect(result.unnamed, path).toEqual([]);
    const unique = new Set();
    const duplicates = [];
    for (const id of result.ids) {
      if (unique.has(id)) duplicates.push(id);
      unique.add(id);
    }
    expect(duplicates, path + ' has duplicate IDs').toEqual([]);
    ids.set(path, unique);
    for (const ref of result.refs) {
      const url = new URL(ref, page.url());
      if (url.origin === baseURL) links.push({ path, ref, url });
    }
  }
  const broken = [];
  for (const { path, ref, url } of links) {
    const target = localPath(url);
    const fragment = decodeURIComponent(url.hash.slice(1));
    if (!files.includes(target) || (fragment && !ids.get(target)?.has(fragment))) {
      broken.push(path + ' → ' + ref);
    }
  }
  expect(broken, `Checked ${links.length} local references`).toEqual([]);
});

test.describe('reading without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });

  for (const { path, title, chapters, math } of courses) {
    test(title + ' renders its chapters, topics, tables and examples', async ({ page }) => {
      await page.goto('/' + path);
      await expect(page.locator('#navigation')).toBeVisible();
      await expect(page.locator('.credit, .lab, .sample-bar')).toHaveCount(0);
      await expect(page.locator('.chapter footer a[href="#main"]')).toHaveCount(chapters.length);
      if (title === 'COMP1021' || title === 'COMP5621') {
        const examples = chapters.flatMap(chapter => pythonBlocks(chapter.markdown));
        expect(examples.length).toBeGreaterThan(0);
        // Whitespace is significant in Python, including the nested callbacks.
        const code = await page.locator('pre > code.python').allTextContents();
        expect(code).toEqual(examples);
      }
      if (math) {
        // Each rendered formula must preserve its original TeX, in source order.
        const formulas = chapters.flatMap(c => texFormulas(c.markdown));
        const rendered = await page.locator('math semantics annotation').allTextContents();
        expect(formulas.length).toBeGreaterThan(0);
        expect(rendered.map(tex => tex.trim())).toEqual(formulas);
        await expect(page.locator('math merror')).toHaveCount(0);
        if (formulas.some(formula => formula.includes('\\frac'))) {
          await expect(page.locator('math mfrac').first()).toBeVisible();
        }
      }
      const links = page.locator('.chapter-list a');
      expect(await links.evaluateAll(items => items.map(a => a.hash))).toEqual(chapters.map(c => '#' + c.id));
      const rendered = await page.locator('article.chapter').evaluateAll(items => items.map(article => ({
        id: article.id,
        introduction: !!article.querySelector(':scope > h2 + p')?.textContent.trim(),
        topics: article.querySelectorAll('section.topic[id] > h3').length,
        tables: article.querySelectorAll('.table-wrap > table').length,
        cpp: article.querySelectorAll('pre > code.cpp').length,
      })));
      expect(rendered).toEqual(chapters.map(({ id, markdown }) => ({
        id, introduction: true,
        topics: (markdown.match(/^### /gm) ?? []).length,
        tables: (markdown.match(/^\| *:?--/gm) ?? []).length,
        cpp: (markdown.match(/^```cpp$/gm) ?? []).length,
      })));
      await links.last().click();
      await expect(page.locator('article:target')).toHaveId(chapters.at(-1).id);
      await expect(page.locator('article:target h2')).toBeInViewport();
    });
  }
});

test.describe('Utilities indexes', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });

  test('each category lists its technologies in order without separate pages', async ({ page }) => {
    const groups = {
      'Front End': ['HTML&CSS', 'JavaScript', 'React', 'Next.js', 'Vue.js'],
      'Back End': ['Next.js', 'Spring', 'Node.js'],
      Database: ['PostgreSQL', 'Redis', 'Prisma'],
      Other: ['TypeScript', 'Vercel', 'Git', 'Docker', 'Android'],
    };
    expect(pages.filter(p => p.path.startsWith('utilities/'))).toHaveLength(5);
    await page.goto('/utilities/');
    await expect(page.locator('.directory a')).toHaveText(Object.keys(groups));
    for (const [name, titles] of Object.entries(groups)) {
      await page.locator('.directory').getByRole('link', { name, exact: true }).click();
      await expect(page.locator('h1')).toHaveText(name);
      if (name === 'Other') await expect(page).toHaveURL(/\/utilities\/others\/index\.html$/);
      await expect(page.locator('.directory li[id]')).toHaveText(titles);
      await expect(page.locator('.directory a, main article, main .empty')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      await page.locator('.crumbs').getByRole('link', { name: 'Utilities' }).click();
    }
  });
});

test('every Utilities search result points to the matching technology row', async ({ page }) => {
  await page.goto('/utilities/');
  const categories = await page.locator('.directory a').evaluateAll(links => links.map(a => a.href));
  await page.getByRole('button', { name: 'Search pages' }).click();
  await page.getByRole('textbox', { name: 'Search pages' }).fill('utilities');
  const results = await page.locator('#search li[data-fragment]:visible a').evaluateAll(links =>
    links.map(a => ({ url: a.href, label: a.textContent.trim() })));

  // Compare live search links with the rendered indexes independently of the manifest.
  const rows = [];
  for (const url of categories) {
    await page.goto(url);
    const category = await page.locator('h1').textContent();
    const topics = await page.locator('.directory li[id]').evaluateAll(items =>
      items.map(item => ({ id: item.id, title: item.textContent.trim() })));
    for (const { id, title } of topics) {
      rows.push({ url: url + '#' + id, label: title + ' Utilities / ' + category });
    }
  }
  expect(results).toEqual(rows);
});

test('search distinguishes both Next.js entries and targets their index rows', async ({ page }) => {
  await page.goto('/');
  for (const category of ['Front End', 'Back End']) {
    await page.getByRole('button', { name: 'Search pages' }).click();
    const query = page.getByRole('textbox', { name: 'Search pages' });
    await query.fill('Next.js');
    await expect(page.locator('#search li:visible')).toHaveCount(2);
    await query.fill('Next.js ' + category);
    await query.press('Enter');
    await expect(page.locator('h1')).toHaveText(category);
    await expect(page.locator('.directory li:target')).toHaveText('Next.js');
  }
});

test('COMP1021 opens from COMP and both searches reach its Python notes', async ({ page }) => {
  await page.goto('/academy/comp/');
  await page.locator('.directory').getByRole('link', { name: /COMP1021/ }).click();
  await expect(page.locator('h1')).toHaveText('COMP1021');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('python');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP1021');
  await query.fill('comp1021 state diagrams');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('states');
  await page.getByRole('searchbox').fill('handle.ondrag(None)');
  await page.locator('.matches a[href^="#events-"]').last().click();
  await expect(page.locator('#events .topic:target h3')).toHaveText('A complete three-handle mixer');
});

test('COMP2211 opens from COMP and searches the AI notes', async ({ page }) => {
  await page.goto('/academy/comp/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /COMP2211/ })).toBeVisible();
  await directory.getByRole('link', { name: /COMP2211/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp2211\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP2211');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('alpha beta');
  await page.locator('.matches a[href="#minimax"]').click();
  await expect(page.locator('#minimax h2')).toHaveText('Minimax and alpha-beta search');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('Laplace');
  await expect(page.locator('.matches a[href^="#bayes-"]')).toBeVisible();
});

test('COMP2711 opens from COMP and searches the discrete mathematics notes', async ({ page }) => {
  await page.goto('/academy/comp/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /COMP2711/ })).toBeVisible();
  await directory.getByRole('link', { name: /COMP2711/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp2711\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP2711');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('Chinese remainder theorem');
  await page.locator('.matches a[href^="#gcd-"]').first().click();
  await expect(page.locator('.topic:target h3')).toHaveText('Chinese remainder theorem');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('discrete mathematical');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP2711');
});
test('copying a Python function keeps indentation and literal escape sequences', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const course = courses.find(c => c.title === 'COMP1021');
  const files = course.chapters.find(c => c.id === 'files');
  const source = pythonBlocks(files.markdown).find(code => code.startsWith('def save_positions'));
  expect(source).toContain('            out.write(x + "\\t" + y + "\\n")');
  await page.goto('/' + course.path);
  const bar = page.locator('#files .sample-bar').first();
  await expect(bar).toContainText('Python');
  await bar.getByRole('button', { name: 'Copy' }).click();
  await expect(bar.getByRole('button')).toHaveText('Copied');
  expect(normalizeNewlines(await page.evaluate(() => navigator.clipboard.readText()))).toBe(source);
});

test('MATH1013 is discoverable by subject, course name and theorem', async ({ page }) => {
  await page.goto('/academy/');
  await page.getByRole('link', { name: 'MATH', exact: true }).click();
  await page.getByRole('link', { name: /MATH1013/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math1013\/index\.html$/);
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.locator('#search input');
  await query.fill('calculus');
  for (const title of ['MATH1013', 'MATH1014', 'MATH2023']) {
    await expect(page.locator('#search li:not([data-fragment]):visible').filter({ hasText: title })).toHaveCount(1);
  }
  await query.fill("math1013 l'hopital");
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('lhopital');
  await page.getByRole('searchbox').fill('stolz-cesaro');
  await page.locator('.matches a[href^="#growth-"]').first().click();
  await expect(page.locator('#growth .topic:target h3')).toContainText('Stolz–Cesàro');
});

test('MATH1014 is listed beside MATH1013 and both searches reach the right notes', async ({ page }) => {
  await page.goto('/academy/math/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /MATH1013/ })).toBeVisible();
  await directory.getByRole('link', { name: /MATH1014/ }).click();
  await expect(page.locator('h1')).toHaveText('MATH1014');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('calculus ii');
  await expect(page.locator('#search li:visible')).toHaveCount(1);
  await expect(page.locator('#search li:visible')).toContainText('MATH1014');
  await query.fill('math1014 fourier coefficients');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('fourier');
  await page.getByRole('searchbox').fill('dirichlet integral');
  await page.locator('.matches a[href^="#feynman-"]').first().click();
  await expect(page.locator('#feynman .topic:target h3')).toContainText('Dirichlet integral');
});

test('MATH2023 opens from MATH and both searches find vector calculus notes', async ({ page }) => {
  await page.goto('/academy/math/');
  await page.locator('.directory').getByRole('link', { name: /MATH2023/ }).click();
  await expect(page.locator('h1')).toHaveText('MATH2023');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('multivariable calculus');
  await expect(page.locator('#search li:visible')).toHaveCount(1);
  await expect(page.locator('#search li:visible')).toContainText('MATH2023');
  await query.fill('math2023 green');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('green');
  await page.getByRole('searchbox').fill('gabriel');
  await page.locator('.matches a[href^="#surfaces-"]').first().click();
  await expect(page.locator('#surfaces .topic:target h3')).toHaveText('Revolving a profile');
});

async function openSearchWithShortcut(page) {
  // After a link click the static heading can appear before site.js registers "/".
  await expect(page.getByRole('button', { name: 'Search pages' })).toBeVisible();
  await page.keyboard.press('/');
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await expect(query).toBeFocused();
  return query;
}

test('MATH2043 opens from MATH and both searches reach analysis topics', async ({ page }) => {
  await page.goto('/academy/math/');
  const link = page.locator('.directory').getByRole('link', { name: /MATH2043 Mathematical Analysis/ });
  await link.click();
  await expect(page).toHaveURL(/\/academy\/math\/math2043\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH2043');
  const query = await openSearchWithShortcut(page);
  await query.fill('mathematical analysis');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH2043');
  await query.fill('math2043 riemann-stieltjes');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('stieltjes');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('moving witness');
  await page.locator('.matches a[href^="#uniform-"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Move the edge of the interval');
  await notes.fill('hodge star');
  await page.locator('.matches a[href="#orientation"]').click();
  await expect(page.locator('article:target')).toHaveId('orientation');
});

test('MATH3043 links to Real Analysis and searches for densities and sections', async ({ page }) => {
  await page.goto('/academy/math/');
  await page.locator('.directory').getByRole('link', { name: /MATH3043 Real Analysis/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math3043\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH3043');
  const query = await openSearchWithShortcut(page);
  await query.fill('real analysis');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH3043');
  await query.fill('math3043 radon-nikodym');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('densities');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('slice a curved region');
  await page.locator('.matches a[href^="#fubini-"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Compare two sections of the same region');
  await notes.fill('alexandrov');
  await page.locator('.matches a[href="#lipschitz"]').click();
  await expect(page.locator('article:target')).toHaveId('lipschitz');
});

test('MATH3312 opens from MATH and searches for solvers and interpolation', async ({ page }) => {
  await page.goto('/academy/math/');
  await page.locator('.directory').getByRole('link', { name: /MATH3312 Numerical Analysis/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math3312\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH3312');
  const query = await openSearchWithShortcut(page);
  await query.fill('numerical analysis');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH3312');
  await query.fill('math3312 runge-kutta');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('runge-kutta');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('last gap');
  await page.locator('.matches a[href^="#runge-inspect"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Compare the interpolants');
  await notes.fill('happy breakdown');
  await page.locator('.matches a[href="#arnoldi"]').click();
  await expect(page.locator('article:target')).toHaveId('arnoldi');
});

test('MATH4223 opens from MATH and searches for curvature and topology', async ({ page }) => {
  await page.goto('/academy/math/');
  await page.locator('.directory').getByRole('link', { name: /MATH4223 Differential Geometry/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math4223\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH4223');
  const query = await openSearchWithShortcut(page);
  await query.fill('differential geometry');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH4223');
  await query.fill('math4223 global gauss-bonnet');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('euler');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('two right angles');
  await page.locator('.matches a[href^="#angle-excess-a-triangle"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Measure a spherical triangle');
  await notes.fill('asymptotic directions');
  await page.locator('.matches a[href="#principal"]').click();
  await expect(page.locator('article:target')).toHaveId('principal');
});

test('COMP3111 opens from COMP and finds software engineering examples and metrics', async ({ page }) => {
  await page.goto('/academy/comp/');
  await page.locator('.directory').getByRole('link', { name: /COMP3111 Software Engineering/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp3111\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP3111');
  const query = await openSearchWithShortcut(page);
  await query.fill('software engineering');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP3111');
  await query.fill('comp3111 cyclomatic complexity');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('paths');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('four paths through two decisions');
  await page.locator('.matches a[href^="#paths-"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Can full branch coverage hide a bug?');
  await notes.fill('software maturity index');
  await page.locator('.matches a[href="#metrics"]').click();
  await expect(page.locator('article:target')).toHaveId('metrics');
});

test('LANG1402 and LANG1407 share one English reader and study links', async ({ page }) => {
  await page.goto('/academy/others/lang/');
  await page.locator('.directory').getByRole('link', { name: /Academic English/ }).click();
  await expect(page.locator('h1')).toHaveText('LANG1402-LANG1407');
  const query = await openSearchWithShortcut(page);
  for (const code of ['LANG1402', 'LANG1407']) {
    await query.fill(code);
    await expect(page.locator('#search a:visible').first()).toHaveJSProperty('href', page.url());
  }
  await query.press('Escape');
  await expect(page.locator('#search')).toBeHidden();
  await page.locator('.course-links a[href="#proposal"]').click();
  await expect(page.locator('article:target h2')).toHaveText('Write an engineering proposal');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('IEEE');
  await page.locator('.matches a[href="#sources-use-numbered-references"]').click();
  await expect(page.locator('.topic:target h3')).toBeInViewport();
});

test('Japanese opens from LANG, finds conjugations and distinguishes voiced kana', async ({ page }) => {
  await page.goto('/academy/others/lang/');
  await page.locator('.directory').getByRole('link', { name: /Japanese/ }).click();
  await expect(page.locator('h1')).toHaveText('Japanese');
  await expect(page.locator('.crumbs a')).toHaveText(['Home', 'Academy', 'Others', 'LANG']);
  const query = await openSearchWithShortcut(page);
  await query.fill('Japanese godan conjugation');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('godan');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('書かせられる');
  await page.locator('.matches a[href="#combined-long-and-short-forms"]').click();
  await expect(page.locator('.topic:target h3')).toBeInViewport();
  await page.locator('.course-links').getByText('Vocabulary').click();
  const field = page.getByRole('searchbox', { name: 'Find a word or phrase' });
  const words = page.locator('#vocabulary tbody tr:not([hidden]) td:first-child');
  for (const term of ['銀行', 'ぎんこう', 'ギンコウ', 'ｷﾞﾝｺｳ', 'ginkou']) {
    await field.fill(term);
    await expect(words).toHaveText(['銀行']);
  }
  await field.fill('bank');
  await expect(words).toHaveText(['銀行', 'お札', '振込']);
  await field.fill('きんこう');
  await expect(page.locator('.word-filter output')).toContainText('No matches');
  await field.press('Escape');
  await expect(field).toHaveValue('');
  await page.setViewportSize({ width: 320, height: 780 });
  await field.fill('koohii');
  await expect(words).toHaveText(['コーヒー']);
  await expect(words).toHaveAttribute('lang', 'ja');
  await expect(page.locator('#vocabulary > p a').first()).toBeHidden();
  await page.locator('.word-filter button').click();
  await page.locator('#vocabulary > p a[href="#vocabulary-ichidan-verbs"]').click();
  await expect(page.locator('.topic:target h3')).toHaveText('Ichidan verbs');
  await expect(field).toHaveValue('');
  expect(await page.locator('#vocabulary .table-wrap').evaluateAll(tables =>
    tables.filter(table => table.scrollWidth > table.clientWidth + 1).length)).toBe(0);
});

test('Cantonese opens from LANG and finds vocabulary in both writing systems', async ({ page }) => {
  await page.goto('/academy/others/');
  await page.locator('.directory').getByText('LANG').click();
  await page.locator('.directory').getByRole('link', { name: /Cantonese/ }).click();
  await expect(page.locator('h1')).toHaveText('Cantonese');
  await expect(page.locator('.crumbs a')).toHaveText(['Home', 'Academy', 'Others', 'LANG']);
  const query = await openSearchWithShortcut(page);
  await query.fill('Cantonese six tones');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('tones');
  await page.locator('.course-links').getByText('Vocabulary').click();
  const field = page.getByRole('searchbox', { name: 'Find a word or phrase' });
  const rows = page.locator('#vocabulary tbody tr:visible');
  const original = await rows.count();
  expect(original).toBeGreaterThan(0);
  for (const term of ['奶茶', 'naai5 caa4', 'náaih chàh', 'naaih chah']) {
    await field.fill(term);
    await expect(rows.locator('td:first-child')).toHaveText(['奶茶']);
  }
  await field.fill('milk tea');
  await expect(rows.locator('td:first-child')).toHaveText(['奶茶', '鴛鴦']);
  await page.locator('.word-filter button').click();
  await expect(field).toBeFocused();
  await field.fill('no-such-entry');
  await expect(page.locator('.word-filter output')).toContainText('No matches');
  await field.press('Escape');
  await expect(rows).toHaveCount(original);
  await field.fill('tea');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('頭痛');
  await page.locator('.matches a[href="#vocabulary-symptoms-and-care"]').click();
  await expect(page.locator('.topic:target h3')).toBeInViewport();
  await expect(field).toHaveValue('');
  await page.setViewportSize({ width: 320, height: 780 });
  await expect(page.locator('.word-filter button')).toHaveCSS('white-space', 'nowrap');
  await page.locator('#vocabulary > p a[href="#vocabulary-tea-and-dim-sum"]').click();
  await expect(page.locator('.topic:target h3')).toHaveText('Tea and dim sum');
  expect(await page.locator('.table-wrap').evaluateAll(tables =>
    tables.filter(table => table.scrollWidth > table.clientWidth + 1).length)).toBe(0);
});

test('ELEC1100 opens from Others and links circuit laws, PWM and the route sketch', async ({ page }) => {
  await page.goto('/academy/others/');
  await page.locator('.directory').getByRole('link', { name: /ELEC1100 Introduction to Electro-Robot Design/ }).click();
  await expect(page.locator('h1')).toHaveText('ELEC1100');
  const query = await openSearchWithShortcut(page);
  await query.fill('ELEC1100 Kirchhoff');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('kirchhoff');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('same average, different heating');
  await page.locator('.matches a[href^="#pulse-same"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Compare pulsed and steady heating');
  await notes.fill('heldTurn');
  await page.locator('.matches a[href="#functions"]').click();
  await expect(page.locator('article:target')).toContainText('Serial.println(action)');
});

test('PHYS1112-PHYS1114 opens from Others and connects both halves of University Physics', async ({ page }) => {
  await page.goto('/academy/others/');
  await page.locator('.directory').getByRole('link', { name: /PHYS1112-PHYS1114 University Physics/ }).click();
  await expect(page.locator('h1')).toHaveText('PHYS1112-PHYS1114');
  const query = await openSearchWithShortcut(page);
  for (const code of ['PHYS1112', 'PHYS1114']) {
    await query.fill(code);
    await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('University Physics');
  }
  await query.fill('PHYS1114 diffraction gratings');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('resolution');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('two paths to twice');
  await page.locator('.matches a[href^="#paths-two"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Compare two expansion paths');
  await notes.fill('from glass into air');
  await page.locator('.matches a[href^="#light-from"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Follow a ray through the critical angle');
});

test('COMP5212 opens from COMP and finds sample bounds, attention and initialization', async ({ page }) => {
  await page.goto('/academy/comp/');
  await page.locator('.directory').getByRole('link', { name: /COMP5212 Machine Learning/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp5212\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP5212');
  const query = await openSearchWithShortcut(page);
  await query.fill('machine learning');
  await expect(page.locator('#search li:not([data-fragment]):visible').filter({ hasText: 'COMP5212' })).toHaveCount(1);
  await query.fill('COMP5212 Sauer');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('sauer');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('middle token see');
  await page.locator('.matches a[href^="#attention-what"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Block future keys before softmax');
  await notes.fill('Kaiming');
  await page.locator('.matches a[href="#initial"]').click();
  await expect(page.locator('article:target')).toContainText('Kaiming');
});

test('COMP5621 opens from COMP and finds forwarding, playback and socket examples', async ({ page }) => {
  await page.goto('/academy/comp/');
  await page.locator('.directory').getByRole('link', { name: /COMP5621 Computer Networks/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp5621\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP5621');
  const query = await openSearchWithShortcut(page);
  await query.fill('computer networks');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP5621');
  await query.fill('COMP5621 longest prefix');
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('prefix');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('next chunk arrive');
  await page.locator('.matches a[href^="#video-will"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Beat the playout deadline');
  await notes.fill('recvfrom');
  await page.locator('.matches a[href="#sockets"]').click();
  await expect(page.locator('article:target pre code.python').first()).toContainText('recvfrom');
});

test('COMP3511 opens from COMP and finds allocation and page replacement', async ({ page }) => {
  await page.goto('/academy/comp/');
  await page.locator('.directory').getByRole('link', { name: /COMP3511 Operating Systems/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp3511\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP3511');
  const query = await openSearchWithShortcut(page);
  await query.fill('operating systems');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP3511');
  await query.fill("comp3511 banker's algorithm");
  await query.press('Enter');
  await expect(page.locator('article:target')).toHaveId('banker');
  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('extra frame hurts');
  await page.locator('.matches a[href^="#victims-when"]').click();
  await expect(page.locator('.topic:target .lab')).toHaveAccessibleName('Replay a page reference string');
  await notes.fill('write_strip');
  await page.locator('.matches a[href="#files"]').click();
  await expect(page.locator('article:target pre code.cpp')).toContainText('write_strip');
});

test('COMP2611 opens from COMP and searches the computer organization notes', async ({ page }) => {
  await page.goto('/academy/comp/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /COMP2611/ })).toBeVisible();
  await directory.getByRole('link', { name: /COMP2611/ }).click();
  await expect(page).toHaveURL(/\/academy\/comp\/comp2611\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('COMP2611');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('computer organization');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('COMP2611');
  await page.getByRole('button', { name: 'Close search' }).click();
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('IEEE 754');
  await page.locator('.matches a[href="#floating-point"]').click();
  await expect(page.locator('article:target h2')).toHaveText('IEEE 754 floating-point representation');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('AMAT');
  await page.locator('.matches a[href="#cache"]').click();
  await expect(page.locator('article:target h2')).toHaveText('Caches, mapping and write policies');
});

test('MATH2121 opens from MATH and searches the linear algebra notes', async ({ page }) => {
  await page.goto('/academy/math/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /MATH2121/ })).toBeVisible();
  await directory.getByRole('link', { name: /MATH2121/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math2121\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH2121');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('linear algebra');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH2121');
  await page.getByRole('button', { name: 'Close search' }).click();
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('Moore Penrose');
  await page.locator('.matches a[href^="#least-squares-"]').first().click();
  await expect(page.locator('.topic:target h3')).toHaveText('Moore–Penrose pseudoinverse');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('singular value decomposition');
  await page.locator('.matches a[href="#svd"]').click();
  await expect(page.locator('article:target h2')).toHaveText('Singular value decomposition');
});

test('MATH2421 opens from MATH and searches the probability notes', async ({ page }) => {
  await page.goto('/academy/math/');
  const directory = page.locator('.directory');
  await expect(directory.getByRole('link', { name: /MATH2421/ })).toBeVisible();
  await directory.getByRole('link', { name: /MATH2421/ }).click();
  await expect(page).toHaveURL(/\/academy\/math\/math2421\/index\.html$/);
  await expect(page.locator('h1')).toHaveText('MATH2421');
  await page.getByRole('button', { name: 'Search pages' }).click();
  const query = page.getByRole('textbox', { name: 'Search pages' });
  await query.fill('probability theory');
  await expect(page.locator('#search li:not([data-fragment]):visible')).toContainText('MATH2421');
  await page.getByRole('button', { name: 'Close search' }).click();
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('Bayes theorem');
  await page.locator('.matches a[href^="#bayes-"]').first().click();
  await expect(page.locator('.topic:target h3')).toHaveText('Bayes’ theorem');
  await page.getByRole('searchbox', { name: 'Search course notes' }).fill('continuity correction');
  await page.locator('.matches a[href^="#clt-"]').first().click();
  await expect(page.locator('.topic:target h3')).toHaveText('Binomial approximation');
});

test('global search opens the right chapter, course search finds body text and code', async ({ page }) => {
  await page.goto('/');
  const query = await openSearchWithShortcut(page);
  await expect(page.locator('#search li:visible')).toHaveCount(pages.length);
  await query.fill('COMP2012 virtual');
  await query.press('Enter');
  await expect(page).toHaveURL(/\/comp2012\/index\.html#dispatch$/);
  await expect(page.locator('#dispatch h2')).toBeInViewport();

  const notes = page.getByRole('searchbox', { name: 'Search course notes' });
  await notes.fill('std::strlen');
  await expect(page.locator('.matches a[href^="#copying-"]').first()).toBeVisible();
  await notes.fill('tombstone');
  await page.locator('.matches a[href="#hashing-deletion-without-breaking-lookup"]').click();
  await expect(page.locator('.topic:target h3')).toBeInViewport();
  await notes.fill('no-such-course-topic');
  await expect(page.locator('.matches [role="status"]')).toHaveText('0 results');
  await notes.press('Escape');
  await expect(page.locator('.chapter-list')).toBeVisible();
});

for (const [width, height] of [[1440, 900], [390, 844], [320, 700]]) {
  test(`navigation at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    if (width <= 800) {
      await expect(page.locator('#navigation')).toBeHidden();
      await page.locator('#menu').click();
    }
    await page.locator('#navigation').getByText('Academy').click();
    await page.getByRole('link', { name: 'COMP', exact: true }).click();
    await expect(page).toHaveURL(/\/academy\/comp\/index\.html$/);
    const listed = await page.locator('.directory a').evaluateAll(links =>
      links.map(link => new URL(link.href).pathname.slice(1)));
    for (const course of courses.filter(course => course.path.startsWith('academy/comp/'))) {
      expect(listed).toContain(course.path);
    }
  });
}

// Load each course once for all layout widths. Exercise both directions across
// the 920px breakpoint while the document and its active chapter stay in place.
for (const { title, path, chapters } of courses) {
  test(title + ' reader fits small phones, tablets and desktop', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/' + path);
    const contents = page.locator('.contents');
    const longest = chapters.reduce((a, b) => a.label.length > b.label.length ? a : b);
    for (const width of [390, 921, 920, 1440, 320]) {
      await test.step(width + 'px', async () => {
        await page.setViewportSize({ width, height: width < 400 ? 760 : 900 });
        await expect(contents).toHaveJSProperty('open', width > 920);
        if (width <= 920) await contents.locator('summary').click();
        const problems = await page.evaluate(async () => {
          await document.fonts.ready;
          const failures = [];
          for (const number of document.querySelectorAll('.chapter-list a > span')) {
            const range = document.createRange();
            range.selectNodeContents(number);
            if (range.getClientRects().length !== 1 || number.scrollWidth > number.clientWidth + 1)
              failures.push('Wrapped or clipped chapter number ' + number.textContent);
          }
          // Long code, tables and equations intentionally have local scroll containers.
          for (const el of document.querySelectorAll('html, .chapter-list, .lab, .lab .controls, .lab .cells')) {
            if (el.scrollWidth > el.clientWidth + 1)
              failures.push('Overflow in ' + (el.closest('.lab')?.className || el.className || el.tagName));
          }
          return failures;
        });
        expect(problems).toEqual([]);
        if (width <= 920) {
          await contents.locator(`a[href="#${longest.id}"]`).click();
          await expect(contents).toHaveJSProperty('open', false);
          const label = contents.locator('summary span');
          await expect(label).toBeVisible();
          await expect(label).toHaveText(longest.label);
          await expect(label).toHaveCSS('white-space', 'nowrap');
          await expect(label).toHaveCSS('text-overflow', 'ellipsis');
          await expect(page.locator('article:target h2')).toBeInViewport();
        }
      });
    }
  });
}

for (const { path, title, subtitle, chapters } of courses) {
  test(title + ' downloads exactly the numbered notes', async ({ page }) => {
    await page.goto('/' + path);
    const pending = page.waitForEvent('download');
    await page.locator('a[download]').click();
    const download = await pending;
    const saved = readFileSync(await download.path(), 'utf8');
    expect(saved).toEqual(readFileSync(join(root, dirname(path), download.suggestedFilename()), 'utf8'));
    expect(download.suggestedFilename()).toBe(title + '.md');
    const blocks = chapters.map(c => '## ' + c.number + ' · ' + c.markdown.slice(3));
    expect(normalizeNewlines(saved)).toBe(['# ' + title + ' · ' + subtitle, ...blocks].join('\n\n') + '\n');
  });
}

test('copying the Makefile preserves literal recipe tabs', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/academy/comp/comp2012/');
  const block = page.locator('div.sourceCode').filter({ has: page.locator('code.makefile') }).first();
  await block.getByRole('button', { name: 'Copy' }).click();
  await expect(block.getByRole('button')).toHaveText('Copied');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  const make = courses.find(c => c.title === 'COMP2012').chapters.find(c => c.id === 'make');
  const recipe = make.markdown.match(/```makefile\n([\s\S]+?)\n```/)[1];
  expect(recipe).toMatch(/^\t\$\(CXX\)/m);
  expect(normalizeNewlines(copied.trimEnd())).toBe(recipe);
});
