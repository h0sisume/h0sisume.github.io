(() => {
  const violet = '#d2a6ff', mint = '#74e4d0', gold = '#ffd083';
  const fmt = n => Number(n.toFixed(4));
  const pair = ([x, y]) => `(${fmt(x)}, ${fmt(y)})`;

  // Keep vector diagrams at equal scale on both axes. The regression plot has separate units.
  function plane(ui, [xmin, xmax, ymin, ymax], dx, dy = dx) {
    const w = (xmax - xmin) * dx, h = (ymax - ymin) * dy;
    const X = x => 36 + (x - xmin) * dx;
    const Y = y => 16 + (ymax - y) * dy;
    const point = ([x, y]) => `${X(x)},${Y(y)}`;
    const clip = ui.lab.closest('[data-demo]').dataset.demo + '-frame';
    const grid = [], shapes = [];
    for (let x = xmin; x <= xmax; x++) {
      grid.push(`<path d="M${X(x)} 16v${h}" stroke="${x ? '#392e49' : '#9282a8'}"/>
        <text x="${X(x)}" y="${h+40}" text-anchor="middle">${x}</text>`);
    }
    for (let y = ymin; y <= ymax; y++) {
      grid.push(`<path d="M36 ${Y(y)}h${w}" stroke="${y ? '#392e49' : '#9282a8'}"/>`);
      if (dy > 22 || y % 2 === 0) grid.push(`<text x="26" y="${Y(y)+5}" text-anchor="end">${y}</text>`);
    }
    function path(points, color, dashed = false, fill = 'none') {
      shapes.push(`<polyline points="${points.map(point).join(' ')}" fill="${fill}" fill-opacity=".14"
        stroke="${color}" stroke-width="2.5" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`);
    }
    function dot(p, color) {
      shapes.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${color}" stroke="#100b1b" stroke-width="2"/>`);
    }
    function arrow([x, y], color, dashed = false) {
      if (!x && !y) return dot([0, 0], color);
      const end = [x, y], len = Math.hypot(x, y);
      const wing = s => [x - (.29*x + s*.15*y)/len, y - (.29*y - s*.15*x)/len];
      path([[0, 0], end], color, dashed);
      path([wing(-1), end, wing(1)], color);
    }
    function finish() {
      ui.cells.innerHTML = `<svg aria-hidden="true" viewBox="0 0 ${w+54} ${h+50}">
        <defs><clipPath id="${clip}"><rect x="30" y="10" width="${w+12}" height="${h+12}"/></clipPath></defs>
        ${grid.join('')}<g clip-path="url(#${clip})">${shapes.join('')}</g></svg>`;
    }
    return { path, arrow, dot, finish };
  }

  mountSliderPlot('rankCases', 'Find the missing pivot',
    'The solid line is x + y = 3. Move the dashed line 2x + ay = b. Set a to 2, then vary b to turn a contradiction into a free variable.',
    [['Coefficient a', 1, 4, 3], ['Target b', 4, 8, 7]], (ui, a, b) => {
      const graph = plane(ui, [-3, 8, -3, 5], 28);
      graph.path([[-2, 5], [6, -3]], violet);
      graph.path([[(b-5*a)/2, 5], [(b+3*a)/2, -3]], mint, true);
      let result;
      if (a === 2) {
        result = b === 6 ? 'Infinitely many solutions · (3 − t, t)' : 'No solution · parallel lines';
      } else {
        const y = (b-6)/(a-2), p = [3-y, y];
        graph.dot(p, gold);
        result = `Unique solution · ${pair(p)}`;
      }
      graph.finish();
      return `a = ${a}, b = ${b} · (${a-2})y = ${b-6} · ${result}`;
    });

  mountSliderPlot('lineFit', 'Minimise the squared error',
    'Fit c + mt to the three dots. The dashed segments show the residuals. Find the line for which their sum and time-weighted sum are both zero.',
    [['Intercept c', 0, 4, 2, .25], ['Slope m', -1, 2, .5, .25]], (ui, c, m) => {
      const graph = plane(ui, [-1, 3, -2, 8], 78, 21);
      graph.path([[-1, c-m], [3, c+3*m]], violet);
      let sum = 0, weighted = 0, error = 0;
      [1, 5, 3].forEach((value, t) => {
        const fit = c+m*t, residual = value-fit;
        graph.path([[t, value], [t, fit]], gold, true);
        graph.dot([t, fit], violet);
        graph.dot([t, value], mint);
        sum += residual;
        weighted += t*residual;
        error += residual*residual;
      });
      graph.finish();
      return `c = ${c}, m = ${m} · Σr = ${sum} · Σtr = ${weighted} · Squared error = ${error}` +
        (!sum && !weighted ? ' (minimum)' : '');
    });

  mountSliderPlot('signedArea', 'Flip the unit square',
    'Keep the solid arrow u = (2, 1) fixed. Change the dashed arrow v = (k, h). Can you make the shaded parallelogram collapse to a line?',
    [['Horizontal k', -2, 2, 2, .5], ['Vertical h', -2, 2, 2, .5]], (ui, k, h) => {
      const graph = plane(ui, [-3, 5, -3, 4], 36);
      const u = [2, 1], v = [k, h], det = 2*h-k;
      graph.path([[0, 0], u, [k+2, h+1], v, [0, 0]], '#8667b0', false, violet);
      graph.arrow(u, violet);
      graph.arrow(v, mint, true);
      graph.finish();
      const turn = det > 0 ? 'Counterclockwise' : det < 0 ? 'Clockwise' : 'Collapsed to a segment';
      return `v = ${pair(v)} · det = ${det} · Area = ${Math.abs(det)} · ${turn}`;
    });

  mountSliderPlot('eigenDirection', 'Align the two arrows',
    'Rotate the dashed unit vector v. The solid arrow shows Av for the matrix above. Find a direction that grows threefold, then one that reverses.',
    [['Angle θ', 0, 180, 20, 5]], (ui, angle) => {
      const graph = plane(ui, [-4, 4, -3, 3], 38);
      const rad = angle*Math.PI/180, x = Math.cos(rad), y = Math.sin(rad);
      const v = [x, y], image = [x+2*y, 2*x+y];
      const circle = Array.from({ length: 97 }, (_, i) => [Math.cos(i*Math.PI/48), Math.sin(i*Math.PI/48)]);
      graph.path(circle, '#77658f', true);
      graph.path([[0, 0], v, [x+image[0], y+image[1]], image, [0, 0]], '#675884', false, violet);
      graph.arrow(image, violet);
      graph.arrow(v, mint, true);
      graph.finish();
      const area = fmt(2*(x*x-y*y));
      const alignment = area === 0 ? `Eigenvector · λ = ${fmt(x*image[0]+y*image[1])}` : 'Different lines';
      return `θ = ${angle}° · v = ${pair(v)} · Av = ${pair(image)} · det = ${area} · ${alignment}`;
    });
})();
