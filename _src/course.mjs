import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { escapeHTML as esc } from './blocks.mjs';
import { icon } from './icons.mjs';

const run = promisify(execFile);

// Compile Markdown at build time. Nothing on the page needs a server or a CDN.
async function renderChapter(markdown, id, demos, math) {
  const reader = math ? ['-f', 'gfm+tex_math_dollars', '--mathml', '--fail-if-warnings'] : ['-f', 'gfm'];
  const conversion = run('pandoc', [
    ...reader, '-t', 'html5', '--wrap=none', '--section-divs', '--preserve-tabs', '--id-prefix=' + id + '-',
  ], { encoding: 'utf8', windowsHide: true });
  conversion.child.stdin.end(markdown);
  let html = (await conversion).stdout.replace(/\r\n/g, '\n');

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

export async function prepareCourse(page) {
  const { directory, groups, demos = {} } = page.course;
  const pending = new Map(Object.entries(demos));
  const ids = new Set();
  const notes = [`# ${page.title} · ${page.subtitle}`];
  const chapters = [];

  for (const [group, items] of groups) {
    for (const [id, label] of items) {
      if (ids.has(id) || !/^[a-z][a-z0-9-]*$/.test(id)) throw new Error('Invalid chapter ID ' + id);
      ids.add(id);
      const number = String(chapters.length + 1).padStart(2, '0');
      const text = readFileSync(new URL(number + '.md', directory), 'utf8').replace(/\r\n/g, '\n').trim();
      const title = text.match(/^## (.+)/)?.[1];
      if (!title || text.match(/^## /gm).length !== 1) throw new Error('Check Markdown heading in ' + number);
      chapters.push({ group, id, label, title, number, text });
      notes.push(text.replace(/^## /, `## ${number} · `));
    }
  }
  // Bound the number of Pandoc processes and keep manifest order in both outputs.
  const batchSize = 4;
  for (let i = 0; i < chapters.length; i += batchSize) {
    await Promise.all(chapters.slice(i, i + batchSize).map(async chapter => {
      chapter.html = await renderChapter(chapter.text, chapter.id, pending, page.course.math);
    }));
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

function chapterView({ id, number, html }) {
  return `<article class="chapter" id="${id}" tabindex="-1">
    <div class="chapter-line">
      <span>Chapter ${number}</span>
      <a class="permalink" href="#${id}" aria-label="Link to chapter ${number}" title="Link to chapter ${number}">${icon('link')}</a>
    </div>
    ${html}
    <footer><a href="#main">Back to top ↑</a></footer>
  </article>`;
}

export function courseView(page, breadcrumbs) {
  const { chapters, title, subtitle, root, course } = page;
  const feature = course.illustration
    ? `<img class="course-art" src="${root}assets/${esc(course.illustration)}" alt="" width="390" height="236">`
    : `<nav class="course-links" aria-label="Study tools">${course.shortcuts.map(id => {
      const chapter = chapters.find(item => item.id === id);
      return `<a href="#${chapter.id}">${esc(chapter.label)}${icon('down')}</a>`;
    }).join('')}</nav>`;
  return `<main id="main" class="section course"${course.vocabulary ? ` data-vocabulary="${esc(course.vocabulary)}"` : ''}>
    <header class="course-intro">
      ${breadcrumbs}
      <h1>${esc(title)}</h1>
      <p>${esc(subtitle)}</p>
      <div class="course-info">
        <span>${icon('book')} ${chapters.length} chapters</span>
        <a href="${page.download}" download>${icon('download')} Download Markdown</a>
      </div>
      ${feature}
    </header>
    <div class="reader">
      ${contents(chapters)}
      <div class="chapters">
        ${chapters.map(chapterView).join('\n')}
      </div>
    </div>
  </main>`;
}
