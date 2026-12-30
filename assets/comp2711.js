// The worked examples remain readable even when none of these controls run.
(() => {
  mountExperiment('implication', 'Find a counterexample',
    'Compare the printer’s promise with another rule. Each row is one possible observation.',
    '<label>Compare <select><option>Converse</option><option>Inverse</option><option>Contrapositive</option></select></label>',
    ({ cells, output }, rule) => {
      const expressions = ['q → p', '¬p → ¬q', '¬q → ¬p'];
      const index = rule.selectedIndex;
      let disagreements = 0;
      const rows = [true, false].flatMap(p => [true, false].map(q => {
        const promise = !p || q;
        const other = [!q || p, p || !q, q || !p][index];
        const same = promise === other;
        if (!same) disagreements++;
        return `<tr class="${same ? '' : 'diff'}">
          <td>${p ? 'T' : 'F'}</td><td>${q ? 'T' : 'F'}</td>
          <td>${promise ? 'T' : 'F'}</td><td>${other ? 'T' : 'F'}</td>
          <td>${same ? 'Yes' : 'No'}</td></tr>`;
      }));
      cells.innerHTML = `<table aria-label="Truth table"><thead><tr>
        <th>p</th><th>q</th><th>p → q</th><th>${expressions[index]}</th><th>Same?</th>
        </tr></thead><tbody>${rows.join('')}</tbody></table>`;
      output.textContent = disagreements
        ? disagreements + ' disagreements · With the light on and the job unfinished, only the promise holds.'
        : 'All 4 rows agree · The contrapositive is equivalent to the promise.';
    });

  const range = (label, min, max, value) =>
    `<label>${label}<input type="range" min="${min}" max="${max}" value="${value}"></label>`;

  mountExperiment('pascal', 'Build a team',
    'The two entries above the selected count split the teams into those with Mei and those without her.',
    range('Players', 1, 7, 5) + range('Team size', 0, 5, 3),
    ({ cells, output }, players, size) => {
      const n = players.valueAsNumber;
      size.max = n;
      const k = size.valueAsNumber;
      let row = [1];
      const marks = [];
      for (let r = 0; r <= n; r++) {
        row.forEach((value, i) => {
          const selected = r === n && i === k;
          const parent = r === n - 1 && (i === k - 1 || i === k);
          const x = 160 + (i - r / 2) * 39, y = 148 + (r - n / 2) * 36;
          marks.push(`<g transform="translate(${x} ${y})" class="${selected ? 'chosen' : parent ? 'parent' : ''}">
            <circle r="15"/><text y="5">${value}</text></g>`);
        });
        if (r === n - 1) {
          const withMei = row[k - 1] ?? 0, without = row[k] ?? 0;
          output.textContent = `Choose ${k} of ${n} · ${withMei} with Mei + ${without} without = ${withMei + without}`;
        }
        row = Array.from({ length: r + 2 }, (_, i) => (row[i - 1] ?? 0) + (row[i] ?? 0));
      }
      cells.innerHTML = `<svg viewBox="0 0 320 296" aria-hidden="true">${marks.join('')}</svg>`;
    });

  mountExperiment('overlap', 'Sort the stamped cards',
    'Each tile is one visitor. A means art, G means games, and a dash means no stamp.',
    range('Both stalls', 1, 9, 5),
    ({ cells, output }, slider) => {
      const both = slider.valueAsNumber;
      const groups = [['A', 12 - both], ['AG', both], ['G', 9 - both], ['–', both - 1]];
      cells.innerHTML = groups.map(([name, count]) =>
        `<span data-mark="${name}" aria-hidden="true">${name}</span>`.repeat(count)).join('');
      output.textContent = `Art only ${12 - both} · Both ${both} · Games only ${9 - both} · Neither ${both - 1}. ` +
        `Visited at least one stall: 12 + 9 − ${both} = ${21 - both}.`;
    });

  const ui = mountCourseDemo('breadth', 'Trace a breadth-first search',
    '<p>Process one station at a time. Try reversing the order of neighbours and compare the first route to F.</p>');
  if (!ui) return;
  const points = { A: [26, 91], B: [111, 35], C: [111, 147], D: [211, 35], E: [211, 147], F: [296, 91] };
  const edges = ['AB', 'AC', 'BD', 'BE', 'CE', 'DF', 'EF'];
  ui.controls.innerHTML = '<label>Order <select><option>A to Z</option><option>Z to A</option></select></label>' +
    '<button>Next</button><button>Back</button><button>Reset</button>';
  const order = ui.controls.querySelector('select');
  const [next, back, reset] = ui.controls.querySelectorAll('button');
  // Replaying this small graph keeps Back and changes of order deterministic.
  function show(step) {
    const queue = ['A'], processed = [], parent = new Map([['A', null]]);
    for (let i = 0; i < step; i++) {
      const current = queue.shift();
      processed.push(current);
      const neighbours = edges.filter(edge => edge.includes(current))
        .map(edge => edge.replace(current, '')).sort();
      if (order.selectedIndex) neighbours.reverse();
      for (const v of neighbours) {
        if (parent.has(v)) continue;
        parent.set(v, current);
        queue.push(v);
      }
    }
    const route = [];
    if (parent.has('F')) {
      for (let v = 'F'; v; v = parent.get(v)) route.unshift(v);
    }
    const lines = edges.map(([u, v]) => {
      const [x, y] = points[u], [a, b] = points[v];
      const onRoute = route.includes(u) && route[route.indexOf(u) + 1] === v;
      return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" class="${onRoute ? 'route' : ''}"/>`;
    });
    const nodes = Object.entries(points).map(([v, [x, y]]) =>
      `<g transform="translate(${x} ${y})" class="${processed.includes(v) ? 'chosen' : queue.includes(v) ? 'parent' : ''}">
        <circle r="18"/><text y="6">${v}</text></g>`);
    ui.cells.innerHTML = `<svg viewBox="0 0 322 182" role="img" aria-label="Undirected edges ${edges.join(', ')}">
      ${lines.join('')}${nodes.join('')}</svg>`;
    ui.output.textContent = `Processed: ${processed.join(' ') || 'none'} · Queue: ${queue.join(' ') || 'empty'}` +
      (route.length ? ` · ${route.join(' → ')} (${route.length - 1} stops)` : '');
    next.disabled = !queue.length;
    back.disabled = !step;
    next.onclick = () => show(step + 1);
    back.onclick = () => show(step - 1);
  }
  order.onchange = () => show(0);
  reset.onclick = () => { order.selectedIndex = 0; show(0); };
  show(0);
})();
