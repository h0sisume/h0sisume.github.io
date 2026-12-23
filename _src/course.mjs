import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { escapeHTML as esc } from './blocks.mjs';
import { icon } from './icons.mjs';

// Compile Markdown at build time. Nothing on the page needs a server or a CDN.
function renderChapter(markdown, id, demos, math) {
  const reader = math ? ['-f', 'gfm+tex_math_dollars', '--mathml', '--fail-if-warnings'] : ['-f', 'gfm'];
  let html = execFileSync('pandoc', [
    ...reader, '-t', 'html5', '--wrap=none', '--section-divs', '--preserve-tabs', '--id-prefix=' + id + '-',
  ], { input: markdown, encoding: 'utf8' });

  if (math) html = html.replace(/<math display="(inline|block)"[\s\S]*?<\/math>/g, (formula, mode) => {
    // Some 3.1.11.1 packages tag these operators as identifiers. Match upstream MathML spacing.
    const mathml = formula.replace(/<mi>([−+±∩∪*])<\/mi>/g, '<mo>$1</mo>');
    // Let long formulas scroll independently of the surrounding text on small screens.
    return `<span class="formula ${mode}">${mathml}</span>`;
  });

  // The outer article uses the stable ID from the course manifest.
  return html.trim().replace(/^<section [^>]+>\s*/, '').replace(/<\/section>$/, '')
    .replace(/<section id="([^"]+)" class="level3">\s*<h3>(.*?)<\/h3>/g,
      (match, anchor, title) => {
        const demo = demos.has(title) ? ` data-demo="${esc(demos.get(title))}"` : '';
        demos.delete(title);
        return `<section class="topic" id="${anchor}"${demo}><h3>${title}</h3>`;
      })
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>')
    .replace(/<colgroup>[\s\S]*?<\/colgroup>/g, '');
}

export function prepareCourse(page) {
  const { directory, groups, demos = {}, attribution } = page.course;
  const pending = new Map(Object.entries(demos));
  const ids = new Set();
  const notes = [`# ${page.title} · ${page.subtitle}`, attribution];
  const chapters = [];

  for (const [group, items] of groups) {
    for (const [id, label, source] of items) {
      if (ids.has(id) || !/^[a-z][a-z0-9-]*$/.test(id)) throw new Error('Invalid chapter ID ' + id);
      ids.add(id);
      const number = String(chapters.length + 1).padStart(2, '0');
      const text = readFileSync(new URL(number + '.md', directory), 'utf8').trim();
      const title = text.match(/^## (.+)/)?.[1];
      if (!title || text.match(/^## /gm).length !== 1) throw new Error('Check Markdown heading in ' + number);
      const html = renderChapter(text, id, pending, page.course.math);
      chapters.push({ group, id, label, title, source, html, number });
      notes.push(text.replace(/^## /, `## ${number} · `), `*Course material — ${source}*`);
    }
  }
  if (pending.size) throw new Error('Missing demo headings for ' + [...pending.keys()].join(', '));
  return { chapters, markdown: notes.join('\n\n') + '\n' };
}

function contents(chapters) {
  let previousGroup = '';
  const links = chapters.map(({ id, number, group, label }) => {
    const heading = group === previousGroup ? '' : `<p>${esc(group)}</p>`;
    previousGroup = group;
    return `${heading}<a href="#${id}"><span>${number}</span>${esc(label)}</a>`;
  });
  return `<details class="contents" open>
    <summary>${icon('book')} Chapters <span></span>${icon('down')}</summary>
    <label class="note-filter" hidden>${icon('search')}
      <input type="search" aria-label="Search course notes" placeholder="Search notes…" autocomplete="off">
    </label>
    <nav aria-label="Chapters" class="chapter-list">${links.join('\n')}</nav>
    <nav aria-label="Matching topics" class="matches" hidden></nav>
  </details>`;
}

function chapterView({ id, number, html, source }) {
  return `<article class="chapter" id="${id}" tabindex="-1">
    <div class="chapter-line">
      <span>Chapter ${number}</span>
      <a class="permalink" href="#${id}" aria-label="Link to chapter ${number}" title="Link to chapter ${number}">${icon('link')}</a>
    </div>
    ${html}
    <footer><span>${icon('book')} ${esc(source)}</span><a href="#main">Back to top ↑</a></footer>
  </article>`;
}

export function courseView(page, breadcrumbs) {
  const { chapters, title, subtitle, root, course } = page;
  return `<main id="main" class="section course">
    <header class="course-intro">
      ${breadcrumbs}
      <h1>${esc(title)}</h1>
      <p>${esc(subtitle)}</p>
      <div class="course-info">
        <span>${icon('book')} ${chapters.length} chapters</span>
        <a href="${page.download}" download>${icon('download')} Download Markdown</a>
      </div>
      <img class="course-art" src="${root}assets/${esc(course.illustration)}" alt="" width="390" height="236">
    </header>
    <div class="reader">
      ${contents(chapters)}
      <div class="chapters">
        ${chapters.map(chapterView).join('\n')}
        <p class="credit">${esc(course.attribution)}</p>
      </div>
    </div>
  </main>`;
}
