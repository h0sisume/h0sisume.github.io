// Diagrams are optional. Each calculation also appears in the static notes.
(() => {
  const violet = '#cb9aff', mint = '#7beadd', gold = '#ffd089', grid = '#705898';
  const { sin, cos, sqrt, PI } = Math;
  const fmt = value => Number(value.toFixed(4));

  function plot(id, title, hint, slider, draw, choices) {
    const ui = mountCourseDemo(id, title, `<p>${hint}</p>`);
    if (!ui) return;
    ui.lab.classList.add('plot');
    const [label, min, max, step, start] = slider;
    ui.controls.innerHTML = (choices ? `<select aria-label="${choices[0]}">
      <option>${choices[1]}</option><option>${choices[2]}</option></select>` : '') +
      `<label>${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>
       <button type="button">Reset</button>`;
    const range = ui.controls.querySelector('input');
    const select = ui.controls.querySelector('select');
    function update() {
      const [picture, description] = draw(range.valueAsNumber, select?.selectedIndex);
      ui.cells.innerHTML = `<svg viewBox="0 0 450 254" fill="none" stroke-linecap="round"
        stroke-linejoin="round" aria-hidden="true">${picture}</svg>`;
      ui.output.textContent = description;
    }
    ui.controls.oninput = update;
    ui.controls.querySelector('button').onclick = () => {
      if (select) select.selectedIndex = 0;
      range.value = start;
      update();
    };
    update();
  }

  function line(points, color, width = 2, extra = '') {
    const d = points.map(([x,y]) => fmt(x) + ',' + fmt(y)).join(' ');
    return `<path d="M${d}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  }
  function trace(fn, a = -1, b = 1) {
    return Array.from({ length: 81 }, (_, i) => fn(a + (b-a)*i/80));
  }
  function mark([x,y], color, r = 4) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  }
  function label(x, y, text) {
    return `<text x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
  }
  function arrow([x,y], [dx,dy], color, width = 2.8) {
    const tip = [x+dx,y+dy];
    const scale = Math.min(.35, 10/Math.hypot(dx,dy));
    const wing = side => [tip[0]-scale*(dx+side*dy/2), tip[1]-scale*(dy-side*dx/2)];
    return line([[x,y],tip], color, width) + line([wing(-1),tip,wing(1)], color, width);
  }

  plot('saddle', 'Slide a plane through the saddle',
    'Move the mint plane z = h. The gold curves show its intersection with the surface, first in space and then from directly above.',
    ['Height h', -.9, .9, .1, .4], h => {
      const project = (x,y,z = x*x-y*y) => [120+73*x+34*y, 114-13*x+24*y-49*z];
      const top = (x,y) => [343+81*x, 114-81*y];
      let svg = '';
      for (let i = -6; i <= 6; i++) {
        const a = i/6;
        svg += line(trace(t => project(t,a)), violet, 1.2, 'opacity=".7"');
        svg += line(trace(t => project(a,t)), violet, 1.2, 'opacity=".7"');
      }
      const square = [[-1,-1],[-1,1],[1,1],[1,-1],[-1,-1]];
      svg += line(square.map(([x,y]) => project(x,y,h)), mint, 1.5, 'fill="#65efd6" fill-opacity=".16"');
      svg += line(square.map(([x,y]) => top(x,y)), grid, 1);
      svg += line([top(-1,0),top(1,0)], grid) + line([top(0,-1),top(0,1)], grid);
      svg += label(439,119,'x') + label(343,23,'y');
      const bound = sqrt(1-Math.abs(h));
      for (const sign of [-1,1]) {
        // Use the transverse coordinate as parameter to include each vertex.
        const branch = trace(t => {
          const s = sign*sqrt(t*t+Math.abs(h));
          return h === 0 ? [t,sign*t] : h > 0 ? [s,t] : [t,s];
        }, -bound, bound);
        svg += line(branch.map(([x,y]) => project(x,y,h)), gold, 3.4);
        svg += line(branch.map(([x,y]) => top(x,y)), gold, 3.4);
      }
      svg += label(120,232,'z = x² − y²') + label(343,232,'x² − y² = h');
      const description = h === 0 ? 'Two lines · y = ±x' :
        `Hyperbola opening along ${h > 0 ? 'x' : 'y'} · Vertex distance = ${fmt(sqrt(Math.abs(h)))}`;
      return [svg, `h = ${h} · ${description}`];
    });

  plot('direction', 'Turn away from steepest ascent',
    'At (1, 1) the mint arrow points along the gradient. Rotate the gold unit vector and compare its slope with the maximum. The ellipse through the point is the level f = 3.',
    ['Turn', -180, 180, 5, 45], turn => {
      const origin = [185,150], point = [238,97];
      const angle = Math.atan2(4,2) + turn*PI/180;
      const u = cos(angle), v = sin(angle);
      const slope = 2*u+4*v;
      let svg = line([[18,150],[429,150]],grid,1.3) + line([[185,14],[185,241]],grid,1.3);
      svg += label(435,143,'x') + label(170,20,'y');
      for (const k of [1,3,6,10,15]) {
        svg += `<ellipse cx="${origin[0]}" cy="${origin[1]}" rx="${53*sqrt(k)}" ry="${53*sqrt(k/2)}"
          stroke="${k === 3 ? violet : grid}" stroke-width="${k === 3 ? 2.8 : 1.2}"/>`;
      }
      svg += line([[160,58],[316,136]], violet, 1.8, 'stroke-dasharray="5 6"');
      svg += arrow(point,[38,-76],mint,4) + arrow(point,[53*u,-53*v],gold,3.5);
      svg += mark(point,'white') + label(352,31,'∇f = (2, 4)');
      const trend = Math.abs(turn) === 90 ? 'level tangent' : slope > 0 ? 'uphill' : 'downhill';
      return [svg, `Turn = ${turn}° · u = (${fmt(u)}, ${fmt(v)}) · Slope = ${fmt(slope)} (${trend})`];
    });

  plot('slices', 'Read the inner limits from a slice',
    'The same shaded region lies between y = x² and y = x. Move the gold slice, then change the order. The first differential tells you which coordinate varies along the slice.',
    ['Position', 0, 1, .01, .25], (t, horizontal) => {
      const xy = (x,y) => [49+192*x,216-192*y];
      const lo = horizontal ? t : t*t;
      const hi = horizontal ? sqrt(t) : t;
      const cut = s => horizontal ? xy(s,t) : xy(t,s);
      const fixed = horizontal ? 'y' : 'x', inner = horizontal ? 'x' : 'y';
      let svg = '';
      for (const v of [0,.25,.5,.75,1]) {
        svg += line([xy(0,v),xy(1,v)],grid,1) + line([xy(v,0),xy(v,1)],grid,1);
      }
      svg += label(31,221,'0') + label(30,29,'1') + label(241,239,'1');
      svg += label(145,239,'x') + label(26,126,'y');
      svg += line([...trace(x => xy(x,x*x),0,1),xy(0,0)], violet, 3, 'fill="#ae67ff" fill-opacity=".28"');
      svg += line([cut(0),cut(1)], gold, 1.8, 'stroke-dasharray="4 5"');
      svg += line([cut(lo),cut(hi)], gold, 5) + mark(cut(lo),mint) + mark(cut(hi),mint);
      svg += label(346,74,`${fixed} = ${t}`) + label(346,119, horizontal ? 'y ≤ x ≤ √y' : 'x² ≤ y ≤ x');
      svg += label(346,166,horizontal ? 'dx dy' : 'dy dx');
      return [svg, `${fixed} = ${t} · ${fmt(lo)} ≤ ${inner} ≤ ${fmt(hi)} · Slice length = ${fmt(hi-lo)}`];
    }, ['Slice orientation', 'Vertical', 'Horizontal']);

  plot('winding', 'Move a loop across a singularity',
    'The mint arrows show the direction of the angular field. Move a unit circle centered at (c, 0) and follow its gold arrow. The field is undefined at the origin.',
    ['Center c', 0, 2, .1, .5], (c, clockwise) => {
      const X = x => 144+89*x;
      const Y = y => 126-89*y;
      let svg = line([[16,Y(0)],[432,Y(0)]],grid,1) + line([[X(0),12],[X(0),240]],grid,1);
      for (let i = -3; i <= 7; i++) {
        for (let j = -2; j <= 2; j++) {
          const r = Math.hypot(i*.43,j*.47);
          if (!r) continue;
          const dx = -19*j*.47/r, dy = -19*i*.43/r;
          svg += arrow([X(i*.43)-dx/2,Y(j*.47)-dy/2], [dx,dy],mint,1.7);
        }
      }
      svg += `<circle cx="${X(c)}" cy="126" r="89" stroke="${gold}" stroke-width="3.5"/>`;
      svg += arrow([X(c)+(clockwise ? -10 : 10),37],[clockwise ? 20 : -20,0],gold,4);
      svg += mark([X(c),Y(0)],gold) + mark([X(0),Y(0)],'#100b1b',8);
      svg += `<circle cx="${X(0)}" cy="126" r="7" stroke="${violet}" stroke-width="3"/>`;
      svg += label(X(0),150,'0') + label(431,117,'x') + label(127,23,'y');
      if (c === 1) return [svg, 'c = 1 · Path hits the origin · Winding and circulation undefined'];
      const w = c > 1 ? 0 : clockwise ? -1 : 1;
      return [svg, `c = ${c} · Winding number = ${w} · Circulation = ${w === 0 ? '0' : w > 0 ? '2π' : '−2π'}`];
    }, ['Traversal', 'Counterclockwise', 'Clockwise']);
})();
