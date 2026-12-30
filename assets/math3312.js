(() => {
  const violet = '#c7a2ff', mint = '#74e4d0', gold = '#ffd083', grid = '#776593';
  const num = x => Number(x.toPrecision(6));
  const dot = (x, y, color, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const label = (x, y, text, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  const path = (d, color = grid, width = 1.5, dash = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`;
  const line = (points, color, dash) => path('M' + points.map(p => p.join(' ')).join('L'), color, 3, dash);
  const plot = (ui, marks) => {
    ui.cells.innerHTML = `<svg viewBox="0 0 400 240" aria-hidden="true">${marks}</svg>`;
  };

  mountSliderPlot('rootBracket', 'Halve the search interval',
    'Each row marks one midpoint of x² − 2. The vertical guide is √2. Compare the distance to the guide with half the length of the bar.',
    [['Step n', 1, 10, 3]], (ui, n) => {
      const X = x => 42 + 330 * (x - 1);
      let a = 1, b = 2, p;
      let marks = label(42, 20, 1) + label(372, 20, 2) + label(X(Math.SQRT2), 20, '√2') +
        path(`M${X(Math.SQRT2)} 26V232`, mint, 2, '4 4');
      for (let k = 1; k <= n; k++) {
        p = (a + b) / 2;
        const y = 39 + 180 * (k - 1) / Math.max(3, n - 1);
        marks += label(19, y + 5, k) + path(`M${X(a)} ${y}H${X(b)}`, violet, 6) + dot(X(p), y, gold, 5);
        if (k < n) {
          if (p * p < 2) a = p;
          else b = p;
        }
      }
      plot(ui, marks);
      return `Step ${n} · [${a}, ${b}] · Midpoint = ${p} · Error ≈ ${num(Math.abs(p - Math.SQRT2))} · Bound = ${(b - a) / 2}`;
    });

  mountSliderPlot('rungeNodes', 'Compare the interpolants',
    'Zoom in on the right half of the interval. The solid curve is the global polynomial, the broken line joins neighbours and the dotted curve is the function.',
    [['Degree n', 4, 12, 10, 2]], (ui, n) => {
      const f = x => 1 / (1 + 25 * x * x);
      const nodes = Array.from({ length: n + 1 }, (_, i) => 2 * i / n - 1);
      const global = x => nodes.reduce((s, t) => s + f(t) * nodes.reduce((w, u) =>
        t === u ? w : w * (x - u) / (t - u), 1), 0);
      const local = x => {
        const j = Math.min(n - 1, Math.floor((x + 1) * n / 2));
        const a = nodes[j], b = nodes[j + 1];
        return ((b - x) * f(a) + (x - a) * f(b)) / (b - a);
      };
      const xs = Array.from({ length: 201 }, (_, i) => i / 200);
      const values = xs.map(global);
      const lo = Math.floor(Math.min(0, ...values)), hi = Math.ceil(Math.max(1, ...values));
      const X = x => 45 + x * 330, Y = y => 205 - 175 * (y - lo) / (hi - lo);
      const visible = nodes.filter(t => t >= 0);
      plot(ui, path(`M45 30V205M45 ${Y(0)}H375M342 30V205`) + label(26, 35, hi) + label(26, 209, lo) +
        label(45, 228, 0) + label(335, 228, 0.9) + label(375, 228, 1) +
        line(xs.map((x, i) => [X(x), Y(values[i])]), violet) +
        line(visible.map(x => [X(x), Y(f(x))]), gold, '8 5') +
        line(xs.map(x => [X(x), Y(f(x))]), mint, '2 3') +
        visible.map(x => dot(X(x), Y(f(x)), gold)).join('') + dot(X(0.9), Y(global(0.9)), violet, 6));
      return `${n + 1} nodes · At x = 0.9 · True = ${f(0.9).toFixed(4)} · Global = ${global(0.9).toFixed(4)} · Linear = ${local(0.9).toFixed(4)}`;
    });

  mountSliderPlot('stepError', 'Find the useful step size',
    'Differentiate exp(x) at zero. Lower means smaller absolute error. Solid is centred, dashed is forward. The bottom line includes errors below 10⁻¹⁶.',
    [['Exponent k', 1, 18, 2]], (ui, k) => {
      const X = i => 70 + (i - 1) * 17.5;
      const Y = err => 28 - 11 * Math.log10(Math.max(1e-16, err));
      const errors = Array.from({ length: 18 }, (_, i) => {
        const h = 10 ** (-i - 1);
        return [Math.abs((Math.exp(h) - 1) / h - 1), Math.abs((Math.exp(h) - Math.exp(-h)) / (2 * h) - 1)];
      });
      let marks = label(X(1), 228, 1) + label(213, 228, 'k') + label(X(18), 228, 18);
      for (const [y, text] of [[28, '1'], [116, '1e−8'], [204, '1e−16']]) {
        marks += path(`M70 ${y}H367.5`) + label(65, y + 5, text, 'end');
      }
      marks += path(`M${X(k)} 19V211`);
      [gold, mint].forEach((color, j) => {
        marks += line(errors.map((pair, i) => [X(i + 1), Y(pair[j])]), color, j ? '' : '6 4') +
          dot(X(k), Y(errors[k - 1][j]), color, j ? 4 : 7);
      });
      plot(ui, marks);
      const [forward, centred] = errors[k - 1];
      return `h = 10^−${k} · Forward error = ${num(forward)} · Centred error = ${num(centred)}`;
    });

  mountSliderPlot('eulerMode', 'Follow a decaying mode',
    'Compare six steps for y′ = −10y. Solid is forward Euler, dashed is the exact solution at the grid points. The vertical scale follows the largest value.',
    [['Step h', 0.05, 0.3, 0.25, 0.01]], (ui, h) => {
      const z = -10 * h, r = 1 + z;
      const limit = Math.max(1, r ** 6);
      const Y = y => 116 - 86 * y / limit;
      const series = factor => Array.from({ length: 7 }, (_, i) => [50 + 53 * i, Y(factor ** i)]);
      const values = series(r);
      plot(ui, path('M50 30V202M50 116H368') + label(44, 35, num(limit).toFixed(1), 'end') +
        label(36, 121, 0) + label(50, 228, 0) + label(209, 228, 'step') + label(368, 228, 6) +
        line(values, violet) + values.map(([x, y]) => dot(x, y, violet)).join('') +
        line(series(Math.exp(z)), mint, '6 4'));
      const behaviour = Math.abs(r) < 1 ? 'decays' : Math.abs(r) === 1 ? 'no decay' : 'grows';
      return `h = ${h} · Forward = ${num(r)} (${behaviour}) · Backward = ${num(1 / (1 - z))} · Trapezoidal = ${num((2 + z) / (2 - z))} · Exact ≈ ${num(Math.exp(z))}`;
    });

  mountSliderPlot('weakAxis', 'Hide an error in the residual',
    'Shrink the second diagonal entry of A to 10 to the power −k. The estimate stays at (1, 1). Each block of horizontal distance is one power of ten.',
    [['Exponent k', 0, 8, 4]], (ui, k) => {
      let marks = '';
      for (let j = 0; j <= 8; j++) {
        const x = 44 + 39 * j;
        marks += path(`M${x} 48V187`);
        if (j % 2 === 0) marks += label(x, 214, j ? '1e−' + j : '1');
      }
      for (const [name, y, exponent, color] of [['Forward error', 75, 0, gold], ['Residual', 158, k, mint]]) {
        const x = 44 + 39 * (8 - exponent);
        marks += label(44, y - 23, name, 'start') + path(`M44 ${y}H${x}`, color, 7) + dot(x, y, color, 7);
      }
      plot(ui, marks);
      return `κ₂ = ${10 ** k} · Residual = ${num(10 ** -k)} · Forward error = 1 · Bound = 1`;
    });

  mountSliderPlot('powerGap', 'Watch the dominant direction emerge',
    'The dashed ray is the start. The solid unit vector follows k products by diag(1, s). A negative ratio flips its second component on odd steps.',
    [['Ratio s', -1, 1, 0.5, 0.01], ['Steps k', 0, 100, 10]], (ui, s, k) => {
      const t = s ** k, norm = Math.hypot(1, t);
      const x = 130 + 130 / norm, y = 120 - 130 * t / norm;
      plot(ui, path('M48 120H337M130 14V226M222 28A130 130 0 0 1 222 212') +
        path('M130 120L222 28', gold, 2, '6 4') + path(`M${x} 120V${y}`, mint, 2, '3 3') +
        path(`M130 120L${x} ${y}`, violet, 5) + dot(x, y, violet, 7) + dot(130, 120, gold) +
        label(349, 126, 'x') + label(111, 28, 'y'));
      return `s = ${s} · k = ${k} · Ratio = ${num(t)} · Angle to first axis = ${num(Math.atan(Math.abs(t)) * 180 / Math.PI)}°`;
    });
})();
