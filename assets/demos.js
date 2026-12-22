// These small simulations mirror the examples without running untrusted code.
(() => {
  function mount(id, title, body) {
    const section = document.querySelector('[data-demo="' + id + '"]');
    if (!section) return null;
    const lab = document.createElement('div');
    lab.className = 'lab ' + id;
    lab.setAttribute('role', 'group');
    lab.setAttribute('aria-label', title);
    lab.innerHTML = `<div class="lab-caption">Try it</div>
      <h4>${title}</h4>${body}
      <div class="cells"></div>
      <output aria-live="polite"></output>
      <div class="controls"></div>`;
    section.append(lab);
    return {
      lab,
      cells: lab.querySelector('.cells'),
      output: lab.querySelector('output'),
      controls: lab.querySelector('.controls'),
    };
  }

  function byteLab() {
    const ui = mount('byte', 'Build an unsigned byte',
      '<p>Toggle a bit to add or remove its weight. Which bit changes A to a?</p>');
    if (!ui) return;
    const { cells, output, controls } = ui;
    let value = 65;
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    function draw() {
      weights.forEach((weight, i) => {
        const on = Boolean(value & weight);
        const bit = cells.children[i];
        bit.setAttribute('aria-pressed', String(on));
        bit.lastElementChild.textContent = Number(on);
      });
      const ascii = value > 127 ? 'outside ASCII'
        : value === 32 ? 'space'
        : value < 32 || value === 127 ? 'control' : String.fromCharCode(value);
      const hex = value.toString(16).toUpperCase().padStart(2, '0');
      output.textContent = `Decimal ${value} · Hex 0x${hex} · ASCII ${ascii}`;
    }
    weights.forEach(weight => {
      const bit = document.createElement('button');
      bit.innerHTML = `<small>${weight}</small><b></b>`;
      bit.setAttribute('aria-label', 'Bit with weight ' + weight);
      bit.onclick = () => { value ^= weight; draw(); };
      cells.append(bit);
    });
    controls.innerHTML = '<button>Reset</button>';
    controls.firstChild.onclick = () => { value = 65; draw(); };
    draw();
  }

  function searchLab() {
    const ui = mount('binary', 'Step through binary search',
      '<p>Choose 20 to see what happens when a value is missing. The highlighted cell is the midpoint.</p>');
    if (!ui) return;
    const { cells, output, controls } = ui;
    const data = [3, 8, 12, 19, 24, 31, 42];
    let lo, hi, mid, finished;
    controls.innerHTML = `<label>Target <select>
      <option>3</option><option>19</option><option>20</option>
      <option>24</option><option selected>31</option><option>42</option>
    </select></label><button>Compare</button><button>Reset</button>`;
    const target = controls.querySelector('select');
    const [step, reset] = controls.querySelectorAll('button');
    function draw(message) {
      const empty = lo > hi;
      finished = finished || empty;
      mid = lo + Math.floor((hi - lo) / 2);
      cells.innerHTML = data.map((value, i) => {
        const state = (i < lo || i > hi) ? 'out' : i === mid ? 'hit' : '';
        return `<div class="${state}"><small>${i}</small><b>${value}</b></div>`;
      }).join('');
      step.disabled = finished;
      const range = empty ? `lo = ${lo} > hi = ${hi}. Return −1.`
        : `lo = ${lo}, mid = ${mid}, hi = ${hi}`;
      output.textContent = message + (finished && !empty ? '' : range);
    }
    reset.onclick = target.onchange = () => {
      lo = 0;
      hi = data.length - 1;
      finished = false;
      draw('');
    };
    step.onclick = () => {
      const goal = Number(target.value);
      if (data[mid] === goal) {
        finished = true;
        draw(`Found ${goal}. Return index ${mid}.`);
      } else if (data[mid] < goal) {
        lo = mid + 1;
        draw(`${data[mid]} < ${goal}. Move right. `);
      } else {
        hi = mid - 1;
        draw(`${data[mid]} > ${goal}. Move left. `);
      }
    };
    reset.onclick();
  }

  function pointerLab() {
    const ui = mount('pointers', 'Follow the pointers',
      '<p>Step through the four statements above. Each step highlights the object that changed.</p>');
    if (!ui) return;
    const { cells, output, controls } = ui;
    // The nodes occupy the same two columns throughout. Only p can change its target.
    cells.innerHTML = `<b>p <small>(*link)</small></b><b>q</b>
      <svg viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true">
        <defs><marker id="point" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="currentColor"/>
        </marker></defs>
        <g stroke="currentColor" stroke-width="1.4" fill="none" marker-end="url(#point)">
          <path class="from-p"/><path d="M156 1 V48"/>
        </g>
      </svg>
      <b>x = <span></span> <small>(alias)</small></b><b>y = <span></span></b>`;
    const [p, , x, y] = cells.querySelectorAll('b');
    const pointer = cells.querySelector('.from-p');
    const steps = [
      [4, 9, null, 'Start with p pointing to x and q pointing to y. The pointer link holds the address of p.'],
      [9, 9, x, '*p = *q; copies the value 9 into x. Both pointers keep their addresses.'],
      [9, 9, p, 'p = q; copies an address. Both pointers now point to y.'],
      [9, 12, y, '**link = 12; follows link to p, then p to y.'],
      [10, 12, x, '++alias; increments x. The reference still names x even after p moved.'],
    ];
    controls.innerHTML = '<button>Next</button><button>Back</button><button>Reset</button>';
    const [next, back, reset] = controls.querySelectorAll('button');
    function show(i) {
      const [a, b, changed, message] = steps[i];
      pointer.setAttribute('d', i < 2 ? 'M50 1 V48' : 'M50 1 C50 26 140 19 140 48');
      x.querySelector('span').textContent = a;
      y.querySelector('span').textContent = b;
      for (const node of [p, x, y]) node.classList.toggle('hit', node === changed);
      output.textContent = i + '/4 · ' + message;
      next.disabled = i === steps.length - 1;
      back.disabled = i === 0;
      next.onclick = () => show(i + 1);
      back.onclick = () => show(i - 1);
    }
    reset.onclick = () => show(0);
    show(0);
  }

  function queueLab() {
    const ui = mount('queue', 'Run a circular queue',
      '<p>Enqueue 34, then dequeue once. Watch the front move without shifting any stored values.</p>');
    if (!ui) return;
    const { cells, output, controls } = ui;
    let data, front, count;
    controls.innerHTML = `<label>Value <input type="number" min="-99" max="999" required></label>
      <button>Enqueue</button><button>Dequeue</button><button>Reset</button>`;
    const input = controls.querySelector('input');
    const [push, pop, reset] = controls.querySelectorAll('button');
    const capacity = 5;
    const next = () => (front + count) % capacity;
    function draw(action) {
      const order = [];
      for (let i = 0; i < count; ++i) order.push(data[(front + i) % capacity]);
      cells.innerHTML = data.map((item, i) => {
        const state = count && i === front ? 'hit' : i === next() ? 'next' : '';
        const label = state === 'hit' ? 'front' : state;
        return `<div class="${state}"><small>${i}</small><b>${item ?? '·'}</b><small>${label}</small></div>`;
      }).join('');
      output.textContent = `${action}Queue [${order.join(', ')}] · count = ${count}` +
        (count === capacity ? ' · full' : count === 0 ? ' · empty' : '');
      push.disabled = count === capacity;
      pop.disabled = count === 0;
    }
    push.onclick = () => {
      if (!input.reportValidity()) return;
      const i = next();
      data[i] = input.valueAsNumber;
      ++count;
      draw(`Added ${data[i]} at slot ${i}. `);
    };
    pop.onclick = () => {
      const old = data[front];
      data[front] = null;
      front = (front + 1) % capacity;
      --count;
      draw(`Removed ${old}. `);
    };
    reset.onclick = () => {
      data = [21, null, null, 8, 13];
      front = 3;
      count = 3;
      input.value = 34;
      draw('');
    };
    reset.onclick();
  }

  byteLab();
  searchLab();
  pointerLab();
  queueLab();
})();
