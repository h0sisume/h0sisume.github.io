(() => {
  const violet = '#d2a6ff', mint = '#74e4d0', gold = '#ffd083';
  const label = (x, y, text, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  const bar = (x, y, w, h, fill) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const pct = p => (100*p).toFixed(2) + '%';

  function explore(id, title, hint, sliders, draw) {
    mountSliderPlot(id, title, hint, sliders, (ui, ...values) => {
      const { height, shapes, summary } = draw(...values);
      ui.cells.innerHTML = `<svg aria-hidden="true" viewBox="0 0 360 ${height}">${shapes.join('')}</svg>`;
      return summary;
    });
  }

  explore('tileFlags', 'Follow the flags back to their source',
    'The scanner catches 80% of scratches. Compare expected flags per 10,000 tiles as you change the scratch rate and the false-alarm rate among intact tiles.',
    [['Scratched %', 0, 50, 5], ['False alarm %', 0, 30, 5]], (prior, alarm) => {
      const hits = 80*prior, falseFlags = (100-prior)*alarm, total = hits+falseFlags;
      const shapes = [];
      // A fixed scale of 4,000 flags keeps the two bars directly comparable.
      function row(y, name, count, color) {
        shapes.push(label(16, y, name, 'start'), label(344, y, count, 'end'),
          bar(16, y+10, 328, 15, '#352949'), bar(16, y+10, 328*count/4000, 15, color));
      }
      row(28, 'Scratched tiles flagged', hits, mint);
      row(92, 'Intact tiles flagged', falseFlags, gold);
      const posterior = total ? `${hits}/${total} ≈ ${pct(hits/total)}` : 'Undefined · no flags';
      return { height: 138, shapes, summary:
        `Scratched = ${prior}% · False alarm = ${alarm}% · ${hits} true flags + ${falseFlags} false flags · P(scratch | flag) = ${posterior}` };
    });

  explore('waitingTime', 'Does the clock remember?',
    'The curve shows the chance of still waiting after each minute. Keep the extra time fixed and move the elapsed time. Compare the two heights and their ratio.',
    [['Elapsed s', 0, 6, 3, .5], ['Extra t', 0, 4, 2, .5]], (s, t) => {
      const survival = time => Math.exp(-time/2);
      const X = time => 60 + 28*time, Y = p => 182 - 160*p;
      const shapes = [];
      for (const p of [0, .25, .5, .75, 1]) {
        shapes.push(bar(60, Y(p), 280, 1, '#463658'), label(49, Y(p)+5, 100*p+'%', 'end'));
      }
      for (let i = 0; i <= 10; i += 2) shapes.push(label(X(i), 206, i));
      const points = Array.from({ length: 101 }, (_, i) => `${X(i/10)},${Y(survival(i/10))}`);
      shapes.push(bar(X(s), 22, 28*t, 160, '#c49aff21'),
        `<polyline points="${points.join(' ')}" stroke="${violet}" stroke-width="3" fill="none"/>`);
      for (const [time, color, radius] of [[s, mint, 6], [s+t, gold, 4]]) {
        const x = X(time), y = Y(survival(time));
        shapes.push(`<path d="M60 ${y}H${x}V182" stroke="${color}" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
          <circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`);
      }
      return { height: 220, shapes, summary:
        `s = ${s} min · t = ${t} min · P(T > s) ≈ ${pct(survival(s))} · P(T > s + t) ≈ ${pct(survival(s+t))} · Conditional chance ≈ ${pct(survival(s+t)/survival(s))}` };
    });

  explore('diceSum', 'Trace a diagonal of outcomes',
    'Each row fixes the first die and each column fixes the second. Cells show their sum. Move the target from 2 to 12 and count how many pairs match.',
    [['Total', 2, 12, 9]], total => {
      const shapes = [], first = [];
      for (let x = 1; x <= 6; x++) {
        const top = 10 + 36*x;
        shapes.push(label(64, top+20, x), label(57+42*x, 30, x));
        for (let y = 1; y <= 6; y++) {
          const hit = x+y === total, left = 38 + 42*y;
          if (hit) first.push(x);
          shapes.push(bar(left, top, 38, 31, hit ? '#583986' : '#221a32'));
          if (hit) shapes.push(bar(left, top+29, 38, 3, mint));
          shapes.push(label(left+19, top+20, x+y));
        }
      }
      return { height: 273, shapes, summary:
        `Total = ${total} · First die ∈ {${first.join(', ')}} · P(X + Y = ${total}) = ${first.length}/36 ≈ ${pct(first.length/36)}` };
    });

  explore('coinAverage', 'Compare the exact tail with its bound',
    'Each bar gives the probability of a proportion of heads. The two shaded tails include ¼ and ¾. Increase the number of tosses and compare their combined mass with 4/n.',
    [['Tosses n', 4, 64, 8, 4]], n => {
      const X = p => 60 + 280*p, Y = p => 176 - 400*p;
      const shapes = [bar(60, 16, 70, 160, '#ffd08314'), bar(270, 16, 70, 160, '#ffd08314')];
      for (const p of [0, .1, .2, .3, .4]) {
        shapes.push(label(32, Y(p)+5, 100*p+'%', 'end'), bar(40, Y(p), 318, 1, '#463658'));
      }
      ['0', '¼', '½', '¾', '1'].forEach((tick, i) => shapes.push(label(X(i/4), 200, tick)));
      for (const x of [X(.25), X(.75)]) {
        shapes.push(`<path d="M${x} 16V176" stroke="${gold}" stroke-dasharray="3 4"/>`);
      }
      // Advance through the fair binomial masses using consecutive coefficient ratios.
      let mass = 2**(-n), tail = 0;
      const width = Math.min(24, 224/n);
      for (let k = 0; k <= n; k++) {
        const outside = k <= n/4 || k >= 3*n/4;
        if (outside) tail += mass;
        shapes.push(bar(X(k/n)-width/2, Y(mass), width, mass*400, outside ? gold : violet));
        mass *= (n-k)/(k+1);
      }
      return { height: 216, shapes, summary:
        `n = ${n} · Exact tail ≈ ${pct(tail)} · Chebyshev bound = ${pct(4/n)}` };
    });
})();
