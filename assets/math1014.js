// Graphs enhance the standalone worked examples in the Markdown.
(() => {
  const violet = '#d2a0ff', mint = '#76e4d4', gold = '#ffd393';
  const { PI, sin, cos } = Math;
  const fmt = x => Number(x.toFixed(6));

  function demo(id, title, hint, controls, draw) {
    const ui = mountCourseDemo(id, title, `<p>${hint}</p>`);
    if (!ui) return;
    ui.lab.classList.add('plot');
    ui.controls.innerHTML = controls + '<button type="button">Reset</button>';
    const inputs = [...ui.controls.querySelectorAll('input,select')];
    const initial = inputs.map(input => input.value);
    const render = () => draw(ui, ...inputs.map(input => Number(input.value)));
    ui.controls.oninput = render;
    ui.controls.querySelector('button').onclick = () => {
      inputs.forEach((input, i) => { input.value = initial[i]; });
      render();
    };
    render();
  }

  function range(label, min, max, step, start) {
    return `<label>${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`;
  }

  // Tick labels stay outside the clipping rectangle, even when a polynomial grows offscreen.
  function graph(ui, bounds, ticks) {
    const [left, right, low, high] = bounds;
    const X = x => 40 + 384 * (x - left) / (right - left);
    const Y = y => 210 - 192 * (y - low) / (high - low);
    const point = (x, y) => X(x).toFixed(2) + ',' + Y(y).toFixed(2);
    const clip = ui.lab.closest('[data-demo]').dataset.demo + '-clip';
    const grid = [];
    for (const tick of ticks[0]) {
      const [x, label] = Array.isArray(tick) ? tick : [tick, tick];
      grid.push(`<path d="M${X(x)} 18v192" stroke="${x === 0 ? '#9281a8' : '#352949'}"/>
        <text x="${X(x)}" y="234" text-anchor="middle">${label}</text>`);
    }
    for (const y of ticks[1]) {
      grid.push(`<path d="M40 ${Y(y)}h384" stroke="${y === 0 ? '#9281a8' : '#352949'}"/>
        <text x="32" y="${Y(y)+5}" text-anchor="end">${y}</text>`);
    }
    const shapes = [];
    function path(points, color, style = '') {
      shapes.push(`<path d="M${points.map(p => point(...p)).join(' ')}" stroke="${color}" ${style}/>`);
    }
    function trace(fn, start = left, end = right, count = 240) {
      return Array.from({ length: count + 1 }, (_, i) => fn(start + (end - start) * i / count));
    }
    function dot(x, y, color) {
      shapes.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${color}" stroke="#150b23" stroke-width="1.5"/>`);
    }
    function finish(readout) {
      ui.cells.innerHTML = `<svg viewBox="0 0 450 246" aria-hidden="true">
        <defs><clipPath id="${clip}"><rect x="34" y="12" width="396" height="204"/></clipPath></defs>
        ${grid.join('')}<g fill="none" stroke-width="2.8" stroke-linejoin="round" clip-path="url(#${clip})">${shapes.join('')}</g></svg>`;
      ui.output.textContent = readout;
    }
    return { path, trace, dot, finish };
  }

  demo('quadrature', 'Measure the area under the parabola',
    'The mint curve is y = x². Change the number of strips or the sampling rule and compare the shaded area with 1/3.',
    `<select aria-label="Integration rule"><option value="0">Midpoint</option>
      <option value="1">Trapezoid</option><option value="2">Simpson</option></select>` +
      range('Strips', 2, 20, 2, 4), (ui, rule, n) => {
      const { path, trace, dot, finish } = graph(ui, [0, 1, 0, 1], [[0, .25, .5, .75, 1], [0, .5, 1]]);
      const square = x => x*x;
      const width = (rule === 2 ? 2 : 1) / n;
      let area = 0;
      for (let i = 0; i < n; i += rule === 2 ? 2 : 1) {
        const a = i/n, b = a+width, mid = (a+b)/2;
        const l = square(a), m = square(mid), r = square(b);
        const top = rule === 0 ? [[a, m], [b, m]] : rule === 1 ? [[a, l], [b, r]]
          : trace(x => [x, square(x)], a, b, 40);
        area += width * [m, (l+r)/2, (l+4*m+r)/6][rule];
        path([[a, 0], ...top, [b, 0], [a, 0]], violet, 'fill="#a065ff" fill-opacity=".26" stroke-width="1.5"');
      }
      path(trace(x => [x, square(x)]), mint);
      for (let i = rule === 0 ? .5 : 0; i <= n; i++) dot(i/n, square(i/n), gold);
      finish(`n = ${n} · Area ≈ ${area.toFixed(6)} · Absolute error = ${fmt(Math.abs(area-1/3))}`);
    });

  demo('limacon', 'Follow the signed radius',
    'Move the angle along r = 1 + a cos θ. The dashed ray points in the chosen direction. When r turns negative, the gold point moves behind the origin.',
    range('Shape a', 0, 2, .1, 1.6) + range('Angle θ', 0, 360, 5, 180), (ui, a, degrees) => {
      // Equal units on both axes preserve the geometry of the polar curve.
      const { path, trace, dot, finish } = graph(ui, [-2.6, 4.6, -1.8, 1.8], [[-2,-1,0,1,2,3,4], [-1,0,1]]);
      const angle = degrees * PI / 180;
      const radius = t => 1 + a*cos(t);
      const polar = (t, r = radius(t)) => [r*cos(t), r*sin(t)];
      path(trace(t => polar(t), 0, 2*PI, 360), violet);
      path([[0,0], polar(angle, 2.6)], mint, 'stroke-dasharray="5 5"');
      const [x, y] = polar(angle);
      path([[0,0], [x,y]], gold);
      dot(0, 0, mint);
      dot(x, y, gold);
      const shape = a === 0 ? 'circle' : a < 1 ? 'positive radius' : a === 1 ? 'cardioid' : 'inner loop';
      finish(`a = ${a} · ${shape} · θ = ${degrees}° · r = ${fmt(radius(angle))} · (x, y) = (${fmt(x)}, ${fmt(y)})`);
    });

  const angles = [[-PI, '−π'], [-PI/2, '−π/2'], 0, [PI/2, 'π/2'], [PI, 'π']];

  demo('sine', 'Match sine near the origin',
    'The violet polynomial follows the dashed mint sine curve near zero. Move the gold marker away from zero, then raise the degree to reduce the error.',
    range('Degree', 1, 13, 2, 3) + range('Input x', -3, 3, .1, 2.5), (ui, degree, x) => {
      const { path, trace, dot, finish } = graph(ui, [-PI, PI, -1.6, 1.6], [angles, [-1,0,1]]);
      function polynomial(t) {
        let term = t, sum = t;
        for (let k = 3; k <= degree; k += 2) {
          term *= -t*t / (k*(k-1));
          sum += term;
        }
        return sum;
      }
      path(trace(t => [t, polynomial(t)]), violet);
      path(trace(t => [t, sin(t)]), mint, 'stroke-dasharray="6 5"');
      path([[x, sin(x)], [x, polynomial(x)]], gold);
      dot(x, sin(x), gold);
      dot(x, polynomial(x), violet);
      finish(`Degree ${degree} · x = ${x} · P(x) ≈ ${fmt(polynomial(x))} · Absolute error = ${Math.abs(sin(x)-polynomial(x)).toExponential(2)}`);
    });

  demo('harmonics', 'Add the odd harmonics',
    'The dashed mint lines show the two levels of the square wave. Follow the violet sum near a jump and at the center of the upper plateau.',
    range('Sine terms', 1, 32, 1, 3), (ui, m) => {
      const { path, trace, dot, finish } = graph(ui, [-PI, PI, -.25, 1.25], [angles, [0,.5,1]]);
      function partial(x) {
        let sum = .5;
        for (let k = 1; k < 2*m; k += 2) sum += 2*sin(k*x)/(k*PI);
        return sum;
      }
      path([[-PI,0],[0,0]], mint, 'stroke-dasharray="6 5"');
      path([[0,1],[PI,1]], mint, 'stroke-dasharray="6 5"');
      path(trace(x => [x, partial(x)], -PI, PI, 1024), violet);
      for (const x of [-PI,0,PI]) dot(x, .5, mint);
      dot(PI/2, partial(PI/2), gold);
      finish(`m = ${m} · Highest frequency = ${2*m-1} · At 0 → 0.5 · At π/2 ≈ ${fmt(partial(PI/2))}`);
    });
})();
