(() => {
  const lilac = '#c7a2ff', mint = '#74e4d0', amber = '#ffd083', grid = '#796990';
  const fmt = x => Number(x.toFixed(4));
  const line = (d, color = grid, width = 1.5, dash = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`;
  const dot = (x, y, color, radius = 4) =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`;
  const label = (x, y, value, align = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${align}">${value}</text>`;
  const rect = (x, y, width, height, color) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"/>`;
  function plot(ui, marks) {
    ui.cells.innerHTML = `<svg viewBox="0 0 400 240" aria-hidden="true">${marks}</svg>`;
  }

  mountSliderPlot('cantorLevels', 'Where does the rise go?',
    'Each step removes the middle third of every remaining interval. The bars mark the survivors. Only the segments above those bars rise.',
    [['Stage n', 0, 5, 2]], (ui, n) => {
      let pieces = [[38, 324]];
      for (let i = 0; i < n; i++) {
        pieces = pieces.flatMap(([x, w]) => [[x, w / 3], [x + 2 * w / 3, w / 3]]);
      }
      const rise = 160 / pieces.length;
      let path = 'M38 180', bars = '';
      for (const [x, w] of pieces) {
        path += `H${x}l${w} -${rise}`;
        bars += rect(x, 191, w, 10, mint);
      }
      plot(ui, line('M38 20V180H362') + line('M38 20H362', grid, 1, '5 5') +
        bars + line(path, lilac, 3) + label(18, 26, 1) + label(38, 225, 0) + label(362, 225, 1));
      return `Stage ${n} · Pieces = ${pieces.length} · Length = ${pieces.length}/${3 ** n} ≈ ${fmt((2 / 3) ** n)} · Slope on each piece = ${fmt(1.5 ** n)} · Total rise = 1`;
    });

  mountSliderPlot('simpleTent', 'Build a simple function from below',
    'Double the number of bands with each step. A bar spans all inputs that reach its top edge. The peak alone reaches height one.',
    [['Level n', 0, 4, 2]], (ui, n) => {
      const k = 2 ** n;
      let marks = line('M38 20V200H362') + line('M38 20H200', grid, 1, '4 4');
      for (let j = 1; j < k; j++) {
        marks += rect(38 + 162 * j / k, 200 - 180 * j / k, 324 * (1 - j / k), 180 / k - 1,
          j % 2 ? '#9564df' : lilac);
      }
      plot(ui, marks + line('M38 200L200 20L362 200', mint, 3) + dot(200, 20, amber, 5) +
        label(18, 26, 1) + label(38, 225, 0) + label(200, 225, '0.5') + label(362, 225, 1));
      return `n = ${n} · Bands = ${k} · Lower area = ${(k - 1) / (2 * k)} · Missing area = ${1 / (2 * k)} · Tent area = 0.5`;
    });

  mountSliderPlot('shrinkingSpike', 'Can the area survive a shrinking base?',
    'The spike has width 1/n and height nᵅ. Both axes stay fixed. The lower bar shows the integral as a fraction of one.',
    [['Index n', 1, 16, 4], ['Exponent α', 0, 1, 1, 0.25]], (ui, n, alpha) => {
      const height = n ** alpha, area = height / n;
      const w = 320 / n, h = 8 * height;
      plot(ui, line('M48 16V144H368') + line('M48 16H368M48 80H368', grid, 1, '5 5') +
        rect(48, 144 - h, w, h, '#8954dd') + line(`M48 ${144 - h}h${w}`, lilac, 3) +
        label(26, 22, 16) + label(26, 86, 8) + label(48, 166, 0) + label(368, 166, 1) +
        label(48, 198, 'Integral', 'start') + label(368, 198, fmt(area), 'end') +
        rect(48, 208, 320, 12, '#38275b') + rect(48, 208, 320 * area, 12, mint));
      return `n = ${n} · α = ${alpha} · Width = 1/${n} · Height ≈ ${fmt(height)} · Integral ≈ ${fmt(area)} · ` +
        (alpha === 1 ? 'Area stays at one' : 'Area tends to zero');
    });

  mountSliderPlot('sectionLengths', 'Compare two sections of the same region',
    'The diagonal is y = x and the curved edge is y = x². The vertical segment uses x = t. The horizontal one uses y = t.',
    [['Position t', 0, 1, 0.25, 0.01]], (ui, t) => {
      const X = x => 104 + 186 * x, Y = y => 206 - 186 * y;
      // A quadratic Bézier with x linear in its parameter traces y = x² exactly.
      const shape = 'M104 206Q197 206 290 20Z';
      const x = X(t), y = Y(t), bottom = Y(t * t), right = X(Math.sqrt(t));
      plot(ui, `<path d="${shape}" fill="#4c2f80" stroke="${lilac}" stroke-width="2"/>` +
        line('M104 20V206H290') + line(`M104 ${y}H${x}V206`, grid, 1.5, '4 4') +
        line(`M${x} ${y}V${bottom}`, mint, 4) + line(`M${x} ${y}H${right}`, amber, 4) +
        dot(x, bottom, mint) + dot(right, y, amber) + dot(x, y, '#fff') +
        label(85, 26, 1) + label(86, 222, 0) + label(290, 228, 1) +
        label(138, 92, 'y = x') + label(325, 128, 'y = x²'));
      return `t = ${t} · Vertical = ${fmt(t - t * t)} · Horizontal = ${fmt(Math.sqrt(t) - t)} · Both integrate to 1/6`;
    });

  mountSliderPlot('jumpAverage', 'Shrink a window around a jump',
    'The step includes zero. The shaded interval has centre a and radius r. The dashed line marks the average, and the dot marks the value at the centre.',
    [['Centre a', -0.5, 0.5, 0.25, 0.05], ['Radius r', 0.05, 0.5, 0.5, 0.05]], (ui, a, r) => {
      const X = x => 208 + 164 * x, Y = y => 182 - 146 * y;
      const value = a >= 0 ? 1 : 0;
      const average = Math.max(0, Math.min(1, (a + r) / (2 * r)));
      const left = X(a - r), right = X(a + r);
      plot(ui, rect(left, 16, right - left, 185, '#38275b') +
        line('M44 182H372M208 16V201') + line('M44 182H208M208 36H372', lilac, 4) +
        line(`M${X(a)} 16V201`, mint, 1.5) + line(`M${left} ${Y(average)}H${right}`, amber, 3, '6 4') +
        dot(208, 36, lilac) + dot(208, 182, lilac, 5) + dot(208, 182, '#100b1b', 3) +
        dot(X(a), Y(value), mint, 6) + label(22, 42, 1) + label(22, 188, 0) +
        label(44, 225, '−1') + label(208, 225, 0) + label(372, 225, 1));
      return `a = ${a} · r = ${r} · f(a) = ${value} · Average = ${fmt(average)} · Mean absolute error = ${fmt(Math.abs(value - average))}`;
    });
})();
