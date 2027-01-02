import { courseView } from './course.mjs';
import { galleryView } from './gallery.mjs';
import { icon } from './icons.mjs';
import { escapeHTML as esc } from './blocks.mjs';

function row(title, href, symbol, external = false, subtitle = '') {
  return `<li><a class="row" href="${esc(href)}">
        ${icon(symbol)}<span>${esc(title)}${subtitle ? `<small>${esc(subtitle)}</small>` : ''}</span>${icon(external ? 'external' : 'arrow')}
      </a></li>`;
}

function directory(page) {
  const links = page.children.map(item => item.indexOnly
    ? `<li class="row" id="${item.fragment}" tabindex="-1">${icon(item.icon ?? 'book')}<span>${esc(item.title)}</span></li>`
    : row(item.title, page.root + item.path, item.icon ?? 'book', false, item.subtitle));
  if (!links.length) return `<p class="empty">${esc(page.empty ?? 'No chapters yet.')}</p>`;
  const label = page.heading ? `<h2>${esc(page.heading)}</h2>` : '';
  return `${label}<ul class="directory">${links.join('\n      ')}</ul>`;
}

function extension(groups) {
  return groups.map(group => {
    const links = group.links.map(link => row(link.title, link.href, link.icon ?? 'link', true));
    return `<section>
      <h2>${esc(group.title)}</h2>
      ${links.length ? `<ul class="directory">${links.join('')}</ul>` : '<p class="empty">No links yet.</p>'}
    </section>`;
  }).join('\n    ');
}

function collection(page) {
  const entries = page.works.map(({ title, href, rating, year }) => {
    const label = href ? `<a href="${esc(href)}">${esc(title)} ${icon('external')}</a>` : esc(title);
    return `<li data-title="${esc(title)}" data-rating="${esc(rating ?? '')}" data-year="${esc(year ?? '')}">
        <span>${label}</span>
        <span>${esc(year ?? '—')}</span>
        <span>${rating == null ? '—' : esc(rating) + ' / 10'}</span>
      </li>`;
  });
  return `<div id="collection">
      <form hidden>
        <label>Search
          <span class="control">${icon('search')}<input type="search" name="query" placeholder="Title" autocomplete="off"></span>
        </label>
        <label>Rating
          <span class="control">
            <select name="rating">
              <option value="">All ratings</option>
              <option value="9">9 and up</option>
              <option value="8">8 and up</option>
              <option value="7">7 and up</option>
            </select>${icon('down')}
          </span>
        </label>
        <label>Sort by
          <span class="control">
            <select name="order">
              <option value="original">List order</option>
              <option value="title">Title A–Z</option>
              <option value="rating">Top rated</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>${icon('down')}
          </span>
        </label>
      </form>
      <ul class="works">${entries.join('\n      ')}</ul>
      <p class="empty" role="status"${entries.length ? ' hidden' : ''}>${entries.length ? 'No matches.' : 'No works yet.'}</p>
      <button type="button" class="reset" hidden>Reset list</button>
    </div>`;
}

function reading(page) {
  const article = page.html ? `<article>${page.html}</article>` : '';
  if (page.children) return article + directory(page);
  const siblings = page.ancestors.at(-1).children.filter(item => !item.indexOnly);
  const index = siblings.indexOf(page);
  const link = (item, direction) => item
    ? `<a rel="${direction}" href="${page.root + item.path}">${icon('arrow')}${esc(item.title)}</a>`
    : '';
  return `${article || '<p class="empty">No notes yet.</p>'}
    <nav class="pager" aria-label="Adjacent pages">
      ${[link(siblings[index - 1], 'prev'), link(siblings[index + 1], 'next')].filter(Boolean).join('\n      ')}
    </nav>`;
}

export function section(page) {
  const path = page.ancestors.map((item, index) =>
    `<a href="${page.root + item.path}">${index === 0 ? icon('arrow') : ''}${esc(item.title)}</a>`);
  const breadcrumbs = `<nav aria-label="Breadcrumb" class="crumbs">${path.join(' <span>/</span> ')}</nav>`;
  if (page.course) return courseView(page, breadcrumbs);
  if (page.gallery) return galleryView(page, breadcrumbs);
  const content = page.groups ? extension(page.groups)
    : page.works ? collection(page)
    : reading(page);

  return `<main id="main" class="section">
    ${breadcrumbs}
    <h1>${esc(page.title)}</h1>
    ${content}
  </main>`;
}
