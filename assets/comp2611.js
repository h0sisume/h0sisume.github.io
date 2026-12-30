(() => {
  const bits = n => n.toString(2).padStart(4, '0');
  const signed = n => n < 8 ? n : n - 16;
  const hex = n => n.toString(16).toUpperCase();

  mountExperiment('carry', 'Does the sum fit?',
    'Set the two unsigned inputs. The same bits also represent signed values. The extra bit on the left is the carry out.',
    `<label>A<input type="range" min="0" max="15" value="7"></label>
     <label>B<input type="range" min="0" max="15" value="1"></label>`,
    ({ cells, output }, first, second) => {
      const a = first.valueAsNumber, b = second.valueAsNumber;
      const sum = a + b, low = sum & 15;
      const carry = sum >> 4;
      const overflow = ((a & 7) + (b & 7) >= 8) !== Boolean(carry);
      const row = (label, prefix, value) => `<div><span>${label}</span><span>${prefix}</span>${
        [...bits(value)].map(bit => `<span>${bit}</span>`).join('')
      }</div>`;
      cells.innerHTML = row('A', '', a) + row('+ B', '', b) + row('Sum', carry, low);
      output.textContent = `Unsigned ${a} + ${b} = ${sum} · Carry ${carry} · Signed (${signed(a)}) + (${signed(b)}) = ${signed(a) + signed(b)} · ${overflow ? 'Overflow' : 'Fits'} · Stored ${bits(low)} (signed ${signed(low)})`;
    });

  mountExperiment('byteorder', 'Which byte does the load see?',
    'Store 0x8123AB45 at 0x1000. Select the memory layout and a byte offset, then compare the two load instructions.',
    `<label>Byte order<select><option value="little">Little-endian</option><option value="big">Big-endian</option></select></label>
     <label>Offset<input type="range" min="0" max="3" value="1"></label>`,
    ({ cells, output }, order, offset) => {
      const bytes = [0x81, 0x23, 0xAB, 0x45];
      if (order.value === 'little') bytes.reverse();
      const index = offset.valueAsNumber, byte = bytes[index];
      const value = byte < 128 ? byte : byte - 256;
      cells.innerHTML = bytes.map((n, i) => `<div class="${i === index ? 'hit' : ''}"><small>+${i}</small><b>${hex(n)}</b></div>`).join('');
      output.textContent = `0x${hex(0x1000 + index)} → 0x${hex(byte)} · lbu = ${byte} · lb = ${value} (0x${hex(value >>> 0).padStart(8, '0')})`;
    });

  mountExperiment('pipeline', 'Find the empty execution slot',
    'A loads a word, B uses it and C is independent. Compare cycle 4 in both orders, then find B in cycle 5.',
    `<label>Order<select><option>ABC</option><option>ACB</option></select></label>
     <label>Cycle<input type="range" min="1" max="8" value="4"></label>`,
    ({ cells, output }, order, clock) => {
      const stalls = order.value === 'ABC';
      const total = stalls ? 8 : 7;
      clock.max = total;
      const cycle = clock.valueAsNumber;
      const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
      const slots = stages.map(() => '–');
      [...order.value].forEach((instruction, index) => {
        // The load keeps moving while both younger instructions wait in cycle 4.
        const delayed = stalls && index > 0 && cycle >= 4;
        const stage = cycle - 1 - index - Number(delayed);
        if (stage >= 0 && stage < stages.length) slots[stage] = instruction;
      });
      const bubble = stalls && cycle === 4;
      cells.innerHTML = slots.map((value, i) => `<div class="${i === 2 ? 'hit' : ''}">
        <small>${stages[i]}</small><b>${value}</b></div>`).join('');
      const active = stages.flatMap((name, i) => slots[i] === '–' ? [] : [`${name} ${slots[i]}`]);
      const event = bubble ? ' · EX bubble, B waits in ID'
        : cycle === 4 ? ' · C fills the gap' : cycle === 5 ? ' · B uses the forwarded word' : '';
      output.textContent = `Cycle ${cycle} of ${total} · ${active.join(' / ')}${event} · ${stalls ? 'One stall' : 'No stalls'}`;
    });

  mountExperiment('cachelines', 'Replay eight memory reads',
    'Read byte addresses 0, 3, 16, 0, 4, 19, 32, 0. Each cell holds a block number. Two-way sets evict the least recently used block.',
    `<label>Mapping<select><option value="1">Direct</option><option value="2">Two-way</option></select></label>
     <label>Read<input type="range" min="1" max="8" value="4"></label>`,
    ({ cells, output }, mapping, step) => {
      const ways = Number(mapping.value), count = step.valueAsNumber;
      const addresses = [0, 3, 16, 0, 4, 19, 32, 0];
      const lines = Array.from({ length: 4 }, (_, i) => ({ set: Math.floor(i / ways), block: null, last: -1 }));
      let hits = 0, selected, outcome;
      for (let i = 0; i < count; i++) {
        const block = Math.floor(addresses[i] / 4);
        const set = lines.filter(line => line.set === block % (4 / ways));
        selected = set.find(line => line.block === block);
        if (selected) {
          hits++;
          outcome = 'Hit';
        } else {
          selected = set.reduce((a, b) => a.last <= b.last ? a : b);
          outcome = selected.block === null ? 'Miss, fill empty line' : `Miss, evict block ${selected.block}`;
          selected.block = block;
        }
        selected.last = i;
      }
      cells.innerHTML = lines.map((line, i) => `<div class="${line === selected ? 'hit' : ''}">
        <small>${ways === 1 ? 'Line ' + i : 'Set ' + line.set}</small><b>${line.block ?? '–'}</b></div>`).join('');
      output.textContent = `Read ${count} · Address ${addresses[count - 1]} → block ${selected.block}, ${ways === 1 ? 'line' : 'set'} ${selected.set} · ${outcome} · Hits ${hits}/${count}`;
    });
})();
