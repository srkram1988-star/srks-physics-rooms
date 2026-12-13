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
  const projector = (yaw, elev, SC, zc = 0) => {
    const ph = yaw * RAD, e = elev * RAD, cp = Math.cos(ph), sp = Math.sin(ph), ce = Math.cos(e), se = Math.sin(e);
    return (x, y, z) => { const xr = x * cp - y * sp, yr = x * sp + y * cp; return [VW / 2 + SC * xr, VH / 2 + 10 - SC * (yr * se + (z - zc) * ce), yr * ce - z * se]; };
  };
  const drag3D = (ui, get, set, paint) => {
    let d = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab'; ui.svg.style.userSelect = 'none';
    ui.svg.addEventListener('pointerdown', e => { e.preventDefault(); d = { x: e.clientX, y: e.clientY, v: get() }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => { if (!d) return; set(d.v[0] - (e.clientX - d.x) * 0.5, Math.max(-5, Math.min(80, d.v[1] + (e.clientY - d.y) * 0.3))); paint(); });
    const up = () => { d = null; }; ui.svg.addEventListener('pointerup', up); ui.svg.addEventListener('pointercancel', up);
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
  const W_OMEGA = 40; // degrees per second for the moving modes
  const GREEN = C.good, ROSE = '#f472b6';

  /* ---------- 1.4.1 Spherical coordinates ---------- */
  const SM = { unit: 'Unit vectors r̂, θ̂, φ̂ at P', vol: 'Volume element dτ', move: 'Moving bob: the unit vectors turn' };
  window.mountSphCoord = function (el, preset = {}) {
    const ui = shell(el, 'Try it: spherical coordinates (r, θ, φ) in 3D',
      'P is a point at distance r from the origin. θ is measured down from the z axis, and φ is measured round from the x axis in the xy plane. The faint sphere has radius r: the gold circle through P is its meridian (φ fixed) and the green circle is its parallel (θ fixed). Choose what to show, change r, θ and φ, and drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'unit', options: Object.entries(SM) },
       { key: 'r', label: 'Distance r (m)', min: 0.5, max: 2.4, step: 0.1, value: 2 },
       { key: 'th', label: 'Polar angle θ (°)', min: 0, max: 180, step: 5, value: 60 },
       { key: 'ph', label: 'Azimuthal angle φ (°)', min: 0, max: 360, step: 5, value: 80 }]);
    layout(el, ui, 3);
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    let yaw = -100, elev = 32, t = 0;
    const paint = () => {
      const m = ui.p.m, r = ui.p.r, Pj = projector(yaw, elev, 70);
      let th = ui.p.th * RAD, ph = (ui.p.ph + (m === 'move' ? W_OMEGA * t : 0)) * RAD;
      if (m === 'vol') th = Math.min(th, 155 * RAD);
      const P = sph(r, th, ph), rh = sph(1, th, ph), thh = [Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), -Math.sin(th)], phh = [-Math.sin(ph), Math.cos(ph), 0];
      let g = axes(Pj);
      // faint sphere of radius r
      g += crv(Pj, u => sph(r, Math.PI / 2, u * 2 * Math.PI), 72, 'rgba(232,236,255,.16)', 1.2);
      [0, 60, 120].forEach(a => { g += crv(Pj, u => sph(r, u * 2 * Math.PI, a * RAD), 72, 'rgba(232,236,255,.10)', 1); });
      g += crv(Pj, u => sph(r, u * Math.PI, ph), 60, 'rgba(253,230,138,.45)', 1.6);
      g += crv(Pj, u => sph(r, th, u * 2 * Math.PI), 72, 'rgba(52,211,153,.45)', 1.6);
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
      g += txt(VW - 12, 20, 'Drag to turn', '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = g;
      // readouts
      const xyz = ['Cartesian point (x, y, z)', `(${f2(P[0])}, ${f2(P[1])}, ${f2(P[2])}) m`];
      if (m === 'vol') {
        const dr = 0.5, d = 25 * RAD, a = dr, b = r * d, c = r * Math.sin(th) * d;
        readouts(ui.ro, [xyz, ['Edge along r̂: dr', f2(a) + ' m'], ['Edge along θ̂: r dθ (dθ = 25°)', f2(b) + ' m'], ['Edge along φ̂: r sinθ dφ (dφ = 25°)', f2(c) + ' m'], ['dτ ≈ r² sinθ dr dθ dφ', f2(a * b * c, 3) + ' m³']]);
      } else if (m === 'move') {
        const w = W_OMEGA * RAD, opp = sph(1, th, ph + Math.PI);
        readouts(ui.ro, [xyz, ['r̂ now', comp(rh)], ['φ̂ now', comp(phh)], ['Speed of the bob: r sinθ (dφ/dt)', f2(r * Math.sin(th) * w) + ' m/s'], ['r̂ at P · r̂ at the opposite point', f2(dotp(rh, opp)).replace('-', '−') + ' (not 1!)']]);
      } else {
        readouts(ui.ro, [xyz, ['r̂', comp(rh)], ['θ̂', comp(thh)], ['φ̂', comp(phh)], ['r̂ · θ̂, θ̂ · φ̂, φ̂ · r̂', [dotp(rh, thh), dotp(thh, phh), dotp(phh, rh)].map(v => f2(Math.abs(v) < 5e-3 ? 0 : v)).join(', ')]]);
      }
    };
    drag3D(ui, () => [yaw, elev], (a, b) => { yaw = a; elev = b; }, paint);
    ui.onChange(k => { if (k === 'm' || k === 'ph') t = 0; paint(); }); paint();
    if (!still) loop(el, dt => { if (ui.p.m === 'move') { t += dt; paint(); } });
  };

  /* ---------- 1.4.2 Cylindrical coordinates ---------- */
  const CM = { unit: 'Unit vectors ŝ, φ̂, ẑ at P', vol: 'Volume element dτ', move: 'Particle on a helix: ŝ and φ̂ turn' };
  window.mountCylCoord = function (el, preset = {}) {
    const ui = shell(el, 'Try it: cylindrical coordinates (s, φ, z) in 3D',
      'P is a point at distance s from the z axis, at angle φ round from the x axis, and at height z. The faint cylinder has radius s: every point on it has the same s. Choose what to show, change s, φ and z, and drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'unit', options: Object.entries(CM) },
       { key: 's', label: 'Distance from the z axis s (m)', min: 0.4, max: 2.2, step: 0.1, value: 1.6 },
       { key: 'ph', label: 'Angle φ (°)', min: 0, max: 360, step: 5, value: 50 },
       { key: 'z', label: 'Height z (m)', min: -1.2, max: 1.8, step: 0.1, value: 1.2 }]);
    layout(el, ui, 3);
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    let yaw = -115, elev = 30, t = 0;
    const VZ = 0.25; // rise speed (m/s) on the helix
    const zMove = () => { const span = 3.0, z0 = ui.p.z + VZ * t; return -1.2 + ((((z0 + 1.2) % span) + span) % span); };
    const paint = () => {
      const m = ui.p.m, s = ui.p.s, Pj = projector(yaw, elev, 70, 0.25);
      const ph = (ui.p.ph + (m === 'move' ? W_OMEGA * t : 0)) * RAD, z = m === 'move' ? zMove() : ui.p.z;
      const P = cyl(s, ph, z), sh = [Math.cos(ph), Math.sin(ph), 0], phh = [-Math.sin(ph), Math.cos(ph), 0], zh = [0, 0, 1];
      let g = axes(Pj, 2.6);
      // faint cylinder of radius s
      [-1.3, 0, 1.9].forEach(h => { g += crv(Pj, u => cyl(s, u * 2 * Math.PI, h), 72, h === 0 ? 'rgba(232,236,255,.2)' : 'rgba(232,236,255,.12)', 1.2); });
      [0, 90, 180, 270].forEach(a => { g += seg(Pj, cyl(s, a * RAD, -1.3), cyl(s, a * RAD, 1.9), 'rgba(232,236,255,.10)', 1); });
      g += crv(Pj, u => cyl(s, u * 2 * Math.PI, z), 72, 'rgba(52,211,153,.45)', 1.6);
      g += seg(Pj, cyl(s, ph, -1.3), cyl(s, ph, 1.9), 'rgba(253,230,138,.35)', 1.4);
      if (m === 'move') {
        const hp = []; for (let i = 0; i <= 200; i++) { const a = ph - 4 * Math.PI + i * 8 * Math.PI / 200, q = cyl(s, a, z + (a - ph) / (W_OMEGA * RAD) * VZ); if (q[2] >= -1.3 && q[2] <= 1.9) { const w = Pj(...q); hp.push(w[0].toFixed(1) + ',' + w[1].toFixed(1)); } }
        g += `<polyline points="${hp.join(' ')}" fill="none" stroke="rgba(244,114,182,.55)" stroke-width="1.6" ${DASH}/>`;
        for (let k = 1; k < 8; k++) { const a = ph + k * Math.PI / 4, Q = cyl(s, a, z + k * Math.PI / 4 / (W_OMEGA * RAD) * VZ); if (Q[2] > 1.9) continue; g += vec(Pj, Q, [0.6 * Math.cos(a), 0.6 * Math.sin(a), 0], 'rgba(253,230,138,.5)', '', 2) + vec(Pj, Q, [-0.6 * Math.sin(a), 0.6 * Math.cos(a), 0], 'rgba(52,211,153,.5)', '', 2); const s2 = Pj(...Q); g += dot(s2[0], s2[1], 'rgba(232,236,255,.6)', 3.5); }
      }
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
      g += txt(VW - 12, 20, 'Drag to turn', '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = g;
      const xyz = ['Cartesian point (x, y, z)', `(${f2(P[0])}, ${f2(P[1])}, ${f2(P[2])}) m`];
      if (m === 'vol') {
        const ds = 0.5, d = 25 * RAD, dz = 0.5;
        readouts(ui.ro, [xyz, ['Edge along ŝ: ds', f2(ds) + ' m'], ['Edge along φ̂: s dφ (dφ = 25°)', f2(s * d) + ' m'], ['Edge along ẑ: dz', f2(dz) + ' m'], ['dτ ≈ s ds dφ dz', f2(ds * s * d * dz, 3) + ' m³']]);
      } else if (m === 'move') {
        const w = W_OMEGA * RAD;
        readouts(ui.ro, [xyz, ['ŝ now', comp(sh)], ['φ̂ now', comp(phh)], ['Velocity v = s (dφ/dt) φ̂ + (dz/dt) ẑ', f2(s * w) + ' φ̂ + ' + f2(VZ) + ' ẑ m/s'], ['Speed |v|', f2(Math.hypot(s * w, VZ)) + ' m/s']]);
      } else {
        readouts(ui.ro, [xyz, ['ŝ', comp(sh)], ['φ̂', comp(phh)], ['ẑ', comp(zh)], ['Distance from O: r = √(s² + z²)', f2(Math.hypot(s, z)) + ' m']]);
      }
    };
    drag3D(ui, () => [yaw, elev], (a, b) => { yaw = a; elev = b; }, paint);
    ui.onChange(k => { if (k === 'm' || k === 'ph' || k === 'z') t = 0; paint(); }); paint();
    if (!still) loop(el, dt => { if (ui.p.m === 'move') { t += dt; paint(); } });
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { sphcoord: window.mountSphCoord, cylcoord: window.mountCylCoord });
}
