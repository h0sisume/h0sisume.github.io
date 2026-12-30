(() => {
  const lilac = '#c7a2ff', mint = '#74e4d0', gold = '#ffd083', grid = '#786791';
  const names = ['A', 'B', 'C'];
  const colors = [lilac, mint, gold];
  const select = (name, items, initial = items[0]) => `<label>${name}<select>${items.map(value =>
    `<option${value === initial ? ' selected' : ''}>${value}</option>`).join('')}</select></label>`;
  const range = (name, min, max, value) =>
    `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}"></label>`;

  // All labels come from the fixed examples or numeric calculations.
  const text = (x, y, value, color = '#ede4ff') =>
    `<text x="${x}" y="${y}" fill="${color}">${value}</text>`;
  const box = (x, y, w, h, color) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
  const line = (x, y, u, v, color = grid, width = 1) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}"/>`;
  const row = (y, items, xs, color) => items.map((v, i) => text(xs[i], y, v, color)).join('');
  function draw(ui, height, marks, result) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${height}" aria-hidden="true">${marks}</svg>`;
    ui.output.textContent = result;
  }

  mountExperiment('cpuQueue', 'Compare three jobs on one core',
    'A, B and C arrive at 0, 1 and 2 with bursts of 6, 3 and 1. Try round robin with different slices, then compare first response and total waiting under the other policies.',
    select('Policy', ['RR', 'FCFS', 'SJF', 'SRTF']) + range('RR quantum', 1, 6, 2),
    (ui, policy, quantum) => {
      const mode = policy.value, q = quantum.valueAsNumber;
      quantum.disabled = mode !== 'RR';
      const bursts = [6, 3, 1], left = [...bursts], start = [], end = [], ready = [0];
      let time = 0, chart = '';
      while (ready.length) {
        if (mode === 'SJF' || mode === 'SRTF') ready.sort((i, j) => left[i] - left[j] || i - j);
        const id = ready.shift();
        const from = time;
        start[id] ??= from;
        const slice = mode === 'RR' ? q : left[id];
        do {
          left[id]--;
          time++;
          if (time < names.length) ready.push(time);
          if (mode === 'SRTF' && ready.some(i => left[i] < left[id])) break;
        } while (left[id] && time - from < slice);
        if (left[id]) ready.push(id);
        else end[id] = time;
        chart += box(20 + 32 * from, 15, 32 * (time - from) - 2, 32, colors[id]) +
          text(19 + 16 * (time + from), 36, names[id], '#130922') + text(20 + 32 * from, 66, from);
      }
      const xs = [32, 100, 176, 250, 319];
      chart += text(340, 66, time) + row(99, ['Job', 'Start', 'End', 'Wait', 'Turn'], xs, lilac);
      const waits = end.map((v, i) => v - i - bursts[i]);
      const mean = items => (items.reduce((sum, v) => sum + v) / items.length).toFixed(2);
      names.forEach((name, i) => {
        chart += row(126 + i * 26, [name, start[i], end[i], waits[i], end[i] - i], xs);
      });
      const title = mode === 'RR' ? `RR q = ${q}` : mode;
      draw(ui, 194, chart, `${title} · Mean wait = ${mean(waits)} · Mean response = ${mean(start.map((v, i) => v - i))} · Completion A/B/C = ${end.join('/')}`);
    });

  mountExperiment('lostUpdate', 'Replay two increments',
    'Move through six instructions. Compare registers with the shared count, then change the order while keeping the same step.',
    select('Order', ['Overlap', 'Serial']) + range('Step', 0, 6, 3),
    (ui, order, step) => {
      const n = step.valueAsNumber, sequence = order.value === 'Overlap' ? [0, 1, 0, 1, 0, 1] : [0, 0, 0, 1, 1, 1];
      const pc = [0, 0], reg = ['–', '–'];
      let value = 7, marks = '', action = 'Ready';
      for (let i = 0; i < n; i++) {
        const id = sequence[i], op = pc[id]++;
        if (op === 0) reg[id] = value;
        if (op === 1) reg[id]++;
        if (op === 2) value = reg[id];
        action = names[id] + ' ' + ['loads', 'adds to get', 'stores'][op] + ' ' + reg[id];
      }
      for (const id of [0, 1]) {
        const x = 17 + id * 177;
        marks += text(x + 74, 25, `${names[id]} register ${reg[id]}`);
        ['Load', 'Add', 'Store'].forEach((op, i) => {
          const done = i < pc[id], y = 40 + 33 * i;
          marks += box(x, y, 149, 29, done ? colors[id] : '#34244d') +
            text(x + 74, y + 20, op, done ? '#130922' : '#dbcaec');
        });
      }
      const status = n < 6 ? action : value === 9 ? 'Both counted' : 'Lost update';
      draw(ui, 185, marks + text(180, 167, `Shared count = ${value}`, gold),
        `Step ${n}/6 · A = ${reg[0]} · B = ${reg[1]} · Shared = ${value} · ${status}`);
    });

  mountExperiment('bankerGrant', 'Try a resource request',
    'Start with one X and one Y free. Change the caller or the request. Each trial begins from the original allocation. The table shows the tentative state only when the request fits.',
    select('Caller', names) + range('Request X', 0, 3, 1) + range('Request Y', 0, 2, 0),
    (ui, caller, x, y) => {
      const id = caller.selectedIndex, request = [x.valueAsNumber, y.valueAsNumber];
      const holds = [[1, 0], [1, 1], [1, 1]], need = [[2, 2], [1, 1], [2, 1]], free = [1, 1];
      const fits = (a, b) => a.every((v, i) => v <= b[i]);
      const pair = a => '(' + a.join(', ') + ')';
      const order = [];
      let result;
      if (!fits(request, need[id])) result = 'Reject · Exceeds claim';
      else if (!fits(request, free)) result = 'Wait · Unavailable';
      else {
        request.forEach((v, i) => {
          free[i] -= v;
          holds[id][i] += v;
          need[id][i] -= v;
        });
        const work = [...free];
        while (order.length < names.length) {
          const next = need.findIndex((v, i) => !order.includes(i) && fits(v, work));
          if (next < 0) break;
          order.push(next);
          holds[next].forEach((v, i) => { work[i] += v; });
        }
        result = order.length === names.length
          ? 'Safe · ' + order.map(i => names[i]).join(' → ') : 'Unsafe · Roll back';
      }
      const xs = [38, 119, 224, 319];
      let marks = row(27, ['Job', 'Holds', 'Needs', 'Order'], xs, lilac);
      names.forEach((name, i) => {
        if (i === id) marks += box(9, 41 + 35 * i, 342, 32, '#482874');
        marks += row(63 + 35 * i, [name, pair(holds[i]), pair(need[i]), order.indexOf(i) + 1 || '–'], xs);
      });
      draw(ui, 184, marks + text(180, 169, 'Free in table ' + pair(free), mint),
        `${caller.value} requests ${pair(request)} · ${result}`);
    });

  mountExperiment('pageLookup', 'Translate a six-bit address',
    'The first two bits choose a page. The last four give the offset. Compare 15 and 16, then try a write or visit either of the last two pages.',
    range('Address', 0, 63, 29) + select('Access', ['Read', 'Write']),
    (ui, address, access) => {
      const v = address.valueAsNumber, p = Math.floor(v / 16), offset = v % 16;
      const bits = v.toString(2).padStart(6, '0'), frames = [5, 2];
      const status = p === 3 ? 'Unmapped' : p === 2 ? 'Page fault · Fetch page'
        : p === 0 && access.value === 'Write' ? 'Protection fault'
        : `Frame ${frames[p]} · Physical byte = ${frames[p] * 16 + offset}`;
      let marks = text(80, 24, 'Page') + text(231, 24, 'Offset');
      [...bits].forEach((bit, i) => {
        const x = 34 + i * 48 + (i > 1 ? 8 : 0);
        marks += box(x, 35, 42, 33, i < 2 ? lilac : mint) + text(x + 21, 57, bit, '#130922');
      });
      ['Frame 5 · R', 'Frame 2 · RW', 'Absent · RW', 'Unmapped'].forEach((label, i) => {
        const y = 85 + i * 31;
        if (i === p) marks += box(31, y, 298, 29, '#492778');
        marks += text(77, y + 20, 'Page ' + i) + text(228, y + 20, label, i === p ? gold : lilac);
      });
      draw(ui, 218, marks, `${access.value} ${v} · Page ${p} · Offset ${offset} · ${status}`);
    });

  mountExperiment('pageTrace', 'Replay a page reference string',
    'Read each column after its reference. F marks a fault and H a hit. Change the frame count from three to four or stop early to inspect the replacement decision.',
    select('Policy', ['FIFO', 'LRU', 'OPT']) + range('Frames', 2, 5, 3) + range('References', 1, 12, 12),
    (ui, policy, count, step) => {
      const refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
      const size = count.valueAsNumber, n = step.valueAsNumber;
      const slots = [], loaded = [], recent = [];
      let faults = 0, marks = '', event;
      refs.forEach((v, i) => {
        const x = 18 + i * 29;
        marks += text(x, 23, v, i < n ? lilac : grid);
        if (i >= n) return;
        let slot = slots.indexOf(v);
        const miss = slot < 0;
        if (miss) {
          faults++;
          slot = slots.length;
          if (slot === size) {
            const score = slots.map((page, j) => {
              if (policy.value === 'FIFO') return -loaded[j];
              if (policy.value === 'LRU') return -recent[j];
              const next = refs.indexOf(page, i + 1);
              return next < 0 ? Infinity : next;
            });
            slot = score.indexOf(Math.max(...score));
          }
          event = slot === slots.length ? 'Fill empty frame' : 'Evict ' + slots[slot];
          slots[slot] = v;
          loaded[slot] = i;
        } else event = 'Hit';
        recent[slot] = i;
        for (let j = 0; j < size; j++) {
          const active = j === slot, y = 36 + j * 31;
          marks += box(x - 13, y, 26, 28, active ? (miss ? gold : mint) : '#302049') +
            text(x, y + 20, slots[j] ?? '–', active ? '#130922' : '#ede4ff');
        }
        marks += text(x, 56 + size * 31, miss ? 'F' : 'H', miss ? gold : mint);
      });
      draw(ui, 70 + 31 * size, marks,
        `${policy.value} · ${size} frames · Faults = ${faults}/${n} · Page ${refs[n - 1]} · ${event}`);
    });

  mountExperiment('diskArm', 'Trace the disk head',
    'Read moves from top to bottom. The head starts at 40. Dashed lines count the circular return. The sweep direction affects SCAN, LOOK and their circular variants.',
    select('Policy', ['LOOK', 'SCAN', 'C-LOOK', 'C-SCAN', 'FCFS', 'SSTF']) + select('Direction', ['Up', 'Down']),
    (ui, policy, direction) => {
      const pending = [70, 12, 86, 35, 57], mode = policy.value;
      const up = direction.value === 'Up', start = 40, path = [start];
      let wrap = -1;
      direction.disabled = ['FCFS', 'SSTF'].includes(mode);
      if (mode === 'FCFS') path.push(...pending);
      else if (mode === 'SSTF') {
        while (pending.length) {
          const head = path.at(-1);
          pending.sort((a, b) => Math.abs(a - head) - Math.abs(b - head));
          path.push(pending.shift());
        }
      } else {
        pending.sort((a, b) => up ? a - b : b - a);
        const first = pending.filter(v => up ? v > start : v < start);
        const rest = pending.filter(v => !first.includes(v));
        const ends = mode.endsWith('SCAN');
        path.push(...first);
        if (ends) path.push(up ? 99 : 0);
        if (mode.startsWith('C-')) {
          wrap = path.length;
          if (ends) path.push(up ? 0 : 99);
          path.push(...rest);
        } else path.push(...rest.reverse());
      }
      const X = v => 53 + v * 2.9;
      let distance = 0, marks = line(35, 29, 35, 51 + 26 * (path.length - 1));
      for (const tick of [0, 20, 40, 60, 80, 99]) {
        marks += text(X(tick), 21, tick, lilac) + line(X(tick), 30, X(tick), 41 + 26 * (path.length - 1));
      }
      path.forEach((v, i) => {
        const y = 41 + 26 * i;
        if (i) {
          distance += Math.abs(v - path[i - 1]);
          const segment = line(X(path[i - 1]), y - 26, X(v), y, mint, 2.5);
          marks += i === wrap ? `<g stroke-dasharray="5 4">${segment}</g>` : segment;
        }
        marks += `<circle cx="${X(v)}" cy="${y}" r="5" fill="${i ? gold : lilac}"/>` +
          text(18, y + 5, v, i ? gold : lilac);
      });
      draw(ui, 62 + 26 * (path.length - 1), marks,
        `${mode} · Travel = ${distance} cylinders · ${path.join(' → ')}`);
    });

  mountExperiment('inodePath', 'Follow an inode pointer',
    'Choose a logical block near a boundary. Each box below the inode represents one uncached read. The inode itself is already in memory.',
    select('Logical block', [0, 11, 12, 1035, 1036, 2063, 1049611, 1049612], 1036),
    (ui, field) => {
      const block = Number(field.value), fan = 1024;
      let offset = block, level = 0;
      if (offset >= 12) {
        offset -= 12;
        level = 1;
        while (offset >= fan ** level) {
          offset -= fan ** level;
          level++;
        }
      }
      const slots = Array.from({ length: level }, (_, i) => Math.floor(offset / fan ** (level - i - 1)) % fan);
      const kind = ['Direct', 'Single indirect', 'Double indirect', 'Triple indirect'][level];
      const root = level ? kind : 'Direct slot ' + block;
      const stages = ['Inode · ' + root, ...slots.map(s => 'Index slot ' + s), 'Data block ' + block];
      let marks = '';
      stages.forEach((v, i) => {
        const y = 12 + 49 * i;
        if (i) marks += line(180, y - 13, 180, y, lilac, 2);
        marks += box(30, y, 300, 36, !i ? '#4e3277' : i > level ? mint : '#302049') +
          text(180, y + 24, v, i > level ? '#130922' : '#ede4ff');
      });
      const route = level ? 'Slots ' + slots.join(' → ') : 'Slot ' + block;
      draw(ui, 49 * stages.length + 11, marks, `Block ${block} · ${kind} · ${route} · Reads = ${level + 1}`);
    });

  mountExperiment('accessCell', 'Check a right in the access matrix',
    'Pick a domain, object and operation. Read across to see the caller’s rights or down to see who can use the object. The outlined cell decides the request.',
    select('Domain', ['Preview', 'Editor', 'Spooler']) + select('Object', ['Draft', 'Queue', 'Printer']) +
      select('Operation', ['Read', 'Write', 'Append', 'Remove', 'Print']),
    (ui, domain, object, operation) => {
      const rights = [
        [['Read'], [], []],
        [['Read', 'Write'], ['Append'], []],
        [[], ['Read', 'Remove'], ['Print']],
      ];
      const r = domain.selectedIndex, c = object.selectedIndex;
      const allowed = rights[r][c].includes(operation.value);
      let marks = box(3, 37 + r * 51, 354, 51, '#282039') + box(88 + c * 90, 3, 88, 187, '#402863');
      marks += `<rect x="${88 + c * 90}" y="${37 + r * 51}" width="88" height="51" fill="#190e2b" stroke="${allowed ? mint : gold}" stroke-width="2"/>`;
      rights.forEach((cells, i) => {
        marks += text(45, 67 + i * 51, domain.options[i].text);
        cells.forEach((ops, j) => {
          const x = 132 + j * 90, y = 67 + i * 51;
          if (i === 0) marks += text(x, 25, object.options[j].text);
          if (ops.length < 2) marks += text(x, y, ops[0] || '–');
          else marks += text(x, y - 10, ops[0]) + text(x, y + 10, ops[1]);
        });
      });
      draw(ui, 195, marks, `${domain.value} · ${operation.value} on ${object.value} · ${allowed ? 'Allowed' : 'Denied'}`);
    });
})();
