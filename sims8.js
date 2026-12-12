// Dot product and projections: a turnable 3D view of v and its components, and a 2D "shadow" view of A onto B.
{
  const { C, W, H, f2, shell, readouts, arrow } = window.SimKit;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const line = (x1, y1, x2, y2, c, w = 1.5, extra = '') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const sub = s => s.replace(/_(\w)/g, '<tspan font-size="0.75em" dy="4">$1</tspan>');
  const text = (x, y, s, c, size = 13, anchor = 'middle') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-family="Sora,sans-serif">${sub(s)}</text>`;
  const poly = (pts, fill, op) => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}"/>`;
  const DASH = 'stroke-dasharray="5 5"';

  window.mountDotProj = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the dot product as a projection',
      '3D view: drag the picture (or use the slider) to turn it. The dot product with a unit vector cuts off the signed length of v along that axis. 2D view: the "shadow" of A on B.',
      [{ type: 'select', key: 'mode', label: 'View', value: preset.mode || '3d', options: [['3d', 'Components of a 3D vector'], ['2d', 'Projection of A onto B']] },
       { type: 'select', key: 'ax', label: 'Project onto', value: preset.ax || 'z', options: [['z', 'z-axis: v · k̂'], ['x', 'x-axis: v · î'], ['y', 'y-axis: v · ĵ'], ['all', 'All three axes']] },
       { key: 'vx', label: 'v<sub>x</sub>', min: -6, max: 6, step: 1, value: preset.vx ?? 2 },
       { key: 'vy', label: 'v<sub>y</sub>', min: -6, max: 6, step: 1, value: preset.vy ?? 3 },
       { key: 'vz', label: 'v<sub>z</sub>', min: -6, max: 6, step: 1, value: preset.vz ?? 6 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 340 },
       { key: 'A', label: '|A|', min: 1, max: 5, step: 0.5, value: 5 },
       { key: 'th', label: 'Angle θ (°)', min: 0, max: 180, step: 1, value: 53 },
       { key: 'B', label: '|B|', min: 1, max: 6, step: 0.5, value: 5 }]);
    const labels = [...el.querySelectorAll('.controls label')];
    // layout: readout boxes with the two dropdowns on their right, then one row of sliders
    { const top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders');
      ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labels[0], labels[1]); }
    const show = () => { const is3 = ui.p.mode === '3d'; labels.forEach((l, i) => { l.style.display = i === 0 ? '' : (i <= 5) === is3 ? '' : 'none'; }); el.querySelector('.dp-sliders').style.setProperty('--cols', is3 ? 4 : 3); };

    // ---------- 3D ----------
    const ELEV = rad(22);
    const draw3 = () => {
      const { vx, vy, vz, ax, yaw } = ui.p, v = [vx, vy, vz], mag = Math.hypot(vx, vy, vz) || 1e-9;
      const ps = rad(yaw), e1 = [-Math.sin(ps), Math.cos(ps), 0], e2 = [-Math.sin(ELEV) * Math.cos(ps), -Math.sin(ELEV) * Math.sin(ps), Math.cos(ELEV)];
      const reach = Math.max(3, Math.abs(vx), Math.abs(vy), Math.abs(vz)), sc = 128 / reach, U = 30 / sc;
      const P = p => [W / 2 + sc * (p[0] * e1[0] + p[1] * e1[1]), H / 2 + 10 - sc * (p[0] * e2[0] + p[1] * e2[1] + p[2] * e2[2])];
      const L = (a, b, c, w, x) => line(...P(a), ...P(b), c, w, x);
      const ext = reach * 1.15;
      let g = '';
      // floor grid
      for (let i = -Math.floor(reach); i <= Math.floor(reach); i++) { g += L([i, -reach, 0], [i, reach, 0], 'rgba(255,255,255,.05)', 1) + L([-reach, i, 0], [reach, i, 0], 'rgba(255,255,255,.05)', 1); }
      [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, u]) => {
        g += L(u.map(t => -t * ext), u.map(t => t * ext), 'rgba(232,236,255,.3)', 1.2);
        const tip = P(u.map(t => t * (ext + 0.35))); g += text(tip[0], tip[1] + 4, n, '#9aa4c7', 14);
        const a = P([0, 0, 0]), b = P(u.map(t => t * U)); g += arrow(a[0], a[1], b[0], b[1], C.ink, 0.9, 2.6);
        const lb = P(u.map(t => t * U * 1.3)); g += text(lb[0] + 9, lb[1] - 3, { x: 'î', y: 'ĵ', z: 'k̂' }[n], C.ink, 13);
      });
      const axes = ax === 'all' ? ['x', 'y', 'z'] : [ax], col = { x: C.gold, y: C.good, z: C.violet };
      const idx = { x: 0, y: 1, z: 2 };
      // x-axis: show the two-step route (tip -> floor -> x-axis) as well
      if (ax === 'x') g += L(v, [vx, vy, 0], 'rgba(56,189,248,.45)', 1.4, DASH) + L([vx, vy, 0], [vx, 0, 0], 'rgba(56,189,248,.45)', 1.4, DASH) + L([0, 0, 0], [vx, vy, 0], 'rgba(56,189,248,.25)', 1.2, DASH);
      axes.forEach(a => {
        const i = idx[a], foot = [0, 0, 0]; foot[i] = v[i];
        g += poly([P([0, 0, 0]), P(v), P(foot)], col[a], ax === 'all' ? 0.08 : 0.16);
        g += L(v, foot, col[a], 1.6, DASH);
        g += L([0, 0, 0], foot, col[a], 5);
        const fp = P(foot); g += `<circle cx="${fp[0].toFixed(1)}" cy="${fp[1].toFixed(1)}" r="4.5" fill="${col[a]}"/>`;
        const lbl = { x: 'v_x', y: 'v_y', z: 'v_z' }[a]; g += a === 'z' ? text(fp[0] - 12, fp[1] + 4, `${lbl} = ${v[i]}`, col[a], 13, 'end') : text(fp[0], fp[1] + 20, `${lbl} = ${v[i]}`, col[a], 13);
        // angle arc between v and the axis
        const u = [0, 0, 0]; u[i] = 1; const vh = v.map(t => t / mag), r = Math.max(48 / sc, mag * 0.3), pts = [];
        const th = Math.acos(Math.max(-1, Math.min(1, vh[i])));
        let w = vh.map((t, k) => t - vh[i] * u[k]); const wn = Math.hypot(...w);
        if (wn > 1e-6 && th > 0.02) {
          w = w.map(t => t / wn);
          for (let k = 0; k <= 24; k++) { const a2 = th * k / 24; pts.push(P(u.map((t, m) => r * (Math.cos(a2) * t + Math.sin(a2) * w[m])))); }
          g += `<polyline points="${pts.map(p => p.map(q => q.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${col[a]}" stroke-width="2"/>`;
          const mid = pts[12], o2 = P([0, 0, 0]), dx = mid[0] - o2[0], dy = mid[1] - o2[1], dl = Math.hypot(dx, dy) || 1; if (ax !== 'all') g += text(mid[0] + 16 * dx / dl, mid[1] + 16 * dy / dl + 4, `θ_${a}`, col[a], 13);
        }
      });
      const o = P([0, 0, 0]), t = P(v); g += arrow(o[0], o[1], t[0], t[1], C.sky, 1, 3.4) + text(t[0] + 12, t[1] - 8, 'v', C.sky, 16);
      ui.svg.innerHTML = g;
      const ang = i => `${deg(Math.acos(Math.max(-1, Math.min(1, v[i] / mag)))).toFixed(1)}°`;
      readouts(ui.ro, [['|v|', f2(mag)], ['v · î = v<sub>x</sub>', vx], ['v · ĵ = v<sub>y</sub>', vy], ['v · k̂ = v<sub>z</sub>', vz], ['θ<sub>x</sub>', ang(0)], ['θ<sub>y</sub>', ang(1)], ['θ<sub>z</sub>', ang(2)]]);
      const on = ax === 'all' ? [1, 2, 3, 4, 5, 6] : [1 + idx[ax], 4 + idx[ax]];
      [...ui.ro.children].forEach((d, k) => d.classList.toggle('hl', on.includes(k)));
    };

    // ---------- 2D ----------
    const draw2 = () => {
      const { A, th, B } = ui.p, s = 34, ox = W / 2 - 40, oy = H / 2 + 60;
      const ax = A * Math.cos(rad(th)), ay = A * Math.sin(rad(th)), comp = ax, dot = A * B * Math.cos(rad(th));
      const X = x => ox + x * s, Y = y => oy - y * s;
      let g = line(X(-6.5), Y(0), X(7.5), Y(0), 'rgba(232,236,255,.25)', 1.2);
      // "light" falling perpendicular to B
      for (let x = -6; x <= 7; x += 0.8) g += line(X(x), Y(4.6), X(x), Y(0.05), 'rgba(253,230,138,.06)', 1);
      const sh = Math.abs(comp) < 1e-9 ? 'rgba(232,236,255,.6)' : comp > 0 ? C.good : C.pos;
      g += line(X(0), Y(0) + 9, X(comp), Y(0) + 9, sh, 7, 'stroke-opacity=".85"') + line(X(comp), Y(0), X(comp), Y(0) + 9, C.gold, 1.5, DASH);
      g += line(X(ax), Y(ay), X(comp), Y(0), C.gold, 1.5, DASH);
      g += `<path d="M${X(comp) + (comp >= 0 ? -8 : 8)} ${Y(0)} v-8 h${comp >= 0 ? 8 : -8}" fill="none" stroke="${C.gold}" stroke-width="1.2"/>`;
      g += arrow(X(0), Y(0), X(B), Y(0), C.violet, 1, 3) + text(X(B) + 4, Y(0) + 20, 'B', C.violet, 15);
      g += arrow(X(0), Y(0), X(ax), Y(ay), C.sky, 1, 3) + text(X(ax) + (ax >= 0 ? 12 : -12), Y(ay) - 6, 'A', C.sky, 15);
      const pts = []; for (let k = 0; k <= 24; k++) { const a = rad(th) * k / 24; pts.push([X(0.9 * Math.cos(a)), Y(0.9 * Math.sin(a))]); }
      g += `<polyline points="${pts.map(p => p.map(q => q.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.gold}" stroke-width="1.6"/>` + text(X(1.25 * Math.cos(rad(th / 2))), Y(1.25 * Math.sin(rad(th / 2))) + 4, 'θ', C.gold, 13);
      g += text(X(comp / 2), Y(0) + 32, `shadow = ${f2(comp)}`, sh, 12);
      ui.svg.innerHTML = g;
      const kind = th === 0 ? 'Parallel: maximum positive' : th < 90 ? 'Acute: positive' : th === 90 ? 'Orthogonal: zero' : th < 180 ? 'Obtuse: negative' : 'Anti-parallel: maximum negative';
      readouts(ui.ro, [['A · B = |A||B| cos θ', f2(dot)], ['comp_B A = |A| cos θ', f2(comp)], ['proj_B A = (A·B/|B|²) B', `${f2(comp)} B̂`], ['Alignment', kind]]);
    };

    const draw = () => { show(); (ui.p.mode === '3d' ? draw3 : draw2)(); };
    // drag to turn the 3D view
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.addEventListener('pointerdown', e => { if (ui.p.mode === '3d') { drag = { x: e.clientX, yaw: ui.p.yaw }; ui.svg.setPointerCapture(e.pointerId); } });
    ui.svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const y = ((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360; ui.p.yaw = Math.round(y);
      const inp = el.querySelector('[data-k="yaw"]'); inp.value = ui.p.yaw; el.querySelector('[data-v="yaw"]').textContent = '= ' + ui.p.yaw; draw3();
    });
    const end = () => { drag = null; }; ui.svg.addEventListener('pointerup', end); ui.svg.addEventListener('pointercancel', end);
    ui.onChange(draw); draw();
  };

  /* A vector is the arrow, not its list of numbers: rotate the axes, the components change, the arrow and its length do not. */
  window.mountVecRot = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the same arrow, different axes',
      'The blue arrow A stays put. Turn the axes: the components change, but the arrow and its length |A| do not. That is what makes A a vector.',
      [{ key: 'A', label: '|A|', min: 1, max: 3.5, step: 0.1, value: preset.A ?? 2.5 },
       { key: 'th', label: 'Direction of A (°)', min: 0, max: 360, step: 1, value: preset.th ?? 37 },
       { key: 'phi', label: 'Turn the axes by φ (°)', min: -90, max: 90, step: 1, value: preset.phi ?? 0 }]);
    const S = 62, ox = W / 2 - 40, oy = H / 2 + 20, X = x => ox + x * S, Y = y => oy - y * S;
    const draw = () => {
      const { A, th, phi } = ui.p, t = rad(th), f = rad(phi);
      const ax = A * Math.cos(t), ay = A * Math.sin(t);
      const cx = A * Math.cos(t - f), cy = A * Math.sin(t - f);       // components along the turned axes
      const ex = [Math.cos(f), Math.sin(f)], ey = [-Math.sin(f), Math.cos(f)];
      let g = '';
      // original axes, faint
      g += line(X(-4), Y(0), X(4.5), Y(0), 'rgba(232,236,255,.12)', 1) + line(X(0), Y(-2.2), X(0), Y(2.6), 'rgba(232,236,255,.12)', 1);
      // turned axes
      const L = 3.2;
      g += line(X(-L * ex[0]), Y(-L * ex[1]), X(L * ex[0]), Y(L * ex[1]), 'rgba(232,236,255,.5)', 1.4) + line(X(-2.4 * ey[0]), Y(-2.4 * ey[1]), X(2.6 * ey[0]), Y(2.6 * ey[1]), 'rgba(232,236,255,.5)', 1.4);
      g += text(X(3.45 * ex[0]), Y(3.45 * ex[1]) + 4, 'x′', '#9aa4c7', 14) + text(X(2.85 * ey[0]), Y(2.85 * ey[1]) + 4, 'y′', '#9aa4c7', 14);
      // component legs along the turned axes
      const p1 = [cx * ex[0], cx * ex[1]];
      g += line(X(0), Y(0), X(p1[0]), Y(p1[1]), C.gold, 5, 'stroke-opacity=".85"') + line(X(p1[0]), Y(p1[1]), X(ax), Y(ay), C.good, 5, 'stroke-opacity=".85"');
      if (Math.abs(cx) > 0.2) g += text(X(p1[0] / 2) + 26 * Math.sin(f) * Math.sign(cy || 1), Y(p1[1] / 2) + 26 * Math.cos(f) * Math.sign(cy || 1) + 4, `A_x′ = ${f2(cx)}`, C.gold, 13);
      if (Math.abs(cy) > 0.2) g += text(X((p1[0] + ax) / 2) + 14 * Math.sign(cx || 1) * Math.cos(f), Y((p1[1] + ay) / 2) - 14 * Math.sign(cx || 1) * Math.sin(f), `A_y′ = ${f2(cy)}`, C.good, 13, cx >= 0 ? 'start' : 'end');
      g += arrow(X(0), Y(0), X(ax), Y(ay), C.sky, 1, 3.4) + text(X(ax) + 10, Y(ay) - 8, 'A', C.sky, 16);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['A<sub>x′</sub>', f2(cx)], ['A<sub>y′</sub>', f2(cy)], ['|A| = √(A<sub>x′</sub>² + A<sub>y′</sub>²)', f2(Math.hypot(cx, cy))], ['Arrow', 'unchanged']]);
    };
    ui.onChange(draw); draw();
  };

  /* Component form: A = A_x x̂ + A_y ŷ + A_z ẑ, built head to tail in a turnable 3D view */
  window.mountVecComp = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a vector and its component form',
      'Set the three components. A (blue) is built from three steps along the axes: A<sub>x</sub> x̂ (gold), then A<sub>y</sub> ŷ (green), then A<sub>z</sub> ẑ (violet). Drag the picture to turn it.',
      [{ type: 'select', key: 'show', label: 'Show', value: preset.show || 'legs', options: [['legs', 'Steps along the axes'], ['box', 'Box with A as its diagonal'], ['both', 'Both']] },
       { key: 'ax', label: 'A<sub>x</sub>', min: -5, max: 5, step: 0.5, value: preset.ax ?? 3 },
       { key: 'ay', label: 'A<sub>y</sub>', min: -5, max: 5, step: 0.5, value: preset.ay ?? 4 },
       { key: 'az', label: 'A<sub>z</sub>', min: -5, max: 5, step: 0.5, value: preset.az ?? 2 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 330 }]);
    const ELEV = rad(22), col = { x: C.gold, y: C.good, z: C.violet };
    { const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('vc'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]); }
    const draw = () => {
      const { ax, ay, az, yaw, show } = ui.p, v = [ax, ay, az], mag = Math.hypot(ax, ay, az);
      const ps = rad(yaw), e1 = [-Math.sin(ps), Math.cos(ps), 0], e2 = [-Math.sin(ELEV) * Math.cos(ps), -Math.sin(ELEV) * Math.sin(ps), Math.cos(ELEV)];
      const reach = Math.max(3, Math.abs(ax), Math.abs(ay), Math.abs(az)), sc = 118 / reach, U = 30 / sc;
      const P = p => [W / 2 + sc * (p[0] * e1[0] + p[1] * e1[1]), H / 2 + 15 - sc * (p[0] * e2[0] + p[1] * e2[1] + p[2] * e2[2])];
      const L = (a, b, c, w, x) => line(...P(a), ...P(b), c, w, x), ext = reach * 1.15;
      let g = '';
      for (let i = -Math.floor(reach); i <= Math.floor(reach); i++) g += L([i, -reach, 0], [i, reach, 0], 'rgba(255,255,255,.05)', 1) + L([-reach, i, 0], [reach, i, 0], 'rgba(255,255,255,.05)', 1);
      [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, u]) => {
        g += L(u.map(t => -t * ext), u.map(t => t * ext), 'rgba(232,236,255,.3)', 1.2);
        const tip = P(u.map(t => t * (ext + 0.3))); g += text(tip[0], tip[1] + 4, n, '#9aa4c7', 14);
        const a = P([0, 0, 0]), b = P(u.map(t => t * U)); g += arrow(a[0], a[1], b[0], b[1], C.ink, 0.9, 2.4);
        const lb = P(u.map(t => t * U * 1.35)); g += text(lb[0] + 8, lb[1] - 3, { x: 'x̂', y: 'ŷ', z: 'ẑ' }[n], C.ink, 12);
      });
      if (show !== 'legs') {   // the box whose diagonal is A
        const c = (i, j, k) => [i * ax, j * ay, k * az], E = [[c(0,0,0),c(1,0,0)],[c(0,0,0),c(0,1,0)],[c(0,0,0),c(0,0,1)],[c(1,0,0),c(1,1,0)],[c(1,0,0),c(1,0,1)],[c(0,1,0),c(1,1,0)],[c(0,1,0),c(0,1,1)],[c(0,0,1),c(1,0,1)],[c(0,0,1),c(0,1,1)],[c(1,1,0),c(1,1,1)],[c(1,0,1),c(1,1,1)],[c(0,1,1),c(1,1,1)]];
        E.forEach(([a, b]) => { g += L(a, b, 'rgba(232,236,255,.35)', 1.2, DASH); });
        g += poly([P(c(0,0,0)), P(c(1,0,0)), P(c(1,1,0)), P(c(0,1,0))], C.sky, 0.07);
      }
      if (show !== 'box') {     // three steps, head to tail
        const p0 = [0, 0, 0], p1 = [ax, 0, 0], p2 = [ax, ay, 0], p3 = [ax, ay, az];
        [[p0, p1, 'x', ax], [p1, p2, 'y', ay], [p2, p3, 'z', az]].forEach(([a, b, n, val]) => {
          if (!val) return;
          const A2 = P(a), B2 = P(b); g += arrow(A2[0], A2[1], B2[0], B2[1], col[n], 1, 3);
          const m = [(A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2], cA = P([ax / 2, ay / 2, az / 2]);
          let nx = -(B2[1] - A2[1]), ny = B2[0] - A2[0]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
          if ((m[0] - cA[0]) * nx + (m[1] - cA[1]) * ny < 0) { nx = -nx; ny = -ny; }
          g += text(m[0] + nx * 20, m[1] + ny * 20 + 4, `${f2(val, 1)} ${{ x: 'x̂', y: 'ŷ', z: 'ẑ' }[n]}`, col[n], 13, Math.abs(nx) < 0.4 ? 'middle' : nx > 0 ? 'start' : 'end');
        });
      }
      const o = P([0, 0, 0]), t = P(v);
      if (mag > 0) g += arrow(o[0], o[1], t[0], t[1], C.sky, 1, 3.6) + text(t[0] + 12, t[1] - 8, 'A', C.sky, 16);
      ui.svg.innerHTML = g;
      const sgn = (x, first) => (x < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + f2(Math.abs(x), 1);
      readouts(ui.ro, [['A in component form', `${sgn(ax, 1)} x̂${sgn(ay)} ŷ${sgn(az)} ẑ`], ['|A| = √(A<sub>x</sub>² + A<sub>y</sub>² + A<sub>z</sub>²)', f2(mag)],
        ['Unit vector Â = A/|A|', mag ? `(${f2(ax / mag)}, ${f2(ay / mag)}, ${f2(az / mag)})` : 'undefined for A = 0']]);
    };
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw: ui.p.yaw }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => {
      if (!drag) return;
      ui.p.yaw = Math.round(((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360);
      el.querySelector('[data-k="yaw"]').value = ui.p.yaw; el.querySelector('[data-v="yaw"]').textContent = '= ' + ui.p.yaw; draw();
    });
    const end = () => { drag = null; }; ui.svg.addEventListener('pointerup', end); ui.svg.addEventListener('pointercancel', end);
    ui.onChange(draw); draw();
  };

  /* Unit vector Â = A/|A|: same direction as A, length 1, on the unit sphere */
  window.mountUnitVec = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the unit vector of A',
      'Â (gold) points the same way as A (blue) but always has length 1, so its tip lies on the sphere of radius 1. Stretch A with the scale slider: A grows, Â stays exactly the same. Drag the picture to turn it.',
      [{ type: 'select', key: 'show', label: 'Show', value: 'both', options: [['both', 'A and Â'], ['unit', 'Â on the unit sphere'], ['comp', 'Â and its components']] },
       { key: 'ax', label: 'A<sub>x</sub>', min: -4, max: 4, step: 0.5, value: preset.ax ?? 2 },
       { key: 'ay', label: 'A<sub>y</sub>', min: -4, max: 4, step: 0.5, value: preset.ay ?? 1 },
       { key: 'az', label: 'A<sub>z</sub>', min: -4, max: 4, step: 0.5, value: preset.az ?? 2 },
       { key: 'k', label: 'Scale A by', min: 0.25, max: 2, step: 0.25, value: 1 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 330 }]);
    { const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('uv'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ctr.style.setProperty('--cols', 5); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]); }
    const ELEV = rad(22);
    const draw = () => {
      const { ax, ay, az, k, yaw, show } = ui.p, A = [k * ax, k * ay, k * az], mag = Math.hypot(...A), u = mag ? A.map(t => t / mag) : [0, 0, 0];
      const ps = rad(yaw), e1 = [-Math.sin(ps), Math.cos(ps), 0], e2 = [-Math.sin(ELEV) * Math.cos(ps), -Math.sin(ELEV) * Math.sin(ps), Math.cos(ELEV)];
      const reach = show === 'both' ? Math.max(1.6, ...A.map(Math.abs)) : 1.25, sc = 118 / reach;
      const P = p => [W / 2 + sc * (p[0] * e1[0] + p[1] * e1[1]), H / 2 + 15 - sc * (p[0] * e2[0] + p[1] * e2[1] + p[2] * e2[2])];
      const L = (a, b, c, w, x) => line(...P(a), ...P(b), c, w, x), ext = reach * 1.15;
      let g = '';
      // unit sphere: equator and two meridians
      const ring = (f, c, w = 1.2) => { const pts = []; for (let i = 0; i <= 72; i++) pts.push(P(f(i * Math.PI / 36))); return `<polyline points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
      g += ring(t => [Math.cos(t), Math.sin(t), 0], 'rgba(253,230,138,.35)') + ring(t => [Math.cos(t), 0, Math.sin(t)], 'rgba(253,230,138,.18)') + ring(t => [0, Math.cos(t), Math.sin(t)], 'rgba(253,230,138,.18)');
      [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, d]) => {
        g += L(d.map(t => -t * ext), d.map(t => t * ext), 'rgba(232,236,255,.3)', 1.2);
        const tip = P(d.map(t => t * (ext + 0.08 * reach))); g += text(tip[0], tip[1] + 4, n, '#9aa4c7', 14);
      });
      const o = P([0, 0, 0]);
      if (show === 'both' && mag) { const t = P(A); g += arrow(o[0], o[1], t[0], t[1], C.sky, 1, 3.4) + text(t[0] + 12, t[1] - 8, 'A', C.sky, 16); }
      if (show === 'comp' && mag) {
        const p1 = [u[0], 0, 0], p2 = [u[0], u[1], 0];
        g += L([0, 0, 0], p1, C.gold, 2.5, DASH) + L(p1, p2, C.good, 2.5, DASH) + L(p2, u, C.violet, 2.5, DASH);
        [[p1, `Â_x = ${f2(u[0])}`], [[0, u[1], 0], `Â_y = ${f2(u[1])}`], [[0, 0, u[2]], `Â_z = ${f2(u[2])}`]].forEach(([q, s2]) => { const r = P(q); let dx = r[0] - o[0], dy = r[1] - o[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl; g += `<circle cx="${r[0].toFixed(1)}" cy="${r[1].toFixed(1)}" r="3.5" fill="${C.ink}"/>` + text(r[0] + dx * 16, r[1] + dy * 16 + 4, s2, C.ink, 12, Math.abs(dx) < 0.3 ? 'middle' : dx > 0 ? 'start' : 'end'); });
        g += L([0, u[1], 0], p2, 'rgba(232,236,255,.3)', 1, DASH) + L([0, 0, u[2]], u, 'rgba(232,236,255,.3)', 1, DASH);
      }
      if (mag) { const t = P(u); g += arrow(o[0], o[1], t[0], t[1], C.gold, 1, 3.6) + `<circle cx="${t[0].toFixed(1)}" cy="${t[1].toFixed(1)}" r="4" fill="${C.gold}"/>` + text(t[0] + 12, t[1] + 16, 'Â', C.gold, 16); }
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['|A|', f2(mag)], ['Â<sub>x</sub> = A<sub>x</sub>/|A|', mag ? f2(u[0], 3) : '–'], ['Â<sub>y</sub> = A<sub>y</sub>/|A|', mag ? f2(u[1], 3) : '–'], ['Â<sub>z</sub> = A<sub>z</sub>/|A|', mag ? f2(u[2], 3) : '–'], ['|Â|', mag ? f2(Math.hypot(...u), 3) : 'undefined for A = 0']]);
    };
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw: ui.p.yaw }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => {
      if (!drag) return;
      ui.p.yaw = Math.round(((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360);
      el.querySelector('[data-k="yaw"]').value = ui.p.yaw; el.querySelector('[data-v="yaw"]').textContent = '= ' + ui.p.yaw; draw();
    });
    const end = () => { drag = null; }; ui.svg.addEventListener('pointerup', end); ui.svg.addEventListener('pointercancel', end);
    ui.onChange(draw); draw();
  };

  /* Vector addition: head to tail, commutative (parallelogram), subtraction */
  window.mountVecAdd = function (el, preset = {}) {
    const ui = shell(el, 'Try it: adding two vectors',
      'Place the tail of B at the head of A: the sum A + B runs from the tail of A to the head of B. Switch views to see that B + A lands on the same point, and that A − B is A + (−B).',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'ht', options: [['ht', 'A + B, head to tail'], ['comm', 'A + B and B + A (parallelogram)'], ['sub', 'A − B = A + (−B)'], ['comp', 'Adding components']] },
       { key: 'a', label: '|A|', min: 0.5, max: 3.5, step: 0.1, value: 2.4 },
       { key: 'ta', label: 'Direction of A (°)', min: 0, max: 360, step: 5, value: 15 },
       { key: 'b', label: '|B|', min: 0.5, max: 3.5, step: 0.1, value: 1.8 },
       { key: 'tb', label: 'Direction of B (°)', min: 0, max: 360, step: 5, value: 80 }]);
    { const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('va'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]); }
    const S = 46, ox = W / 2, oy = H / 2 + 10, X = x => ox + x * S, Y = y => oy - y * S;
    const arr = (p, q, c, w = 3, op = 1) => arrow(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), c, op, w);
    const lab = (p, q, s2, c, side = 1) => { const mx = (X(p[0]) + X(q[0])) / 2, my = (Y(p[1]) + Y(q[1])) / 2; let nx = -(Y(q[1]) - Y(p[1])), ny = X(q[0]) - X(p[0]); const l = Math.hypot(nx, ny) || 1; return text(mx + side * 16 * nx / l, my + side * 16 * ny / l + 4, s2, c, 14); };
    const draw = () => {
      const { mode, a, ta, b, tb } = ui.p, O = [0, 0];
      const A = [a * Math.cos(rad(ta)), a * Math.sin(rad(ta))], B = [b * Math.cos(rad(tb)), b * Math.sin(rad(tb))];
      const R = mode === 'sub' ? [A[0] - B[0], A[1] - B[1]] : [A[0] + B[0], A[1] + B[1]];
      // fit everything on screen
      const pts = [O, A, B, R, [A[0] + B[0], A[1] + B[1]], [-B[0], -B[1]]], room = mode === 'comp' ? [4.6, 2.2] : [6, 2.8], ext = Math.max(...pts.map(p => Math.max(Math.abs(p[0]) / room[0], Math.abs(p[1]) / room[1])), 0.6);
      const k = 1 / ext, sA = A.map(t => t * k), sB = B.map(t => t * k), sR = R.map(t => t * k);
      let g = '';
      for (let x = -6; x <= 6; x++) g += line(X(x), Y(-3), X(x), Y(3), 'rgba(255,255,255,.04)', 1);
      for (let y = -3; y <= 3; y++) g += line(X(-6.5), Y(y), X(6.5), Y(y), 'rgba(255,255,255,.04)', 1);
      g += line(X(-6.5), Y(0), X(6.5), Y(0), 'rgba(232,236,255,.18)', 1) + line(X(0), Y(-3.2), X(0), Y(3.2), 'rgba(232,236,255,.18)', 1);
      if (mode === 'ht' || mode === 'comp') {
        g += arr(O, sA, C.sky) + lab(O, sA, 'A', C.sky, -1) + arr(sA, [sA[0] + sB[0], sA[1] + sB[1]], C.violet) + lab(sA, sR, 'B', C.violet, -1);
        if (mode === 'comp') {
          const yr = Math.min(0, sA[1], sR[1]) - 0.35, xr = Math.max(0, sA[0], sR[0]) + 0.35;   // a row under the picture, a column to its right
          g += line(X(sA[0]), Y(sA[1]), X(sA[0]), Y(yr - 0.18), 'rgba(56,189,248,.35)', 1, DASH) + line(X(sR[0]), Y(sR[1]), X(sR[0]), Y(yr - 0.42), 'rgba(253,230,138,.35)', 1, DASH);
          g += line(X(sA[0]), Y(sA[1]), X(xr + 0.18), Y(sA[1]), 'rgba(56,189,248,.35)', 1, DASH) + line(X(sR[0]), Y(sR[1]), X(xr + 0.42), Y(sR[1]), 'rgba(253,230,138,.35)', 1, DASH);
          g += line(X(0), Y(yr), X(sA[0]), Y(yr), C.sky, 4) + line(X(sA[0]), Y(yr - 0.18), X(sR[0]), Y(yr - 0.18), C.violet, 4) + line(X(0), Y(yr - 0.42), X(sR[0]), Y(yr - 0.42), C.gold, 5);
          g += line(X(xr), Y(0), X(xr), Y(sA[1]), C.sky, 4) + line(X(xr + 0.18), Y(sA[1]), X(xr + 0.18), Y(sR[1]), C.violet, 4) + line(X(xr + 0.42), Y(0), X(xr + 0.42), Y(sR[1]), C.gold, 5);
          g += text(X(sR[0] / 2), Y(yr - 0.42) + 18, 'x-parts', '#9aa4c7', 11) + text(X(xr + 0.6), Y(sR[1] / 2) + 4, 'y-parts', '#9aa4c7', 11, 'start');
        }
        g += arr(O, sR, C.gold, 3.6) + lab(O, sR, 'A + B', C.gold, 1);
      } else if (mode === 'comm') {
        const T = [sA[0] + sB[0], sA[1] + sB[1]];
        g += `<polygon points="${[O, sA, T, sB].map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="${C.gold}" fill-opacity=".06"/>`;
        g += arr(O, sA, C.sky) + lab(O, sA, 'A', C.sky, -1) + arr(sA, T, C.violet) + lab(sA, T, 'B', C.violet, -1);
        g += arr(O, sB, C.violet, 3, 0.55) + lab(O, sB, 'B', C.violet, 1) + arr(sB, T, C.sky, 3, 0.55) + lab(sB, T, 'A', C.sky, 1);
        g += arr(O, T, C.gold, 3.6) + text(X(T[0]) + 10, Y(T[1]) - 8, 'A + B = B + A', C.gold, 14, 'start');
      } else {
        const nB = [-sB[0], -sB[1]];
        g += arr(O, sB, C.violet, 2.4, 0.35) + lab(O, sB, 'B', C.violet, 1);
        g += arr(O, sA, C.sky) + lab(O, sA, 'A', C.sky, -1) + arr(sA, [sA[0] + nB[0], sA[1] + nB[1]], C.pos) + lab(sA, sR, '−B', C.pos, -1);
        g += arr(O, sR, C.gold, 3.6) + lab(O, sR, 'A − B', C.gold, 1);
      }
      if (k < 0.95) g += text(W - 12, H - 10, `drawn at ${f2(k * 100, 0)}% scale`, '#9aa4c7', 11, 'end');
      ui.svg.innerHTML = g;
      const ang = Math.abs(((tb - ta) % 360 + 540) % 360 - 180), nm = mode === 'sub' ? 'A − B' : 'A + B';
      const sg = v => (v < 0 ? '− ' : '+ ') + f2(Math.abs(v));
      if (mode === 'comp') return readouts(ui.ro, [['A<sub>x</sub> + B<sub>x</sub>', `${f2(A[0])} ${sg(B[0])} = ${f2(R[0])}`], ['A<sub>y</sub> + B<sub>y</sub>', `${f2(A[1])} ${sg(B[1])} = ${f2(R[1])}`], ['|A + B|', f2(Math.hypot(...R))], ['|A| + |B|', f2(a + b)], ['Angle A to B', `${f2(ang, 0)}°`]]);
      readouts(ui.ro, [[`(${nm})<sub>x</sub>`, f2(R[0])], [`(${nm})<sub>y</sub>`, f2(R[1])], [`|${nm}|`, f2(Math.hypot(...R))], ['|A| + |B|', f2(a + b)], ['Angle A to B', `${f2(ang, 0)}°`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Multiplication of a vector by a scalar: stretch, shrink, reverse; distributive law */
  window.mountVecScale = function (el, preset = {}) {
    const ui = shell(el, 'Try it: multiplying a vector by a scalar',
      'Move the scalar a. A positive a stretches or shrinks A along its own line; a negative a also turns it round; a = 0 gives the zero vector.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'scale', options: [['scale', 'aA: stretch, shrink, reverse'], ['comp', 'aA in components'], ['dist', 'a(A + B) = aA + aB']] },
       { key: 'k', label: 'Scalar a', min: -3, max: 3, step: 0.25, value: preset.k ?? 2 },
       { key: 'a', label: '|A|', min: 0.5, max: 2.5, step: 0.1, value: 1.5 },
       { key: 'ta', label: 'Direction of A (°)', min: 0, max: 360, step: 5, value: 30 },
       { key: 'b', label: '|B|', min: 0.5, max: 2.5, step: 0.1, value: 1.2 },
       { key: 'tb', label: 'Direction of B (°)', min: 0, max: 360, step: 5, value: 110 }]);
    const labs = [...el.querySelectorAll('.controls label')];
    { const top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('va'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]); }
    const S = 46, ox = W / 2, oy = H / 2 + 10, X = x => ox + x * S, Y = y => oy - y * S;
    const arr = (p, q, c, w = 3, op = 1) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6 ? '' : arrow(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), c, op, w));
    const lab = (p, q, s2, c, side = 1) => { const mx = (X(p[0]) + X(q[0])) / 2, my = (Y(p[1]) + Y(q[1])) / 2; let nx = -(Y(q[1]) - Y(p[1])), ny = X(q[0]) - X(p[0]); const l = Math.hypot(nx, ny) || 1; return text(mx + side * 16 * nx / l, my + side * 16 * ny / l + 4, s2, c, 14); };
    const draw = () => {
      const { mode, k, a, ta, b, tb } = ui.p, O = [0, 0], dist = mode === 'dist';
      labs.forEach((l, i) => { if (i >= 4) l.style.display = dist ? '' : 'none'; });
      el.querySelector('.dp-sliders').style.setProperty('--cols', dist ? 5 : 3);
      const A = [a * Math.cos(rad(ta)), a * Math.sin(rad(ta))], B = [b * Math.cos(rad(tb)), b * Math.sin(rad(tb))];
      const kA = A.map(t => k * t), kB = B.map(t => k * t), S1 = [A[0] + B[0], A[1] + B[1]], kS = S1.map(t => k * t);
      const pts = dist ? [O, A, B, S1, kA, kS, [kA[0] + kB[0], kA[1] + kB[1]]] : [O, A, kA, A.map(t => -t)];
      const ext = Math.max(...pts.map(p => Math.max(Math.abs(p[0]) / 6, Math.abs(p[1]) / 2.8)), 0.6), sc = 1 / ext, z = p => p.map(t => t * sc);
      let g = '';
      for (let x = -6; x <= 6; x++) g += line(X(x), Y(-3), X(x), Y(3), 'rgba(255,255,255,.04)', 1);
      for (let y = -3; y <= 3; y++) g += line(X(-6.5), Y(y), X(6.5), Y(y), 'rgba(255,255,255,.04)', 1);
      g += line(X(-6.5), Y(0), X(6.5), Y(0), 'rgba(232,236,255,.18)', 1) + line(X(0), Y(-3.2), X(0), Y(3.2), 'rgba(232,236,255,.18)', 1);
      const kc = k > 0 ? C.gold : k < 0 ? C.pos : C.ink, ks = f2(k, 2).replace(/\.?0+$/, '');
      if (!dist) {
        // the line A lives on
        const u = [Math.cos(rad(ta)), Math.sin(rad(ta))];
        g += line(X(-7 * u[0]), Y(-7 * u[1]), X(7 * u[0]), Y(7 * u[1]), 'rgba(232,236,255,.08)', 1, DASH);
        g += arr(O, z(kA), kc, 5, 0.9) + arr(O, z(A), C.sky, 2.6);
        g += lab(O, z(A), 'A', C.sky, 1);
        if (Math.abs(k) > 1e-9) { const t = z(kA); g += text(X(t[0]) + 10 * Math.sign(t[0] || 1), Y(t[1]) - 10, `${ks}A`, kc, 15, t[0] >= 0 ? 'start' : 'end'); }
        else g += `<circle cx="${X(0)}" cy="${Y(0)}" r="5" fill="${C.ink}"/>` + text(X(0) + 10, Y(0) + 18, '0A = 0 (zero vector)', C.ink, 13, 'start');
        if (mode === 'comp') {
          const zA = z(A), zk = z(kA);
          g += line(X(zk[0]), Y(zk[1]), X(zk[0]), Y(0), kc, 1.5, DASH) + line(X(0), Y(0), X(zk[0]), Y(0), kc, 5, 'stroke-opacity=".5"') + line(X(0), Y(0), X(0), Y(zk[1]), kc, 5, 'stroke-opacity=".5"') + line(X(zk[0]), Y(zk[1]), X(0), Y(zk[1]), kc, 1.5, DASH);
          g += line(X(zA[0]), Y(zA[1]), X(zA[0]), Y(0), C.sky, 1.2, DASH) + line(X(zA[0]), Y(zA[1]), X(0), Y(zA[1]), C.sky, 1.2, DASH);
        }
      } else {
        const zA = z(A), zB = z(B), zS = z(S1), zkA = z(kA), zkS = z(kS);
        g += arr(O, zA, C.sky, 2, 0.5) + arr(zA, zS, C.violet, 2, 0.5) + arr(O, zS, C.ink, 2, 0.5) + lab(O, zS, 'A + B', C.ink, -1);
        g += arr(O, zkA, C.sky, 3.4) + lab(O, zkA, `${ks}A`, C.sky, 1) + arr(zkA, zkS, C.violet, 3.4) + lab(zkA, zkS, `${ks}B`, C.violet, 1);
        g += arr(O, zkS, C.gold, 4) + text(X(zkS[0]) + 10, Y(zkS[1]) - 8, `${ks}(A + B)`, C.gold, 14, 'start');
      }
      if (sc < 0.95) g += text(W - 12, H - 10, `drawn at ${f2(sc * 100, 0)}% scale`, '#9aa4c7', 11, 'end');
      ui.svg.innerHTML = g;
      const dir = k > 0 ? 'same as A' : k < 0 ? 'opposite to A' : 'none (zero vector)';
      if (mode === 'comp') return readouts(ui.ro, [['(aA)<sub>x</sub> = a A<sub>x</sub>', `${ks} × ${f2(A[0])} = ${f2(kA[0])}`], ['(aA)<sub>y</sub> = a A<sub>y</sub>', `${ks} × ${f2(A[1])} = ${f2(kA[1])}`], ['|aA| = |a| |A|', f2(Math.abs(k) * a)], ['Direction', dir]]);
      if (dist) return readouts(ui.ro, [['a(A + B)', `(${f2(kS[0])}, ${f2(kS[1])})`], ['aA + aB', `(${f2(kA[0] + kB[0])}, ${f2(kA[1] + kB[1])})`], ['Equal?', 'yes, always']]);
      readouts(ui.ro, [['a', ks], ['|A|', f2(a)], ['|aA| = |a| |A|', f2(Math.abs(k) * a)], ['Direction of aA', dir]]);
    };
    ui.onChange(draw); draw();
  };

  /* Cross product: A × B is perpendicular to both, |A × B| = area of the parallelogram, right-hand rule */
  window.mountCrossProd = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the cross product A × B',
      'A (blue) and B (violet) span the shaded parallelogram. A × B (gold) stands perpendicular to it, with length equal to its area. Curl the fingers of your right hand from A to B: your thumb points along A × B. Drag the picture to turn it.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'ab', options: [['ab', 'A × B'], ['ba', 'B × A (reversed)'], ['both', 'A × B and B × A']] },
       { key: 'a', label: '|A|', min: 0.5, max: 2.5, step: 0.1, value: preset.a ?? 2 },
       { key: 'b', label: '|B|', min: 0.5, max: 2.5, step: 0.1, value: preset.b ?? 1.5 },
       { key: 'th', label: 'Angle θ (°)', min: 0, max: 180, step: 1, value: preset.th ?? 60 },
       { key: 'tilt', label: 'Tilt the plane (°)', min: 0, max: 90, step: 1, value: 0 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 300 }]);
    { const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('uv'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ctr.style.setProperty('--cols', 5); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]); }
    const ELEV = rad(22);
    const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const draw = () => {
      const { mode, a, b, th, tilt, yaw } = ui.p, t = rad(tilt), q = rad(th);
      const e1 = [1, 0, 0], e2 = [0, Math.cos(t), Math.sin(t)];
      const A = e1.map(v => a * v), B = e1.map((v, i) => b * (Math.cos(q) * v + Math.sin(q) * e2[i]));
      const AxB = cross(A, B), BxA = AxB.map(v => -v), area = Math.hypot(...AxB);
      const ps = rad(yaw), h1 = [-Math.sin(ps), Math.cos(ps), 0], h2 = [-Math.sin(ELEV) * Math.cos(ps), -Math.sin(ELEV) * Math.sin(ps), Math.cos(ELEV)];
      const reach = Math.max(1.6, a, b, area), sc = 118 / reach, U = 26 / sc;
      const P = p => [W / 2 + sc * (p[0] * h1[0] + p[1] * h1[1]), H / 2 + 10 - sc * (p[0] * h2[0] + p[1] * h2[1] + p[2] * h2[2])];
      const L = (p1, p2, c, w, x) => line(...P(p1), ...P(p2), c, w, x), ext = reach * 1.1;
      let g = '';
      [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, d]) => {
        g += L(d.map(v => -v * ext), d.map(v => v * ext), 'rgba(232,236,255,.25)', 1.1);
        const tip = P(d.map(v => v * (ext + 0.08 * reach))); g += text(tip[0], tip[1] + 4, n, '#9aa4c7', 13);
      });
      const S1 = A.map((v, i) => v + B[i]);
      g += poly([P([0, 0, 0]), P(A), P(S1), P(B)], C.gold, 0.2) + L(A, S1, 'rgba(232,236,255,.35)', 1, DASH) + L(B, S1, 'rgba(232,236,255,.35)', 1, DASH);
      // right-hand-rule arc from A to B (or B to A)
      if (th > 3 && th < 177) {
        const r = Math.min(a, b) * 0.45, pts = [], rev = mode === 'ba';
        for (let k = 0; k <= 24; k++) { const f = (rev ? (1 - k / 24) : k / 24) * q; pts.push(P(e1.map((v, i) => r * (Math.cos(f) * v + Math.sin(f) * e2[i])))); }
        g += `<polyline points="${pts.map(z => z.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;
        const pe = pts[24], pp = pts[21]; g += arrow(pp[0], pp[1], pe[0], pe[1], C.ink, 1, 1.6);
        const mid = pts[12]; g += text(mid[0] + 6, mid[1] - 6, 'θ', C.ink, 13, 'start');
      }
      const o = P([0, 0, 0]);
      const tA = P(A), tB = P(B); g += arrow(o[0], o[1], tA[0], tA[1], C.sky, 1, 3.2) + text(tA[0] + 10, tA[1] + 16, 'A', C.sky, 15) + arrow(o[0], o[1], tB[0], tB[1], C.violet, 1, 3.2) + text(tB[0] - 10, tB[1] - 8, 'B', C.violet, 15);
      if (area > 1e-6) {
        if (mode !== 'ba') { const t2 = P(AxB); g += arrow(o[0], o[1], t2[0], t2[1], C.gold, 1, 3.8) + text(t2[0] + 10, t2[1] - 6, 'A × B', C.gold, 15, 'start'); }
        if (mode !== 'ab') { const t3 = P(BxA); g += arrow(o[0], o[1], t3[0], t3[1], C.pos, 1, 3.8) + text(t3[0] + 10, t3[1] + 14, 'B × A', C.pos, 15, 'start'); }
      } else g += text(o[0] + 12, o[1] - 12, 'A × B = 0 (parallel)', C.gold, 14, 'start');
      ui.svg.innerHTML = g;
      const V = mode === 'ba' ? BxA : AxB, nm = mode === 'ba' ? 'B × A' : 'A × B';
      readouts(ui.ro, [[`|${nm}| = AB sin θ`, f2(area)], [`(${nm})<sub>x</sub>`, f2(V[0])], [`(${nm})<sub>y</sub>`, f2(V[1])], [`(${nm})<sub>z</sub>`, f2(V[2])], ['A · (A × B)', f2(A[0] * AxB[0] + A[1] * AxB[1] + A[2] * AxB[2])]]);
    };
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw: ui.p.yaw }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => {
      if (!drag) return;
      ui.p.yaw = Math.round(((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360);
      el.querySelector('[data-k="yaw"]').value = ui.p.yaw; el.querySelector('[data-v="yaw"]').textContent = '= ' + ui.p.yaw; draw();
    });
    const end = () => { drag = null; }; ui.svg.addEventListener('pointerup', end); ui.svg.addEventListener('pointercancel', end);
    ui.onChange(draw); draw();
  };

  /* shared helpers for the triple-product windows */
  const dot3 = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cross3 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const add3 = (...vs) => vs.reduce((a, v) => a.map((x, i) => x + v[i]), [0, 0, 0]);
  const mul3 = (k, v) => v.map(x => k * x);
  const layout = (el, ui, cols) => {
    const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
    el.classList.add('uv'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ctr.style.setProperty('--cols', cols); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0]);
  };
  const view3 = (yaw, reach, lift = 10, ctr = [0, 0, 0]) => {
    const E = rad(22), ps = rad(yaw), h1 = [-Math.sin(ps), Math.cos(ps), 0], h2 = [-Math.sin(E) * Math.cos(ps), -Math.sin(E) * Math.sin(ps), Math.cos(E)];
    const sc = 118 / reach, cx = dot3(ctr, h1), cy = dot3(ctr, h2);
    const P = p => [W / 2 + sc * (dot3(p, h1) - cx), H / 2 + lift - sc * (dot3(p, h2) - cy)];
    let g = '';
    const ext = reach * 1.1;
    [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, d]) => {
      g += line(...P(mul3(-ext, d)), ...P(mul3(ext, d)), 'rgba(232,236,255,.22)', 1.1);
      const tip = P(mul3(ext + 0.08 * reach, d)); g += text(tip[0], tip[1] + 4, n, '#9aa4c7', 13);
    });
    return { P, axes: g };
  };
  const dragYaw = (el, ui, draw) => {
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw: ui.p.yaw }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => {
      if (!drag) return;
      ui.p.yaw = Math.round(((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360);
      el.querySelector('[data-k="yaw"]').value = ui.p.yaw; el.querySelector('[data-v="yaw"]').textContent = '= ' + ui.p.yaw; draw();
    });
    const end = () => { drag = null; }; ui.svg.addEventListener('pointerup', end); ui.svg.addEventListener('pointercancel', end);
  };
  const vec = (P, v, c, label, w = 3.2, dx = 10, dy = -6) => { const o = P([0, 0, 0]), t = P(v); return arrow(o[0], o[1], t[0], t[1], c, 1, w) + (label ? text(t[0] + dx, t[1] + dy, label, c, 15, 'start') : ''); };

  /* Scalar triple product: A · (B × C) = volume of the parallelepiped */
  window.mountTripleScalar = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the scalar triple product A · (B × C)',
      'B (violet) and C (green) form the base of the box, and A (blue) is the slanted edge. |B × C| is the area of the base and |A| cos θ is the height, so A · (B × C) is the volume. Tip A down into the base plane (θ = 90°) and the volume becomes zero. Drag the picture to turn it.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'box', options: [['box', 'The parallelepiped'], ['bh', 'Base area and height']] },
       { key: 'a', label: '|A|', min: 0.5, max: 2.5, step: 0.1, value: preset.a ?? 1.6 },
       { key: 'th', label: 'Tilt of A from B × C, θ (°)', min: 0, max: 180, step: 1, value: preset.th ?? 30 },
       { key: 'ph', label: 'Angle from B to C, φ (°)', min: 10, max: 170, step: 1, value: preset.ph ?? 75 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 300 }]);
    layout(el, ui, 4);
    const draw = () => {
      const { mode, a, th, ph, yaw } = ui.p, q = rad(th), f = rad(ph), az = rad(40);
      const B = [1.8, 0, 0], Cv = [1.5 * Math.cos(f), 1.5 * Math.sin(f), 0];
      const A = [a * Math.sin(q) * Math.cos(az), a * Math.sin(q) * Math.sin(az), a * Math.cos(q)];
      const BxC = cross3(B, Cv), base = Math.hypot(...BxC), vol = dot3(A, BxC), h = a * Math.cos(q);
      const reach = Math.max(1.5, Math.hypot(...add3(A, B, Cv)) * 0.5);
      const { P, axes } = view3(yaw, reach, 0, mul3(0.5, add3(A, B, Cv)));
      let g = axes;
      const O = [0, 0, 0], BC = add3(B, Cv), top = [O, B, BC, Cv].map(p => add3(p, A));
      const bot = [O, B, BC, Cv];
      g += poly(bot.map(P), C.gold, mode === 'bh' ? 0.3 : 0.18);
      if (mode === 'box') {
        g += poly(top.map(P), C.sky, 0.1);
        for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; g += poly([bot[k], bot[n], top[n], top[k]].map(P), C.sky, 0.05); }
      }
      for (let k = 0; k < 4; k++) {
        const n = (k + 1) % 4;
        g += line(...P(top[k]), ...P(top[n]), 'rgba(232,236,255,.45)', 1.2) + line(...P(bot[k]), ...P(bot[n]), 'rgba(253,230,138,.6)', 1.2);
        if (k) g += line(...P(bot[k]), ...P(top[k]), 'rgba(232,236,255,.35)', 1.1, DASH);
      }
      if (mode === 'bh') {
        const foot = [A[0], A[1], 0];
        g += line(...P(A), ...P(foot), C.ink, 1.6, DASH);
        const m = P(add3(mul3(0.5, A), mul3(0.5, foot))); g += text(m[0] - 8, m[1], 'h', C.ink, 15, 'end');
        const c0 = mul3(0.5, BC), c1 = add3(c0, mul3(1.2 / Math.max(base, 1e-6), BxC)), q0 = P(c0), q1 = P(c1);
        g += arrow(q0[0], q0[1], q1[0], q1[1], C.gold, 1, 2.4) + text(q1[0] + 8, q1[1], 'B × C', C.gold, 14, 'start');
      }
      g += vec(P, B, C.violet, 'B', 3.2, 6, 16) + vec(P, Cv, C.good, 'C', 3.2, 6, 16) + vec(P, A, C.sky, 'A', 3.4, 8, -6);
      if (Math.abs(vol) < 0.02) g += text(16, 24, 'A, B, C lie in one plane: volume = 0', C.gold, 14, 'start');
      else if (vol < 0) g += text(16, 24, 'A is below the base: A · (B × C) is negative', C.pos, 14, 'start');
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Base |B × C|', f2(base)], ['Height |A| cos θ', f2(h)], ['A · (B × C)', f2(vol)], ['B · (C × A)', f2(dot3(B, cross3(Cv, A)))], ['A · (C × B)', f2(dot3(A, cross3(Cv, B)))]]);
    };
    dragYaw(el, ui, draw);
    ui.onChange(draw); draw();
  };

  /* Vector triple product: A × (B × C) = B(A · C) − C(A · B), compared with (A × B) × C */
  window.mountTripleVec = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the vector triple product and the BAC-CAB rule',
      'B (violet) and C (green) lie in the shaded plane, and B × C (dashed gold) is perpendicular to it. A × (B × C) (red) always lands back in the plane of B and C. It is built from B(A · C) and −C(A · B), shown as thin arrows. Drag the picture to turn it.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'bac', options: [['bac', 'A × (B × C) = B(A·C) − C(A·B)'], ['assoc', 'Compare with (A × B) × C']] },
       { key: 'ph', label: 'Angle from B to C, φ (°)', min: 10, max: 170, step: 1, value: preset.ph ?? 80 },
       { key: 'el', label: 'Elevation of A (°)', min: -80, max: 80, step: 1, value: preset.el ?? 30 },
       { key: 'az', label: 'Direction of A (°)', min: 0, max: 360, step: 1, value: preset.az ?? 225 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 300 }]);
    layout(el, ui, 4);
    const draw = () => {
      const { mode, ph, el: e, az, yaw } = ui.p, f = rad(ph), ee = rad(e), z = rad(az);
      const B = [1.6, 0, 0], Cv = [1.4 * Math.cos(f), 1.4 * Math.sin(f), 0];
      const A = [1.3 * Math.cos(ee) * Math.cos(z), 1.3 * Math.cos(ee) * Math.sin(z), 1.3 * Math.sin(ee)];
      const BxC = cross3(B, Cv), R = cross3(A, BxC), AC = dot3(A, Cv), AB = dot3(A, B);
      const p1 = mul3(AC, B), p2 = mul3(-AB, Cv), R2 = cross3(cross3(A, B), Cv);
      const reach = Math.max(2, Math.hypot(...R), Math.hypot(...p1), Math.hypot(...p2), mode === 'assoc' ? Math.hypot(...R2) : 0) * 0.95;
      const { P, axes } = view3(yaw, reach, 18);
      let g = axes;
      const s = reach * 0.95;
      g += poly([[-s, -s, 0], [s, -s, 0], [s, s, 0], [-s, s, 0]].map(P), C.violet, 0.07);
      g += line(...P([0, 0, 0]), ...P(BxC), C.gold, 2, DASH) + (() => { const t = P(BxC); return text(t[0] + 8, t[1], 'B × C', C.gold, 13, 'start'); })();
      if (mode === 'bac') {
        g += vec(P, p1, 'rgba(167,139,250,.75)', 'B(A·C)', 1.6, 6, 16) + vec(P, p2, 'rgba(52,211,153,.75)', '−C(A·B)', 1.6, 6, 16);
        g += line(...P(p1), ...P(R), 'rgba(232,236,255,.35)', 1, DASH) + line(...P(p2), ...P(R), 'rgba(232,236,255,.35)', 1, DASH);
      }
      g += vec(P, B, C.violet, 'B', 3.2, 6, 16) + vec(P, Cv, C.good, 'C', 3.2, 6, 16) + vec(P, A, C.sky, 'A', 3.2, 8, -6);
      g += vec(P, R, C.pos, 'A × (B × C)', 3.8, 8, -6);
      if (mode === 'assoc') {
        g += vec(P, R2, C.gold, '(A × B) × C', 3.8, 8, 16);
        g += text(16, 24, 'The brackets matter: the two results are different vectors', C.gold, 13, 'start');
      }
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['A · C', f2(AC)], ['A · B', f2(AB)], ['|A × (B × C)|', f2(Math.hypot(...R))], ['[A × (B × C)]<sub>z</sub>', f2(R[2])], ['|(A × B) × C|', f2(Math.hypot(...R2))]]);
    };
    dragYaw(el, ui, draw);
    ui.onChange(draw); draw();
  };

  /* points and boxes for the position / separation windows */
  const dotPt = (P, v, c, r = 5) => { const q = P(v); return `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r}" fill="${c}" stroke="#070b1a" stroke-width="1.5"/>`; };
  const legs = (P, v, c = 'rgba(232,236,255,.4)', o = [0, 0, 0]) => {
    const a = o, b = [v[0], o[1], o[2]], d = [v[0], v[1], o[2]];
    return line(...P(a), ...P(b), c, 1.2, DASH) + line(...P(b), ...P(d), c, 1.2, DASH) + line(...P(d), ...P(v), c, 1.2, DASH);
  };
  const SR = '<span class="scr">r</span>', SRH = '<span class="scr">r̂</span>', SRS = '<tspan class="scr">r</tspan>', SRSH = '<tspan class="scr">r̂</tspan>';

  /* Position vector r, its unit vector r̂, and a small displacement dl */
  window.mountPosVec = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the position vector r',
      'Move the point P with the sliders. The blue arrow from the origin O to P is its position vector r = x x̂ + y ŷ + z ẑ; the dashed path walks x along x̂, then y along ŷ, then z along ẑ. Drag the picture to turn it.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'r', options: [['r', 'r and its components'], ['unit', 'r and the unit vector r̂'], ['dl', 'A small step dl']] },
       { key: 'x', label: 'x', min: -3, max: 3, step: 0.5, value: preset.x ?? 2 },
       { key: 'y', label: 'y', min: -3, max: 3, step: 0.5, value: preset.y ?? 2.5 },
       { key: 'z', label: 'z', min: -3, max: 3, step: 0.5, value: preset.z ?? 1.5 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 300 }]);
    layout(el, ui, 4);
    const DL = [0.6, -0.4, 0.5];
    const draw = () => {
      const { mode, x, y, z, yaw } = ui.p, r = [x, y, z], m = Math.hypot(...r);
      const { P, axes } = view3(yaw, 3.2, 8);
      let g = axes + legs(P, r);
      const o = P([0, 0, 0]); g += text(o[0] - 10, o[1] + 16, 'O', C.ink, 13);
      if (m > 1e-6) g += vec(P, r, C.sky, mode === 'dl' ? 'r' : 'r', 3.4, 8, -8);
      g += dotPt(P, r, C.ink) + (() => { const q = P(r); return text(q[0] + 10, q[1] + 18, `P(${x}, ${y}, ${z})`, C.ink, 12, 'start'); })();
      if (mode === 'unit' && m > 1e-6) g += vec(P, r.map(v => v / m), C.gold, 'r̂', 4, 6, 16);
      if (mode === 'dl') {
        const r2 = add3(r, DL), a = P(r), b = P(r2);
        g += vec(P, r2, 'rgba(56,189,248,.45)', 'r + dl', 2, 8, -6) + arrow(a[0], a[1], b[0], b[1], C.gold, 1, 3.2) + text((a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 - 8, 'dl', C.gold, 15, 'start') + dotPt(P, r2, C.gold, 4);
      }
      ui.svg.innerHTML = g;
      const R = mode === 'unit'
        ? [['r = √(x² + y² + z²)', f2(m)], ['r̂<sub>x</sub> = x / r', m ? f2(x / m) : '—'], ['r̂<sub>y</sub> = y / r', m ? f2(y / m) : '—'], ['r̂<sub>z</sub> = z / r', m ? f2(z / m) : '—']]
        : mode === 'dl'
        ? [['dl = (dx, dy, dz)', `(${DL.join(', ')})`], ['|dl|', f2(Math.hypot(...DL))], ['|r|', f2(m)], ['|r + dl|', f2(Math.hypot(...add3(r, DL)))]]
        : [['x (along x̂)', f2(x)], ['y (along ŷ)', f2(y)], ['z (along ẑ)', f2(z)], ['r = √(x² + y² + z²)', f2(m)]];
      readouts(ui.ro, R);
    };
    dragYaw(el, ui, draw);
    ui.onChange(draw); draw();
  };

  /* Separation vector: script r = r − r′, from the source point to the field point */
  window.mountSepVec = function (el, preset = {}) {
    const ui = shell(el, `Try it: the separation vector ${SR} = r − r′`,
      `The violet point is the source point r′ (where a charge sits) and the blue point is the field point r (where we want the field). The gold arrow ${SR} runs from the source to the field point. Choose which point to move, then use the sliders. Drag the picture to turn it.`,
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'sep', options: [['sep', 'r′, r and the separation vector'], ['unit', 'Add its unit vector'], ['tri', 'Head to tail: r′ + separation = r']] },
       { type: 'select', key: 'mv', label: 'Move', value: 'fld', options: [['fld', 'Field point r'], ['src', 'Source point r′']] },
       { key: 'x', label: 'x', min: -3, max: 3, step: 0.5, value: 2.5 },
       { key: 'y', label: 'y', min: -3, max: 3, step: 0.5, value: 2 },
       { key: 'z', label: 'z', min: -3, max: 3, step: 0.5, value: 2 },
       { key: 'yaw', label: 'Turn view (°)', min: 0, max: 360, step: 1, value: 300 }]);
    { const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
      el.classList.add('uv'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ctr.style.setProperty('--cols', 4); ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(labs[0], labs[1]); }
    const pts = { src: [-1, 1.5, 0.5], fld: [2.5, 2, 2] };
    const setSliders = () => ['x', 'y', 'z'].forEach((k, i) => { const v = pts[ui.p.mv][i]; ui.p[k] = v; el.querySelector(`[data-k="${k}"]`).value = v; el.querySelector(`[data-v="${k}"]`).textContent = '= ' + v; });
    const draw = key => {
      if (key === 'mv') setSliders(); else if (['x', 'y', 'z'].includes(key)) pts[ui.p.mv] = [ui.p.x, ui.p.y, ui.p.z];
      const { mode, yaw } = ui.p, rs = pts.src, rf = pts.fld, sep = rf.map((v, i) => v - rs[i]), m = Math.hypot(...sep);
      const { P, axes } = view3(yaw, 3.2, 8);
      let g = axes;
      const o = P([0, 0, 0]); g += text(o[0] - 10, o[1] + 16, 'O', C.ink, 13);
      g += vec(P, rs, C.violet, 'r′', 3, 8, 16) + vec(P, rf, C.sky, 'r', 3, 8, -8);
      const a = P(rs), b = P(rf);
      if (m > 1e-6) g += arrow(a[0], a[1], b[0], b[1], C.gold, 1, 3.8) + text((a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 - 10, SRS, C.gold, 20, 'start');
      if (mode === 'unit' && m > 1e-6) { const u = add3(rs, sep.map(v => v / m)), c = P(u); g += arrow(a[0], a[1], c[0], c[1], C.pos, 1, 4) + text(c[0] - 6, c[1] + 18, SRSH, C.pos, 18, 'end'); }
      if (mode === 'tri') g += legs(P, sep.map((v, i) => v + rs[i]), 'rgba(253,230,138,.5)', rs) + text(16, 24, `Walk r′ from O, then ${SRS}: you arrive at r. So r′ + ${SRS} = r.`, C.gold, 13, 'start');
      g += dotPt(P, rs, C.violet, 6) + dotPt(P, rf, C.sky, 6);
      g += text(a[0] - 8, a[1] - 10, 'source', C.violet, 12, 'end') + text(b[0] + 10, b[1] + 18, 'field point', C.sky, 12, 'start');
      ui.svg.innerHTML = g;
      readouts(ui.ro, mode === 'unit'
        ? [[`${SR} = |r − r′|`, f2(m)], [`${SRH}<sub>x</sub>`, m ? f2(sep[0] / m) : '—'], [`${SRH}<sub>y</sub>`, m ? f2(sep[1] / m) : '—'], [`${SRH}<sub>z</sub>`, m ? f2(sep[2] / m) : '—']]
        : [[`${SR}<sub>x</sub> = x − x′`, f2(sep[0])], [`${SR}<sub>y</sub> = y − y′`, f2(sep[1])], [`${SR}<sub>z</sub> = z − z′`, f2(sep[2])], [`${SR} = |r − r′|`, f2(m)]]);
    };
    dragYaw(el, ui, () => draw());
    ui.onChange(draw); draw();
  };

  /* Problem 1.7 solver: separation vector, its magnitude and unit vector for any two points */
  window.mountProb17 = function (el, preset = {}) {
    const src0 = preset.src || [2, 8, 7], fld0 = preset.fld || [4, 6, 8];
    const inp = (k, l, v) => `<label>${l}<input type="number" step="any" data-c="${k}" value="${v}"></label>`;
    el.innerHTML = `<h3>Problem 1.7 solver: separation vector, magnitude and unit vector</h3>
      <div class="meta">Griffiths Problem 1.7 uses the source point (2, 8, 7) and the field point (4, 6, 8). Change either point, then press Solve. Drag the picture to turn it.</div>
      <div class="solver-in">${inp('sx', 'Source x′', src0[0])}${inp('sy', 'Source y′', src0[1])}${inp('sz', 'Source z′', src0[2])}${inp('fx', 'Field x', fld0[0])}${inp('fy', 'Field y', fld0[1])}${inp('fz', 'Field z', fld0[2])}
        <button type="button" class="btn" data-solve>Solve</button><button type="button" class="btn ghost" data-reset>Back to Problem 1.7</button></div>
      <svg class="graph" viewBox="0 0 ${W} ${H}" style="height:auto;aspect-ratio:2/1"></svg>
      <p class="solver-hint">Press <b>Solve</b> to see the answer and the working.</p>
      <div class="solver-res" hidden></div>
      <details class="solver-steps" open hidden><summary>Working, step by step</summary><ol></ol></details>`;
    const svg = el.querySelector('svg'), res = el.querySelector('.solver-res'), ol = el.querySelector('ol');
    let yaw = 225, revealed = false;
    const num = v => { const r = Math.round(v * 1000) / 1000; return Object.is(r, -0) ? '0' : String(r).replace('-', '−'); };
    const par = v => v < 0 ? `(${num(v)})` : num(v);
    const isInt = v => Math.abs(v - Math.round(v)) < 1e-9;
    const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
    const frac = (n, d) => { if (!isInt(n) || !isInt(d)) return num(n / d); n = Math.round(n); d = Math.round(d); const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? num(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; };
    const surd = S => { if (!isInt(S)) return { t: `√${num(S)}`, v: Math.sqrt(S), exact: false }; S = Math.round(S); let k = 1, rest = S; for (let f = 2; f * f <= rest; f++) while (rest % (f * f) === 0) { rest /= f * f; k *= f; } return rest === 1 ? { t: String(k), v: k, exact: true } : { t: `${k > 1 ? k : ''}√${rest}`, v: Math.sqrt(S), exact: false }; };
    const term = (c, u, first) => { const s = num(Math.abs(c)); const body = (s === '1' ? '' : s) + u; return first ? (c < 0 ? '−' + body : body) : (c < 0 ? ' − ' + body : ' + ' + body); };
    const vecTxt = v => { const parts = [[v[0], 'x̂'], [v[1], 'ŷ'], [v[2], 'ẑ']].filter(([c]) => Math.abs(c) > 1e-12); return parts.length ? parts.map(([c, u], i) => term(c, u, i === 0)).join('') : '0'; };
    const solve = () => {
      const g = k => +el.querySelector(`[data-c="${k}"]`).value || 0;
      const rs = [g('sx'), g('sy'), g('sz')], rf = [g('fx'), g('fy'), g('fz')], sep = rf.map((v, i) => v - rs[i]);
      const S = sep.reduce((a, v) => a + v * v, 0), M = surd(S), m = Math.sqrt(S);
      const ax = ['x', 'y', 'z'];
      const unitTxt = m ? (M.exact && sep.every(isInt) ? sep.map((c, i) => { const f = frac(c, M.v); const neg = f.startsWith('−'); const body = (neg ? f.slice(1) : f) + ' ' + ['x̂', 'ŷ', 'ẑ'][i]; return (i ? (neg ? ' − ' : ' + ') : (neg ? '−' : '')) + body; }).join('') : `≈ ${vecTxt(sep.map(c => Math.round(c / m * 1000) / 1000))}`) : 'undefined';
      res.innerHTML = [[`Separation vector ${SR}`, vecTxt(sep)], [`Magnitude ${SR}`, M.exact ? M.t : `${M.t} ≈ ${f2(m)}`], [`Unit vector ${SRH}`, unitTxt]].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('');
      const steps = [
        `Source point r′ = (${rs.map(num).join(', ')}), field point r = (${rf.map(num).join(', ')}).`,
        `${SR} = r − r′: subtract the source coordinates from the field coordinates, one at a time.`,
        ...ax.map((a, i) => `${SR}<sub>${a}</sub> = ${a} − ${a}′ = ${num(rf[i])} − ${par(rs[i])} = ${num(sep[i])}`),
        `So ${SR} = ${vecTxt(sep)}.`,
        `${SR} = √(${sep.map(v => par(v) + '²').join(' + ')}) = √(${sep.map(v => num(v * v)).join(' + ')}) = ${M.exact ? (M.t === String(Math.round(S)) ? '' : '√' + num(S) + ' = ') + M.t : '√' + num(S) + ' ≈ ' + f2(m)}.`,
        m ? `${SRH} = ${SR} / ${SR} = (${vecTxt(sep)}) / ${M.t} ${M.exact && sep.every(isInt) ? '= ' : ''}${unitTxt}.` : `The two points are the same, so ${SR} = 0 and it has no direction: ${SRH} is not defined.`,
        m ? `Check: |${SRH}|² = ${sep.map(v => num(Math.round(v * v / S * 1000) / 1000)).join(' + ')} = 1. ✓` : ''
      ].filter(Boolean);
      ol.innerHTML = steps.map(s => `<li>${s}</li>`).join('');
      // picture: origin, x/y/z axes and both points all in view
      const big = Math.max(1, ...rs.map(Math.abs), ...rf.map(Math.abs)), far = Math.max(1, Math.hypot(...rs), Math.hypot(...rf));
      const AX = big * 1.25, E = rad(22), ps = rad(yaw), h1 = [-Math.sin(ps), Math.cos(ps), 0], h2 = [-Math.sin(E) * Math.cos(ps), -Math.sin(E) * Math.sin(ps), Math.cos(E)];
      const fitPts = [[0, 0, 0], rs, rf, [AX, 0, 0], [0, AX, 0], [0, 0, AX], [-AX * 0.35, 0, 0], [0, -AX * 0.35, 0], [0, 0, -AX * 0.2]];
      const us = fitPts.map(q => dot3(q, h1)), vs = fitPts.map(q => dot3(q, h2));
      const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
      const sc = Math.min((W - 200) / Math.max(u1 - u0, 1e-6), (H - 100) / Math.max(v1 - v0, 1e-6));
      const P = q => [W / 2 + 40 + sc * (dot3(q, h1) - (u0 + u1) / 2), H / 2 + 22 - sc * (dot3(q, h2) - (v0 + v1) / 2)];
      void far;
      let s = '';
      [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].forEach(([n, d]) => {
        const a = P(mul3(-AX * 0.35, d)), b = P(mul3(AX, d)); s += line(...a, ...b, 'rgba(232,236,255,.35)', 1.2) + arrow(...P(mul3(AX * 0.97, d)), ...b, 'rgba(232,236,255,.5)', 1, 1.2) + text(b[0] + (b[0] >= a[0] ? 10 : -10), b[1] + 4, n, '#c7cdea', 15);
        for (let t = 1; t <= Math.floor(AX); t += big > 12 ? 5 : big > 6 ? 2 : 1) { const q = P(mul3(t, d)); s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.6" fill="rgba(232,236,255,.45)"/>`; }
      });
      const O = [0, 0, 0], oo = P(O);
      s += vec(P, rs, 'rgba(167,139,250,.7)', '', 2.4) + vec(P, rf, 'rgba(56,189,248,.7)', '', 2.4);
      if (oo[0] > 0 && oo[0] < W && oo[1] > 0 && oo[1] < H) s += text(oo[0] - 10, oo[1] + 16, 'O', C.ink, 13);
      if (revealed && m > 1e-9) {
        const c1 = [rf[0], rs[1], rs[2]], c2 = [rf[0], rf[1], rs[2]];
        [[rs, c1, 'x − x′', sep[0]], [c1, c2, 'y − y′', sep[1]], [c2, rf, 'z − z′', sep[2]]].forEach(([u, v, l, d]) => {
          if (Math.abs(d) < 1e-9) return;
          const a = P(u), b = P(v), sl = Math.hypot(...P(rf).map((x, i) => x - P(rs)[i])); s += line(...a, ...b, 'rgba(232,236,255,.55)', 1.4, DASH) + (sl < 120 ? '' : text((a[0] + b[0]) / 2 + 6, (a[1] + b[1]) / 2 + 16, `${l} = ${num(d)}`, '#cdd3ee', 12, 'start'));
        });
        const a = P(rs), b = P(rf), L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = L > 30 ? (L - 9) / L : 1; s += arrow(a[0], a[1], a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1]), C.gold, 1, 4) + text((a[0] + b[0]) / 2 - 8, (a[1] + b[1]) / 2 - 12, SRS, C.gold, 22, 'end');
      }
      s += dotPt(P, rs, C.violet, 7) + dotPt(P, rf, C.sky, 7);
      const a = P(rs), b = P(rf);
      s += text(a[0] - 10, a[1] - 10, 'r′', C.violet, 15, 'end') + text(b[0] + 10, b[1] - 10, 'r', C.sky, 15, 'start');
      s += `<circle cx="22" cy="22" r="6" fill="${C.violet}"/>` + text(34, 27, `source point r′ = (${rs.map(num).join(', ')})`, C.violet, 14, 'start') + `<circle cx="22" cy="46" r="6" fill="${C.sky}"/>` + text(34, 51, `field point r = (${rf.map(num).join(', ')})`, C.sky, 14, 'start');
      svg.innerHTML = s;
    };
    const shown = on => { revealed = on; res.hidden = !on; el.querySelector('.solver-steps').hidden = !on; el.querySelector('.solver-hint').hidden = on; };
    el.querySelectorAll('[data-c]').forEach(i => i.addEventListener('input', () => { shown(false); solve(); }));
    el.querySelector('[data-solve]').addEventListener('click', () => { shown(true); solve(); });
    el.querySelector('[data-reset]').addEventListener('click', () => { [...src0, ...fld0].forEach((v, i) => { el.querySelectorAll('[data-c]')[i].value = v; }); shown(false); solve(); });
    let drag = null;
    svg.style.touchAction = 'pan-y'; svg.style.cursor = 'grab';
    svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw }; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', e => { if (!drag) return; yaw = ((drag.yaw - (e.clientX - drag.x) * 0.6) % 360 + 360) % 360; solve(); });
    const end = () => { drag = null; }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    solve();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { dotproj: window.mountDotProj, vecrot: window.mountVecRot, veccomp: window.mountVecComp, unitvec: window.mountUnitVec, vecadd: window.mountVecAdd, vecscale: window.mountVecScale, crossprod: window.mountCrossProd, triplescalar: window.mountTripleScalar, triplevec: window.mountTripleVec, posvec: window.mountPosVec, sepvec: window.mountSepVec, prob17: window.mountProb17 });
}
