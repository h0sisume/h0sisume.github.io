(() => {
  const { sin, cos, PI, sqrt } = Math;
  const violet = '#c7a2ff', mint = '#74e4d0', gold = '#ffd083', grid = '#796897';
  const rad = deg => deg * PI / 180;
  const num = n => Number(n.toFixed(4));
  const dot = ([x, y], color, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const oval = (x, y, a, b, color = grid, dash = '') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="${dash}"/>`;
  const label = (x, y, text) => `<text x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
  const line = (points, color = grid, dash = '', fill = 'none') =>
    `<path d="M${points.map(p => p.join(' ')).join('L')}" fill="${fill}" stroke="${color}" stroke-width="${color === grid ? 1.5 : 3}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`;
  const sample = (fn, steps = 60) => Array.from({ length: steps + 1 }, (_, i) => fn(i / steps));
  const plot = (ui, marks) => {
    ui.cells.innerHTML = `<svg viewBox="0 0 400 240" aria-hidden="true">${marks}</svg>`;
  };

  mountSliderPlot('ellipseContact', 'Match the bend of an ellipse',
    'The dashed circle shares the tangent and curvature at the moving point. Its radius joins the two dots. The view scales to fit both curves.',
    [['Parameter t (°)', 0, 180, 30]], (ui, deg) => {
      const c = cos(rad(deg)), s = sin(rad(deg));
      const r = (1 + 3 * s * s) ** 1.5 / 2;
      // The ellipse centre of curvature is the point plus the inward unit normal times r.
      const x = 1.5 * c ** 3, y = -3 * s ** 3;
      const left = Math.min(-2, x - r), right = Math.max(2, x + r);
      const bottom = Math.min(-1, y - r), top = Math.max(1, y + r);
      const scale = Math.min(360 / (right - left), 210 / (top - bottom));
      const X = u => 200 + scale * (u - (left + right) / 2);
      const Y = v => 120 - scale * (v - (top + bottom) / 2);
      const centre = [X(x), Y(y)], point = [X(2 * c), Y(s)];
      plot(ui, oval(X(0), Y(0), 2 * scale, scale, violet) +
        oval(...centre, r * scale, r * scale, mint, '7 5') + line([point, centre], gold) +
        dot(centre, mint) + dot(point, gold));
      return `t = ${deg}° · Radius = ${num(r)} · κ = ${num(1 / r)} · Centre = (${num(x)}, ${num(y)})`;
    });

  mountSliderPlot('stereoRay', 'Project from the north pole',
    'In this cross-section the ray meets the sphere at the round dot and the equatorial plane at the square. Move past the equator and compare the two positions.',
    [['Plane radius r', 0, 3, 2, 0.1]], (ui, r) => {
      const scale = 2 / (1 + r * r), x = r * scale, z = 1 - scale;
      const pole = [112, 34], sphere = [112 + 86 * x, 120 - 86 * z], plane = [112 + 86 * r, 120];
      plot(ui, oval(112, 120, 86, 86, violet) + line([[11, 120], [387, 120]]) +
        line([pole, r > 1 ? plane : sphere], mint) + dot(pole, violet) + label(112, 21, 'N') +
        label(295, 147, 'z = 0') + dot(sphere, gold) +
        `<rect x="${plane[0] - 8}" y="112" width="16" height="16" fill="none" stroke="${mint}" stroke-width="3"/>`);
      return `r = ${num(r)} · Sphere (x, z) = (${num(x)}, ${num(z)}) · Length scale = ${num(scale)}`;
    });

  mountSliderPlot('saddleCut', 'Find a direction with a given bend',
    'Choose a normal curvature. The line on the left shows a matching direction between the principal axes. Set the bend to zero to align it with a dashed line and straighten the section on the right.',
    [['Normal curvature', -1, 2, 0.5, 0.1]], (ui, k) => {
      const t = Math.acos(sqrt((k + 1) / 3));
      const diameter = a => [-1, 1].map(d => [97 + d * 77 * cos(a), 115 - d * 77 * sin(a)]);
      const zero = Math.atan(sqrt(2));
      plot(ui, oval(97, 115, 77, 77) + line(diameter(0)) + line(diameter(PI / 2)) +
        line(diameter(zero), violet, '4 6') + line(diameter(-zero), violet, '4 6') +
        line(diameter(t), gold) + dot([97, 115], gold) +
        line([[211, 138], [389, 138]]) + line([[300, 24], [300, 197]]) +
        line(sample(u => [215 + 170 * u, 138 - 52 * k * (2 * u - 1) ** 2]), mint) +
        dot([300, 138], gold) + label(97, 225, 'Top view') + label(300, 225, 'Section'));
      const bend = k === 0 ? 'Straight' : k > 0 ? 'Bends up' : 'Bends down';
      return `Normal curvature = ${num(k)} · θ = ${num(t * 180 / PI)}° · ${bend} · K = −2`;
    });

  mountSliderPlot('torusBend', 'Compare the two rims',
    'The profile circle revolves around the dashed axis. Its marked point moves from the outer rim to the inner rim and back. The graph tracks Gauss curvature over one turn.',
    [['Profile t (°)', 0, 360, 90, 5]], (ui, deg) => {
      const c = cos(rad(deg)), x = 3 + c;
      const curve = t => [212 + t * 168, 92 - 200 * cos(2 * PI * t) / (3 + cos(2 * PI * t))];
      const point = [129 + 35 * c, 112 - 35 * sin(rad(deg))];
      plot(ui, line([[24, 30], [24, 194]], violet, '6 6') + oval(129, 112, 35, 35, violet) +
        line([[24, point[1]], point], mint) + line([[129, 112], point]) + dot(point, gold) +
        label(94, 224, 'Profile') + label(293, 224, 'K over one turn') +
        line([[212, 26], [212, 192]]) + line([[212, 92], [380, 92]]) + label(197, 98, '0') +
        line(sample(curve, 120), mint) + line([[curve(deg / 360)[0], 92], curve(deg / 360)], violet, '4 3') +
        dot(curve(deg / 360), gold));
      return `t = ${deg}° · Radius x = ${num(x)} · K = ${num(c / x)} · Area factor = ${num(x)} · K × area factor = ${num(c)}`;
    });

  mountSliderPlot('latitudeTurn', 'Split the acceleration on a sphere',
    'Look along the eastward track. The horizontal segment is the acceleration at the right end of the parallel. The solid normal and dashed tangent add to it. The vectors share a scale that adjusts to fit.',
    [['Colatitude φ (°)', 15, 165, 60, 5]], (ui, deg) => {
      const s = sin(rad(deg)), c = cos(rad(deg)), y = 120 - 100 * c;
      const p = [158 + 100 * s, y], normal = [p[0] - 94 * s * s, y + 94 * s * c];
      const end = [p[0] - 94, y];
      plot(ui, oval(158, 120, 100, 100, violet) + line([[158, 20], [158, 220]], grid, '4 5') +
        line([[158 - 100 * s, y], p], grid, '4 4') + line([[158, 120], p]) +
        line([p, end], violet) + line([p, normal], gold) + line([normal, end], mint, '6 4') +
        dot(end, mint, 4) + dot(normal, gold, 4) + dot(p, violet) +
        line([[293, 82], [377, 82]], gold) + label(335, 105, 'Normal') +
        line([[293, 141], [377, 141]], mint, '6 4') + label(335, 164, 'Tangent'));
      return `φ = ${deg}° · κ = ${num(1 / s)} · Normal curvature = −1 · Geodesic curvature = ${num(c / s)} · Boundary turn = ${num(2 * PI * c)} rad`;
    });

  mountSliderPlot('sphereExcess', 'Measure a spherical triangle',
    'Both lower angles are 90°. Widen the angle at the pole or change the radius. The globe is drawn at a fixed size so equal angles enclose the same fraction of it.',
    [['Polar angle α (°)', 15, 165, 90, 5], ['Radius R', 1, 5, 1]], (ui, deg, r) => {
      const a = rad(deg), h = 0.42;
      // Orthographic view of the northern hemisphere, tilted to reveal the equator.
      const at = (phi, theta) => [200 + 103 * sin(phi) * sin(theta),
        120 + 103 * (h * sin(phi) * cos(theta) - sqrt(1 - h * h) * cos(phi))];
      const edge = sample(t => at(PI / 2, (t - 0.5) * a));
      const triangle = [...sample(t => at(t * PI / 2, -a / 2)), ...edge,
        ...sample(t => at((1 - t) * PI / 2, a / 2))];
      plot(ui, oval(200, 120, 103, 103, violet) + oval(200, 120, 103, h * 103, grid, '5 5') +
        line(triangle, mint, '', '#563098') + line(sample(t => at(0.4, (t - 0.5) * a)), gold) +
        dot(triangle[0], gold) + dot(edge[0], gold) + dot(edge.at(-1), gold));
      return `α = ${deg}° · R = ${r} · Angle sum = ${180 + deg}° · Excess = ${num(a)} rad · Area = ${num(a * r * r)} · K = ${num(1 / (r * r))}`;
    });
})();
