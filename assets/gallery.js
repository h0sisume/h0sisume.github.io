(() => {
  const gallery = document.querySelector('.gallery');
  const key = gallery.dataset.gallery;
  const character = key === 'characters';
  const music = key === 'music';
  const shelf = gallery.querySelector('.shelf');
  const form = shelf.querySelector('form');
  const { query, tag, score, order } = form.elements;
  const list = shelf.querySelector('.covers');
  const modes = [...shelf.querySelectorAll('[data-mode]')];
  const categories = [...shelf.querySelectorAll('[data-type]')];
  const selection = shelf.querySelector('.selection');
  const reset = shelf.querySelector('.clear');
  const pages = shelf.querySelector('.gallery-pages');
  const jump = pages.querySelector('select');
  const sync = shelf.querySelector('.sync');
  const refresh = shelf.querySelector('.refresh');
  const size = 36;
  const interval = 15 * 60 * 1000;
  const collator = new Intl.Collator('zh', { numeric: true, sensitivity: 'base' });
  const selected = new Set();
  const revealed = new Set();
  let page = 1;
  let timer;
  let type = '';
  let records = [];
  let snapshot = JSON.parse(document.getElementById('snapshot').textContent);

  // Storage may be disabled or full, including when opening a file directly.
  function save(name, value) {
    try { localStorage.setItem(name, JSON.stringify(value)); } catch {}
  }

  function load(name) {
    try { return JSON.parse(localStorage.getItem(name)); } catch { return null; }
  }

  function element(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }

  function button(className, text, action) {
    const el = element('button', className, text);
    el.type = 'button';
    el.addEventListener('click', action);
    return el;
  }

  function view(mode) {
    list.dataset.view = mode;
    for (const el of modes) el.setAttribute('aria-pressed', el.dataset.mode === mode);
  }

  function cover(item, link) {
    const frame = element('div', 'poster');
    const picture = music ? item.image : bangumi.picture(item.image);
    if (!picture) return frame;
    if (music && !/^https:\/\/medium-media\.vgm\.io\/albums\//.test(picture)) return frame;
    function show() {
      const img = new Image();
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', () => img.remove());
      img.src = picture;
      frame.replaceChildren(img);
    }
    // Use explicit community labels as a courtesy, not as a content classifier.
    const adult = item.tags?.some(tag => /^(?:R-?18(?:\+)?|18禁|成年コミック|成人漫画|成人向|(?:3D)?[里裏]番)$/i.test(tag));
    if (adult && !revealed.has(item.id)) {
      const reveal = button('reveal', '显示封面', () => {
        revealed.add(item.id);
        show();
        link.focus({ preventScroll: true });
      });
      reveal.setAttribute('aria-label', '显示封面 ' + (item.cn || item.name));
      frame.append(reveal);
    } else show();
    return frame;
  }

  function toggleTag(value) {
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    filter();
    query.focus();
  }

  function chips({ score, tags }) {
    const group = element('div', 'chips');
    if (score) {
      const rating = element('span', 'public-score', '★ ' + score.toFixed(1));
      rating.title = 'Bangumi 评分';
      group.append(rating);
    }
    const chip = value => {
      const el = button('chip', value, () => toggleTag(value));
      el.setAttribute('aria-pressed', selected.has(value));
      el.title = value;
      return el;
    };
    group.append(...tags.slice(0, 2).map(chip));
    if (tags.length > 2) {
      const extra = element('div', 'extra-chips');
      extra.hidden = true;
      const label = '+' + (tags.length - 2);
      const more = button('more-tags', label, () => {
        if (!extra.childElementCount) extra.append(...tags.slice(2).map(chip));
        extra.hidden = !extra.hidden;
        more.setAttribute('aria-expanded', !extra.hidden);
        more.textContent = extra.hidden ? label : '收起';
      });
      more.setAttribute('aria-label', '更多标签');
      more.setAttribute('aria-expanded', 'false');
      group.append(more, extra);
    }
    return group;
  }

  function externalLink(className, text, href) {
    const link = element('a', className, text);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function albumLinks(item, url) {
    // Composer credits vary. Link to the complete credits as VGMdb presents them.
    const links = element('div', 'chips album-links');
    for (const [label, section] of [['发行', 'album_infobit_large'], ['制作人员', 'collapse_credits'], ['曲目', 'tracklist']]) {
      const link = externalLink('chip', label, url + '#' + section);
      link.setAttribute('aria-label', label + ' · ' + item.name);
      links.append(link);
    }
    return links;
  }

  function card(item) {
    const li = element('li', 'work');
    const base = music ? 'https://vgmdb.net/album/' : 'https://bangumi.tv/' + (character ? 'character/' : 'subject/');
    const link = externalLink('work-title', item.cn || item.name, base + item.id);
    const names = element('div', 'names');
    names.append(link);
    if (music) names.append(element('span', 'original-name', item.catalog + ' · ' + item.folder));
    if (item.cn && item.cn !== item.name) names.append(element('span', 'original-name', item.name));
    li.append(cover(item, link), names);
    if (music) li.append(albumLinks(item, link.href));
    else if (!character) li.append(chips(item));
    return li;
  }

  function keyFor(text) {
    return searchKey(text.normalize('NFKC'));
  }

  function populate() {
    records = snapshot.items.map(item => ({
      item,
      category: music ? item.folder : String(item.type),
      text: keyFor([item.cn, item.name, item.catalog, item.folder, item.score?.toFixed(1), ...(item.tags || [])].join(' ')),
    }));
    for (const category of categories) {
      const id = category.dataset.type;
      category.querySelector('span').textContent = id ? records.filter(r => r.category === id).length : records.length;
    }
    if (!categories.length) shelf.querySelector('.shelf-title span').textContent = records.length;
    if (tag) {
      const counts = new Map();
      for (const { item } of records) {
        for (const t of item.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
      }
      const tags = [...counts].sort(([a, x], [b, y]) => y - x || collator.compare(a, b));
      tag.replaceChildren(tag.options[0], ...tags.map(([t, n]) => new Option(`${t} · ${n}`, t)));
    }
    render();
  }

  function matchesScore(value) {
    if (!score?.value) return true;
    if (score.value === 'none') return !value;
    return value && (score.value === 'below' ? value < 6 : value >= Number(score.value));
  }

  function render() {
    const terms = keyFor(query.value.trim()).split(/\s+/);
    const tags = [...selected];
    const matches = records.filter(({ item, category, text }) =>
      (!type || category === type) && matchesScore(item.score) &&
      tags.every(t => item.tags.includes(t)) && terms.every(term => text.includes(term))
    ).map(row => row.item);
    if (order.value === 'name') {
      matches.sort((a, b) => collator.compare(a.cn || a.name, b.cn || b.name));
    } else if (order.value === 'catalog') {
      matches.sort((a, b) => Number(a.catalog === 'N/A') - Number(b.catalog === 'N/A') ||
        collator.compare(a.catalog, b.catalog));
    } else if (order.value !== 'original') {
      const direction = order.value === 'high' ? -1 : 1;
      matches.sort((a, b) => a.score && b.score ? direction * (a.score - b.score) : Number(!a.score) - Number(!b.score));
    }

    for (const category of categories) category.setAttribute('aria-pressed', category.dataset.type === type);
    selection.replaceChildren(...tags.map(t => button('remove-tag', t + ' ×', () => toggleTag(t))));
    selection.hidden = !tags.length;
    if (tag) tag.options[0].text = tags.length ? '添加标签' : '全部标签';
    reset.hidden = !(query.value || tags.length || type || score?.value || order.value !== 'original');
    const total = Math.max(1, Math.ceil(matches.length / size));
    page = Math.min(page, total);
    const start = (page - 1) * size;
    list.replaceChildren(...matches.slice(start, start + size).map(card));
    shelf.querySelector('.empty').hidden = matches.length !== 0;
    shelf.querySelector('.result-count').textContent = matches.length
      ? `${start + 1}–${Math.min(start + size, matches.length)} / ${matches.length}${music ? ' 张' : character ? ' 位' : ' 部'}`
      : '0 项';
    pages.hidden = total === 1;
    pages.firstElementChild.disabled = page === 1;
    pages.lastElementChild.disabled = page === total;
    jump.replaceChildren(...Array.from({ length: total }, (_, i) => new Option(`${i + 1} / ${total}`, i + 1)));
    jump.value = page;
  }

  function filter() {
    page = 1;
    render();
  }

  function turn(to) {
    page = to;
    render();
    list.focus({ preventScroll: true });
    shelf.scrollIntoView({ block: 'start' });
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    if (event.target !== tag) filter();
  });
  tag?.addEventListener('change', () => {
    if (tag.value) selected.add(tag.value);
    tag.value = '';
    filter();
  });
  for (const el of modes) el.addEventListener('click', () => {
    view(el.dataset.mode);
    save('bangumi:view', el.dataset.mode);
  });
  for (const el of categories) el.addEventListener('click', () => {
    type = el.dataset.type;
    filter();
  });
  reset.addEventListener('click', () => {
    form.reset();
    selected.clear();
    type = '';
    filter();
    query.focus();
  });
  for (const el of pages.querySelectorAll('button')) el.addEventListener('click', () => turn(page + Number(el.dataset.step)));
  jump.addEventListener('change', () => turn(Number(jump.value)));

  function timestamp(prefix) {
    const time = new Date(snapshot.time);
    sync.textContent = prefix + ' ' + time.toLocaleString('zh-CN', {
      month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
    sync.title = time.toLocaleString('zh-CN');
  }

  async function update() {
    if (refresh.disabled) return;
    refresh.disabled = true;
    sync.textContent = '正在同步…';
    try {
      const fresh = await bangumi.read(key);
      const changed = JSON.stringify(fresh.items) !== JSON.stringify(snapshot.items);
      snapshot = fresh;
      if (changed) populate();
      save(cacheKey, fresh);
      timestamp('已同步');
    } catch {
      timestamp('同步失败 · 保留');
    } finally {
      refresh.disabled = false;
      schedule(interval);
    }
  }

  const mode = load('bangumi:view');
  if (modes.some(el => el.dataset.mode === mode)) view(mode);
  if (music) {
    populate();
    shelf.hidden = false;
    return;
  }
  const cacheKey = 'bangumi:v1:' + bangumi.user + ':' + key;
  const cached = load(cacheKey);
  const saved = snapshot;
  try {
    if (cached?.user === bangumi.user && cached.key === key && cached.time > snapshot.time &&
        cached.time <= Date.now() && Array.isArray(cached.items)) snapshot = cached;
    populate();
  } catch {
    snapshot = saved;
    populate();
  }
  shelf.hidden = false;
  timestamp(snapshot === saved ? '快照' : '已同步');
  refresh.addEventListener('click', update);
  function schedule(delay) {
    clearTimeout(timer);
    if (document.hidden) return;
    if (delay > 0) timer = setTimeout(update, delay);
    else update();
  }
  function check() {
    schedule(snapshot === saved ? 0 : snapshot.time + interval - Date.now());
  }
  document.addEventListener('visibilitychange', check);
  window.addEventListener('online', check);
  check();
})();
