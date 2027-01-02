import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { home } from '../_src/content.mjs';
import { embed, example } from '../_src/blocks.mjs';
import { courses, destinations, files, filesIn, pages, root } from './site.mjs';

test('all site scripts parse', () => {
  for (const path of files.filter(path => /\.m?js$/.test(path))) {
    execFileSync(process.execPath, ['--check', path], { cwd: root });
  }
});

test('a clean build reproduces every published page, download and search index', t => {
  const temp = mkdtempSync(join(tmpdir(), 'hosisume-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  cpSync(join(root, '_src'), join(temp, '_src'), { recursive: true });
  mkdirSync(join(temp, 'assets'));
  execFileSync(process.execPath, ['_src/build.mjs'], { cwd: temp, timeout: 120_000 });

  const generated = filesIn(temp).filter(path => !path.startsWith('_src/'));
  const published = files.filter(path => path === 'assets/page-index.js' ||
    /(^|\/)index\.html$/.test(path) || (!path.startsWith('_src/') && /\/[^/]+\.md$/.test(path)));
  assert.deepEqual(generated.filter(path => path.endsWith('.html')).sort(), pages.map(p => p.path).sort());
  assert.deepEqual(published.sort(), generated.sort(), 'Missing or stale generated files');
  const changed = generated.filter(path =>
    !readFileSync(join(temp, path)).equals(readFileSync(join(root, path))));
  assert.deepEqual(changed, [], 'Files differ from a clean build. Check Pandoc and run node _src/build.mjs.');
  assert.ok(existsSync(join(root, '.nojekyll')), 'Missing .nojekyll for Markdown downloads');
  t.diagnostic(`${pages.length} pages, ${courses.length} course downloads and assets/page-index.js`);
});

test('Bangumi snapshots contain only public display fields and match the four galleries', t => {
  let bytes = 0;
  const feeds = { anime: [2, 6], manga: [1], game: [4], characters: [] };
  for (const [key, types] of Object.entries(feeds)) {
    const folder = key === 'characters' ? 'others/characters' : key;
    const html = readFileSync(join(root, 'otaku', folder, 'index.html'), 'utf8');
    const source = readFileSync(join(root, '_src/bangumi', key + '.json'), 'utf8');
    const snapshot = JSON.parse(source);
    const embedded = html.match(/<script type="application\/json" id="snapshot">([\s\S]*?)<\/script>/)[1];
    bytes += Buffer.byteLength(source);
    assert.deepEqual(JSON.parse(embedded), snapshot);
    assert.deepEqual(Object.keys(snapshot).sort(), ['items', 'key', 'time', 'user']);
    assert.equal(snapshot.user, '1261017');
    assert.equal(snapshot.key, key);
    assert.ok(Number.isSafeInteger(snapshot.time));
    assert.equal(new Set(snapshot.items.map(i => i.id)).size, snapshot.items.length);
    for (const item of snapshot.items) {
      assert.ok(Number.isSafeInteger(item.id) && item.id > 0);
      assert.ok(item.name || item.cn);
      assert.match(item.image, /^(?:https:\/\/lain\.bgm\.tv\/(?:r\/\d+\/)?pic\/|$)/);
      if (types.length) {
        assert.deepEqual(Object.keys(item).sort(), ['cn', 'id', 'image', 'name', 'score', 'tags', 'type']);
        assert.ok(types.includes(item.type));
        assert.ok(item.tags.every(tag => typeof tag === 'string'));
        assert.ok(item.score === null || (item.score > 0 && item.score <= 10));
      } else assert.deepEqual(Object.keys(item).sort(), ['id', 'image', 'name']);
    }
  }
  assert.ok(bytes < 10_000_000);
  t.diagnostic(bytes + ' bytes of Bangumi JSON');
});

test('Music embeds a collection snapshot with remote links only for album details', () => {
  const data = JSON.parse(readFileSync(join(root, '_src/vgmdb/music.json'), 'utf8'));
  const html = readFileSync(join(root, 'otaku/music/index.html'), 'utf8');
  const embedded = html.match(/<script type="application\/json" id="snapshot">([\s\S]*?)<\/script>/)[1];
  assert.deepEqual(JSON.parse(embedded), data);
  assert.deepEqual(Object.keys(data).sort(), ['captured', 'items', 'key', 'user']);
  assert.equal(data.user, '47276');
  assert.equal(data.key, 'music');
  assert.match(data.captured, /^\d{4}-\d{2}-\d{2}$/);
  assert.doesNotMatch(html, /assets\/(?:bangumi|collection)\.js/);
  assert.equal(new Set(data.items.map(album => album.id)).size, data.items.length);
  for (const album of data.items) {
    assert.deepEqual(Object.keys(album).sort(), ['catalog', 'folder', 'id', 'image', 'name']);
    assert.ok(Number.isSafeInteger(album.id) && album.id > 0);
    assert.ok(album.name.trim() && album.catalog.trim() && album.folder.trim());
    const url = new URL(album.image);
    assert.equal(url.origin, 'https://medium-media.vgm.io');
    assert.ok(url.pathname.startsWith('/albums/') && url.pathname.includes('/' + album.id + '/'));
    assert.equal(url.search, '');
  }
});

test('stylesheets reference local fonts and images that exist', () => {
  for (const path of files.filter(path => path.endsWith('.css'))) {
    const css = readFileSync(join(root, path), 'utf8');
    for (const [, ref] of css.matchAll(/url\(\s*["']?([^"')\s]+)/g)) {
      const url = new URL(ref, 'https://site.invalid/' + path);
      assert.equal(url.origin, 'https://site.invalid', 'Remote stylesheet resource ' + ref);
      assert.ok(files.includes(decodeURIComponent(url.pathname.slice(1))), path + ' → ' + ref);
    }
  }
});

test('course manifests have portable IDs, local artwork and no source metadata', () => {
  const academy = home.children.find(section => section.title === 'Academy');
  const readers = node => node.course ? [node] : (node.children ?? []).flatMap(readers);
  const entries = readers(academy);
  assert.equal(entries.length, courses.length);
  for (const { course, title } of entries) {
    assert.ok(!Object.hasOwn(course, 'attribution'), title);
    for (const [, items] of course.groups) {
      for (const entry of items) {
        assert.equal(entry.length, 2, title + ' requires just a chapter ID and navigation label');
        assert.match(entry[0], /^[a-z][a-z0-9-]*$/);
        assert.ok(entry[1].trim());
      }
    }
    if (course.illustration) assert.ok(files.includes('assets/' + course.illustration), title);
    else assert.ok(course.shortcuts?.length, title);
    if (course.style) assert.ok(files.includes('assets/' + course.style), title);
    if (course.script || Object.keys(course.demos ?? {}).length) assert.ok(files.includes('assets/' + course.script), title);
    const ids = course.groups.flatMap(([, items]) => items.map(([id]) => id));
    assert.equal(new Set(ids).size, ids.length, title);
    for (const id of course.shortcuts ?? []) assert.ok(ids.includes(id), title + ' shortcut ' + id);
  }
});

test('Cantonese readings align with characters and use numbered Jyutping', () => {
  const { chapters } = courses.find(course => course.title === 'Cantonese');
  for (const { markdown, id } of chapters) {
    for (const row of markdown.split('\n').filter(line => line.startsWith('| ') && !/^\| (---|Cantonese \|)/.test(line))) {
      const [phrase, yale, jyutping, gloss] = row.slice(2, -2).split(' | ');
      const count = phrase.match(/\p{Script=Han}/gu)?.length;
      assert.ok(count && gloss, id + ' ' + phrase);
      assert.equal(yale.split(' ').length, count, phrase);
      assert.equal(jyutping.split(' ').length, count, phrase);
      assert.match(jyutping, /^[a-z]+[1-6]( [a-z]+[1-6])*$/, phrase);
    }
  }
});

test('Japanese vocabulary keeps all four fields and a link for every group', () => {
  const { chapters } = courses.find(course => course.title === 'Japanese');
  const { markdown } = chapters.find(chapter => chapter.id === 'vocabulary');
  const [intro, ...groups] = markdown.split('\n### ');
  const entries = new Set();
  let total = 0;
  for (const group of groups) {
    const heading = group.split('\n')[0];
    assert.ok(intro.includes('[' + heading + '](#' + heading.toLowerCase().replaceAll(' ', '-') + ')'), heading);
    const [header, , ...rows] = group.split('\n').filter(line => line.startsWith('| '));
    assert.equal(header, '| Japanese | Kana | Romaji | English |');
    assert.ok(rows.length, heading);
    for (const row of rows) {
      const fields = row.slice(2, -2).split(' | ');
      assert.equal(fields.length, 4, row);
      const [word, kana, romaji, gloss] = fields;
      assert.ok(word && gloss, row);
      assert.match(kana, /^[ぁ-んァ-ンー]+$/u, row);
      assert.match(romaji, /^[a-z][a-z' -]*$/, row);
      entries.add(word + '/' + kana);
      total++;
    }
  }
  assert.ok(entries.size >= 2000);
  assert.ok(intro.includes(total.toLocaleString('en-US') + ' entries'));
});

test('Idea embeds and runnable snippets keep markup inside the intended frame', () => {
  assert.throws(() => embed('Demo', 'http://example.org/'), /HTTPS/);
  const remote = embed('A & B', 'https://example.org/?a=1&b=2');
  assert.match(remote, /title="A &amp; B"/);
  assert.match(remote, /a=1&amp;b=2/);
  const snippet = example('Counter', '<script>document.body.append(42)</script>');
  assert.doesNotMatch(snippet, /<script>/);
  assert.match(snippet, /sandbox="allow-scripts" hidden/);
});

test('local file links in HANDOVER.md resolve', t => {
  // Parse the Markdown so that code blocks and example links in backticks are ignored.
  const html = execFileSync('pandoc', ['-f', 'gfm', '-t', 'html5', '--wrap=none', 'HANDOVER.md'],
    { cwd: root, encoding: 'utf8' });
  const handover = new URL('../HANDOVER.md', import.meta.url);
  // Skip same-document fragments, including Pandoc's code-line anchors.
  const links = Array.from(html.matchAll(/<a href="(?!#)([^"]+)"/g), match => new URL(match[1], handover))
    .filter(url => url.protocol === 'file:');
  assert.ok(links.length, 'Expected local links in HANDOVER.md');
  assert.deepEqual(links.filter(url => !existsSync(url)).map(url => url.pathname), []);
  t.diagnostic(`Checked ${links.length} local handover links`);
});

test('the search index covers every page, index-only topic and course chapter once', t => {
  const script = readFileSync(join(root, 'assets/page-index.js'), 'utf8');
  const data = script.match(/const pageIndex = (\[[\s\S]*\]);/);
  assert.ok(data, 'Expected a pageIndex array in assets/page-index.js');
  const entries = JSON.parse(data[1]);
  const chapters = courses.flatMap(course => course.chapters.map(({ title, id }) => ({
    title, section: course.title, path: course.path + '#' + id, chapter: true,
  })));
  assert.deepEqual(entries, [...destinations, ...chapters]);
  assert.equal(new Set(entries.map(entry => entry.path)).size, entries.length);
  t.diagnostic(`${pages.length} pages, ${destinations.length - pages.length} topics and ${chapters.length} chapters`);
});

for (const { title, path, source, chapters, demos } of courses) {
  test(title + ' has one numbered file per chapter and unambiguous demo targets', () => {
    const numbered = readdirSync(source).filter(name => /^\d+\.md$/.test(name));
    assert.deepEqual(numbered.sort(), chapters.map(c => c.number + '.md').sort());
    assert.equal(new Set(Object.values(demos)).size, Object.keys(demos).length, 'Repeated demo key');
    const topics = chapters.flatMap(c => c.markdown.match(/^### .+$/gm) ?? []);
    const oldCredit = /course material\s*[-–—]|study notes (?:for|based on) (?:HKUST|COMP\d|MATH\d)|the source for this course|\blecture (?:notes?|\d+)|class="credit"/i;
    for (const chapter of chapters) assert.doesNotMatch(chapter.markdown, oldCredit, title + ' ' + chapter.number);
    for (const file of [path, path.replace('index.html', title + '.md')]) {
      assert.doesNotMatch(readFileSync(join(root, file), 'utf8'), oldCredit, file);
    }
    for (const heading of Object.keys(demos)) {
      assert.equal(topics.filter(line => line === '### ' + heading).length, 1, heading);
    }
  });
}
