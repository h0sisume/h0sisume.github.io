(() => {
  const collection = document.querySelector('#collection');
  const form = collection.querySelector('form');
  const list = collection.querySelector('.works');
  const empty = collection.querySelector('.empty');
  const reset = collection.querySelector('.reset');
  const entries = [...list.children];
  const { query, order, rating } = form.elements;
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  // Unknown dates and scores follow known values in either direction.
  function byNumber(key, direction) {
    return (a, b) => {
      const x = a.dataset[key];
      const y = b.dataset[key];
      if (!x || !y) return Number(!x) - Number(!y);
      return direction * (Number(x) - Number(y));
    };
  }
  const sorts = {
    title: (a, b) => collator.compare(a.dataset.title, b.dataset.title),
    rating: byNumber('rating', -1),
    newest: byNumber('year', -1),
    oldest: byNumber('year', 1),
  };

  function update() {
    const needle = query.value.trim().toLowerCase();
    const matches = entries.filter(({ dataset }) =>
      dataset.title.toLowerCase().includes(needle) && Number(dataset.rating) >= Number(rating.value)
    );
    if (sorts[order.value]) matches.sort(sorts[order.value]);
    list.replaceChildren(...matches);
    empty.hidden = matches.length > 0;
    reset.hidden = !query.value && !rating.value && order.value === 'original';
  }

  form.hidden = false;
  form.addEventListener('input', update);
  form.addEventListener('submit', event => event.preventDefault());
  reset.addEventListener('click', () => {
    form.reset();
    update();
    query.focus();
  });
  window.addEventListener('pageshow', update);
})();
