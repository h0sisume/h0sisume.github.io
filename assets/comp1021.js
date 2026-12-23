// These controls model the notes' examples locally. They never execute reader input.
(() => {
  function sliders(ui, specs, update) {
    ui.controls.innerHTML = specs.map(([name, min, max, value]) =>
      `<label>${name}<input type="range" min="${min}" max="${max}" value="${value}"></label>`
    ).join('') + '<button type="button">Reset</button>';
    const inputs = [...ui.controls.querySelectorAll('input')];
    function draw() {
      update(...inputs.map(input => input.valueAsNumber));
    }
    ui.controls.oninput = draw;
    ui.controls.querySelector('button').onclick = () => {
      for (const input of inputs) input.value = input.defaultValue;
      draw();
    };
    draw();
  }

  function cycle() {
    const ui = mountCourseDemo('cycle', 'Track the colour cycle',
      '<p>Gold starts at t = 1. Try t = 0, then move forward three steps. Which part of the calculation changes?</p>');
    if (!ui) return;
    const colours = ['gold', 'mint', 'plum'];
    ui.cells.innerHTML = colours.map((name, i) =>
      `<div><small>index ${i}</small><b>${name}</b></div>`).join('');
    sliders(ui, [['Time', 0, 12, 1]], t => {
      // JavaScript's remainder can be negative. Python's positive divisor gives 0..2.
      const index = ((t - 1) % 3 + 3) % 3;
      [...ui.cells.children].forEach((cell, i) => cell.classList.toggle('hit', i === index));
      ui.output.textContent = `(${t} - 1) % 3 = ${index} → ${colours[index]}`;
    });
  }

  function rgb() {
    const ui = mountCourseDemo('rgb', 'Mix three channels of light',
      '<p>Drag past either end of the 0–255 colour range. Compare the raw heights with the values sent to the background.</p>');
    if (!ui) return;
    ui.cells.innerHTML = '<div aria-hidden="true"></div>';
    const channels = ['Red', 'Green', 'Blue'];
    sliders(ui, channels.map(name => [name, -40, 295, 128]), (...raw) => {
      const levels = raw.map(y => Math.max(0, Math.min(y, 255)));
      const hex = levels.map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
      ui.cells.firstChild.style.backgroundColor = '#' + hex;
      ui.output.textContent = `Heights (${raw.join(', ')}) → RGB (${levels.join(', ')}) · #${hex}`;
    });
  }

  function record() {
    const ui = mountCourseDemo('record', 'Decode a saved position',
      '<p>Step through the same parser with three different rows. Find the first operation that rejects each damaged row.</p>');
    if (!ui) return;
    ui.controls.innerHTML = `<select aria-label="Saved row">
      <option>Valid row</option><option>Extra tab</option><option>Missing y</option>
      </select><button>Next</button><button>Reset</button>`;
    const rows = ['-12.5\t8\n', '-12.5\t\t8\n', '-12.5\t\n'];
    const select = ui.controls.querySelector('select');
    const [next, reset] = ui.controls.querySelectorAll('button');
    let step = 0;
    function draw() {
      const line = rows[select.selectedIndex];
      const stripped = line.replace(/\n+$/, '');
      const fields = stripped.split('\t');
      const stages = [
        ['Read line', JSON.stringify(line)],
        ['Strip newline', JSON.stringify(stripped)],
        ['Split on tab', JSON.stringify(fields)],
      ];
      if (fields.length !== 2) {
        stages.push(['Unpack', 'ValueError · Expected 2 fields, got ' + fields.length]);
      } else {
        stages.push(['Unpack', `x = "${fields[0]}", y = "${fields[1]}"`]);
        stages.push(['Convert to float', fields[1] === '' ? 'ValueError · Empty y coordinate'
          : `(${Number(fields[0])}, ${Number(fields[1]).toFixed(1)})`]);
      }
      const [label, result] = stages[step];
      ui.cells.innerHTML = `<div><small>Step ${step + 1}</small><b>${label}</b></div>`;
      ui.output.textContent = result;
      next.disabled = step === stages.length - 1;
    }
    next.onclick = () => { step++; draw(); };
    select.onchange = reset.onclick = () => { step = 0; draw(); };
    draw();
  }

  function machine() {
    const ui = mountCourseDemo('machine', 'Follow the exam result',
      '<p>The highlighted state determines the available actions. Try failing once, then passing on a second attempt.</p>');
    if (!ui) return;
    const transitions = {
      Enrolled: { Attend: 'Studying' },
      Studying: { Sit: 'Exam' },
      Exam: { Pass: 'Finished', Fail: 'Enrolled' },
      Finished: {},
    };
    function node(name, x, y) {
      return `<g data-state="${name}" transform="translate(${x} ${y})">
        <rect x="-56" y="-21" width="112" height="42" rx="12"/>
        <text y="6">${name}</text></g>`;
    }
    ui.cells.innerHTML = `<svg viewBox="0 0 350 205" aria-hidden="true">
      <defs><marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6"
        markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#cb9aff"/></marker></defs>
      <g fill="none" stroke="#cb9aff" stroke-width="2" marker-end="url(#arrowhead)">
        <path d="M128 37H222"/><path d="M278 58V146"/>
        <path d="M222 168H128"/><path d="M244 147 106 58"/>
      </g>
      <text x="175" y="27">Attend</text><text x="306" y="109">Sit</text>
      <text x="175" y="193">Pass</text><text x="148" y="122">Fail</text>
      ${node('Enrolled', 72, 37)}${node('Studying', 278, 37)}
      ${node('Exam', 278, 168)}${node('Finished', 72, 168)}
    </svg>`;
    let state;
    const actions = ['Attend', 'Sit', 'Pass', 'Fail', 'Reset'];
    ui.controls.innerHTML = actions.map(name => `<button>${name}</button>`).join('');
    function change(action) {
      const before = state;
      state = action === 'Reset' ? 'Enrolled' : transitions[state][action];
      for (const button of ui.controls.children) {
        button.disabled = button.textContent !== 'Reset' && !transitions[state][button.textContent];
      }
      for (const g of ui.cells.querySelectorAll('[data-state]')) {
        g.classList.toggle('hit', g.dataset.state === state);
      }
      ui.output.textContent = action === 'Reset' ? 'Start → Enrolled' : `${before} → ${action} → ${state}`;
    }
    for (const button of ui.controls.children) button.onclick = () => change(button.textContent);
    change('Reset');
  }

  function chess() {
    const ui = mountCourseDemo('chess', 'Step through the nested loops',
      '<p>Each step appends one tile. The gold frame marks the latest object. Watch what happens as index 7 becomes 8.</p>');
    if (!ui) return;
    const tiles = Array.from({ length: 64 }, (_, i) => {
      const row = Math.floor(i / 8), column = i % 8;
      const colour = (row + column) % 2 === 0 ? 'white' : 'black';
      return { row, column, colour };
    });
    ui.cells.innerHTML = `<svg viewBox="-2 -2 244 244" aria-hidden="true">
      ${tiles.map(({ row, column }) =>
        `<rect x="${column * 30}" y="${(7 - row) * 30}" width="30" height="30"/>`).join('')}
      <rect class="cursor" width="26" height="26" fill="none" stroke="#ffbb46" stroke-width="4"/>
    </svg>`;
    const squares = ui.cells.querySelectorAll('rect');
    sliders(ui, [['Index i', 0, 63, 7]], index => {
      const { row, column, colour } = tiles[index];
      tiles.forEach((tile, i) => {
        squares[i].setAttribute('fill', i <= index ? tile.colour : '#231934');
      });
      const cursor = ui.cells.querySelector('.cursor');
      cursor.setAttribute('x', column * 30 + 2);
      cursor.setAttribute('y', (7 - row) * 30 + 2);
      const x = (column - 4) * 50, y = (row - 4) * 50;
      ui.output.textContent = `i = ${index} · row ${row}, column ${column} · Tile(${x}, ${y}, 50, "${colour}")`;
    });
  }

  cycle();
  rgb();
  record();
  machine();
  chess();
})();
