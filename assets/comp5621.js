(() => {
  const ink = '#efe5ff', mint = '#74e4d0', lilac = '#c7a2ff', gold = '#ffd083';
  const dim = '#846ea5', dark = '#190f2b', track = '#372452';
  const range = (name, min, max, value) =>
    `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}"></label>`;
  const select = (name, options) =>
    `<label>${name}<select>${options.map(s => `<option>${s}</option>`).join('')}</select></label>`;

  // Diagrams only use local labels, numeric values and the fixed options above.
  const text = (x, y, s, fill = ink) => `<text x="${x}" y="${y}" fill="${fill}">${s}</text>`;
  const rect = (x, y, w, h, fill) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const line = (x, y, u, v, stroke = dim, w = 1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${stroke}" stroke-width="${w}"/>`;
  const row = (xs, y, values, color) => xs.map((x, i) => text(x, y, values[i], color)).join('');
  function draw(ui, h, shapes, description) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${h}" aria-hidden="true">${shapes}</svg>`;
    ui.output.textContent = description;
  }

  mountExperiment('netTrain', 'Follow the last bit',
    'Each solid block is 1 ms of transmission. The thin trail shows the final bit reaching the next node. Change the number of packets or the propagation time per link.',
    range('Packets', 1, 6, 4) + range('Propagation (ms)', 0, 4, 2),
    (ui, packets, delay) => {
      const p = packets.valueAsNumber, d = delay.valueAsNumber;
      const first = 3 * (1 + d), last = first + p - 1, unit = 272 / last;
      const x = t => 68 + t * unit;
      let marks = '';
      for (let hop = 0; hop < 3; hop++) {
        const y = 22 + hop * 48;
        marks += text(32, y + 19, 'L' + (hop + 1)) + line(68, y + 14, 340, y + 14);
        for (let n = 0; n < p; n++) {
          const t = hop * (1 + d) + n;
          const color = n === p - 1 ? gold : lilac;
          marks += rect(x(t), y, unit - 1, 28, color) + text(x(t + 0.5), y + 20, n + 1, dark);
        }
        const end = hop * (1 + d) + p;
        marks += line(x(end), y + 14, x(end + d), y + 14, gold, 3) +
          line(x(end + d), y + 5, x(end + d), y + 24, gold, 2);
      }
      marks += line(68, 158, 340, 158) + text(68, 180, 0) + text(192, 180, 'Time (ms)') + text(339, 180, last);
      draw(ui, 194, marks, `${p} packets · Propagation ${d} ms per link · First arrival ${first} ms · Last arrival ${last} ms`);
    });

  mountExperiment('netCache', 'Move requests off the access link',
    'Twelve requests for 1 Mbit objects arrive per second. Compare the traffic on a 15 Mb/s link with the fraction served locally. Keep hit and miss delays fixed at 10 and 410 ms.',
    range('Hit rate (%)', 0, 100, 50),
    (ui, rate) => {
      const h = rate.valueAsNumber / 100, traffic = 12 * (1 - h);
      const marks = text(180, 25, 'Requests by destination') +
        rect(20, 39, 320, 23, lilac) + rect(20, 39, 320 * h, 23, mint) +
        text(87, 86, 'Cache', mint) + text(273, 86, 'Origin', lilac) +
        text(180, 125, 'Access link (Mb/s)') +
        rect(20, 139, 320, 23, track) + rect(20, 139, 320 * traffic / 15, 23, lilac) +
        row([20, 180, 336], 186, [0, 7.5, 15]);
      draw(ui, 200, marks, `Hits ${rate.valueAsNumber}% · ${traffic.toFixed(2)} Mb/s · Utilization ${(80 * (1 - h)).toFixed(1)}% · Mean ${410 - 4 * rate.valueAsNumber} ms`);
    });

  mountExperiment('netBuffer', 'Beat the playout deadline',
    'Each chunk adds 4 seconds of video only when it finishes. Compare the download bar with the playable time. Try an exact tie.',
    range('Encoding (Mb/s)', 1, 8, 6) + range('Goodput (Mb/s)', 1, 10, 4) + range('Buffered (s)', 0, 10, 5),
    (ui, encoding, goodput, buffered) => {
      const r = encoding.valueAsNumber, g = goodput.valueAsNumber, b = buffered.valueAsNumber;
      const t = 4 * r / g, stall = Math.max(0, t - b), left = Math.max(0, b - t) + 4;
      const scale = 300 / Math.max(10, t);
      const marks = text(180, 25, 'Already playable') +
        rect(30, 37, b * scale, 26, mint) + rect(30 + b * scale, 37, stall * scale, 26, gold) +
        line(30 + t * scale, 28, 30 + t * scale, 113, ink, 2) + rect(30, 77, t * scale, 26, lilac) +
        text(180, 135, 'Download') + line(30, 149, 330, 149) +
        row([30, 180, 330], 172, [0, 'Seconds', +Math.max(10, t).toFixed(1)]) +
        text(180, 205, stall ? 'Gold = stalled playback' : 'Playback continues', stall ? gold : mint);
      draw(ui, 219, marks, `${r} Mb/s over ${g} Mb/s · ${b} s buffered · Fetch ${t.toFixed(2)} s · Stall ${stall.toFixed(2)} s · After ${left.toFixed(2)} s`);
    });

  mountExperiment('netGap', 'Repair a six-packet flight',
    'One packet is lost. The receiver discards or saves packets after the gap. The sender gets all remaining ACKs before timeout. Every retry succeeds.',
    select('Protocol', ['GBN', 'SR']) + range('Lost packet', 0, 5, 2),
    (ui, protocol, lost) => {
      const k = lost.valueAsNumber, sr = protocol.value === 'SR';
      const retries = sr ? 1 : 6 - k;
      let marks = text(180, 25, 'At receiver before timeout') + text(180, 124, 'Sent again');
      for (let i = 0; i < 6; i++) {
        const x = 14 + 56 * i;
        const state = i < k ? 'OK' : i === k ? 'Lost' : sr ? 'Held' : 'Drop';
        const retry = i === k || (!sr && i > k);
        marks += rect(x, 40, 51, 32, i < k ? mint : i === k ? gold : lilac) + text(x + 25, 62, i, dark) +
          text(x + 25, 94, state) + rect(x, 137, 51, 32, retry ? gold : track) +
          text(x + 25, 159, retry ? i : '–', retry ? dark : ink);
      }
      draw(ui, 187, marks, `${protocol.value} · Lost ${k} · Buffered ${sr ? 5 - k : 0} · Resent ${retries} · Total sends ${6 + retries}`);
    });

  mountExperiment('netReno', 'Trace the window after a loss',
    'Start with a threshold of 8 segments. Choose the signal after round 6. Duplicate ACKs means three in a row. Samples show round starts after any temporary fast recovery. Slow start stops at the threshold.',
    select('Signal', ['Duplicate ACKs', 'Timeout', 'No loss']) + range('Round', 1, 12, 7),
    (ui, signal, round) => {
      const n = round.valueAsNumber, windows = [1], event = signal.selectedIndex;
      let threshold = 8;
      for (let i = 1; i < n; i++) {
        const before = windows.at(-1);
        if (i === 6 && event < 2) {
          threshold = before / 2;
          windows.push(event === 0 ? threshold : 1);
        } else windows.push(before < threshold ? Math.min(threshold, 2 * before) : before + 1);
      }
      let marks = text(180, 24, 'Window in segments') + line(17, 184, 345, 184);
      windows.forEach((v, i) => {
        const x = 19 + 27 * i;
        marks += rect(x, 184 - 8 * v, 21, 8 * v, i === n - 1 ? mint : lilac) +
          text(x + 10, 177 - 8 * v, v) + text(x + 10, 206, i + 1, lilac);
      });
      marks += text(180, 231, 'Round');
      draw(ui, 246, marks, `Round ${n} · cwnd ${windows.at(-1)} MSS · Threshold ${threshold} MSS · ${n <= 6 ? 'Before signal' : signal.value}`);
    });

  mountExperiment('netMtu', 'Split an IPv4 datagram',
    'A 20-byte header travels with every piece. Offsets count eight-byte units. Change the MTU or choose a payload that just fits.',
    select('Payload (bytes)', [3600, 1480, 1481, 400, 4000]) + select('MTU', [1500, 1280, 1000, 620]),
    (ui, payload, mtu) => {
      const size = Number(payload.value), m = Number(mtu.value);
      const capacity = m - 20, chunk = Math.floor(capacity / 8) * 8;
      const cols = [47, 140, 237, 320];
      let start = 0, count = 0, marks = row(cols, 27, ['Data', 'Total', 'Offset', 'MF'], lilac);
      const offsets = [];
      while (start < size) {
        const more = size - start > capacity;
        const n = more ? chunk : size - start;
        const y = 54 + count * 28, color = count % 2 ? mint : lilac;
        marks += row(cols, y, [n, n + 20, start / 8, more ? 1 : 0]) +
          rect(18 + 324 * start / size, y + 6, 324 * n / size, 4, color);
        offsets.push(start / 8);
        count++;
        start += n;
      }
      draw(ui, 53 + 28 * count, marks, `Pieces ${count} · Offsets ${offsets.join(', ')} · Total ${size + count * 20} bytes · Extra ${(count - 1) * 20} bytes`);
    });

  mountExperiment('netPrefix', 'Match the destination bits',
    'Move across the /28 and /26 boundaries. Switch to a different network to see the default route. Stars are unrestricted bits.',
    select('Network', ['203.0.113', '192.0.2']) + range('Last byte', 0, 255, 70),
    (ui, net, octet) => {
      const bits = octet.valueAsNumber.toString(2).padStart(8, '0');
      const rules = [[28, '0100', 'C'], [26, '01', 'B'], [24, '', 'A'], [0, '', 'D']];
      let best, marks = text(180, 26, 'Low byte   ' + bits, mint);
      rules.forEach(([len, pattern, port], i) => {
        const fits = !len || (net.selectedIndex === 0 && bits.startsWith(pattern));
        const chosen = fits && !best;
        if (chosen) best = `/${len} → ${port}`;
        const y = 61 + i * 35;
        if (chosen) marks += rect(10, y - 23, 340, 32, track);
        marks += row([43, 143, 248, 322], y,
          ['/' + len, pattern.padEnd(8, '*'), chosen ? 'Best' : fits ? 'Match' : 'Miss', port], chosen ? gold : ink);
      });
      draw(ui, 190, marks, `${net.value}.${octet.valueAsNumber} · ${bits} · ${best}`);
    });

  mountExperiment('netPaths', 'Build a shortest-path tree',
    'Start at A. Advance the number of settled nodes and change the cost of BC. Gold links form the current route to D. Ties keep the first predecessor found.',
    range('BC cost', 1, 8, 1) + range('Settled', 1, 4, 4),
    (ui, cost, count) => {
      const points = [[36, 102], [180, 28], [180, 173], [324, 102]];
      const edges = [[0, 1, 2], [0, 2, 6], [1, 2, cost.valueAsNumber], [1, 3, 5], [2, 3, 2]];
      const dist = [0, Infinity, Infinity, Infinity], prev = [], order = [];
      const nodes = [0, 1, 2, 3], name = i => 'ABCD'[i];
      while (order.length < count.valueAsNumber) {
        const node = nodes.filter(i => !order.includes(i)).sort((a, b) => dist[a] - dist[b])[0];
        order.push(node);
        for (const [a, b, w] of edges) {
          if (a !== node && b !== node) continue;
          const next = a === node ? b : a;
          if (dist[node] + w < dist[next]) {
            dist[next] = dist[node] + w;
            prev[next] = node;
          }
        }
      }
      const path = [];
      if (Number.isFinite(dist[3])) {
        for (let i = 3; i !== undefined; i = prev[i]) path.unshift(i);
      }
      let marks = '';
      for (const [a, b, w] of edges) {
        const [x, y] = points[a], [u, v] = points[b];
        const active = path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1;
        const mx = (x + u) / 2, my = (y + v) / 2;
        marks += line(x, y, u, v, active ? gold : dim, active ? 4 : 2) +
          rect(mx - 11, my - 12, 22, 24, dark) + text(mx, my + 6, w);
      }
      points.forEach(([x, y], i) => {
        marks += `<circle cx="${x}" cy="${y}" r="20" fill="${order.includes(i) ? mint : lilac}"/>` +
          text(x, y + 6, name(i), dark);
      });
      marks += row([47, 136, 224, 313], 222, dist.map((d, i) => name(i) + ' ' + (Number.isFinite(d) ? d : '∞')));
      const route = path.length ? `${path.map(name).join(' → ')} · Cost ${dist[3]}` : 'D unknown';
      draw(ui, 237, marks, `BC ${cost.valueAsNumber} · Settled ${order.map(name).join('')} · ${route} · ${order.includes(3) ? 'Final' : 'Tentative'}`);
    });

  mountExperiment('netSlots', 'Find the most productive slot',
    'Each station tries independently. The bar partitions one slotted opportunity. Compare the success rate with the two-interval model for pure ALOHA at the same probability.',
    range('Stations', 1, 12, 4) + range('Attempt (%)', 0, 100, 25),
    (ui, stations, attempt) => {
      const n = stations.valueAsNumber, p = attempt.valueAsNumber / 100;
      const idle = (1 - p) ** n, one = n * p * (1 - p) ** (n - 1);
      const many = Math.max(0, 1 - idle - one), pure = one * (1 - p) ** (n - 1);
      const percent = v => (v * 100).toFixed(2) + '%';
      let marks = text(180, 24, 'Slotted outcomes');
      let x = 20;
      [idle, one, many].forEach((v, i) => {
        const color = [lilac, mint, gold][i];
        marks += rect(x, 40, 320 * v, 30, color) +
          text(65 + 115 * i, 96, ['Idle', 'Success', 'Collision'][i], color) +
          text(65 + 115 * i, 120, percent(v));
        x += 320 * v;
      });
      marks += text(180, 159, 'Pure ALOHA success') + rect(20, 174, 320, 24, track) +
        rect(20, 174, 320 * pure, 24, mint) + text(180, 223, percent(pure), mint);
      draw(ui, 237, marks, `N = ${n} · p = ${attempt.valueAsNumber}% · Slotted ${percent(one)} · Pure ${percent(pure)} · Best slotted p = ${percent(1 / n)}`);
    });

  mountExperiment('netSwitch', 'Watch the forwarding table grow',
    'A and D share port 1. B uses port 2 and C uses port 3. Replay the arrivals. The table is shown just after learning the current source.',
    range('Frame', 1, 5, 1),
    (ui, step) => {
      const frames = [['A', 'B', 1], ['B', 'A', 2], ['C', 'B', 3], ['D', 'A', 1], ['A', 'All', 1]];
      const table = {}, n = step.valueAsNumber;
      for (const [source, , port] of frames.slice(0, n)) table[source] = port;
      const [from, to, input] = frames[n - 1], dest = table[to];
      const send = [1, 2, 3].filter(port => port !== input && (!dest || port === dest));
      const action = !dest ? 'Flood' : dest === input ? 'Filter' : 'Forward';
      let marks = text(180, 27, `Frame ${n}   ${from} → ${to}`) + rect(23, 42, 314, 40, track) +
        text(180, 68, 'Learning switch');
      [1, 2, 3].forEach((v, i) => {
        const x = 70 + 110 * i, out = send.includes(v);
        const color = v === input ? lilac : out ? mint : dim;
        marks += line(x, 82, x, 110, color, 3) + rect(x - 43, 110, 86, 32, color) +
          text(x, 132, `Port ${v}`, dark) + text(x, 165, v === input ? 'In' : out ? 'Out' : 'Idle', color);
      });
      marks += text(180, 200, 'Known ports') +
        row([49, 136, 224, 311], 226, [...'ABCD'].map(s => s + ' ' + (table[s] || '–')), mint);
      draw(ui, 240, marks, `${from} → ${to} · Learn ${from} on ${input} · ${action} · Output ${send.join(', ') || 'none'}`);
    });
})();
