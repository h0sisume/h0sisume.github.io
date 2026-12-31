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
  function arrow(x, y, u, v, color = mint) {
    const angle = Math.atan2(v - y, u - x) / degree;
    return line(x, y, u, v, color, 3) +
      `<path transform="translate(${u} ${v}) rotate(${angle})" d="M0 0L-11 -6V6Z" fill="${color}"/>`;
  }
  function draw(ui, height, marks, result) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${height}" aria-hidden="true">${marks}</svg>`;
    ui.output.textContent = result;
  }

  function divider(supply, top, bottom, v, load) {
    const resistor = (x, y, name, offset) => line(x, y, x, y + 80, lilac, 2) +
      rect(x - 8, y + 20, 16, 40, lilac) + label(x + offset, y + 46, name);
    return label(120, 22, supply + ' V') + resistor(120, 30, top, -60) +
      resistor(120, 110, bottom, -60) + line(120, 110, 254, 110, mint, 2) +
      dot(120, 110, 4, mint) + label(220, 95, v.toFixed(2) + ' V', mint) +
      (load ? resistor(254, 110, load + ' kΩ', 54) + line(120, 190, 254, 190, lilac, 2) : '') +
      line(100, 190, 140, 190, ink, 2) + label(120, 212, '0 V');
  }

  mountExperiment('eeDivider', 'Load a voltage divider',
    'Two 3 kΩ resistors split 6 V. Start with the load open, then connect it across the lower resistor.',
    select('Load (kΩ)', ['3', 'Open', '1', '6']),
    (ui, field) => {
      const load = Number(field.value) || Infinity;
      const lower = 1 / (1 / 3 + 1 / load);
      const current = 6 / (3 + lower), v = current * lower;
      draw(ui, 226, divider(6, '3 kΩ', '3 kΩ', v, load < Infinity ? load : null),
        `Output ${v.toFixed(2)} V · Source ${current.toFixed(3)} mA · Load power ${(v * v / load).toFixed(3)} mW`);
    });

  mountExperiment('eeNode', 'Reverse a branch current',
    'Each branch contains 1 kΩ. Positive source current flows toward X. Lower B until its arrow reverses.',
    range('Source B (V)', 0, 9, 6, 0.5),
    (ui, field) => {
      const b = field.valueAsNumber, v = (9 + b) / 3, i = b - v;
      const flow = i > 0 ? arrow(286, 56, 210, 56) : i < 0 ? arrow(210, 56, 286, 56, gold) : '';
      draw(ui, 215, label(82, 34, (9 - v).toFixed(2) + ' mA') + arrow(74, 56, 150, 56) +
        label(278, 34, Math.abs(i).toFixed(2) + ' mA') + flow +
        label(29, 90, '9 V') + line(55, 84, 291, 84, lilac, 2) + label(325, 90, b + ' V') +
        rect(85, 77, 48, 14, lilac) + rect(227, 77, 48, 14, lilac) + dot(180, 84) +
        label(180, 71, 'X', gold) + line(180, 84, 180, 177, lilac, 2) + rect(173, 112, 14, 40, lilac) +
        arrow(207, 108, 207, 162) + label(270, 141, v.toFixed(2) + ' mA') +
        line(160, 177, 200, 177, ink, 2) + label(180, 201, '0 V'),
        `X = ${v.toFixed(2)} V · B ${i < 0 ? 'absorbs' : i > 0 ? 'supplies' : 'carries'} ${Math.abs(i).toFixed(2)} mA · Ground branch ${v.toFixed(2)} mA`);
    });

  function transfer(limit, max, input, output, curve, extra) {
    const x = n => 42 + 288 * n / limit, y = n => 180 - 135 * n / max;
    return label(180, 24, 'Output (V)') + label(180, 208, 'Input (V)') +
      line(42, 45, 42, 180) + line(42, 180, 330, 180) + label(21, 51, max) +
      label(22, 186, '0') + label(330, 204, limit) + extra(x, y) +
      curve.slice(1).map(([u, v], i) => line(x(curve[i][0]), y(curve[i][1]), x(u), y(v), mint, 3)).join('') +
      dashed(line(x(input), y(output), x(input), y(0), gold) + line(42, y(output), x(input), y(output), gold)) +
      dot(x(input), y(output), 6);
  }

  mountExperiment('eeClamp', 'Find the Zener threshold',
    'The dashed diagonal shows the divider without a Zener. The ideal clamp begins at 5.1 V across the load. The series resistor is 1 kΩ.',
    range('Input (V)', 0, 12, 9, 0.1) + select('Load (kΩ)', ['3', '1', '6']),
    (ui, field, load) => {
      const v = field.valueAsNumber, r = Number(load.value), k = r / (1 + r);
      const knee = 5.1 / k, out = Math.min(5.1, v * k);
      draw(ui, 223, transfer(12, 11, v, out, [[0, 0], [knee, 5.1], [12, 5.1]],
        (x, y) => dashed(line(x(0), y(0), x(12), y(12 * k), lilac, 2))),
        `Input ${v.toFixed(1)} V · Output ${out.toFixed(2)} V · Zener ${Math.max(0, v - knee).toFixed(2)} mA · Knee at ${knee.toFixed(2)} V input`);
    });

  mountExperiment('eeBjt', 'Follow an inverter through saturation',
    'Raise the base drive. The collector current stops growing once the 1 kΩ collector resistor and the 5 V rail set the limit.',
    range('Input (V)', 0, 2, 0.9, 0.01),
    (ui, field) => {
      const v = field.valueAsNumber, base = Math.max(0, Math.round((v - 0.7) * 100));
      const collector = Math.min(4.8, base / 10), out = 5 - collector;
      const mode = !base ? 'Cutoff' : base >= 48 ? 'Saturation' : 'Active';
      draw(ui, 223, transfer(2, 5, v, out, [[0, 5], [0.7, 5], [1.18, 0.2], [2, 0.2]],
        (x, y) => dashed([0.7, 1.18].map(n => line(x(n), y(0), x(n), y(5), lilac)).join(''))),
        `${mode} · Input ${v.toFixed(2)} V · Base ${base} μA · Collector ${collector.toFixed(1)} mA · Output ${out.toFixed(2)} V`);
    });

  mountExperiment('eeBridge', 'Switch the motor terminals',
    'Mint links are closed. Compare a low-side brake with opening all four switches. The model shows commanded connections and ignores switching transients.',
    select('Command', ['Forward', 'Reverse', 'Brake', 'Coast']),
    (ui, field) => {
      const command = field.value;
      const [a, b] = { Forward: [12, 0], Reverse: [0, 12], Brake: [0, 0], Coast: [null, null] }[command];
      const contact = (x, y, closed) => line(x, y, x, y + 19, lilac, 2) +
        line(x, y + 19, x + (closed ? 0 : 25), y + 57, closed ? mint : gold, 4) +
        line(x, y + 57, x, y + 76, lilac, 2) + dot(x, y + 19, 4, ink) + dot(x, y + 57, 4, ink);
      const leg = (x, v) => contact(x, 36, v === 12) + contact(x, 112, v === 0) + dot(x, 112, 4, mint);
      const state = a === null ? 'A and B floating' : `A ${a} V · B ${b} V · A − B = ${a - b} V`;
      draw(ui, 226, label(180, 25, '+12 V') + line(49, 36, 311, 36, lilac, 2) +
        label(180, 214, '0 V') + line(49, 188, 311, 188, lilac, 2) +
        line(78, 112, 282, 112, lilac, 2) + leg(78, a) + leg(282, b) +
        label(48, 118, 'A') + label(312, 118, 'B') + dot(180, 112, 24, lilac) + label(180, 118, 'M', '#100c1e') +
        (a > b ? arrow(150, 73, 210, 73) : a < b ? arrow(210, 73, 150, 73) : ''), command + ' · ' + state);
    });

  mountExperiment('eePulse', 'Compare pulsed and steady heating',
    'Two periods of a 250 Hz signal across 120 Ω. The dashed lines mark mean voltage in gold and RMS voltage in violet.',
    range('Duty (%)', 0, 100, 25),
    (ui, field) => {
      const d = field.valueAsNumber / 100, avg = 12 * d, rms = 12 * Math.sqrt(d);
      const y = v => 157 - v * 10;
      let marks = label(180, 23, 'Voltage (V)') + label(20, 43, 12) + label(20, 163, 0);
      for (const x of [42, 186]) {
        const edge = x + 144 * d;
        marks += line(x, y(0), x, y(12)) + label(x, 181, (x - 42) / 36) +
          line(x, y(12), edge, y(12), mint, 3) + line(edge, y(0), x + 144, y(0), mint, 3);
        if (d > 0 && d < 1) marks += line(x, y(0), x, y(12), mint, 3) + line(edge, y(12), edge, y(0), mint, 3);
      }
      draw(ui, 219, marks + label(330, 181, 8) + label(180, 206, 'Time (ms)') +
        dashed(line(42, y(avg), 330, y(avg), gold, 2) + line(42, y(rms), 330, y(rms), lilac, 2)),
        `${field.value}% · Mean ${avg.toFixed(2)} V · RMS ${rms.toFixed(2)} V · Pulsed ${(1.2 * d).toFixed(3)} W · Steady ${(avg * avg / 120).toFixed(3)} W`);
    });

  mountExperiment('eeLight', 'Flip the light sensor',
    'Bright light lowers the LDR resistance. Swap its position and try 10 kΩ. This ideal detector reports high at or above 2.5 V.',
    range('LDR (kΩ)', 1, 40, 40) + select('LDR position', ['Bottom', 'Top']),
    (ui, field, position) => {
      const r = field.valueAsNumber, top = position.value === 'Top', v = 5 * (top ? 10 : r) / (10 + r);
      draw(ui, 226, divider(5, top ? 'LDR' : '10 kΩ', top ? '10 kΩ' : 'LDR', v) +
        label(272, 136, v >= 2.5 ? '1' : '0', mint),
        `LDR ${r} kΩ · Sensor ${v.toFixed(2)} V · ${v >= 2.5 ? 'High (1)' : 'Low (0)'}`);
    });

  mountExperiment('eeCarry', 'Clock a serial adder',
    'Read from right to left. Gold marks the current column. The sum row keeps completed bits and gains a final carry after four clocks.',
    range('Clocks', 1, 4, 1),
    (ui, field) => {
      const n = field.valueAsNumber;
      let carry = 0, incoming, result = '';
      for (let i = 0; i < n; i++) {
        incoming = carry;
        const total = ((13 >> i) & 1) + ((6 >> i) & 1) + incoming;
        result = (total & 1) + result;
        carry = total >> 1;
      }
      result = n === 4 ? carry + result : result.padStart(5, '·');
      const row = (name, bits, y) => label(45, y, name) + [...bits.padStart(5)].map((bit, i) =>
        label(105 + 54 * i, y, bit, i === 5 - n ? gold : ink)).join('');
      draw(ui, 211, rect(354 - 54 * n, 10, 42, 145, '#443064') + row('A', '1101', 42) +
        row('B', '0110', 84) + line(20, 105, 340, 105) + row('Sum', result, 140) +
        label(180, 189, `Carry in ${incoming} → out ${carry}`, mint),
        `Column ${n - 1} · Carry in ${incoming} · Sum bit ${result[5 - n]} · Carry out ${carry} · ${result}${n === 4 ? ' = 19' : ''}`);
    });

  mountExperiment('eeRoute', 'Replay the junction decisions',
    'Move through the route one sample at a time. The bumper applies only to the selected sample. Arrows show one possible pivot command for each turn.',
    range('Sample', 1, 9, 4) + select('Bumper', ['Released', 'Pressed']),
    (ui, field, bumper) => {
      const trace = ['00', '01', '00', '11', '11', '10', '00', '11', '11'];
      const n = field.valueAsNumber, bits = trace[n - 1];
      let armed = true, crossings = 0, action;
      for (const pair of trace.slice(0, n - (bumper.value === 'Pressed' ? 1 : 0))) {
        if (pair === '00') {
          armed = true;
          action = 'Forward';
        } else if (pair === '11') {
          action = armed ? 'Choose ' : 'Hold ';
          if (armed) crossings++;
          armed = false;
          action += crossings % 2 ? 'left' : 'right';
        } else action = pair === '10' ? 'Correct left' : 'Correct right';
      }
      if (bumper.value === 'Pressed') action = 'Stop';
      const wheel = (x, side) => {
        const back = action.endsWith(side);
        return rect(x - 18, 85, 36, 70, '#493960') + (action === 'Stop' ?
          line(x - 10, 120, x + 10, 120, gold, 4) : arrow(x, back ? 98 : 142, x, back ? 142 : 98, mint));
      };
      const eye = (x, bit) => dot(x, 69, 14, bit === '1' ? mint : ink) + label(x, 75, bit, '#100c1e');
      draw(ui, 225, label(180, 26, 'Left       Right') + rect(112, 45, 136, 120, '#322349') +
        eye(131, bits[0]) + eye(229, bits[1]) + wheel(90, 'left') + wheel(270, 'right') +
        label(180, 125, armed ? 'Armed' : 'Latched', gold) +
        trace.map((pair, i) => label(28 + i * 38, 203, pair, i === n - 1 ? gold : ink)).join(''),
        `Sample ${n} · ${bits} · ${action} · Junctions ${crossings} · Next turn ${crossings % 2 ? 'right' : 'left'}`);
    });
})();
