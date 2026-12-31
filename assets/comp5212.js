(() => {
  const ink = '#f1e7ff', mint = '#74e4d0', lilac = '#c7a2ff', gold = '#ffd083';
  const grid = '#82669f', dark = '#180e29', track = '#372451';
  const range = (name, min, max, value) =>
    `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}"></label>`;
  const select = (name, options) =>
    `<label>${name}<select>${options.map(v => `<option>${v}</option>`).join('')}</select></label>`;
  const text = (x, y, s, fill = ink) => `<text x="${x}" y="${y}" fill="${fill}">${s}</text>`;
  const rect = (x, y, w, h, fill) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const dot = (x, y, fill, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const line = (x, y, u, v, stroke = grid, w = 1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${stroke}" stroke-width="${w}"/>`;
  const sum = a => a.reduce((acc, v) => acc + v, 0);
  function draw(ui, h, shapes, description) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${h}" aria-hidden="true">${shapes}</svg>`;
    ui.output.textContent = description;
  }

  mountExperiment('mlSigns', 'Fit random signs exactly or compromise',
    'Identical letters must receive the same prediction. Each dot below stands for one sign pattern, grouped by its best correlation. The mean uses every pattern exactly once.',
    select('Inputs', ['AA', 'AB', 'AAAA', 'AABB', 'ABCD']),
    (ui, field) => {
      const sample = field.value, n = sample.length, counts = [0, 0, 0];
      for (let bits = 0; bits < 2 ** n; bits++) {
        const totals = {};
        [...sample].forEach((key, i) => {
          totals[key] = (totals[key] ?? 0) + ((bits >> i) & 1 ? 1 : -1);
        });
        const score = sum(Object.values(totals).map(Math.abs)) / n;
        counts[2 * score]++;
      }
      const mean = (counts[1] / 2 + counts[2]) / 2 ** n;
      let marks = text(180, 26, 'Best correlation per draw');
      counts.forEach((v, i) => {
        const y = 61 + 42 * i;
        marks += text(32, y + 5, i / 2) + line(58, y, 296, y) + text(327, y + 5, v);
        for (let j = 0; j < v; j++) marks += dot(67 + j * 14.5, y, [gold, lilac, mint][i]);
      });
      draw(ui, 173, marks, `${sample} · ${2 ** n} sign patterns · Perfect ${counts[2]} · Complexity ${mean.toFixed(3)}`);
    });

  mountExperiment('mlShrink', 'Compare coefficient paths',
    'The two orthogonal features have unpenalized slopes 3 and −1. Increase the penalty in tenths. Watch when a coefficient becomes exactly zero.',
    range('Penalty × 10', 0, 40, 10),
    (ui, penalty) => {
      const lambda = penalty.valueAsNumber / 10;
      const ridge = [3, -1].map(v => v / (1 + lambda));
      const lasso = [3, -1].map(v => Math.sign(v) * Math.max(0, Math.abs(v) - lambda));
      let marks = line(144, 18, 144, 201, ink) + text(144, 222, '0');
      [ridge, lasso].forEach((slopes, i) => {
        const y = 30 + 98 * i;
        marks += text(43, y + 22, i ? 'Lasso' : 'Ridge');
        slopes.forEach((v, j) => {
          const x = 144 + 61 * v, h = y + 34 * j, color = j ? gold : mint;
          marks += rect(Math.min(144, x), h - 10, Math.abs(61 * v), 20, color) + dot(x, h, color, 4);
        });
      });
      const pair = a => a.map(v => v.toFixed(2)).join(', ');
      draw(ui, 238, marks, `λ = ${lambda.toFixed(1)} · Ridge ${pair(ridge)} · Lasso ${pair(lasso)}`);
    });

  mountExperiment('mlTemp', 'Heat or cool the same logits',
    'Scores are log 4, log 2 and 0. Temperature changes the probabilities. Changing the true class changes only the loss.',
    range('Temperature × 10', 1, 40, 10) + select('True class', ['2', '1', '3']),
    (ui, field, label) => {
      const t = field.valueAsNumber / 10;
      const weights = [1, 0.5, 0.25].map(x => x ** (1 / t));
      const probs = weights.map(w => w / sum(weights));
      const target = Number(label.value);
      let marks = text(180, 26, 'Class probabilities');
      probs.forEach((p, i) => {
        const x = 28 + 110 * i;
        marks += rect(x, 62, 84, 122, track) + rect(x, 184 - 122 * p, 84, 122 * p, i + 1 === target ? mint : lilac) +
          text(x + 42, 51, (p * 100).toFixed(1) + '%') + text(x + 42, 210, i + 1 === target ? 'True ' + target : i + 1);
      });
      draw(ui, 225, marks, `T = ${t.toFixed(1)} · Winner 1 · P(true) = ${probs[target - 1].toFixed(4)} · Loss ${(-Math.log(probs[target - 1])).toFixed(4)}`);
    });

  mountExperiment('mlGain', 'Price a new leaf',
    'The dots show four responses. The initial prediction is 5. Move the cut and change the penalties to see the two fitted levels before shrinkage.',
    range('Rows on left', 1, 3, 2) + range('Leaf L2 (λ)', 0, 5, 1) + range('Leaf cost (γ)', 0, 25, 1),
    (ui, split, l2, cost) => {
      const n = split.valueAsNumber, lambda = l2.valueAsNumber, gamma = cost.valueAsNumber;
      const ys = [1, 3, 7, 9], g = ys.map(y => 5 - y);
      const stats = [g.slice(0, n), g.slice(n)].map(a => ({ G: sum(a), H: a.length }));
      const weights = stats.map(({ G, H }) => -G / (H + lambda));
      // The parent gradient is zero for these four rows.
      const gain = sum(stats.map(({ G, H }) => G * G / (H + lambda))) / 2 - gamma;
      const cut = 20 + n * 80;
      let marks = line(20, 95, 340, 95) + line(cut, 12, cut, 200, gold, 2);
      ys.forEach((v, i) => {
        const x = 60 + 80 * i, y = 170 - 15 * v;
        marks += line(x, 95, x, y, grid, 3) + dot(x, y, i < n ? mint : lilac, 7) + text(x, 194, v);
      });
      stats.forEach(({ G, H }, i) => {
        const x = i ? 262 : 98, y = 95 - 15 * weights[i];
        marks += line(i ? cut + 4 : 20, y, i ? 340 : cut - 4, y, i ? lilac : mint, 3) +
          text(x, 226, `G ${G}   H ${H}`, i ? lilac : mint);
      });
      draw(ui, 244, marks, `Cut after ${n} · λ ${lambda} · γ ${gamma} · Leaf values ${weights.map(w => w.toFixed(2)).join(', ')} · Gain ${gain.toFixed(2)} · ${gain > 0 ? 'Split' : 'Keep parent'}`);
    });

  mountExperiment('mlLloyd', 'Same points, different fixed points',
    'Compare two initializations. Circles are data, diamonds are centers and the vertical line is the nearest-center boundary. Ties go left.',
    select('Start', ['0 and 4', '4 and 10']) + select('Stage', ['Updated', 'Initial']),
    (ui, seed, stage) => {
      const points = [0, 1, 4, 5, 10], x = a => 30 + a * 30;
      let centers = seed.selectedIndex ? [4, 10] : [0, 4];
      const group = v => v <= (centers[0] + centers[1]) / 2 ? 0 : 1;
      if (!stage.selectedIndex) {
        centers = centers.map((_, i) => {
          const members = points.filter(v => group(v) === i);
          return sum(members) / members.length;
        });
      }
      const mid = sum(centers) / 2;
      const sse = sum(points.map(v => (v - centers[group(v)]) ** 2));
      let marks = text(180, 26, 'Nearest center') + line(20, 91, 340, 91) + line(x(mid), 45, x(mid), 149, gold, 2);
      for (const v of points) {
        const color = group(v) ? lilac : mint;
        marks += line(x(v), 91, x(centers[group(v)]), 132, color) + dot(x(v), 91, color, 6) + text(x(v), 70, v);
      }
      centers.forEach((c, i) => {
        marks += `<rect x="-7" y="-7" width="14" height="14" transform="translate(${x(c)} 132) rotate(45)" fill="${i ? lilac : mint}"/>`;
      });
      draw(ui, 164, marks, `${stage.value} · Centers ${centers.map(v => v.toFixed(2)).join(', ')} · Boundary ${mid.toFixed(2)} · SSE ${sse.toFixed(2)}`);
    });

  mountExperiment('mlPlane', 'Find the best line through the mean',
    'The four points stay fixed. Each short line connects a point to its orthogonal reconstruction. Minimize the sum of squared lengths.',
    range('Angle (degrees)', 0, 90, 45),
    (ui, angle) => {
      const a = angle.valueAsNumber * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const pt = (x, y) => [180 + x * 53, 132 - y * 53];
      let marks = line(25, 132, 335, 132) + line(180, 10, 180, 254) +
        line(...pt(-2.25 * c, -2.25 * s), ...pt(2.25 * c, 2.25 * s), lilac, 3);
      let error = 0;
      for (const [x, y] of [[2, 0], [-2, 0], [0, 1], [0, -1]]) {
        const z = x * c + y * s, px = z * c, py = z * s;
        error += (x - px) ** 2 + (y - py) ** 2;
        marks += line(...pt(x, y), ...pt(px, py), gold, 2) + dot(...pt(x, y), mint, 7) + dot(...pt(px, py), ink, 4);
      }
      draw(ui, 264, marks, `${angle.value}° · Retained ${(100 - 10 * error).toFixed(1)}% · Squared error ${error.toFixed(2)}`);
    });

  mountExperiment('mlField', 'Grow a receptive field',
    'Read one spatial dimension. Each layer reaches across input pixels spaced by the previous jump. Change the pool stride or the final kernel.',
    range('Pool stride', 1, 2, 2) + select('Last kernel', [3, 1, 5]),
    (ui, stride, kernel) => {
      const ops = [[1, 1], [3, 1], [2, stride.valueAsNumber], [Number(kernel.value), 1]];
      let jump = 1, support = 1;
      let marks = text(176, 25, 'Support') + text(314, 25, 'Jump');
      ops.forEach(([k, step], i) => {
        support += (k - 1) * jump;
        jump *= step;
        const y = i * 42 + 44;
        marks += text(43, y + 18, ['Input', 'Conv', 'Pool', 'Conv'][i]) + text(315, y + 18, jump);
        for (let j = 0; j < support; j++) marks += rect(85 + 16 * j, y, 14, 24, i === 3 ? mint : lilac);
      });
      draw(ui, 215, marks, `Stride ${stride.value} · Kernel ${kernel.value} · Field ${support} × ${support} · Jump ${jump}`);
    });

  mountExperiment('mlMask', 'Block future keys before softmax',
    'Keep the scaled scores fixed at log 1, log 2 and log 4. Select a query position and inspect the contribution of each value.',
    select('Access', ['Causal', 'Full']) + range('Query position', 1, 3, 2),
    (ui, access, pos) => {
      const allowed = access.selectedIndex ? 3 : pos.valueAsNumber;
      const weights = [1, 2, 4].map((v, i) => i < allowed ? v : 0);
      const z = sum(weights), values = [1, 4, 10];
      const output = sum(values.map((v, i) => v * weights[i])) / z;
      let marks = text(180, 25, 'Attention to each key');
      values.forEach((v, i) => {
        const x = 70 + 110 * i, h = weights[i] / z * 98;
        marks += text(x, 57, 'Key ' + (i + 1)) + rect(x - 40, 72, 80, 98, track) +
          rect(x - 40, 170 - h, 80, h, mint) +
          text(x, 195, weights[i] ? weights[i] + '/' + z : 'Masked', weights[i] ? mint : gold) +
          text(x, 225, 'Value ' + v);
      });
      draw(ui, 242, marks, `${access.value} · Query ${pos.value} · Weights ${weights.join(', ')} over ${z} · Context ${output.toFixed(2)}`);
    });

  mountExperiment('mlClip', 'See which side PPO clips',
    'The dashed lines enclose ratios 0.8 to 1.2. The thin line is the raw objective. The bright curve is the smaller of the raw and clipped terms.',
    select('Advantage', [2, -2]) + range('Ratio (%)', 0, 200, 150),
    (ui, adv, percent) => {
      const a = Number(adv.value), r = percent.valueAsNumber / 100;
      const clipped = t => Math.min(t * a, Math.max(0.8, Math.min(1.2, t)) * a);
      const x = t => 35 + 145 * t, y = v => 122 - v * 23;
      let marks = line(35, 20, 35, 222) + line(35, 122, 325, 122) +
        text(18, 35, 4) + text(18, 219, '−4') + text(18, 127, 0);
      for (const k of [0.8, 1.2]) {
        marks += `<g stroke-dasharray="5 4">${line(x(k), 16, x(k), 224)}</g>`;
      }
      for (const k of [0, 0.8, 1.2, 2]) marks += text(x(k), 245, k);
      marks += line(x(0), y(0), x(2), y(2 * a), lilac, 2);
      const bend = a > 0 ? 1.2 : 0.8;
      for (const [u, v] of [[0, bend], [bend, 2]]) {
        marks += line(x(u), y(clipped(u)), x(v), y(clipped(v)), mint, 4);
      }
      marks += dot(x(r), y(clipped(r)), gold, 7);
      draw(ui, 260, marks, `A = ${a} · Ratio ${r.toFixed(2)} · Raw ${(a * r).toFixed(2)} · Objective ${clipped(r).toFixed(2)}`);
    });

  mountExperiment('mlNoise', 'Separate signal and noise',
    'Use the same clean value 2 and noise draw −1 at each level. The bars show the two signed terms and their sum. Each bar group represents a draw from a single marginal distribution.',
    range('Retained (%)', 1, 99, 80),
    (ui, field) => {
      const alpha = field.valueAsNumber / 100;
      const signal = 2 * Math.sqrt(alpha), noise = -Math.sqrt(1 - alpha);
      const total = Math.abs(signal + noise) < 1e-10 ? 0 : signal + noise;
      let marks = line(178, 15, 178, 169, ink) + text(178, 194, '0');
      [signal, noise, total].forEach((v, i) => {
        const x = 178 + 77 * v, y = 43 + 50 * i;
        const color = [mint, gold, lilac][i];
        marks += text(47, y + 6, ['Signal', 'Noise', 'Sum'][i]) +
          rect(Math.min(x, 178), y - 12, Math.abs(v * 77), 24, color) + dot(x, y, color, 4);
      });
      draw(ui, 210, marks, `Retained ${field.value}% · ${signal.toFixed(3)} − ${(-noise).toFixed(3)} · Sum ${total.toFixed(3)} · SNR ${(alpha / (1 - alpha)).toFixed(2)}`);
    });
})();
