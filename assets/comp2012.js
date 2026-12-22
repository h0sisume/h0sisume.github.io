// Each trace follows the data and naming of the surrounding Markdown.
(() => {
  function stepper(ui, choices, draw) {
    ui.controls.innerHTML = choices + '<button>Next</button><button>Back</button><button>Reset</button>';
    const [next, back, reset] = ui.controls.querySelectorAll('button');
    const select = ui.controls.querySelector('select');
    let i;
    function show(step) {
      i = step;
      const last = draw(i, select?.value);
      next.disabled = i === last;
      back.disabled = i === 0;
    }
    next.onclick = () => show(i + 1);
    back.onclick = () => show(i - 1);
    reset.onclick = () => show(0);
    if (select) select.onchange = reset.onclick;
    show(0);
  }

  function studioLab() {
    const ui = mountCourseDemo('studio', 'Trace a local object',
      '<p>Enter the block, construct room and leave the block. Follow the six lines of output in order.</p>');
    if (!ui) return;
    const names = ['Camera', 'Lamp', 'Studio'];
    const messages = [
      'The declaration Studio room; is about to run.',
      'Camera is the first member declared.',
      'Lamp follows Camera in the class definition.',
      'The constructor body runs with both members ready.',
      'At block exit the destructor body runs first. Both members are still available inside it.',
      'The last member constructed is the first one destroyed.',
      'Camera is destroyed last. The block has finished.',
    ];
    stepper(ui, '', i => {
      const live = Math.min(i, 6 - i);
      ui.cells.innerHTML = names.map((name, j) =>
        `<div class="${j < live ? 'hit' : 'out'}"><b>${name}</b><small>${j < live ? 'ready' : i > 3 ? 'ended' : 'waiting'}</small></div>`
      ).join('');
      const line = i <= 3 ? names[i - 1] : '~' + names[6 - i];
      ui.output.textContent = `${i}/6 · ${line ? line + ' — ' : ''}${messages[i]}`;
      return 6;
    });
  }

  function bindingLab() {
    const ui = mountCourseDemo('binding', 'Which method runs?',
      '<p>Change the receiver. The two calls differ in whether the method is virtual.</p>');
    if (!ui) return;
    ui.controls.innerHTML = `<label>Receiver <select>
      <option>s</option><option selected>r</option><option>p</option><option>copy</option>
      </select></label>`;
    const choice = ui.controls.querySelector('select');
    function draw() {
      const id = choice.value;
      const receiver = id + (id === 'p' ? '->' : '.');
      const declared = id === 's' ? 'Student' : 'Member';
      const actual = id === 'copy' ? 'Member' : 'Student';
      ui.cells.innerHTML = `<div><small>${receiver}category()</small><b>${declared}::category</b></div>
        <div class="hit"><small>${receiver}role()</small><b>${actual}::role</b></div>`;
      ui.output.textContent = id === 'copy' ? 'Slicing created a separate Member. Both calls return “member”.'
        : id === 's' ? 'The expression and the object both have type Student. Both calls return “student”.'
        : 'The Member interface selects “member” for category(). Virtual dispatch reaches the Student override and returns “student”.';
    }
    choice.onchange = draw;
    draw();
  }

  function treeLab() {
    const ui = mountCourseDemo('bst', 'Walk a binary search tree',
      '<p>Follow each comparison, then try deleting the root. Watch where the successor’s child goes.</p>');
    if (!ui) return;
    // Coordinates describe the initial tree. The final step splices out
    // the successor and updates the link from 60 to its remaining child.
    const points = {
      40: [160, 21], 20: [82, 70], 60: [238, 70],
      10: [31, 119], 30: [127, 119], 50: [193, 119], 70: [289, 119],
      25: [94, 168], 55: [226, 168],
    };
    const edges = [[40,20],[40,60],[20,10],[20,30],[60,50],[60,70],[30,25],[50,55]];
    const traces = {
      25: [[40,'25 < 40. Go left.'],[20,'25 > 20. Go right.'],[30,'25 < 30. Go left.'],[25,'Found 25 after four comparisons.']],
      54: [[40,'54 > 40. Go right.'],[60,'54 < 60. Go left.'],[50,'54 > 50. Go right.'],[55,'54 < 55. The left child is empty, so 54 is absent.']],
      erase: [[40,'40 has two children. Find its successor.'],[60,'Enter the right subtree at 60.'],[50,'Its leftmost key is 50. The node has a right child, 55.'],[40,'Replace 40 with 50. Relink 55 as the left child of 60.']],
    };
    stepper(ui, `<label>Action <select><option value="25">Find 25</option>
      <option value="54">Find 54</option><option value="erase">Erase 40</option></select></label>`,
    (i, action) => {
      const trace = traces[action];
      const [current, message] = trace[i];
      const erased = action === 'erase' && i === trace.length - 1;
      const nodes = { ...points };
      if (erased) {
        nodes[55] = nodes[50];
        delete nodes[50];
      }
      const lines = edges.map(([a, b]) => {
        if (erased && a === 50) return '';
        if (erased && b === 50) b = 55;
        const [x, y] = nodes[a], [u, v] = nodes[b];
        return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`;
      });
      const marks = Object.keys(nodes).map(Number).map(key => {
        const [x, y] = nodes[key];
        const visited = trace.slice(0, i).some(([k]) => k === key);
        const state = current === key ? 'hit' : visited && !erased ? 'visited' : '';
        return `<g class="${state}" transform="translate(${x} ${y})">
          <circle r="18"/><text y="5">${erased && key === 40 ? 50 : key}</text></g>`;
      });
      ui.cells.innerHTML = `<svg aria-hidden="true" viewBox="0 0 320 190">${lines.join('')}${marks.join('')}</svg>`;
      ui.output.textContent = `${i+1}/${trace.length} · ${message}`;
      return trace.length - 1;
    });
  }

  function probingLab() {
    const ui = mountCourseDemo('probing', 'Compare collision policies',
      '<p>Insert 89, 18, 49, 58 and 69 into ten slots. Each step checks one slot. Switch methods to start again.</p>');
    if (!ui) return;
    const offsets = {
      linear: (k, i) => i,
      quadratic: (k, i) => i * i,
      double: (k, i) => i * (7 - k % 7),
    };
    function trace(offset) {
      const slots = Array(10).fill(null);
      const steps = [{ slots: slots.slice(), message: 'All slots are empty. The first key starts at 89 % 10 = 9.' }];
      for (const k of [89,18,49,58,69]) {
        for (let i = 0; i < slots.length; ++i) {
          const delta = offset(k, i);
          const pos = (k % 10 + delta) % 10;
          const occupied = slots[pos] !== null;
          if (!occupied) slots[pos] = k;
          const status = occupied ? `${slots[pos]} is already here. Probe again.` : `Place ${k} here.`;
          steps.push({ slots: slots.slice(), pos, occupied,
            message: `Key ${k}, i = ${i} · (${k % 10} + ${delta}) % 10 = ${pos}. ${status}` });
          if (!occupied) break;
        }
      }
      return steps;
    }
    stepper(ui, `<label>Method <select><option value="linear">Linear</option>
      <option value="quadratic">Quadratic</option><option value="double">Double hashing</option></select></label>`,
    (i, method) => {
      const steps = trace(offsets[method]);
      const { slots, pos, occupied, message } = steps[i];
      ui.cells.innerHTML = slots.map((value, j) =>
        `<div class="${j === pos ? (occupied ? 'collision' : 'hit') : ''}"><small>${j}</small><b>${value ?? '·'}</b></div>`
      ).join('');
      ui.output.textContent = `${i}/${steps.length - 1} · ${message}`;
      return steps.length - 1;
    });
  }

  function rebuildLab() {
    const ui = mountCourseDemo('rebuild', 'What needs rebuilding?',
      '<p>Choose a file to edit after a successful build. Highlighted targets need a new timestamp.</p>');
    if (!ui) return;
    const sources = ['bulb.cpp', 'lamp.cpp', 'main.cpp'];
    const needs = {
      'bulb.o': ['bulb.cpp', 'bulb.h'],
      'lamp.o': ['lamp.cpp', 'lamp.h', 'bulb.h'],
      'main.o': ['main.cpp', 'lamp.h', 'bulb.h'],
    };
    ui.controls.innerHTML = `<label>Edit <select>${['lamp.h', 'bulb.h', ...sources, 'Nothing'].map(file => `<option>${file}</option>`).join('')}</select></label>`;
    const select = ui.controls.querySelector('select');
    function draw() {
      const changed = select.value;
      const dirty = Object.keys(needs).filter(obj => needs[obj].includes(changed));
      ui.cells.innerHTML = [...Object.keys(needs), 'showroom'].map((target, i) =>
        `<div class="${(i === 3 ? dirty.length : dirty.includes(target)) ? 'hit' : ''}"><small>${i === 3 ? 'Link' : 'Compile'}</small><b>${target}</b></div>`
      ).join('');
      ui.output.textContent = dirty.length ? 'Rebuild ' + dirty.join(', ') + ', then link all three objects.'
        : 'All targets are up to date. No commands run.';
    }
    select.onchange = draw;
    draw();
  }

  studioLab();
  bindingLab();
  treeLab();
  probingLab();
  rebuildLab();
})();
