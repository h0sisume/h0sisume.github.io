(() => {
  // The output gives a text equivalent of each diagram, including the decision.
  const graph = (width, height, body) =>
    `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true">${body}</svg>`;
  const point = (x, y, circle) => circle
    ? `<circle cx="${x}" cy="${y}" r="6" fill="#80e2d3"/>`
    : `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#d1a6ff"/>`;

  mountExperiment('neighbours', 'Who gets to vote?',
    'Move the gold cross along y = 3. Lines show the K closest points. Equal distances favour the smaller x-coordinate.',
    `<label>Query x<input type="range" min="1" max="8" value="4"></label>
     <label>K<select><option>1</option><option selected>3</option><option>5</option></select></label>`,
    ({ cells, output }, position, choice) => {
      const x = position.valueAsNumber, k = Number(choice.value);
      const examples = [[1, 5, true], [2, 2, true], [4, 4, false], [6, 1, true], [8, 5, false]];
      const ranked = examples.map(([u, v, circle]) => ({ u, v, circle, d2: (x - u) ** 2 + (3 - v) ** 2 }))
        .sort((a, b) => a.d2 - b.d2 || a.u - b.u);
      const votes = ranked.slice(0, k);
      const circles = votes.filter(p => p.circle).length;
      const X = u => 30 + u * 26, Y = v => 146 - v * 24;
      const grid = Array.from({ length: 8 }, (_, i) => `
        <path d="M${X(i + 1)} 14V146"/><text x="${X(i + 1)}" y="164">${i + 1}</text>`).join('') +
        Array.from({ length: 5 }, (_, i) => `
        <path d="M30 ${Y(i + 1)}H254"/><text x="16" y="${Y(i + 1) + 5}">${i + 1}</text>`).join('');
      cells.innerHTML = graph(270, 174, `
        <g class="ai-grid">${grid}</g>
        ${votes.map(p => `<path d="M${X(x)} ${Y(3)}L${X(p.u)} ${Y(p.v)}" stroke="#ffd18a" stroke-width="2"/>`).join('')}
        ${ranked.map(p => point(X(p.u), Y(p.v), p.circle)).join('')}
        <path d="M${X(x) - 7} ${Y(3)}h14m-7 -7v14" stroke="#ffd18a" stroke-width="4"/>`);
      output.textContent = `(${x}, 3) → ${circles > k / 2 ? 'Circle' : 'Square'} · Circle votes ${circles} · Square votes ${k - circles} · Squared distances ${votes.map(p => p.d2).join(', ')}`;
    });

  mountExperiment('centroids', 'Follow two moving centres',
    'Circles belong to A and squares to B. The dashed line marks the midpoint. Watch what happens to 4 just after the centres move.',
    '<label>Step<input type="range" min="0" max="4" value="0"></label>',
    ({ cells, output }, slider) => {
      const step = slider.valueAsNumber;
      const samples = [0, 2, 4, 8, 10, 12];
      let centres = [0, 5], groups;
      for (let i = 0; i <= step; i++) {
        if (i % 2 === 0) {
          const boundary = (centres[0] + centres[1]) / 2;
          groups = [samples.filter(n => n <= boundary), samples.filter(n => n > boundary)];
        } else {
          centres = groups.map(group => group.reduce((sum, n) => sum + n, 0) / group.length);
        }
      }
      const sse = groups.reduce((sum, group, i) =>
        sum + group.reduce((cost, n) => cost + (n - centres[i]) ** 2, 0), 0);
      const X = n => 30 + 20 * n;
      const midpoint = (centres[0] + centres[1]) / 2;
      cells.innerHTML = graph(300, 124, `
        <path d="M20 86H280" stroke="#64567c"/>
        <path d="M${X(midpoint)} 12V98" stroke="#ffd18a" stroke-dasharray="4 3"/>
        ${centres.map((c, i) => `<g fill="${i ? '#d1a6ff' : '#80e2d3'}">
          <text x="${X(c)}" y="24">${i ? 'B' : 'A'}=${c}</text>
          <path d="M${X(c)} 35l8 8-8 8-8-8Z"/></g>`).join('')}
        ${samples.map(n => point(X(n), 86, groups[0].includes(n)) + `<text x="${X(n)}" y="113">${n}</text>`).join('')}`);
      const action = ['Assign points', 'Move centres', 'Reassign 4', 'Move centres', 'Stable groups'][step];
      output.textContent = `Step ${step} · ${action} · SSE = ${sse} · A = ${centres[0]} for {${groups[0].join(', ')}} · B = ${centres[1]} for {${groups[1].join(', ')}}`;
    });

  mountExperiment('sobel', 'Reverse the filter',
    'Adjust the right column of the patch. Compare the mask used for correlation with the flipped one used for convolution.',
    `<label>Right intensity<input type="range" min="0" max="255" value="160"></label>
     <label>Mode<select><option value="1">Correlation</option><option value="-1">Convolution</option></select></label>`,
    ({ cells, output }, intensity, mode) => {
      const right = intensity.valueAsNumber, sign = Number(mode.value);
      const pixels = Array(3).fill([40, 100, right]).flat();
      const mask = [-1, 0, 1, -2, 0, 2, -1, 0, 1].map(n => n * sign);
      const gx = pixels.reduce((sum, value, i) => sum + value * mask[i], 0);
      cells.innerHTML = `<div>Patch<div class="ai-matrix">${pixels.map(n =>
        `<span style="background:rgb(${n},${n},${n});color:${n < 118 ? '#fff' : '#000'}">${n}</span>`).join('')}</div></div>
        <div>Mask<div class="ai-matrix">${mask.map(n => `<span>${n}</span>`).join('')}</div></div>`;
      output.textContent = `Gx = ${sign * 4} × (${right} − 40) = ${gx} · Magnitude = ${Math.abs(gx)}`;
    });

  mountExperiment('pruning', 'Can MAX skip the last leaf?',
    'MAX checks the left branch first. Change the variable score and the order on the right. A crossed leaf is skipped.',
    `<label>Score<input type="range" min="0" max="10" value="3"></label>
     <label>Visit first<select><option value="0">Variable</option><option value="1">Fixed 9</option></select></label>`,
    ({ cells, output }, slider, order) => {
      const score = slider.valueAsNumber, fixedFirst = Number(order.value);
      const right = fixedFirst ? [9, score] : [score, 9];
      const alpha = Math.min(5, 8);
      const cut = right[0] <= alpha;
      const beta = cut ? right[0] : Math.min(...right);
      const best = Math.max(alpha, beta);
      const choice = beta > alpha ? 'right' : 'left';
      cells.innerHTML = graph(300, 179, `
        <g class="ai-grid"><path d="M35 147L73 86L111 147M73 86L150 28L227 86L189 147"/>
          <path d="M227 86L265 147" stroke-dasharray="${cut ? '4 4' : 'none'}"/></g>
        <path d="M150 28L${choice === 'left' ? 73 : 227} 86" stroke="#80e2d3" stroke-width="3"/>
        <text x="150" y="32">MAX ${best}</text>
        <text x="73" y="90">MIN ${alpha}</text>
        <text x="227" y="90">MIN ${cut ? '≤' : ''}${beta}</text>
        ${[5, 8, ...right].map((v, i) => `<text x="${[35, 111, 189, 265][i]}" y="154">${cut && i === 3 ? '×' : v}</text>`).join('')}`);
      output.textContent = `MAX chooses ${choice} · Value ${best} · ${cut ? '3 leaves read' : '4 leaves read'} · ${cut ? `β = ${beta} ≤ α = ${alpha}, skip ${right[1]}` : `Right minimum ${beta}`}`;
    });
})();
