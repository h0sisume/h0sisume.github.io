(() => {
  const ink = '#f1e7ff', mint = '#74e4d0', gold = '#ffd083', lilac = '#c7a2ff', grid = '#82669f';
  const degree = Math.PI / 180;
  const range = (name, min, max, value, step = 1) =>
    `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
  const select = (name, options, initial = options[0]) =>
    `<label>${name}<select>${options.map(v => `<option${v === initial ? ' selected' : ''}>${v}</option>`).join('')}</select></label>`;
  const label = (x, y, value, fill = ink) => `<text x="${x}" y="${y}" fill="${fill}">${value}</text>`;
  const dot = (x, y, r = 5, fill = gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const line = (x, y, u, v, color = grid, width = 1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}"/>`;
  const dashed = marks => `<g stroke-dasharray="6 5">${marks}</g>`;
  const points = (count, at) => Array.from({ length: count + 1 }, (_, i) =>
    at(i / count).map(n => n.toFixed(2)).join(',')).join(' ');
  const plot = (at, color = mint, count = 120) =>
    `<polyline points="${points(count, at)}" stroke="${color}" stroke-width="3" fill="none"/>`;
  function arrow(x, y, u, v, color = mint) {
    const angle = Math.atan2(v - y, u - x) / degree;
    return line(x, y, u, v, color, 3) +
      `<path transform="translate(${u} ${v}) rotate(${angle})" d="M0 0L-11 -6V6Z" fill="${color}"/>`;
  }
  function draw(ui, height, marks, result) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${height}" aria-hidden="true">${marks}</svg>`;
    ui.output.textContent = result;
  }

  mountExperiment('phyFlight', 'Two launches, one range',
    'Launch at 20 m/s over level ground without drag. The dashed arc uses the complementary angle. The dots mark the selected apex and landing point.',
    range('Angle (degrees)', 5, 90, 30),
    (ui, angle) => {
      const a = angle.valueAsNumber * degree;
      const time = 40 * Math.sin(a) / 9.8, distance = 20 * Math.cos(a) * time;
      const peak = 9.8 * time ** 2 / 8;
      const x = d => 36 + 7 * d, y = h => 183 - 7 * h;
      const arc = (height, color) => plot(t => [x(t * distance), y(4 * height * t * (1 - t))], color);
      let marks = label(180, 24, 'Height and distance (m)') + line(36, 40, 36, 183) + line(36, 183, 338, 183);
      for (const h of [10, 20]) marks += label(17, y(h) + 6, h) + line(36, y(h), 338, y(h));
      for (const d of [0, 10, 20, 30, 40]) marks += label(x(d), 207, d);
      marks += dashed(arc(200 * Math.cos(a) ** 2 / 9.8, lilac)) + arc(peak, mint) +
        dot(x(distance / 2), y(peak)) + dot(x(distance), y(0));
      draw(ui, 222, marks, `${angle.value}° · Range ${distance.toFixed(2)} m · Peak ${peak.toFixed(2)} m · Flight ${time.toFixed(2)} s`);
    });

  mountExperiment('phyImpact', 'Where does the kinetic energy go?',
    'A 1 kg cart strikes a stationary 2 kg cart. Compare velocity arrows before and after the impact. The coefficient of restitution e sets their relative separation speed.',
    select('Collision', ['Elastic', 'Partial', 'Sticking']),
    (ui, field) => {
      const e = [1, 0.5, 0][field.selectedIndex];
      // v2 - v1 = 6e and v1 + 2v2 = 6 in SI units.
      const v1 = 2 - 4 * e, v2 = 2 + 2 * e;
      const energy = v1 ** 2 / 2 + v2 ** 2;
      function cart(x, y, mass, v, color) {
        const width = 40 + 16 * mass;
        return rect(x - width / 2, y, width, 30, color) + label(x, y + 21, mass + ' kg', '#100c1e') +
          dot(x - 17, y + 35, 6, ink) + dot(x + 17, y + 35, 6, ink) +
          (v ? arrow(x, y - 14, x + v * 15, y - 14, color) : dot(x, y - 14, 3, color));
      }
      const separation = 32 * e;
      let marks = label(180, 23, 'Before (m/s)') + label(180, 149, 'After (m/s)') +
        line(15, 98, 345, 98) + line(15, 224, 345, 224) +
        cart(84, 57, 1, 6, mint) + cart(252, 57, 2, 0, lilac) + label(84, 119, '+6') + label(252, 119, '0');
      const left = 144 - separation, right = 208 + separation;
      marks += cart(left, 183, 1, v1, mint) + cart(right, 183, 2, v2, lilac) +
        label(left, 245, v1) + label(right, 245, '+' + v2);
      draw(ui, 257, marks, `e = ${e} · Velocities ${v1}, ${v2} m/s · Momentum ${v1 + 2 * v2} kg·m/s · Kinetic energy ${energy} J · Lost ${18 - energy} J`);
    });

  mountExperiment('phyRoll', 'Split the drop into two motions',
    'Roll from rest without slipping. All three objects lose the same potential energy per kilogram. Compare how much goes into moving the center and how much goes into spin.',
    select('Shape', ['Solid cylinder', 'Thin hoop', 'Solid sphere']) + range('Drop (cm)', 0, 200, 100, 10),
    (ui, body, drop) => {
      const factor = [0.5, 1, 0.4][body.selectedIndex];
      const energy = 9.8 * drop.valueAsNumber / 100;
      const translation = energy / (1 + factor), rotation = energy - translation;
      const speed = Math.sqrt(2 * translation);
      let marks = label(180, 26, 'Energy per kilogram (J/kg)') + line(32, 54, 32, 195) + line(32, 195, 332, 195);
      for (const v of [0, 5, 10, 15, 20]) marks += label(32 + 15 * v, 218, v);
      for (const [i, name, amount, color] of [[0, 'Drop', energy, lilac], [1, 'Center', translation, mint], [2, 'Spin', rotation, gold]]) {
        const y = 60 + 48 * i;
        marks += label(80, y, name) + rect(32, y + 7, 15 * amount, 19, color);
      }
      draw(ui, 232, marks, `${drop.value} cm · Speed ${speed.toFixed(2)} m/s · Translation ${translation.toFixed(2)} J/kg · Rotation ${rotation.toFixed(2)} J/kg`);
    });

  mountExperiment('phyModes', 'Fit half wavelengths on a string',
    'A 1.20 m string carries waves at 120 m/s. The solid and dashed curves show opposite extremes of the motion. The dots remain at rest.',
    range('Mode number', 1, 8, 3),
    (ui, field) => {
      const n = field.valueAsNumber, wavelength = 2.4 / n;
      const wave = (a, color) => plot(t => [24 + 312 * t, 98 - a * Math.sin(n * Math.PI * t)], color, 32 * n);
      let marks = label(180, 25, n === 1 ? '1 half wavelength' : n + ' half wavelengths') + line(24, 98, 336, 98) +
        line(24, 42, 24, 154, ink, 4) + line(336, 42, 336, 154, ink, 4) +
        dashed(wave(-46, lilac)) + wave(46, mint) + label(180, 178, '1.20 m');
      for (let i = 0; i <= n; i++) marks += dot(24 + 312 * i / n, 98);
      draw(ui, 192, marks, `Mode ${n} · ${n + 1} nodes · Wavelength ${wavelength.toFixed(3)} m · Frequency ${(120 / wavelength).toFixed(0)} Hz`);
    });

  mountExperiment('phyGas', 'Compare two expansion paths',
    'One mole of monatomic ideal gas starts at 300 K in 10 L. Both paths are reversible. The solid curve follows the selected process. The shaded area is work done by the gas.',
    select('Process', ['Isothermal', 'Adiabatic']) + range('Final volume (L)', 10, 30, 20),
    (ui, process, volume) => {
      const adiabatic = process.selectedIndex === 1;
      const v = volume.valueAsNumber, ratio = v / 10;
      const temp = adiabatic ? 300 / ratio ** (2 / 3) : 300;
      const work = 8.314 * (adiabatic ? 1.5 * (300 - temp) : 300 * Math.log(ratio));
      // One kPa times one liter is one joule.
      const x = u => 52 + 14 * (u - 10), y = p => 196 - 0.6 * p;
      const path = exponent => t => {
        const u = 10 + t * (v - 10);
        return [x(u), y(249.42 * (10 / u) ** exponent)];
      };
      const active = path(adiabatic ? 5 / 3 : 1), other = path(adiabatic ? 1 : 5 / 3);
      let marks = label(180, 24, 'Pressure (kPa)') + label(192, 244, 'Volume (L)') +
        `<polygon points="52,196 ${points(100, active)} ${x(v)},196" fill="#193c47"/>` + line(52, 46, 52, 196);
      for (const p of [0, 100, 200, 250]) marks += line(52, y(p), 332, y(p)) + label(24, y(p) + 5, p);
      for (const u of [10, 15, 20, 25, 30]) marks += label(x(u), 218, u);
      marks += dashed(plot(other, lilac)) + plot(active) + dot(...active(1));
      draw(ui, 257, marks, `${v} L · Final temperature ${temp.toFixed(1)} K · Pressure ${(8.314 * temp / v).toFixed(1)} kPa · Work by gas ${work.toFixed(1)} J`);
    });

  mountExperiment('phyEngine', 'Follow the heat through a cycle',
    'A reversible engine receives 1000 J per cycle from a reservoir at 600 K. The bar splits this energy between rejected heat on the left and work on the right. Equal temperatures give the zero-work limit.',
    range('Cold side (K)', 150, 600, 300, 10),
    (ui, field) => {
      const cold = field.valueAsNumber, rejected = 1000 * cold / 600, work = 1000 - rejected;
      let marks = rect(20, 14, 184, 33, '#57324a') + label(112, 36, 'Hot 600 K') +
        rect(20, 203, 184, 33, '#253b60') + label(112, 225, `Cold ${cold} K`) +
        rect(20, 108, 184, 34, '#372451') + label(112, 131, 'Engine') +
        arrow(62, 50, 62, 105, gold) + label(142, 83, '1000 J', gold) +
        arrow(62, 145, 62, 200, lilac) + label(142, 178, rejected.toFixed(1) + ' J', lilac) +
        label(280, 98, 'Work') + label(280, 163, work.toFixed(1) + ' J', mint);
      if (work > 0) marks += arrow(210, 125, 334, 125);
      marks += rect(20, 257, 0.32 * rejected, 20, lilac) + rect(20 + 0.32 * rejected, 257, 0.32 * work, 20, mint);
      draw(ui, 295, marks, `${cold} K · Efficiency ${(work / 10).toFixed(1)}% · Work ${work.toFixed(1)} J · Rejected heat ${rejected.toFixed(1)} J`);
    });

  mountExperiment('phyBall', 'Cross the surface of a charged ball',
    'Move a probe from the center of a uniformly charged insulating sphere to three radii away. The radius is 10 cm and the total charge is +1 nC. The shaded region is inside.',
    range('Radius (cm)', 0, 30, 5),
    (ui, field) => {
      const r = field.valueAsNumber;
      const enclosed = Math.min(1, (r / 10) ** 3);
      const strength = cm => cm <= 10 ? 90 * cm : 90000 / cm ** 2;
      const x = cm => 50 + 9.4 * cm, y = e => 192 - 0.16 * e;
      let marks = label(180, 25, 'Field magnitude (N/C)') + rect(50, 48, 94, 144, '#31204c') +
        line(50, 48, 50, 192) + line(144, 48, 144, 192, lilac, 2);
      for (const v of [0, 300, 600, 900]) marks += line(50, y(v), 332, y(v)) + label(24, y(v) + 6, v);
      for (const v of [0, 10, 20, 30]) marks += label(x(v), 215, v);
      marks += label(191, 240, 'Radius (cm)') + plot(t => [x(30 * t), y(strength(30 * t))]) +
        dashed(line(x(r), 192, x(r), y(strength(r)), gold, 2)) + dot(x(r), y(strength(r)));
      draw(ui, 254, marks, `${r} cm · Enclosed ${enclosed.toFixed(3)} nC · Field ${strength(r).toFixed(1)} N/C${r ? ' outward' : ''}`);
    });

  mountExperiment('phyCharge', 'Watch the current decay',
    'Connect an uncharged 100 μF capacitor to a 6 V source through 10 kΩ. The rising curve gives voltage as a fraction of 6 V. The falling curve gives current as a fraction of 0.60 mA.',
    range('Time (s)', 0, 5, 1, 0.1),
    (ui, field) => {
      const t = field.valueAsNumber, decay = Math.exp(-t);
      const x = s => 55 + 55 * s, y = ratio => 187 - 145 * ratio;
      let marks = label(110, 23, 'Voltage', mint) + label(270, 23, 'Current', lilac) + line(55, 42, 55, 187);
      for (const f of [0, 0.5, 1]) marks += line(55, y(f), 330, y(f)) + label(27, y(f) + 6, 100 * f + '%');
      for (let i = 0; i <= 5; i++) marks += label(x(i), 211, i);
      marks += label(192, 236, 'Time (s)') + plot(u => [x(5 * u), y(1 - Math.exp(-5 * u))]) +
        dashed(plot(u => [x(5 * u), y(Math.exp(-5 * u))], lilac)) + line(x(t), 42, x(t), 187, gold, 2) +
        dot(x(t), y(decay), 6, lilac) + dot(x(t), y(1 - decay), 6, mint);
      draw(ui, 250, marks, `${t.toFixed(1)} s · Voltage ${(6 * (1 - decay)).toFixed(2)} V · Current ${(0.6 * decay).toFixed(3)} mA`);
    });

  mountExperiment('phyProton', 'Reverse the magnetic field',
    'A proton enters along +x at 200 000 m/s. The straight arrow is its initial velocity. The arc traces the first half turn. Field dots point out of the page and crosses point in.',
    select('Field direction', ['+z (out)', '−z (in)']) + range('Field (mT)', 50, 200, 100, 10),
    (ui, field, magnitude) => {
      const sign = field.selectedIndex ? -1 : 1, b = magnitude.valueAsNumber / 1000;
      const r = 1.673e-27 * 2e5 / (1.602e-19 * b);
      // Positive screen y points down. For B along +z the initial force is along −y.
      const radius = 1150 * r, end = 130 + 2 * sign * radius;
      let marks = label(180, 23, 'View from +z') + label(180, 254, 'Right +x   Up +y');
      for (let x = 36; x <= 324; x += 48) {
        for (let y = 52; y <= 212; y += 40) {
          marks += sign > 0 ? dot(x, y, 3, grid) :
            line(x - 4, y - 4, x + 4, y + 4, grid, 2) + line(x + 4, y - 4, x - 4, y + 4, grid, 2);
        }
      }
      marks += arrow(36, 130, 150, 130) +
        plot(t => [150 + radius * Math.sin(Math.PI * t), 130 + sign * radius * (1 - Math.cos(Math.PI * t))]) +
        dashed(line(150, 130, 150, end, gold, 2)) + dot(150, 130) + dot(150, 130 + sign * radius, 3) +
        arrow(150, end, 114, end);
      draw(ui, 268, marks, `${magnitude.value} mT · Initial force ${sign > 0 ? '−y' : '+y'} · ${sign > 0 ? 'Clockwise' : 'Counterclockwise'} · Radius ${(100 * r).toFixed(2)} cm`);
    });

  mountExperiment('phyAC', 'Find the current peak',
    'Drive a series circuit with 10 V rms. The resistance is 20 Ω, the inductance 0.1 H and the capacitance 100 μF. Compare the current phase below and above resonance.',
    select('Drive (rad/s)', ['100', '200', '250', '300', 'Resonance', '350', '400', '500', '600'], '200'),
    (ui, field) => {
      const resonant = field.value === 'Resonance';
      const omega = resonant ? 1 / Math.sqrt(0.1 * 1e-4) : Number(field.value);
      const reactance = w => 0.1 * w - 1e4 / w;
      const current = w => 10 / Math.hypot(20, reactance(w));
      const phase = -Math.atan(reactance(omega) / 20) / degree;
      const relative = resonant ? 'in phase' : (phase > 0 ? 'leads by ' : 'lags by ') + Math.abs(phase).toFixed(1) + '°';
      const x = w => 52 + 0.56 * (w - 100), y = i => 191 - 290 * i;
      let marks = label(180, 24, 'RMS current (A)') + line(52, 46, 52, 191);
      for (const v of [0, 0.2, 0.4, 0.5]) marks += line(52, y(v), 332, y(v)) + label(25, y(v) + 5, v);
      for (let w = 100; w <= 600; w += 100) marks += label(x(w), 215, w);
      marks += plot(t => [x(100 + 500 * t), y(current(100 + 500 * t))]) + label(192, 240, 'Angular frequency (rad/s)') +
        dashed(line(x(omega), 191, x(omega), y(current(omega)), gold, 2)) + dot(x(omega), y(current(omega)));
      draw(ui, 254, marks, `${omega.toFixed(2)} rad/s · RMS current ${current(omega).toFixed(3)} A · Current ${relative} relative to the source voltage`);
    });

  mountExperiment('phyGlass', 'Follow a ray through the critical angle',
    'Light travels from glass (index 1.50) toward air (1.00). Measure the angles from the dashed normal. The diagram shows ray directions without encoding brightness.',
    range('Incidence (degrees)', 5, 85, 30),
    (ui, incidence) => {
      const angle = incidence.valueAsNumber * degree, sine = 1.5 * Math.sin(angle);
      const dx = 110 * Math.sin(angle), dy = 110 * Math.cos(angle);
      let marks = rect(0, 145, 360, 145, '#261f40') + line(0, 145, 360, 145, lilac, 2) +
        dashed(line(180, 28, 180, 262, ink)) + label(180, 21, 'Air') + label(180, 282, 'Glass') +
        arrow(180 - dx, 145 + dy, 180, 145, gold) + arrow(180, 145, 180 + dx, 145 + dy, lilac);
      let result = 'Total internal reflection';
      if (sine <= 1) {
        const transmitted = Math.asin(sine);
        marks += arrow(180, 145, 180 + 110 * sine, 145 - 110 * Math.cos(transmitted));
        result = `Refraction ${(transmitted / degree).toFixed(2)}°`;
      }
      draw(ui, 294, marks, `Incidence and reflection ${incidence.value}° · Critical angle 41.81° · ${result}`);
    });

  mountExperiment('phySlit', 'Narrow the slit, widen the pattern',
    'Send 500 nm light through one slit to a screen 2 m away. The strip enhances faint fringes. The curve gives relative intensity in the small-angle far-field model. Dots mark the first minima.',
    range('Width (μm)', 50, 200, 100, 10),
    (ui, width) => {
      // λL/a expressed in millimeters when a is in micrometers.
      const first = 1000 / width.valueAsNumber;
      const x = mm => 180 + 5 * mm;
      const intensity = mm => {
        const b = Math.PI * mm / first;
        return b === 0 ? 1 : (Math.sin(b) / b) ** 2;
      };
      let marks = label(180, 24, 'Relative intensity') + line(30, 200, 330, 200, grid, 2);
      for (let i = 0; i < 300; i++) {
        const brightness = Math.sqrt(intensity((i - 149.5) / 5));
        marks += `<g opacity="${brightness.toFixed(3)}">${rect(30 + i, 43, 1, 35, mint)}</g>`;
      }
      for (const mm of [-30, -15, 0, 15, 30]) marks += label(x(mm), 224, mm);
      marks += plot(t => [x(60 * t - 30), 200 - 102 * intensity(60 * t - 30)], mint, 480) +
        dot(x(-first), 200) + dot(x(first), 200) + label(180, 248, 'Screen position (mm)');
      draw(ui, 262, marks, `Slit ${width.value} μm · First minima ±${first.toFixed(2)} mm · Central width ${(2 * first).toFixed(2)} mm`);
    });
})();
