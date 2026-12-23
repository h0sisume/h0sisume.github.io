// Every graph draws the same function and quantities used in the adjacent notes.
(() => {
  const violet = '#cf9aff', mint = '#77e3da', gold = '#ffcf8e';
  const square = x => x * x;
  const fmt = x => Number(x.toFixed(7));

  // Convert mathematical coordinates once, keeping text upright and lines uniform.
  function plot(ui, bounds, ticks, draw) {
    const [left, right, bottom, top] = bounds;
    const X = x => 36 + 384 * (x - left) / (right - left);
    const Y = y => 208 - 192 * (y - bottom) / (top - bottom);
    const id = ui.lab.closest('[data-demo]').dataset.demo + '-frame';
    const shapes = [];
    function line(x1, y1, x2, y2, color, dash = false) {
      shapes.push(`<path d="M${X(x1)} ${Y(y1)} L${X(x2)} ${Y(y2)}" stroke="${color}"
        stroke-width="2" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`);
    }
    function curve(f, color = violet) {
      const points = Array.from({ length: 193 }, (_, i) => {
        const x = left + (right - left) * i / 192;
        return X(x) + ',' + Y(f(x));
      });
      shapes.push(`<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>`);
    }
    function dot(x, y, color) {
      shapes.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${color}" stroke="#100b1b" stroke-width="2"/>`);
    }
    function band(x1, x2, y1, y2, color) {
      shapes.push(`<rect x="${X(x1)}" width="${X(x2)-X(x1)}" y="${Y(y2)}" height="${Y(y1)-Y(y2)}"
        fill="${color}" fill-opacity=".14" stroke="${color}" stroke-opacity=".7"/>`);
    }

    ui.lab.classList.add('plot');
    draw({ line, curve, dot, band });
    const grid = ticks[0].map(x => `<path d="M${X(x)} 16v192" stroke="${x === 0 ? '#8f809f' : '#352949'}"/>
      <text x="${X(x)}" y="230" text-anchor="middle">${x}</text>`);
    for (const y of ticks[1]) grid.push(`<path d="M36 ${Y(y)}h384" stroke="${y === 0 ? '#8f809f' : '#352949'}"/>
      <text x="28" y="${Y(y)+5}" text-anchor="end">${y}</text>`);
    ui.cells.innerHTML = `<svg aria-hidden="true" viewBox="0 0 442 242">
      <defs><clipPath id="${id}"><rect x="36" y="16" width="384" height="192"/></clipPath></defs>
      ${grid.join('')}<g clip-path="url(#${id})">${shapes.join('')}</g></svg>`;
  }

  function slider(ui, label, min, max, step, start, draw) {
    ui.controls.innerHTML = `<label>${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>
      <button type="button">Reset</button>`;
    const input = ui.controls.querySelector('input');
    input.oninput = () => draw(input.valueAsNumber);
    ui.controls.querySelector('button').onclick = () => {
      input.value = start;
      input.oninput();
    };
    input.oninput();
  }

  const tolerance = mountCourseDemo('tolerance', 'Choose the output tolerance',
    '<p>Near x = 2, the gold strip limits the inputs. Shrink the mint band around 4 and watch how much of the parabola stays inside both.</p>');
  if (tolerance) slider(tolerance, 'Tolerance ε', .25, 3, .25, 2, e => {
    const d = e / 5;
    plot(tolerance, [1, 3, 0, 9], [[1, 1.5, 2, 2.5, 3], [0, 2, 4, 6, 8]], ({ band, curve, dot }) => {
      band(1, 3, 4-e, 4+e, mint);
      band(2-d, 2+d, 0, 9, gold);
      curve(square);
      dot(2, 4, violet);
    });
    tolerance.output.textContent = `ε = ${e} · δ = ${fmt(d)}. For 0 < |x − 2| < δ, we get ${fmt(square(2-d))} < x² < ${fmt(square(2+d))}.`;
  });

  const secant = mountCourseDemo('secant', 'Move the second point',
    '<p>Slide h through zero on y = x². Compare the gold secant through (1, 1) and (1 + h, (1 + h)²) with the dashed mint tangent.</p>');
  if (secant) slider(secant, 'Step h', -1, 1, .05, .75, h => {
    plot(secant, [-.2, 2.2, -.6, 4.4], [[0, .5, 1, 1.5, 2], [0, 1, 2, 3, 4]], ({ curve, line, dot }) => {
      curve(square);
      line(0, -1, 2.2, 3.4, mint, true);
      if (h) line(0, -1-h, 2.2, 3.4+1.2*h, gold);
      dot(1, 1, mint);
      if (h) dot(1+h, square(1+h), gold);
    });
    secant.output.textContent = h
      ? `h = ${h} · Secant slope = ${fmt(2+h)} · Tangent slope = 2`
      : 'h = 0 · The quotient is undefined. Its limit is 2, the tangent slope.';
  });

  const newton = mountCourseDemo('newton', 'Follow the tangent to the next guess',
    '<p>Start at x₀ = 1 on y = x² − 2. Go from the mint point along the gold tangent to the horizontal axis. That intercept becomes the next input.</p>');
  if (newton) {
    newton.controls.innerHTML = '<button>Next</button><button>Back</button><button>Reset</button>';
    const [next, back, reset] = newton.controls.querySelectorAll('button');
    const guesses = [1];
    for (let i = 0; i < 4; i++) guesses.push((guesses[i] + 2 / guesses[i]) / 2);
    function show(n) {
      const x = guesses[n], y = x*x - 2, intercept = guesses[n+1];
      plot(newton, [.8, 1.8, -1.3, 1.3], [[.8, 1, 1.2, 1.4, 1.6, 1.8], [-1, 0, 1]], ({ line, dot, curve }) => {
        curve(t => t*t - 2);
        line(x, 0, x, y, mint, true);
        line(.8, y+2*x*(.8-x), 1.8, y+2*x*(1.8-x), gold);
        dot(x, y, mint);
        if (intercept) dot(intercept, 0, gold);
      });
      newton.output.textContent = `Step ${n} · x = ${x.toFixed(9)} · |f(x)| = ${Math.abs(y).toExponential(2)}. ` +
        (intercept ? `Next x = ${intercept.toFixed(9)}` : 'The first nine decimal places agree with √2.');
      next.disabled = !intercept;
      back.disabled = n === 0;
      next.onclick = () => show(n+1);
      back.onclick = () => show(n-1);
    }
    reset.onclick = () => show(0);
    show(0);
  }

  const cubic = mountCourseDemo('cubic', 'Read the slope and the bend',
    '<p>Trace x³ − 3x. Compare the gold tangent at the two turning points with the tangent at the inflection. Where is the curve falling but bending upward?</p>');
  if (cubic) slider(cubic, 'Input x', -2, 2, .1, -1, x => {
    const f = t => t*t*t - 3*t;
    const m = 3*x*x - 3;
    plot(cubic, [-2.2, 2.2, -3, 3], [[-2, -1, 0, 1, 2], [-2, 0, 2]], ({ curve, line, dot }) => {
      curve(f);
      line(x-1, f(x)-m, x+1, f(x)+m, gold);
      dot(x, f(x), mint);
    });
    const trend = m > 0 ? 'rising' : m < 0 ? 'falling' : x < 0 ? 'local maximum' : 'local minimum';
    const bend = x === 0 ? 'inflection' : x > 0 ? 'concave up' : 'concave down';
    cubic.output.textContent = `x = ${x} · f′ = ${fmt(m)} (${trend}) · f″ = ${fmt(6*x)} (${bend})`;
  });
})();
