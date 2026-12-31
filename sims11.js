// Curvilinear coordinates (Griffiths 1.4): spherical (1.4.1) and cylindrical (1.4.2).
{
  const { C, f2, shell, readouts, loop, arrow } = window.SimKit;
  const { txt, ln, DASH, layout, still } = window.Sims9Kit;
  const VW = 600, VH = 400, RAD = Math.PI / 180;
  const dot = (x, y, c, r = 5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#070b1a" stroke-width="1.5"/>`;
  const legend = (items, x = 8, y = 8, w = 210) => {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${items.length * 19 + 10}" rx="8" fill="rgba(7,11,26,.78)" stroke="rgba(232,236,255,.15)"/>`;
    items.forEach(([c, t, kind], i) => { const yy = y + 16 + i * 19; g += (kind === 'dot' ? dot(x + 20, yy, c, 4.5) : kind === 'arrow' ? arrow(x + 8, yy, x + 32, yy, c, 1, 2.4) : ln(x + 8, yy, x + 32, yy, c, 3)) + txt(x + 40, yy + 4, t, '#e2e8f0', 11.5, 'start'); });
    return g;
  };
  // Free 3D rotation: R holds the screen-right, screen-up and depth axes (rows) in world coordinates.
  const viewFrom = (yaw, elev) => { const ph = yaw * RAD, e = elev * RAD, cp = Math.cos(ph), sp = Math.sin(ph), ce = Math.cos(e), se = Math.sin(e); return [[cp, -sp, 0], [sp * se, cp * se, ce], [sp * ce, cp * ce, -se]]; };
  const makeProj = (R, SC, zc = 0) => (x, y, z) => { const v = [x, y, z - zc]; return [VW / 2 + SC * dotp(R[0], v), VH / 2 + 10 - SC * dotp(R[1], v), dotp(R[2], v)]; };
  const turn = (R, i, j, a) => { const c = Math.cos(a), s = Math.sin(a), ri = R[i], rj = R[j]; R[i] = ri.map((v, k) => c * v + s * rj[k]); R[j] = rj.map((v, k) => -s * ri[k] + c * v); };
  const unit = v => { const m = Math.hypot(...v) || 1; return v.map(c => c / m); };
  const ortho = R => { R[0] = unit(R[0]); const d = dotp(R[1], R[0]); R[1] = unit(R[1].map((v, k) => v - d * R[0][k])); const a = R[0], b = R[1]; R[2] = [-(a[1] * b[2] - a[2] * b[1]), -(a[2] * b[0] - a[0] * b[2]), -(a[0] * b[1] - a[1] * b[0])]; };
  const drag3D = (ui, R, home, paint) => {
    let d = null;
    ui.svg.style.touchAction = 'none'; ui.svg.style.cursor = 'grab'; ui.svg.style.userSelect = 'none';
    ui.svg.addEventListener('pointerdown', e => { e.preventDefault(); d = { x: e.clientX, y: e.clientY }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => {
      if (!d) return; const k = 0.011 * VW / (ui.svg.clientWidth || VW), dx = e.clientX - d.x, dy = e.clientY - d.y; d = { x: e.clientX, y: e.clientY };
      turn(R, 0, 2, -dx * k); turn(R, 1, 2, dy * k); ortho(R); paint();
    });
    const up = () => { d = null; }; ui.svg.addEventListener('pointerup', up); ui.svg.addEventListener('pointercancel', up);
    ui.svg.addEventListener('dblclick', () => { R.splice(0, 3, ...home()); paint(); });
  };
  let gid = 0;
  const hull = pts => { // convex hull (monotone chain) of 2D points
    const P = pts.map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
    for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of P.slice().reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  };
  const poly = (pts, fill, stroke = 'none', w = 1.2) => `<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const glassSphere = (Pj, r, SC, id) => { const o = Pj(0, 0, 0); return `<defs><radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#bae6fd" stop-opacity=".30"/><stop offset=".55" stop-color="#38bdf8" stop-opacity=".12"/><stop offset="1" stop-color="#a78bfa" stop-opacity=".28"/></radialGradient></defs><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${(SC * r).toFixed(1)}" fill="url(#${id})" stroke="rgba(125,211,252,.55)" stroke-width="1.4"/>`; };
  const glassCyl = (Pj, s, z0, z1, id) => {
    const ring = h => Array.from({ length: 72 }, (_, i) => Pj(s * Math.cos(i * 5 * RAD), s * Math.sin(i * 5 * RAD), h)), b = ring(z0), t = ring(z1);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a78bfa" stop-opacity=".26"/><stop offset=".35" stop-color="#bae6fd" stop-opacity=".16"/><stop offset=".7" stop-color="#38bdf8" stop-opacity=".08"/><stop offset="1" stop-color="#a78bfa" stop-opacity=".26"/></linearGradient></defs>`
      + poly(hull(b.concat(t)), `url(#${id})`, 'rgba(125,211,252,.55)', 1.4) + poly(t, 'rgba(186,230,253,.10)', 'rgba(125,211,252,.45)', 1.2) + poly(b, 'rgba(186,230,253,.05)', 'rgba(125,211,252,.30)', 1);
  };
  const add = (a, b) => a.map((v, i) => v + b[i]), mul = (a, k) => a.map(v => v * k), dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sph = (r, t, p) => [r * Math.sin(t) * Math.cos(p), r * Math.sin(t) * Math.sin(p), r * Math.cos(t)];
  const cyl = (s, p, z) => [s * Math.cos(p), s * Math.sin(p), z];
  const crv = (Pj, f, n, c, w = 1.5, extra = '') => `<polyline points="${Array.from({ length: n + 1 }, (_, i) => { const q = Pj(...f(i / n)); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const seg = (Pj, a, b, c, w = 1.5, extra = '') => { const p = Pj(...a), q = Pj(...b); return ln(p[0], p[1], q[0], q[1], c, w, extra); };
  const vec = (Pj, o, d, c, label, w = 3, op = 1) => { const p = Pj(...o), q = Pj(...add(o, d)), dx = q[0] - p[0], dy = q[1] - p[1], m = Math.hypot(dx, dy) || 1; return arrow(p[0], p[1], q[0], q[1], c, op, w) + (label ? txt(q[0] + 12 * dx / m, q[1] + 12 * dy / m + 4, label, c, 14) : ''); };
  const lab = (Pj, q, s, c, size = 14, dx = 0, dy = 0) => { const p = Pj(...q); return txt(p[0] + dx, p[1] + dy, s, c, size); };
  const away = (Pj, q, s, c, from, d = 16, size = 14) => { const p = Pj(...q), dx = p[0] - from[0], dy = p[1] - from[1], m = Math.hypot(dx, dy) || 1; return txt(p[0] + d * dx / m, p[1] + d * dy / m + 4, s, c, size); };
  const axes = (Pj, L = 2.9) => {
    let g = '';
    [[[1, 0, 0], 'x'], [[0, 1, 0], 'y'], [[0, 0, 1], 'z']].forEach(([u, n]) => {
      g += seg(Pj, mul(u, -L * 0.6), [0, 0, 0], 'rgba(232,236,255,.18)', 1.2, DASH);
      const o = Pj(0, 0, 0), q = Pj(...mul(u, L));
      g += arrow(o[0], o[1], q[0], q[1], 'rgba(232,236,255,.55)', 1, 1.4) + txt(q[0] + (q[0] - o[0]) * 0.06, q[1] + (q[1] - o[1]) * 0.06 + 4, n, '#cbd5f5', 14);
    });
    return g;
  };
  const comp = v => {
    const parts = [];
    ['x̂', 'ŷ', 'ẑ'].forEach((u, i) => { const c = Math.abs(v[i]) < 0.005 ? 0 : v[i]; if (!c) return; parts.push((parts.length ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + f2(Math.abs(c)) + ' ' + u); });
    return parts.length ? parts.join('') : '0';
  };
  // Cartesian components of P: coloured bars along the axes, dashed lines that complete them, and the conversion equations as labels.
  const XC = '#fb923c', YC = '#a78bfa', ZC = '#f87171', HALO = 'paint-order="stroke" stroke="#070b1a" stroke-width="3" stroke-linejoin="round" font-weight="600"';
  const tidy = v => Math.abs(v) < 0.005 ? 0 : v;
  const cartOn = p => p.xyz !== 'no';
  const cartBars = (Pj, P) => {
    const [x, y, z] = P, foot = [x, y, 0], O = [0, 0, 0]; let g = '';
    g += seg(Pj, foot, [x, 0, 0], XC, 1.3, DASH) + seg(Pj, foot, [0, y, 0], YC, 1.3, DASH) + seg(Pj, P, [0, 0, z], ZC, 1.3, DASH);
    [[[x, 0, 0], XC], [[0, y, 0], YC], [[0, 0, z], ZC]].forEach(([e, c]) => { if (Math.hypot(...e) < 0.005) return; const q = Pj(...e); g += seg(Pj, O, e, c, 5) + dot(q[0], q[1], c, 4.5); });
    return g;
  };
  // Equation labels at the tips of the bars. Each takes the clearest of 16 places round its tip, and keeps its last place (mem) unless another is much clearer.
  const DIRS = Array.from({ length: 16 }, (_, i) => [Math.cos(i * Math.PI / 8), Math.sin(i * Math.PI / 8)]);
  const cartLabels = (Pj, P, eq, drawn, lines, mem, width) => {
    const [x, y, z] = P, o = Pj(0, 0, 0), foot = Pj(x, y, 0), top = Pj(...P), size = Math.max(10, Math.min(15, 8 * VW / (width || VW))), boxes = [], pts = [];
    drawn.replace(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="([\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)</g, (_, X, Y, f, an, t) => { const w = Math.max(12, t.length * f * 0.56), l = +X - (an === 'end' ? w : an === 'middle' ? w / 2 : 0); boxes.push([l, +Y - f * 0.9, l + w, +Y + f * 0.3]); });
    const tips = [[[x, 0, 0], 'x', x, XC, foot], [[0, y, 0], 'y', y, YC, foot], [[0, 0, z], 'z', z, ZC, top]];
    lines.concat(tips.map(t => [[0, 0, 0], t[0]])).forEach(([A, B]) => { const p = Pj(...A), q = Pj(...B); for (let i = 0; i <= 10; i++) pts.push([p[0] + (q[0] - p[0]) * i / 10, p[1] + (q[1] - p[1]) * i / 10]); });
    return tips.map(([e, n, v, c, from]) => {
      if (!tidy(v)) return '';
      const q = Pj(...e), s = eq[n], w = s.length * size * 0.56, h = size * 1.2;
      let dx = q[0] - from[0], dy = q[1] - from[1]; if (Math.hypot(dx, dy) < 6) { dx = q[0] - o[0]; dy = q[1] - o[1]; }
      const m = Math.hypot(dx, dy) || 1;
      const place = DIRS.map(([ux, uy], i) => {
        const cx = q[0] + ux * (w / 2 + 12), cy = q[1] + uy * (h / 2 + 10), B = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
        let cost = 1.5 * (1 - (ux * dx + uy * dy) / m) - (mem[n] === i ? 2 : 0);
        boxes.forEach(b => { const a = Math.min(B[2], b[2]) - Math.max(B[0], b[0]), d = Math.min(B[3], b[3]) - Math.max(B[1], b[1]); if (a > 0 && d > 0) cost += 6 + a * d / 60; });
        pts.forEach(p => { if (p[0] > B[0] - 3 && p[0] < B[2] + 3 && p[1] > B[1] - 2 && p[1] < B[3] + 2) cost += 1.2; });
        if (B[0] < 4 || B[2] > VW - 4 || B[1] < 4 || B[3] > VH - 4) cost += 30;
        return [cost, i, cx, cy, B];
      }).reduce((a, b) => b[0] < a[0] ? b : a);
      mem[n] = place[1]; boxes.push(place[4]);
      return txt(place[2], place[3] + size * 0.35, s, c, size, 'middle', HALO);
    }).join('');
  };
  // The coordinate transformation equations, both ways, in a box under the picture (symbols only).
  const eqBox = (ui, rows) => {
    const tex = t => window.katex ? window.katex.renderToString(t, { throwOnError: false }) : t, box = document.createElement('div');
    box.className = 'coord-eqs';
    box.innerHTML = rows.map(([h, eqs]) => `<section><h4>${h}</h4>${eqs.map(([t, c]) => `<p${c ? ` style="color:${c}"` : ''}>${tex(t)}</p>`).join('')}</section>`).join('') + '<small>In φ = tan⁻¹(y/x), the signs of x and y tell you the quadrant of φ.</small>';
    ui.svg.after(box);
  };
  const XYZ_CTRL = { type: 'select', key: 'xyz', label: 'x, y, z and their equations', value: 'yes', options: [['yes', 'Show in the picture'], ['no', 'Hide in the picture']] };

  const W_OMEGA = 40; // degrees per second for the moving modes
  const GREEN = C.good, ROSE = '#f472b6';

  /* ---------- 1.4.1 Spherical coordinates ---------- */
  const SM = { unit: 'Unit vectors r̂, θ̂, φ̂ at P', vol: 'Volume element dτ', move: 'Moving bob: the unit vectors turn' };
  window.mountSphCoord = function (el, preset = {}) {
    const ui = shell(el, 'Try it: spherical coordinates (r, θ, φ) in 3D',
      'P is a point at distance r from the origin. θ is measured down from the z axis, and φ is measured round from the x axis in the xy plane. The see-through sphere has radius r: every point on it has the same r. the gold circle through P is its meridian (φ fixed) and the green circle is its parallel (θ fixed). The orange, violet and red bars on the axes are the Cartesian components x, y and z of P, each with its conversion equation. Choose what to show, change r, θ and φ, and drag the picture to turn it any way you like (double-tap to reset the view).',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'unit', options: Object.entries(SM) },
       XYZ_CTRL,
       { key: 'r', label: 'Distance r (m)', min: 0.5, max: 2.4, step: 0.1, value: 2 },
       { key: 'th', label: 'Polar angle θ (°)', min: 0, max: 180, step: 5, value: 60 },
       { key: 'ph', label: 'Azimuthal angle φ (°)', min: 0, max: 360, step: 5, value: 80 }]);
    layout(el, ui, 3, 2);
    eqBox(ui, [['Transformation: spherical to Cartesian', [['x = r\\sin\\theta\\cos\\varphi', XC], ['y = r\\sin\\theta\\sin\\varphi', YC], ['z = r\\cos\\theta', ZC]]],
      ['Inverse transformation: Cartesian to spherical', [['r = \\sqrt{x^2+y^2+z^2}'], ['\\theta = \\cos^{-1}\\!\\left(\\dfrac{z}{\\sqrt{x^2+y^2+z^2}}\\right)'], ['\\varphi = \\tan^{-1}\\!\\left(\\dfrac{y}{x}\\right)']]]]);
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    const home = () => viewFrom(-100, 32), V = home(), gs = 'gs' + (++gid), mem = {}; let t = 0;
    const paint = () => {
      const m = ui.p.m, r = ui.p.r, Pj = makeProj(V, 70);
      let th = ui.p.th * RAD, ph = (ui.p.ph + (m === 'move' ? W_OMEGA * t : 0)) * RAD;
      if (m === 'vol') th = Math.min(th, 155 * RAD);
      const P = sph(r, th, ph), rh = sph(1, th, ph), thh = [Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), -Math.sin(th)], phh = [-Math.sin(ph), Math.cos(ph), 0];
      let g = axes(Pj);
      // faint sphere of radius r
      g += crv(Pj, u => sph(r, Math.PI / 2, u * 2 * Math.PI), 72, 'rgba(232,236,255,.16)', 1.2);
      [0, 60, 120].forEach(a => { g += crv(Pj, u => sph(r, u * 2 * Math.PI, a * RAD), 72, 'rgba(232,236,255,.10)', 1); });
      g += glassSphere(Pj, r, 70, gs);
      g += crv(Pj, u => sph(r, u * Math.PI, ph), 60, 'rgba(253,230,138,.45)', 1.6);
      g += crv(Pj, u => sph(r, th, u * 2 * Math.PI), 72, 'rgba(52,211,153,.45)', 1.6);
      if (cartOn(ui.p)) g += cartBars(Pj, P);
      // construction: r, the drop to the xy plane, the angles
      const foot = [P[0], P[1], 0];
      g += seg(Pj, [0, 0, 0], foot, 'rgba(232,236,255,.5)', 1.4, DASH) + seg(Pj, P, foot, 'rgba(232,236,255,.5)', 1.4, DASH);
      g += seg(Pj, [0, 0, 0], P, C.ink, 2.4) + away(Pj, mul(P, 0.5), 'r', C.ink, Pj(...foot), 14, 15);
      const ra = Math.min(0.7, r * 0.45);
      if (th > 0.01) g += crv(Pj, u => sph(ra, u * th, ph), 30, C.sky, 2) + lab(Pj, sph(ra + 0.22, th / 2, ph), 'θ', C.sky, 15);
      if (ph % (2 * Math.PI) > 0.01) g += crv(Pj, u => cyl(0.55, u * (ph % (2 * Math.PI)), 0), 40, ROSE, 2) + lab(Pj, cyl(0.8, (ph % (2 * Math.PI)) / 2, 0), 'φ', ROSE, 15);
      if (m === 'move') {
        for (let k = 1; k < 8; k++) { const a = ph + k * Math.PI / 4, Q = sph(r, th, a); g += vec(Pj, Q, sph(0.7, th, a), 'rgba(253,230,138,.5)', '', 2) + vec(Pj, Q, [-0.7 * Math.sin(a), 0.7 * Math.cos(a), 0], 'rgba(52,211,153,.5)', '', 2); const s2 = Pj(...Q); g += dot(s2[0], s2[1], 'rgba(232,236,255,.6)', 3.5); }
      }
      if (m === 'vol') {
        const dr = 0.5, dt = 25 * RAD, dp = 25 * RAD, E = [], cen = Pj(...sph(r + dr / 2, th + dt / 2, ph + dp / 2));
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
          E.push([u => sph(r + u * dr, th + a * dt, ph + b * dp), C.gold, a + b === 0]);
          E.push([u => sph(r + a * dr, th + u * dt, ph + b * dp), C.sky, a + b === 0]);
          E.push([u => sph(r + a * dr, th + b * dt, ph + u * dp), GREEN, a + b === 0]);
        }
        E.forEach(([f, c, main]) => { g += crv(Pj, f, 16, c, main ? 3.2 : 1.6, main ? '' : 'stroke-opacity=".7"'); });
        g += away(Pj, sph(r + dr / 2, th, ph), 'dr', C.gold, cen, 22) + away(Pj, sph(r, th + dt / 2, ph), 'r dθ', C.sky, cen, 30) + away(Pj, sph(r, th, ph + dp / 2), 'r sinθ dφ', GREEN, cen, 40);
      } else {
        g += vec(Pj, P, mul(rh, 0.9), C.gold, 'r̂') + vec(Pj, P, mul(thh, 0.9), C.sky, 'θ̂') + vec(Pj, P, mul(phh, 0.9), GREEN, 'φ̂');
      }
      const sp = Pj(...P); g += dot(sp[0], sp[1], C.ink, 5.5) + away(Pj, P, 'P', C.ink, Pj(...mul(add(add(rh, thh), phh), -1).map((v, i) => P[i] - v)), 16, 15);
      g += m === 'vol'
        ? legend([[C.gold, 'Edge along r̂: dr', 'line'], [C.sky, 'Edge along θ̂: r dθ', 'line'], [GREEN, 'Edge along φ̂: r sinθ dφ', 'line']], 8, 8, 200)
        : legend([[C.gold, 'r̂: straight out from O', 'arrow'], [C.sky, 'θ̂: down the meridian', 'arrow'], [GREEN, 'φ̂: round the parallel', 'arrow'], [ROSE, 'Angle φ (in the xy plane)', 'line']], 8, 8, 200);
      g += txt(VW - 12, 20, 'Drag to turn any way · double-tap to reset', '#9aa4c7', 12, 'end');
      if (cartOn(ui.p)) g += cartLabels(Pj, P, { x: 'x = r sinθ cosφ', y: 'y = r sinθ sinφ', z: 'z = r cosθ' }, g, [[[0, 0, 0], P], [foot, P]].concat(m === 'vol' ? [] : [rh, thh, phh].map(u => [P, add(P, mul(u, 0.9))])), mem, ui.svg.clientWidth);
      ui.svg.innerHTML = g;
      // readouts
      if (m === 'vol') {
        const dr = 0.5, d = 25 * RAD, a = dr, b = r * d, c = r * Math.sin(th) * d;
        readouts(ui.ro, [['Edge along r̂: dr', f2(a) + ' m'], ['Edge along θ̂: r dθ (dθ = 25°)', f2(b) + ' m'], ['Edge along φ̂: r sinθ dφ (dφ = 25°)', f2(c) + ' m'], ['dτ ≈ r² sinθ dr dθ dφ', f2(a * b * c, 3) + ' m³']]);
      } else if (m === 'move') {
        const w = W_OMEGA * RAD, opp = sph(1, th, ph + Math.PI);
        readouts(ui.ro, [['r̂ now', comp(rh)], ['φ̂ now', comp(phh)], ['Speed of the bob: r sinθ (dφ/dt)', f2(r * Math.sin(th) * w) + ' m/s'], ['r̂ at P · r̂ at the opposite point', f2(dotp(rh, opp)).replace('-', '−') + ' (not 1!)']]);
      } else {
        readouts(ui.ro, [['r̂', comp(rh)], ['θ̂', comp(thh)], ['φ̂', comp(phh)], ['r̂ · θ̂, θ̂ · φ̂, φ̂ · r̂', [dotp(rh, thh), dotp(thh, phh), dotp(phh, rh)].map(v => f2(Math.abs(v) < 5e-3 ? 0 : v)).join(', ')]]);
      }
    };
    drag3D(ui, V, home, paint);
    ui.onChange(k => { if (k === 'm' || k === 'ph') t = 0; paint(); }); paint();
    loop(el, dt => { t += dt; paint(); }, { active: () => ui.p.m === 'move' });
  };

  /* ---------- 1.4.2 Cylindrical coordinates ---------- */
  const CM = { unit: 'Unit vectors ŝ, φ̂, ẑ at P', vol: 'Volume element dτ', move: 'Particle on a helix: ŝ and φ̂ turn' };
  window.mountCylCoord = function (el, preset = {}) {
    const ui = shell(el, 'Try it: cylindrical coordinates (s, φ, z) in 3D',
      'P is a point at distance s from the z axis, at angle φ round from the x axis, and at height z. The see-through cylinder has radius s: every point on it has the same s. The orange, violet and red bars on the axes are the Cartesian components x, y and z of P, each with its conversion equation. Choose what to show, change s, φ and z, and drag the picture to turn it any way you like (double-tap to reset the view).',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'unit', options: Object.entries(CM) },
       XYZ_CTRL,
       { key: 's', label: 'Distance from the z axis s (m)', min: 0.4, max: 2.2, step: 0.1, value: 1.6 },
       { key: 'ph', label: 'Angle φ (°)', min: 0, max: 360, step: 5, value: 50 },
       { key: 'z', label: 'Height z (m)', min: -1.2, max: 1.8, step: 0.1, value: 1.2 }]);
    layout(el, ui, 3, 2);
    eqBox(ui, [['Transformation: cylindrical to Cartesian', [['x = s\\cos\\varphi', XC], ['y = s\\sin\\varphi', YC], ['z = z', ZC]]],
      ['Inverse transformation: Cartesian to cylindrical', [['s = \\sqrt{x^2+y^2}'], ['\\varphi = \\tan^{-1}\\!\\left(\\dfrac{y}{x}\\right)'], ['z = z']]]]);
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    const home = () => viewFrom(-115, 30), V = home(), gs = 'gc' + (++gid), mem = {}; let t = 0;
    const VZ = 0.25; // rise speed (m/s) on the helix
    const zMove = () => { const span = 3.0, z0 = ui.p.z + VZ * t; return -1.2 + ((((z0 + 1.2) % span) + span) % span); };
    const paint = () => {
      const m = ui.p.m, s = ui.p.s, Pj = makeProj(V, 70, 0.25);
      const ph = (ui.p.ph + (m === 'move' ? W_OMEGA * t : 0)) * RAD, z = m === 'move' ? zMove() : ui.p.z;
      const P = cyl(s, ph, z), sh = [Math.cos(ph), Math.sin(ph), 0], phh = [-Math.sin(ph), Math.cos(ph), 0], zh = [0, 0, 1];
      let g = axes(Pj, 2.6);
      // faint cylinder of radius s
      [-1.3, 0, 1.9].forEach(h => { g += crv(Pj, u => cyl(s, u * 2 * Math.PI, h), 72, h === 0 ? 'rgba(232,236,255,.2)' : 'rgba(232,236,255,.12)', 1.2); });
      [0, 90, 180, 270].forEach(a => { g += seg(Pj, cyl(s, a * RAD, -1.3), cyl(s, a * RAD, 1.9), 'rgba(232,236,255,.10)', 1); });
      g += glassCyl(Pj, s, -1.3, 1.9, gs);
      g += crv(Pj, u => cyl(s, u * 2 * Math.PI, z), 72, 'rgba(52,211,153,.45)', 1.6);
      g += seg(Pj, cyl(s, ph, -1.3), cyl(s, ph, 1.9), 'rgba(253,230,138,.35)', 1.4);
      if (m === 'move') {
        const hp = []; for (let i = 0; i <= 200; i++) { const a = ph - 4 * Math.PI + i * 8 * Math.PI / 200, q = cyl(s, a, z + (a - ph) / (W_OMEGA * RAD) * VZ); if (q[2] >= -1.3 && q[2] <= 1.9) { const w = Pj(...q); hp.push(w[0].toFixed(1) + ',' + w[1].toFixed(1)); } }
        g += `<polyline points="${hp.join(' ')}" fill="none" stroke="rgba(244,114,182,.55)" stroke-width="1.6" ${DASH}/>`;
        for (let k = 1; k < 8; k++) { const a = ph + k * Math.PI / 4, Q = cyl(s, a, z + k * Math.PI / 4 / (W_OMEGA * RAD) * VZ); if (Q[2] > 1.9) continue; g += vec(Pj, Q, [0.6 * Math.cos(a), 0.6 * Math.sin(a), 0], 'rgba(253,230,138,.5)', '', 2) + vec(Pj, Q, [-0.6 * Math.sin(a), 0.6 * Math.cos(a), 0], 'rgba(52,211,153,.5)', '', 2); const s2 = Pj(...Q); g += dot(s2[0], s2[1], 'rgba(232,236,255,.6)', 3.5); }
      }
      if (cartOn(ui.p)) g += cartBars(Pj, P);
      // construction: s in the xy plane, then up by z
      const foot = [P[0], P[1], 0];
      g += seg(Pj, [0, 0, 0], foot, C.ink, 2.2) + lab(Pj, mul(foot, 0.55), 's', C.ink, 15, 0, 16);
      g += seg(Pj, foot, P, 'rgba(232,236,255,.7)', 1.8, DASH) + lab(Pj, [P[0], P[1], z / 2], 'z', C.ink, 15, 12, 0);
      g += seg(Pj, [0, 0, z], P, 'rgba(232,236,255,.35)', 1.2, DASH);
      const pm = ph % (2 * Math.PI);
      if (pm > 0.01) g += crv(Pj, u => cyl(0.5, u * pm, 0), 40, ROSE, 2) + lab(Pj, cyl(0.75, pm / 2, 0), 'φ', ROSE, 15);
      if (m === 'vol') {
        const ds = 0.5, dp = 25 * RAD, dz = 0.5, cen = Pj(...cyl(s + ds / 2, ph + dp / 2, z + dz / 2));
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
          const main = a + b === 0, w = main ? 3.2 : 1.6, ex = main ? '' : 'stroke-opacity=".7"';
          g += crv(Pj, u => cyl(s + u * ds, ph + a * dp, z + b * dz), 4, C.gold, w, ex);
          g += crv(Pj, u => cyl(s + a * ds, ph + u * dp, z + b * dz), 16, GREEN, w, ex);
          g += crv(Pj, u => cyl(s + a * ds, ph + b * dp, z + u * dz), 4, C.sky, w, ex);
        }
        g += away(Pj, cyl(s + ds / 2, ph, z), 'ds', C.gold, cen, 22) + away(Pj, cyl(s, ph + dp / 2, z), 's dφ', GREEN, cen, 26) + away(Pj, cyl(s, ph, z + dz / 2), 'dz', C.sky, cen, 22);
      } else {
        g += vec(Pj, P, mul(sh, 0.85), C.gold, 'ŝ') + vec(Pj, P, mul(phh, 0.85), GREEN, 'φ̂') + vec(Pj, P, mul(zh, 0.85), C.sky, 'ẑ');
      }
      const sp = Pj(...P); g += dot(sp[0], sp[1], C.ink, 5.5) + away(Pj, P, 'P', C.ink, Pj(...mul(add(add(sh, phh), zh), -1).map((v, i) => P[i] - v)), 16, 15);
      g += m === 'vol'
        ? legend([[C.gold, 'Edge along ŝ: ds', 'line'], [GREEN, 'Edge along φ̂: s dφ', 'line'], [C.sky, 'Edge along ẑ: dz', 'line']], 8, 8, 190)
        : legend([[C.gold, 'ŝ: straight out from the z axis', 'arrow'], [GREEN, 'φ̂: round the circle', 'arrow'], [C.sky, 'ẑ: straight up', 'arrow'], [ROSE, m === 'move' ? 'Path of the particle (helix)' : 'Angle φ (in the xy plane)', 'line']], 8, 8, 225);
      g += txt(VW - 12, 20, 'Drag to turn any way · double-tap to reset', '#9aa4c7', 12, 'end');
      if (cartOn(ui.p)) g += cartLabels(Pj, P, { x: 'x = s cosφ', y: 'y = s sinφ', z: 'z = z' }, g, [[[0, 0, 0], foot], [foot, P]].concat(m === 'vol' ? [] : [sh, phh, zh].map(u => [P, add(P, mul(u, 0.9))])), mem, ui.svg.clientWidth);
      ui.svg.innerHTML = g;
      if (m === 'vol') {
        const ds = 0.5, d = 25 * RAD, dz = 0.5;
        readouts(ui.ro, [['Edge along ŝ: ds', f2(ds) + ' m'], ['Edge along φ̂: s dφ (dφ = 25°)', f2(s * d) + ' m'], ['Edge along ẑ: dz', f2(dz) + ' m'], ['dτ ≈ s ds dφ dz', f2(ds * s * d * dz, 3) + ' m³']]);
      } else if (m === 'move') {
        const w = W_OMEGA * RAD;
        readouts(ui.ro, [['ŝ now', comp(sh)], ['φ̂ now', comp(phh)], ['Velocity v = s (dφ/dt) φ̂ + (dz/dt) ẑ', f2(s * w) + ' φ̂ + ' + f2(VZ) + ' ẑ m/s'], ['Speed |v|', f2(Math.hypot(s * w, VZ)) + ' m/s']]);
      } else {
        readouts(ui.ro, [['ŝ', comp(sh)], ['φ̂', comp(phh)], ['ẑ', comp(zh)], ['Distance from O: r = √(s² + z²)', f2(Math.hypot(s, z)) + ' m']]);
      }
    };
    drag3D(ui, V, home, paint);
    ui.onChange(k => { if (k === 'm' || k === 'ph' || k === 'z') t = 0; paint(); }); paint();
    loop(el, dt => { t += dt; paint(); }, { active: () => ui.p.m === 'move' });
  };

  window.Sims11Kit = { VW, VH, RAD, dot, legend, viewFrom, makeProj, drag3D, glassSphere, poly, hull, add, mul, dotp, crv, seg, vec, lab, away, axes, comp, ROSE, GREEN };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { sphcoord: window.mountSphCoord, cylcoord: window.mountCylCoord });
}
