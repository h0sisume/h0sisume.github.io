// Both searches accept keyboard spellings such as "lhopital" and "Stolz-Cesaro".
function searchKey(value) {
  return value.toLowerCase().normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC')
    .replace(/(\p{L})['’](?=\p{L})/gu, '$1').replace(/[–—]/g, '-');
}

// Navigation and search are enhancements. All destination links are static.
(() => {
  const bar = document.querySelector('.topbar');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#navigation');
  const open = document.querySelector('#search-open');
  const dialog = document.querySelector('#search');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const results = [];
  const empty = dialog.querySelector('p');

  document.body.classList.add('interactive');
  menu.hidden = open.hidden = false;

  function showMenu(expanded) {
    bar.classList.toggle('expanded', expanded);
    menu.setAttribute('aria-expanded', String(expanded));
    if (expanded) nav.querySelector('a').focus();
  }
  menu.addEventListener('click', () => showMenu(!bar.classList.contains('expanded')));
  document.addEventListener('click', event => {
    if (!bar.contains(event.target)) showMenu(false);
  });
  bar.addEventListener('focusout', event => {
    if (event.relatedTarget && !bar.contains(event.relatedTarget)) showMenu(false);
  });
  matchMedia('(max-width: 800px)').addEventListener('change', () => showMenu(false));

  for (const example of document.querySelectorAll('.example')) {
    const button = example.querySelector('button');
    const frame = example.querySelector('iframe');
    button.hidden = false;
    button.addEventListener('click', () => {
      const source = example.querySelector('code').textContent;
      // A leading script would run in <head>, before document.body exists.
      frame.srcdoc = /^\s*<script\b/i.test(source) ? '<!doctype html><body>' + source : source;
      frame.hidden = false;
    });
  }

  function buildResults() {
    for (const { title, subtitle, section, path } of pageIndex) {
      const item = document.createElement('li');
      if (path.includes('#')) item.dataset.fragment = 'true';
      const link = document.createElement('a');
      link.href = dialog.dataset.root + path;
      link.textContent = subtitle ? title + ' · ' + subtitle : title;
      if (section) {
        const label = document.createElement('small');
        label.textContent = section;
        link.append(' ', label);
      }
      item.append(link);
      list.append(item);
      results.push(item);
    }
  }

  // Match title and ancestor names, so "academy others" is unambiguous.
  function filter() {
    const words = searchKey(input.value.trim()).split(/\s+/);
    for (const item of results) {
      const text = searchKey(item.textContent);
      item.hidden = (!words[0] && !!item.dataset.fragment) ||
        !words.every(word => text.includes(word));
    }
    empty.hidden = results.some(item => !item.hidden);
    list.scrollTop = 0;
  }

  function showSearch() {
    showMenu(false);
    if (!results.length) buildResults();
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  }
  open.addEventListener('click', showSearch);
  input.addEventListener('input', filter);
  dialog.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    const links = [...dialog.querySelectorAll('li:not([hidden]) a')];
    if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      links[0]?.click();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const index = links.indexOf(document.activeElement);
      const next = index + (event.key === 'ArrowDown' ? 1 : -1);
      (links[next] ?? input).focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (dialog.open || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Escape' && bar.classList.contains('expanded')) {
      showMenu(false);
      menu.focus();
    }
    if (event.key === '/' && !event.target.closest('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      showSearch();
    }
  });
})();
