// The article and every destination are in the static HTML. These controls
// enhance the same document without intercepting normal fragment navigation.
(() => {
  const menu = document.querySelector('.contents');
  const list = menu.querySelector('.chapter-list');
  const links = [...list.querySelectorAll('a')];
  const chapters = links.map(link => document.getElementById(link.hash.slice(1)));
  const small = matchMedia('(max-width: 920px)');
  const summary = menu.querySelector('summary');
  const field = menu.querySelector('input');
  const matches = menu.querySelector('.matches');

  function setMode() {
    menu.open = !small.matches;
  }
  setMode();
  small.addEventListener('change', setMode);

  // Include body text and examples so a query like "std::strlen" works
  // even if no heading mentions the function.
  const topics = [...document.querySelectorAll('.chapter, .topic')].map(section => {
    const chapter = section.closest('.chapter');
    const heading = section.querySelector('h2, h3').textContent;
    const context = chapter.querySelector('.chapter-line span').textContent;
    const body = section === chapter ? chapter : section;
    return {
      heading, context, id: section.id,
      text: [context, heading, body.textContent].join(' '),
    };
  });

  function filter() {
    const query = searchKey(field.value.trim());
    list.hidden = Boolean(query);
    matches.hidden = !query;
    matches.replaceChildren();
    if (!query) return revealCurrent();
    const terms = query.split(/\s+/);
    const hits = topics.filter(topic => {
      topic.search ??= searchKey(topic.text);
      return terms.every(word => topic.search.includes(word));
    });
    const count = document.createElement('p');
    count.setAttribute('role', 'status');
    count.textContent = hits.length === 1 ? '1 result' : hits.length + ' results';
    matches.append(count);
    for (const hit of hits) {
      const link = document.createElement('a');
      const label = document.createElement('span');
      link.href = '#' + hit.id;
      label.textContent = hit.context;
      link.append(label, hit.heading);
      matches.append(link);
    }
    matches.scrollTop = 0;
  }

  field.parentElement.hidden = false;
  field.addEventListener('input', filter);
  menu.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Enter' && event.target === field) {
      menu.querySelector('nav:not([hidden]) a')?.click();
    }
    if (event.key === 'Escape') {
      if (field.value) {
        field.value = '';
        filter();
        field.focus();
      } else {
        menu.open = false;
        summary.focus();
      }
    }
  });
  document.addEventListener('click', event => {
    if (!small.matches || !menu.open) return;
    if (!menu.contains(event.target) || event.target.closest('a')) {
      menu.open = false;
      field.blur();
    }
  });

  let current;
  function track() {
    const limit = small.matches ? 84 : 48;
    const next = chapters.reduce((index, chapter, i) =>
      chapter.getBoundingClientRect().top <= limit ? i : index, 0);
    if (current === next) return;
    links[current]?.removeAttribute('aria-current');
    current = next;
    const active = links[next];
    active.setAttribute('aria-current', 'location');
    summary.querySelector('span').textContent = active.textContent.slice(2);
    revealCurrent();
  }
  function revealCurrent() {
    if (current === undefined || list.hidden || !menu.open) return;
    const active = links[current];
    const item = active.getBoundingClientRect();
    const viewport = list.getBoundingClientRect();
    if (current === 0) list.scrollTop = 0;
    else if (item.bottom > viewport.bottom || item.top < viewport.top)
      list.scrollTop += item.top - viewport.top - list.clientHeight / 2;
  }
  addEventListener('scroll', track, { passive: true });
  addEventListener('resize', track);
  addEventListener('pageshow', track);
  menu.addEventListener('toggle', revealCurrent);
  track();

  for (const block of document.querySelectorAll('div.sourceCode')) {
    const code = block.querySelector('code');
    const bar = document.createElement('div');
    bar.className = 'sample-bar';
    bar.textContent = code.classList.contains('cpp') ? 'C++'
      : code.classList.contains('python') ? 'Python'
      : code.classList.contains('makefile') ? 'Makefile'
      : code.classList.contains('java') ? 'Java' : 'Terminal';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="7" y="7" width="10" height="11" rx="1"/><path d="M4 13H2V2h10v2"/></svg><span aria-live="polite">Copy</span>';
    const label = copy.querySelector('span');
    let timer;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        label.textContent = 'Selected';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = 'Copy'; }, 1800);
    });
    bar.append(copy);
    block.prepend(bar);
  }
})();

// Shared structure for the optional interactive examples on each course page.
function mountCourseDemo(id, title, body) {
  const section = document.querySelector('[data-demo="' + id + '"]');
  if (!section) return null;
  const lab = document.createElement('div');
  lab.className = 'lab ' + id;
  lab.setAttribute('role', 'group');
  lab.setAttribute('aria-label', title);
  lab.innerHTML = `<div class="lab-caption">Try it</div>
    <h4>${title}</h4>${body}
    <div class="cells"></div>
    <output aria-live="polite"></output>
    <div class="controls"></div>`;
  section.append(lab);
  return {
    lab,
    cells: lab.querySelector('.cells'),
    output: lab.querySelector('output'),
    controls: lab.querySelector('.controls'),
  };
}

// Live controls share a reset path, including sliders whose upper bound can change.
function mountExperiment(id, title, hint, controls, draw) {
  const ui = mountCourseDemo(id, title, `<p>${hint}</p>`);
  if (!ui) return;
  ui.controls.innerHTML = controls + '<button type="button">Reset</button>';
  const fields = [...ui.controls.querySelectorAll('input, select')];
  const defaults = fields.map(field => ({ value: field.value, max: field.max }));
  const render = () => draw(ui, ...fields);
  ui.controls.addEventListener('input', render);
  ui.controls.querySelector('button').onclick = () => {
    fields.forEach((field, i) => {
      if (field.type === 'range') field.max = defaults[i].max;
      field.value = defaults[i].value;
    });
    render();
  };
  render();
}

function mountSliderPlot(id, title, hint, sliders, draw) {
  const controls = sliders.map(([name, min, max, value, step = 1]) =>
    `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`
  ).join('');
  mountExperiment(id, title, hint, controls, (ui, ...fields) => {
    ui.lab.classList.add('plot');
    ui.output.textContent = draw(ui, ...fields.map(field => field.valueAsNumber));
  });
}
