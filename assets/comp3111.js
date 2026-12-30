(() => {
  const lilac = '#c7a2ff', mint = '#74e4d0', grid = '#786791';
  const text = (x, y, value, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;
  function diagram(ui, height, marks) {
    ui.cells.innerHTML = `<svg viewBox="0 0 360 ${height}" aria-hidden="true">${marks}</svg>`;
  }

  // Keep the same buttons mounted across changes so keyboard focus stays put.
  function choices(ui, labels, initial, render) {
    const buttons = labels.map(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', label);
      ui.cells.append(button);
      return button;
    });
    let selected;
    function update() {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(selected[i])));
      render(selected, buttons);
    }
    buttons.forEach((button, i) => {
      button.onclick = () => {
        selected[i] = !selected[i];
        update();
      };
    });
    ui.controls.innerHTML = '<button type="button">Reset</button>';
    const reset = () => {
      selected = [...initial];
      update();
    };
    ui.controls.querySelector('button').onclick = reset;
    reset();
  }

  const loans = mountCourseDemo('loanLinks', 'Check both ends of an association',
    '<p>Toggle links in either row. Each member can hold two cameras. Each camera can have one borrower. Invalid snapshots stay visible for inspection.</p>');
  const members = ['Ada', 'Bo'], cameras = ['A', 'B', 'C'];
  choices(loans, members.flatMap(name => cameras.map(id => `${name} borrows ${id}`)),
    [true, true, false, false, false, true], (selected, buttons) => {
      buttons.forEach((button, i) => {
        button.innerHTML = `<small>${members[Math.floor(i / 3)]} · ${cameras[i % 3]}</small><b>${selected[i] ? 'Yes' : 'No'}</b>`;
      });
      const counts = members.map((_, row) => selected.slice(3 * row, 3 * row + 3).filter(Boolean).length);
      const errors = [];
      counts.forEach((n, i) => {
        if (n > 2) errors.push(`${members[i]} exceeds the limit`);
      });
      cameras.forEach((id, i) => {
        if (selected[i] && selected[i + 3]) errors.push(`Camera ${id} has two borrowers`);
      });
      loans.output.textContent = `Ada: ${counts[0]}/2 · Bo: ${counts[1]}/2 · ${errors.join(' · ') || 'Valid snapshot'}`;
    });

  const desk = mountCourseDemo('loanState', 'Can Bo collect the camera?',
    '<p>Send events in order. Hold reserves the camera for Ada. Try borrowing as Bo before and after the hold expires.</p>');
  const states = ['Available', 'Held', 'On loan'];
  const events = ['Hold', 'Borrow as Ada', 'Borrow as Bo', 'Expire', 'Return', 'Reset'];
  let state = 0, borrower = '';
  function showState(result) {
    let marks = `<defs><marker id="transition" markerWidth="5" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
      <path d="M0 0L5 3L0 6Z" fill="${lilac}"/></marker></defs>
      <g stroke="${lilac}" stroke-width="2" marker-end="url(#transition)">
        <path d="M94 73L129 56" marker-start="url(#transition)"/>
        <path d="M231 56L266 73"/>
        <path d="M110 95H250" marker-start="url(#transition)"/>
      </g>`;
    states.forEach((name, i) => {
      const x = [57, 180, 303][i], y = i === 1 ? 37 : 95;
      marks += `<rect x="${x - 50}" y="${y - 20}" width="100" height="40" rx="5" fill="${i === state ? '#583099' : '#201630'}" stroke="${i === state ? lilac : grid}" stroke-width="${i === state ? 3 : 1}"/>` +
        text(x, y + 6, name);
      if (i === state) marks += `<path d="M${x} ${y + 25}l-8 10h16Z" fill="${mint}"/>`;
    });
    diagram(desk, 143, marks);
    const status = state === 1 ? 'Held for Ada' : state === 2 ? `On loan to ${borrower}` : 'Available';
    desk.output.textContent = `${status} · ${result}`;
  }
  function send(event) {
    let result = 'No transition for this event';
    if (event === 'Reset') {
      state = 0;
      borrower = '';
      result = 'Ready for a request';
    } else if (event === 'Hold' && state === 0) {
      state = 1;
      result = 'Hold timer started';
    } else if (event === 'Expire' && state === 1) {
      state = 0;
      result = 'Hold released';
    } else if (event === 'Return' && state === 2) {
      state = 0;
      borrower = '';
      result = 'Loan closed';
    } else if (event.startsWith('Borrow')) {
      const name = event === 'Borrow as Ada' ? 'Ada' : 'Bo';
      if (state === 2) result = 'Refused, already on loan';
      else if (state === 1 && name !== 'Ada') result = 'Refused, only Ada may collect';
      else {
        state = 2;
        borrower = name;
        result = 'Loan opened';
      }
    }
    showState(result);
  }
  events.forEach(event => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = event;
    button.onclick = () => send(event);
    desk.controls.append(button);
  });
  send('Reset');

  const suite = mountCourseDemo('pathSuite', 'Can full branch coverage hide a bug?',
    '<p>Select cases to run against the faulty delivery rule. Each case shows the expected fee and the observed fee. Try Delivery only.</p>');
  const cases = ['Neither', 'Tripod only', 'Delivery only', 'Both'];
  choices(suite, cases, [true, false, false, true], (selected, buttons) => {
    const outcomes = new Set();
    let failures = 0;
    buttons.forEach((button, i) => {
      const tripod = i % 2 === 1, delivery = i >= 2;
      const expected = (tripod ? 3 : 0) + (delivery ? 5 : 0);
      const actual = delivery ? 8 : tripod ? 3 : 0;
      if (selected[i]) {
        outcomes.add('tripod' + tripod);
        outcomes.add('delivery' + delivery);
        if (actual !== expected) failures++;
      }
      const result = actual === expected ? 'Pass' : 'Fail';
      button.setAttribute('aria-description', `Expected ${expected}, observed ${actual}. ${selected[i] ? result : 'Off'}`);
      button.innerHTML = `<small>${cases[i]}</small><b>${selected[i] ? result : 'Off'}</b><small>${expected} → ${actual}</small>`;
    });
    const paths = selected.filter(Boolean).length;
    suite.output.textContent = `Branch outcomes: ${outcomes.size}/4 · Paths: ${paths}/4 · ` +
      (!paths ? 'No cases selected' : failures ? 'Delivery only fails: expected 5, got 8' : 'Fault still hidden');
  });

  mountExperiment('functionPoints', 'Which estimate changed?',
    'Only the two reports change complexity. The bars give unadjusted contributions. The influence total changes the final multiplier.',
    `<label>Reports<select><option value="4">Simple</option><option value="5" selected>Average</option><option value="7">Complex</option></select></label>
     <label>Influence total<input type="range" min="0" max="70" value="35"></label>`,
    (ui, reports, influence) => {
      const labels = ['Inputs', 'Outputs', 'Inquiry', 'Files', 'External'];
      const points = [12, 2 * Number(reports.value), 4, 20, 7];
      const total = points.reduce((a, b) => a + b);
      const t = influence.valueAsNumber, factor = (65 + t) / 100;
      const marks = points.map((p, i) => {
        const y = 25 + i * 34;
        return text(99, y + 6, labels[i], 'end') +
          `<rect x="112" y="${y - 9}" width="${p * 10}" height="18" fill="${i === 1 ? mint : lilac}"/>` +
          text(344, y + 6, p, 'end');
      });
      diagram(ui, 185, marks.join(''));
      ui.output.textContent = `U = ${total} · T = ${t} · Factor = ${factor.toFixed(2)} · FP = ${(total * factor).toFixed(2)} · ${(total * factor / 5).toFixed(2)} person-months at 5 FP per person-month`;
    });

  mountSliderPlot('criticalPath', 'Move the bottleneck',
    'Bars show earliest starts. A bright bar has no slack. A dashed segment marks how long a shorter parallel task can wait.',
    [['B Kiosk', 1, 9, 4], ['C Storage', 1, 9, 6]], (ui, kiosk, storage) => {
      const longest = Math.max(kiosk, storage);
      const merge = 2 + longest, finish = merge + 4;
      const X = day => 120 + day * 15;
      const rows = [['A Plan', 0, 2], ['B Kiosk', 2, kiosk], ['C Storage', 2, storage],
        ['D Join', merge, 3], ['E Release', merge + 3, 1]];
      let marks = '';
      for (let day = 0; day <= 15; day += 3) {
        marks += text(X(day), 22, day) +
          `<path d="M${X(day)} 32V202" stroke="${grid}" opacity=".45"/>`;
      }
      rows.forEach(([label, start, duration], i) => {
        const y = 49 + i * 34;
        const slack = i === 1 || i === 2 ? longest - duration : 0;
        marks += text(110, y + 6, label, 'end') +
          `<rect x="${X(start)}" y="${y - 10}" height="20" width="${X(duration) - X(0)}" fill="${slack ? grid : lilac}"/>`;
        if (slack) marks += `<path d="M${X(start + duration)} ${y}H${X(merge)}" stroke="${mint}" stroke-width="3" stroke-dasharray="5 4"/>`;
      });
      diagram(ui, 213, marks);
      const paths = kiosk === storage ? 'A–B–D–E and A–C–D–E' : kiosk > storage ? 'A–B–D–E' : 'A–C–D–E';
      return `B = ${kiosk}, C = ${storage} days · Slack B = ${longest - kiosk}, C = ${longest - storage} · Finish: day ${finish} · Critical: ${paths}`;
    });
})();
