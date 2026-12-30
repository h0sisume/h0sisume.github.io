(() => {
  const lilac = '#c7a2ff', mint = '#74e4d0', amber = '#ffd083', grid = '#796990';
  const fmt = x => Number(x.toFixed(4));
  const line = (d, color = grid, width = 1.5, dash = '') =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`;
  const dot = (x, y, color = mint, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const label = (x, y, value, align = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${align}">${value}</text>`;
  const curve = (point, color = lilac) =>
    line('M' + Array.from({ length: 121 }, (_, i) => point(i / 120).map(fmt).join(' ')).join('L'), color, 3);
  function plot(ui, marks) {
    ui.cells.innerHTML = `<svg viewBox="0 0 400 240" aria-hidden="true">${marks}</svg>`;
  }

  mountSliderPlot('sequenceTail', 'Which term starts the safe tail?',
    'The shaded band is open. The dashed divider follows the last term on or outside its edges.',
    [['Tolerance ε', 0.1, 0.75, 0.25, 0.05]], (ui, epsilon) => {
      // Compare integer hundredths so an exact boundary stays outside the band.
      const last = Math.floor(300 / Math.round(epsilon * 100));
      const X = n => 38 + 9 * (n - 3);
      const h = 88 * epsilon;
      let marks = `<rect x="30" y="${110 - h}" width="354" height="${2 * h}" fill="#38275b"/>` +
        line('M30 110H384') + label(15, 116, '2') +
        line(`M30 ${110 - h}h354M30 ${110 + h}h354`, lilac) +
        line(`M${X(last + 0.5)} 12V207`, amber, 2, '5 5');
      for (let n = 3; n <= 41; n++) {
        marks += dot(X(n), 110 - 264 * (-1) ** n / n, n <= last ? amber : mint, 3.6);
        if ([3, 10, 20, 30, 40].includes(n)) marks += label(X(n), 226, n);
      }
      plot(ui, marks);
      return `ε = ${epsilon} · Last outside or on the edge: n = ${last} · All n ≥ ${last + 1} have error below ${epsilon}.`;
    });

  mountSliderPlot('darbouxGap', 'Close the gap between two sums',
    'Solid rectangles give the lower sum for x². The striped caps are the extra area in the upper sum.',
    [['Cells', 1, 24, 4, 1]], (ui, n) => {
      const w = 330 / n;
      let marks = `<defs><pattern id="cap-stripes" width="8" height="8" patternUnits="userSpaceOnUse">
        <path d="M0 8L8 0" stroke="${amber}" stroke-width="3"/></pattern></defs>`;
      for (let i = 0; i < n; i++) {
        const x = 40 + i * w;
        const low = 180 * (i / n) ** 2, high = 180 * ((i + 1) / n) ** 2;
        marks += `<rect x="${x}" y="${200 - low}" width="${w}" height="${low}" fill="#7147b5" stroke="#100b1b"/>
          <rect x="${x}" y="${200 - high}" width="${w}" height="${high - low}" fill="url(#cap-stripes)" stroke="${amber}"/>`;
      }
      plot(ui, marks + line('M40 20V200H370') + curve(x => [40 + 330 * x, 200 - 180 * x * x], mint) +
        label(20, 28, 1) + label(40, 225, 0) + label(370, 225, 1));
      const lower = (n - 1) * (2 * n - 1) / (6 * n * n);
      return `n = ${n} · Lower = ${fmt(lower)} · Upper = ${fmt(lower + 1 / n)} · Gap = ${fmt(1 / n)}`;
    });

  mountSliderPlot('uniformPowers', 'Move the edge of the interval',
    'The curve is xⁿ on [0, 1]. Shading marks [0, r]. At r = 1 the highlighted input moves with n to keep its error at one half.',
    [['Power n', 1, 32, 4, 1], ['Endpoint r', 0.5, 1, 1, 0.05]], (ui, n, r) => {
      const X = x => 54 + 320 * x, Y = y => 200 - 180 * y;
      const witness = r === 1 ? 0.5 ** (1 / n) : r;
      const height = witness ** n;
      plot(ui, `<rect x="54" y="20" width="${320 * r}" height="180" fill="#271c40"/>` +
        line('M54 20V200H374') + line(`M54 ${Y(height)}H${X(witness)}V200`, amber, 2, '5 4') +
        curve(x => [X(x), Y(x ** n)]) + dot(X(witness), Y(height), amber) +
        label(30, 26, 1) + label(28, 116, '0.5') + label(54, 225, 0) + label(374, 225, 1));
      return `n = ${n} · r = ${r} · ` + (r === 1
        ? `At x ≈ ${fmt(witness)}, error = 0.5 · Supremum error = 1 (unattained)`
        : `Maximum error = ${r ** n < 0.0001 ? (r ** n).toExponential(2) : fmt(r ** n)} at x = ${r}`);
    });

  mountSliderPlot('limitPaths', 'Approach the origin on two paths',
    'Decrease x towards zero. Compare the straight line y = x with the parabola y = cx². Both marked inputs share the same x.',
    [['Input x', 0.01, 1, 0.5, 0.01], ['Bend c', -2, 2, 1, 0.25]], (ui, x, c) => {
      const X = t => 42 + 322 * t, Y = y => 118 - 49 * y;
      plot(ui, line('M42 14V222M30 118H380') + line(`M${X(x)} 15V222`, grid, 1.5, '4 5') +
        line('M42 118L364 69', mint, 3) + curve(t => [X(t), Y(c * t * t)]) +
        label(19, 27, '2') + label(19, 222, '−2') + label(20, 124, '0') + label(378, 140, '1') +
        dot(X(x), Y(x), mint, 7) + dot(X(x), Y(c * x * x), lilac, 5));
      return `x = ${x} · c = ${c} · On the line: ${fmt(x / (x * x + 1))} → 0 · On the parabola: ${fmt(c / (1 + c * c))} for every x ≠ 0`;
    });

  mountSliderPlot('tangentTest', 'When does the extremum change?',
    'Follow the right semicircle by angle θ. The curve shows f(cos θ, sin θ) − 1. Compare the centre with its immediate neighbours.',
    [['Coefficient c', 0, 1.5, 0, 0.125]], (ui, c) => {
      const delta = t => Math.cos(t) + c * Math.sin(t) ** 2 - 1;
      const result = c < 0.5 ? 'Strict local maximum' : c > 0.5 ? 'Strict local minimum'
        : 'Quadratic test inconclusive · The fourth-order term gives a strict maximum';
      plot(ui, line('M200 16V200M38 92H362') + label(19, 98, 0) +
        label(38, 225, '−π/2') + label(200, 225, '0') + label(362, 225, 'π/2') +
        curve(t => [38 + 324 * t, 92 - 104 * delta(Math.PI * (t - 0.5))]) + dot(200, 92, mint));
      return `c = ${c} · Tangent second derivative = ${2 * c - 1} · ${result}`;
    });
})();
