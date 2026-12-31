(() => {
  const vocabulary = document.getElementById('vocabulary');
  for (const cell of document.querySelectorAll('.chapter td:first-child')) cell.lang = 'yue-Hant-HK';

  const filter = document.createElement('div');
  filter.className = 'word-filter';
  filter.innerHTML = `<label for="word-query">Find a word or phrase</label>
    <div><input id="word-query" type="search" autocomplete="off" placeholder="奶茶, naai5 or milk tea">
    <button type="button">Clear</button></div>
    <output for="word-query" aria-live="polite"></output>`;
  vocabulary.querySelector('h2 + p').after(filter);
  const field = filter.querySelector('input');
  const count = filter.querySelector('output');
  const groups = [...vocabulary.querySelectorAll('.topic')].map(section => ({
    section,
    rows: [...section.querySelectorAll('tbody tr')].map(row => ({
      row, text: [...row.cells].map(cell => cell.textContent).join(' '),
    })),
  }));

  // site.js supplies searchKey after this deferred script. Index only on demand.
  function update() {
    const value = field.value.trim();
    const terms = value ? searchKey(value).split(/\s+/) : [];
    let total = 0;
    for (const { section, rows } of groups) {
      let hits = 0;
      for (const entry of rows) {
        if (terms.length) entry.key ??= searchKey(entry.text);
        entry.row.hidden = !terms.every(term => entry.key.includes(term));
        if (!entry.row.hidden) hits++;
      }
      section.hidden = hits === 0;
      total += hits;
    }
    count.textContent = total ? total + (total === 1 ? ' entry' : ' entries') : 'No matches. Try a shorter word.';
  }
  function clear() {
    field.value = '';
    update();
    field.focus();
  }
  filter.querySelector('button').addEventListener('click', clear);
  field.addEventListener('input', update);
  field.addEventListener('keydown', event => {
    if (!event.isComposing && event.key === 'Escape') clear();
  });
  // Course search and history can point to a group excluded by the filter.
  function revealTarget() {
    const target = vocabulary.querySelector('.topic:target');
    if (target && field.value) {
      field.value = '';
      update();
      target.scrollIntoView();
    }
  }
  addEventListener('hashchange', revealTarget);
  document.addEventListener('click', event => {
    if (field.value && event.target.closest('a[href^="#vocabulary-"]')) {
      field.value = '';
      update();
    }
  });
  update();
})();
