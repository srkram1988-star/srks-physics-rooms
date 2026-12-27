// Electrostatics, Griffiths 2.3: potential (2.3.1, 2.3.2), Poisson and Laplace (2.3.3), localized charge (2.3.4), boundary conditions (2.3.5).
{
  const { C, f2, shell, loop, arrow } = window.SimKit;
  const { txt, ln, DASH, layout, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, glassSphere, poly, hull, add, mul, dotp, crv, seg, vec, lab, away, axes, ROSE, GREEN } = window.Sims11Kit;
  const { K, sub, norm, sn, cs, SCS, RO, HINT, ball, plane, setup } = window.Sims12Kit;
  const { EPS0, fib } = window.Sims13Kit;
  const VIO = '#a78bfa';
  // colour for a value in [-1, 1]: blue (−) … grey … red (+)
  const vcol = (u, a = 0.9) => { u = Math.max(-1, Math.min(1, u)); const c = u >= 0 ? [248, 113, 113] : [56, 189, 248], w = Math.abs(u); return `rgba(${Math.round(150 + (c[0] - 150) * w)},${Math.round(160 + (c[1] - 160) * w)},${Math.round(190 + (c[2] - 190) * w)},${a})`; };
  // a height surface z = h(x, y) drawn as a coloured mesh
  const mesh = (Pj, f, L, n, zs, cmax) => {
    let g = ''; const P = (i, j) => { const x = -L + 2 * L * i / n, y = -L + 2 * L * j / n, v = f(x, y); return [[x, y, zs * Math.max(-cmax, Math.min(cmax, v))], v]; };
    for (let i = 0; i <= n; i++) for (let j = 0; j < n; j++) { const [a, va] = P(i, j), [b] = P(i, j + 1); const p = Pj(...a), q = Pj(...b); g += ln(p[0], p[1], q[0], q[1], vcol(va / cmax, 0.75), 1.1); }
    for (let j = 0; j <= n; j++) for (let i = 0; i < n; i++) { const [a, va] = P(i, j), [b] = P(i + 1, j); const p = Pj(...a), q = Pj(...b); g += ln(p[0], p[1], q[0], q[1], vcol(va / cmax, 0.75), 1.1); }
    return g;
  };
  // a full-size 2D graph (for the panels that are graphs rather than 3D pictures)
  const graph2 = (ser, x0, x1, lo, hi, o = {}) => {
    const X = 70, Y = 40, W = VW - 100, H = VH - 100, px = x => X + W * (x - x0) / (x1 - x0), py = y => Y + H - H * (Math.max(lo, Math.min(hi, y)) - lo) / (hi - lo);
    let g = ln(X, py(0), X + W, py(0), 'rgba(232,236,255,.45)', 1) + ln(X, Y, X, Y + H, 'rgba(232,236,255,.45)', 1) + txt(X + W, py(0) + 18, o.xl || 'r →', '#9aa4c7', 12, 'end');
    (o.marks || []).forEach(([m, t]) => { g += ln(px(m), Y, px(m), Y + H, 'rgba(232,236,255,.25)', 1, DASH) + txt(px(m), Y + H + 16, t, '#9aa4c7', 11); });
    ser.forEach(s => { let d = ''; for (let i = 0; i <= 300; i++) { const x = x0 + (x1 - x0) * i / 300, y = s.f(x); if (isFinite(y)) d += (d ? 'L' : 'M') + px(x).toFixed(1) + ' ' + py(y).toFixed(1); } g += `<path d="${d}" fill="none" stroke="${s.c}" stroke-width="${s.w || 2.4}" ${s.dash ? DASH : ''}/>`; if (o.cur != null) { const y = s.f(o.cur); if (isFinite(y)) g += dot(px(o.cur), py(y), s.c, 5); } });
    if (o.cur != null) g += ln(px(o.cur), Y, px(o.cur), Y + H, 'rgba(253,230,138,.35)', 1);
    return { g, px, py };
  };
  let gid = 0;

  /* ---------- 2.3.1 Potential as a landscape ---------- */
  const PL = { land: 'Potential landscape V(x, y)', flat: 'Equipotentials and E = −∇V on the plane' };
  window.mountPotLand = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the potential as a landscape',
      'Two point charges sit in the xy plane. Height above the plane shows V(x, y): hills at positive charges, wells at negative ones. E = −∇V points straight downhill, the way a ball would roll. Move the point P and read V and E there. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'land', options: Object.entries(PL) },
       { key: 'q1', label: 'q₁ (nC)', min: -5, max: 5, step: 0.5, value: 3 },
       { key: 'q2', label: 'q₂ (nC)', min: -5, max: 5, step: 0.5, value: -2 },
       { key: 'px', label: 'P: x (m)', min: -1.8, max: 1.8, step: 0.05, value: 0.3 },
       { key: 'py', label: 'P: y (m)', min: -1.8, max: 1.8, step: 0.05, value: 0.6 }], 4, -30, 30);
    const paint = () => {
      const Pj = makeProj(V, 78, 0.2), Q = [{ q: ui.p.q1 * 1e-9, p: [-0.8, 0, 0] }, { q: ui.p.q2 * 1e-9, p: [0.8, 0, 0] }];
      const Vf = (x, y) => Q.reduce((a, c) => a + K * c.q / Math.max(0.08, Math.hypot(x - c.p[0], y - c.p[1])), 0);
      const P = [ui.p.px, ui.p.py], vP = Vf(...P), h = 1e-4, Ex = -(Vf(P[0] + h, P[1]) - Vf(P[0] - h, P[1])) / (2 * h), Ey = -(Vf(P[0], P[1] + h) - Vf(P[0], P[1] - h)) / (2 * h);
      const cmax = 180, zs = 1.3 / cmax;
      let g = axes(Pj, 2.2);
      if (ui.p.m === 'land') {
        g += mesh(Pj, Vf, 2, 30, zs, cmax);
        const top = [P[0], P[1], zs * Math.max(-cmax, Math.min(cmax, vP))]; g += seg(Pj, [P[0], P[1], 0], top, 'rgba(253,230,138,.6)', 1.4, DASH);
        const s = Pj(...top); g += dot(s[0], s[1], C.gold, 6) + txt(s[0] + 12, s[1] - 8, 'V(P)', C.gold, 13);
      } else {
        for (let x = -1.9; x <= 1.91; x += 0.25) for (let y = -1.9; y <= 1.91; y += 0.25) { if (Q.some(c => Math.hypot(x - c.p[0], y - c.p[1]) < 0.18)) continue; const ex = -(Vf(x + h, y) - Vf(x - h, y)) / (2 * h), ey = -(Vf(x, y + h) - Vf(x, y - h)) / (2 * h), e = Math.hypot(ex, ey) || 1; g += vec(Pj, [x - 0.08 * ex / e, y - 0.08 * ey / e, 0], [0.16 * ex / e, 0.16 * ey / e, 0], 'rgba(56,189,248,.55)', '', 1.3); }
        // equipotential curves by marching squares on a grid
        const n = 80, L = 2, lev = [-120, -60, -30, -15, 15, 30, 60, 120];
        lev.forEach(lv => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = -L + 2 * L * i / n, y = -L + 2 * L * j / n, d = 2 * L / n, c = [Vf(x, y), Vf(x + d, y), Vf(x + d, y + d), Vf(x, y + d)].map(v => v - lv), pts = [], E = [[0, 1, [x, y], [x + d, y]], [1, 2, [x + d, y], [x + d, y + d]], [2, 3, [x + d, y + d], [x, y + d]], [3, 0, [x, y + d], [x, y]]];
          E.forEach(([a, b, A, B]) => { if ((c[a] > 0) !== (c[b] > 0)) { const t = c[a] / (c[a] - c[b]); pts.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1]), 0]); } });
          if (pts.length >= 2) g += seg(Pj, pts[0], pts[1], vcol(lv / 120, 0.9), 1.6); } });
        g += vec(Pj, [P[0], P[1], 0], [Ex / 120, Ey / 120, 0].map(v => Math.max(-1.2, Math.min(1.2, v))), C.gold, 'E', 3);
        const s = Pj(P[0], P[1], 0); g += dot(s[0], s[1], C.ink, 5) + txt(s[0] + 12, s[1] + 16, 'P', C.ink, 13);
      }
      Q.forEach((c, i) => { if (c.q) g += ball(Pj, c.p, c.q, 9, `q${i + 1}`); });
      g += legend(ui.p.m === 'land' ? [[vcol(1), 'High V (near + charge)', 'line'], [vcol(-1), 'Low V (near − charge)', 'line']] : [[vcol(0.6), 'Equipotentials (V = const)', 'line'], ['rgba(56,189,248,.8)', 'E = −∇V, downhill', 'arrow']], 8, 8, 210);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['V at P', sn(vP) + ' V'], ['E at P = −∇V', cs([Ex, Ey, 0]) + ' V/m'], ['|E|', sn(Math.hypot(Ex, Ey)) + ' V/m'], ['Work to bring +1 nC from far away to P', sn(vP * 1e-9) + ' J'], ['E is', 'perpendicular to the equipotential through P']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2.3.2 Reference point and Example 2.7 ---------- */
  const RF = { shell: 'Spherical shell (Example 2.7)', ball: 'Uniform solid sphere (Prob. 2.21)', two: 'Shell plus a second, larger shell' };
  window.mountVRef = function (el, preset = {}) {
    const ui = shell(el, 'Try it: V(r) and E(r), and the choice of reference point',
      'The blue curve is V(r) and the gold curve is |E(r)| for a charged sphere of radius R = 1 m. The reference point O is where V is set to zero. Move O: the whole V curve slides up or down by a constant, but its slope, and so E = −dV/dr, does not change. Notice that inside the shell E = 0 but V is not zero.',
      [{ type: 'select', key: 'm', label: 'Charge', value: preset.m || 'shell', options: Object.entries(RF) },
       { key: 'q', label: 'Charge q (nC)', min: -5, max: 5, step: 0.5, value: 3 },
       { key: 'ro', label: 'Reference point O at r = (m); 4 means infinity', min: 0, max: 4, step: 0.05, value: 4 },
       { key: 'r', label: 'Probe at r (m)', min: 0, max: 3.5, step: 0.05, value: 0.5 }]);
    layout(el, ui, 3); ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    const paint = () => {
      const q = ui.p.q * 1e-9, R = 1, R2 = 2.5, m = ui.p.m;
      const V0 = r => { r = Math.max(r, 1e-6); if (m === 'shell') return K * q / Math.max(r, R); if (m === 'ball') return r >= R ? K * q / r : K * q * (3 - r * r / (R * R)) / (2 * R); return K * q / Math.max(r, R) + K * q / Math.max(r, R2); };
      const E0 = r => { if (m === 'shell') return r < R ? 0 : K * q / (r * r); if (m === 'ball') return r < R ? K * q * r / R ** 3 : K * q / (r * r); return (r < R ? 0 : K * q / (r * r)) + (r < R2 ? 0 : K * q / (r * r)); };
      const inf = ui.p.ro >= 3.99, Vo = inf ? 0 : V0(ui.p.ro), Vf = r => V0(r) - Vo;
      const top = Math.max(60, Math.abs(K * q) * (m === 'two' ? 2.2 : 1.6));
      const { g: gg, px, py } = graph2([{ f: r => E0(r), c: C.gold, w: 2 }, { f: Vf, c: C.sky, w: 2.6 }], 0, 3.6, -top, top, { cur: ui.p.r, marks: [[R, 'R'], ...(m === 'two' ? [[R2, 'R₂']] : [])] });
      let g = gg;
      if (!inf) g += dot(px(ui.p.ro), py(0), C.ink, 6) + txt(px(ui.p.ro), py(0) - 12, 'O', C.ink, 13);
      g += legend([[C.sky, 'V(r), zero at O', 'line'], [C.gold, '|E(r)| (V/m)', 'line']], VW - 220, 8, 200);
      ui.svg.innerHTML = SCS(g);
      const r = ui.p.r;
      RO(ui, [['Reference point O', inf ? 'at infinity' : `r = ${f2(ui.p.ro)} m`], ['V at the probe', sn(Vf(r)) + ' V'], ['|E| at the probe', sn(E0(r)) + ' V/m'], ['V(probe) − V(2 m)', sn(Vf(r) - Vf(2)) + ' V (same for any O)'], ['Inside?', r < R ? (m === 'ball' ? 'inside the ball' : 'inside the shell: E = 0, V constant') : 'outside']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 2.3.3 Laplace's equation by relaxation ---------- */
  const LP = { box: 'Box: top edge at V₀, other edges at 0', plates: 'Two plates at +V₀ and −V₀ in a grounded box', charge: 'Point charge in a grounded box (Poisson)', saddle: 'Edges at +V₀, −V₀, +V₀, −V₀ (a saddle)' };
  window.mountLaplace = function (el, preset = {}) {
    const { ui, V, home } = setup(el, "Try it: solving Laplace's equation by averaging",
      "Laplace's equation ∇²V = 0 says: V at each point is the average of V at its neighbours. Start with V = 0 inside and the boundary values fixed. Each sweep replaces every inside value by the average of its four neighbours. Watch the surface relax to the solution. It has no hills or dips inside: the highest and lowest values are always on the boundary (or at a charge, for Poisson's equation). Drag the picture to turn it.",
      [{ type: 'select', key: 'm', label: 'Boundary', value: preset.m || 'box', options: Object.entries(LP) },
       { key: 'V0', label: 'V₀ (V)', min: 10, max: 100, step: 5, value: 100 },
       { key: 'sp', label: 'Sweeps per second', min: 0, max: 200, step: 10, value: 60 }], 2, -35, 28);
    const N = 28; let G, fix, src, sweeps = 0, mode = '', acc = 0;
    const reset = () => { const m = ui.p.m, V0 = ui.p.V0; G = Array.from({ length: N + 1 }, () => new Float64Array(N + 1)); fix = Array.from({ length: N + 1 }, () => new Uint8Array(N + 1)); src = Array.from({ length: N + 1 }, () => new Float64Array(N + 1)); sweeps = 0; mode = m;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) if (i === 0 || j === 0 || i === N || j === N) { fix[i][j] = 1; G[i][j] = m === 'box' ? (j === N && i > 0 && i < N ? V0 : 0) : m === 'saddle' ? (i === 0 || i === N ? V0 : -V0) : 0; }
      if (m === 'saddle') { G[0][0] = G[N][0] = G[0][N] = G[N][N] = 0; }
      if (m === 'plates') for (let j = 8; j <= N - 8; j++) { fix[9][j] = 1; G[9][j] = V0; fix[N - 9][j] = 1; G[N - 9][j] = -V0; }
      if (m === 'charge') src[N / 2][N / 2] = V0 * 1.6; };
    const sweep = () => { const H = G.map(r => r.slice()); let ch = 0; for (let i = 1; i < N; i++) for (let j = 1; j < N; j++) if (!fix[i][j]) { const v = (G[i - 1][j] + G[i + 1][j] + G[i][j - 1] + G[i][j + 1]) / 4 + src[i][j] / 4; ch = Math.max(ch, Math.abs(v - G[i][j])); H[i][j] = v; } G = H; sweeps++; return ch; };
    let lastCh = 0;
    const paint = () => {
      const Pj = makeProj(V, 120, 0.1), V0 = ui.p.V0, zs = 0.9 / V0, L = 1.4;
      const at = (x, y) => { const i = Math.round((x + L) / (2 * L) * N), j = Math.round((y + L) / (2 * L) * N); return G[Math.max(0, Math.min(N, i))][Math.max(0, Math.min(N, j))]; };
      let g = mesh(Pj, at, L, N, zs, Math.max(V0, ...G.map(r => Math.max(...r.map(Math.abs)))));
      g += poly([[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]].map(p => Pj(...p)), 'none', 'rgba(232,236,255,.25)', 1);
      g += legend([[vcol(1), 'V > 0', 'line'], [vcol(-1), 'V < 0', 'line']], 8, 8, 110);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const c = N / 2, avg = (G[c - 1][c] + G[c + 1][c] + G[c][c - 1] + G[c][c + 1]) / 4, inner = []; for (let i = 1; i < N; i++) for (let j = 1; j < N; j++) if (!fix[i][j] && !src[i][j]) inner.push(G[i][j]);
      RO(ui, [['Sweeps so far', String(sweeps)], ['Largest change in the last sweep', sn(lastCh) + ' V'], ['V at the centre', sn(G[c][c]) + ' V'], ['Average of its 4 neighbours', sn(avg) + ' V' + (ui.p.m === 'charge' ? ' (not equal: charge here)' : '')], ['Inside values lie between', `${sn(Math.min(...inner))} and ${sn(Math.max(...inner))} V`]]);
    };
    reset(); for (let k = 0; k < 2; k++) lastCh = sweep();
    drag3D(ui, V, home, paint);
    ui.onChange(k => { if (k === 'm' || k === 'V0') { reset(); lastCh = sweep(); } paint(); }); paint();
    if (still) { for (let k = 0; k < 400; k++) lastCh = sweep(); paint(); }
    else loop(el, dt => { if (!ui.p.sp || sweeps > 1500) return; acc += dt * ui.p.sp; let did = false; while (acc >= 1) { lastCh = sweep(); acc -= 1; did = true; } if (did) paint(); });
  };

  /* ---------- 2.3.4 Potential of a localized charge: add scalars ---------- */
  const CP = { ring: 'Ring of radius R, on its axis', disk: 'Disk of radius R, on its axis', line: 'Line of length 2L, above its midpoint (Prob. 2.25)', shell: 'Spherical shell of radius R (Example 2.8)' };
  window.mountContPot = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: potential of a charge distribution, piece by piece',
      'Each piece dq adds k dq/𝓇 to the potential at P. These are plain numbers, with no directions to worry about: the column at P is built from one block per piece. Compare the sum with the exact integral. Total charge 2 nC. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Charge distribution', value: preset.m || 'ring', options: Object.entries(CP) },
       { key: 'R', label: 'Size R or L (m)', min: 0.4, max: 1.8, step: 0.05, value: 1 },
       { key: 'z', label: 'Distance z of P from the centre (m)', min: 0, max: 2.4, step: 0.05, value: 1.2 },
       { key: 'N', label: 'Number of pieces', min: 4, max: 60, step: 1, value: 12 }], 3, -30, 20);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, R = ui.p.R, z = ui.p.z, N = ui.p.N, q = 2e-9, Pj = makeProj(V, 80, 0.6), P = [0, 0, z];
      const pcs = [];
      if (m === 'ring') for (let i = 0; i < N; i++) { const f = (i + 0.5) * 2 * Math.PI / N; pcs.push({ p: [R * Math.cos(f), R * Math.sin(f), 0], dq: q / N }); }
      else if (m === 'disk') { const M = Math.max(4, Math.round(N / 2)), Rr = Math.max(2, Math.round(N / M)); const sig = q / (Math.PI * R * R); for (let i = 0; i < Rr; i++) for (let j = 0; j < M; j++) { const s = (i + 0.5) * R / Rr, f = (j + 0.5) * 2 * Math.PI / M; pcs.push({ p: [s * Math.cos(f), s * Math.sin(f), 0], dq: sig * s * (R / Rr) * (2 * Math.PI / M) }); } }
      else if (m === 'line') for (let i = 0; i < N; i++) { const x = -R + (i + 0.5) * 2 * R / N; pcs.push({ p: [x, 0, 0], dq: q / N }); }
      else fib(N * 3).forEach(d => pcs.push({ p: mul(d, R), dq: q / (N * 3) }));
      const dV = pcs.map(c => K * c.dq / Math.max(1e-6, norm(sub(P, c.p)))), Vs = dV.reduce((a, b) => a + b, 0);
      const exact = m === 'ring' ? K * q / Math.hypot(z, R) : m === 'disk' ? 2 * K * q / (R * R) * (Math.hypot(z, R) - z) : m === 'line' ? (z > 0 ? K * q / (2 * R) * Math.log((R + Math.hypot(z, R)) / (Math.hypot(z, R) - R)) : Infinity) : K * q / Math.max(z, R);
      let g = axes(Pj, 2.3);
      if (m === 'shell') g += glassSphere(Pj, R, 80, 'cp' + (++gid));
      if (m === 'ring') g += crv(Pj, u => [R * Math.cos(u * 2 * Math.PI), R * Math.sin(u * 2 * Math.PI), 0], 80, 'rgba(248,113,113,.4)', 6);
      if (m === 'line') g += seg(Pj, [-R, 0, 0], [R, 0, 0], 'rgba(248,113,113,.4)', 6);
      if (m === 'disk') g += poly(Array.from({ length: 60 }, (_, i) => Pj(R * Math.cos(i * 6 * RAD), R * Math.sin(i * 6 * RAD), 0)), 'rgba(248,113,113,.15)', 'rgba(248,113,113,.5)');
      const k = Math.floor(t * 2) % pcs.length;
      pcs.forEach((c, i) => { const s = Pj(...c.p); g += `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${i === k ? 6 : 3}" fill="${i === k ? C.gold : '#f87171'}" stroke="#070b1a" stroke-width="1"/>`; });
      g += seg(Pj, pcs[k].p, P, 'rgba(253,230,138,.8)', 1.8) + away(Pj, mul(add(pcs[k].p, P), 0.5), '𝓇', C.gold, Pj(0, 0, 0), 14, 14);
      // the column of blocks at P (screen space, beside P)
      const sp = Pj(...P), Hmax = Math.max(40, Math.min(150, Pj(...P)[1] - 50)), sc = Hmax / Math.max(Vs, exact === Infinity ? Vs : exact); let yy = sp[1];
      dV.forEach((v, i) => { const h = v * sc; g += `<rect x="${(sp[0] + 18).toFixed(1)}" y="${(yy - h).toFixed(1)}" width="16" height="${Math.max(0.5, h).toFixed(1)}" fill="${i === k ? C.gold : i % 2 ? 'rgba(56,189,248,.75)' : 'rgba(56,189,248,.5)'}"/>`; yy -= h; });
      if (isFinite(exact)) g += ln(sp[0] + 12, sp[1] - exact * sc, sp[0] + 40, sp[1] - exact * sc, GREEN, 2) + txt(sp[0] + 46, sp[1] - exact * sc + 4, 'exact', GREEN, 11, 'start');
      g += dot(sp[0], sp[1], C.ink, 5) + txt(sp[0] - 12, sp[1] - 6, 'P', C.ink, 14);
      g += legend([['rgba(56,189,248,.8)', 'Column at P: k dq/𝓇 from each piece', 'line'], [GREEN, 'Exact integral', 'line']], 8, 8, 250);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const F = { ring: 'Exact: kq/√(z² + R²)', disk: 'Exact: (2kq/R²)(√(z² + R²) − z)', line: 'Exact: (kq/2L) ln[(L + √(z² + L²))/(√(z² + L²) − L)]', shell: z < R ? 'Exact (inside): kq/R' : 'Exact (outside): kq/z' }[m];
      RO(ui, [['Pieces', String(pcs.length)], ['Sum of k dq/𝓇', sn(Vs) + ' V'], [F, isFinite(exact) ? sn(exact) + ' V' : '∞ (P is on the line)'], ['Difference', isFinite(exact) ? f2(Math.abs(Vs - exact) / exact * 100, 2) + ' %' : '—'], ['This piece adds', sn(dV[k]) + ' V']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    if (!still) loop(el, dt => { const a = Math.floor(t * 2); t += dt; if (Math.floor(t * 2) !== a) paint(); });
  };

  /* ---------- 2.3.5 Boundary conditions at a charged sheet ---------- */
  const BC = { fields: 'E just above and just below', pill: 'Pillbox: the normal part jumps by σ/ε₀', loop: 'Thin loop: the tangential part is continuous' };
  window.mountBCSheet = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: E across a sheet of surface charge',
      'A large sheet with surface charge σ lies in the xy plane, inside an outside field E₀ that makes an angle α with the normal. Just above and just below the sheet, E is E₀ ± (σ/2ε₀) n̂. The parts of E along the sheet are the same on both sides; the parts perpendicular to it differ by exactly σ/ε₀. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'fields', options: Object.entries(BC) },
       { key: 's', label: 'σ (nC/m²)', min: -20, max: 20, step: 1, value: 10 },
       { key: 'E0', label: 'Outside field E₀ (V/m)', min: 0, max: 1500, step: 50, value: 700 },
       { key: 'a', label: 'Angle α of E₀ from the normal (°)', min: 0, max: 90, step: 5, value: 40 }], 3, -30, 14);
    const paint = () => {
      const m = ui.p.m, sig = ui.p.s * 1e-9, E0 = ui.p.E0, a = ui.p.a * RAD, Pj = makeProj(V, 85);
      const e0 = [E0 * Math.sin(a), 0, E0 * Math.cos(a)], js = sig / (2 * EPS0), Eu = add(e0, [0, 0, js]), Ed = add(e0, [0, 0, -js]);
      const sc = 1.4 / Math.max(norm(Eu), norm(Ed), 1), S = 1.8;
      let g = poly([[-S, -S, 0], [S, -S, 0], [S, S, 0], [-S, S, 0]].map(p => Pj(...p)), sig >= 0 ? 'rgba(248,113,113,.18)' : 'rgba(56,189,248,.18)', 'rgba(232,236,255,.3)');
      g += lab(Pj, [S, S, 0], `σ = ${f2(ui.p.s, 0)} nC/m²`, sig >= 0 ? '#f87171' : '#38bdf8', 12, -30, 16);
      const up = [0, 0, 0.12], dn = [0, 0, -0.12];
      g += vec(Pj, up, mul(Eu, sc), C.gold, 'E_above', 3.4) + vec(Pj, dn, mul(Ed, sc), ROSE, 'E_below', 3.4);
      if (m !== 'fields') {
        g += vec(Pj, up, [Eu[0] * sc, 0, 0], 'rgba(52,211,153,.9)', m === 'loop' ? 'E∥' : '', 2) + vec(Pj, dn, [Ed[0] * sc, 0, 0], 'rgba(52,211,153,.9)', '', 2);
        g += vec(Pj, up, [0, 0, Eu[2] * sc], 'rgba(56,189,248,.95)', m === 'pill' ? 'E⊥' : '', 2) + vec(Pj, dn, [0, 0, Ed[2] * sc], 'rgba(56,189,248,.95)', '', 2);
      }
      if (m === 'pill') { const A = 0.5, h = 0.22, box = zz => [[-A, -A, zz], [A, -A, zz], [A, A, zz], [-A, A, zz]].map(p => Pj(...p)); g += poly(box(-h), 'rgba(253,230,138,.06)', 'rgba(253,230,138,.8)') + poly(box(h), 'rgba(253,230,138,.1)', 'rgba(253,230,138,.8)'); [[-A, -A], [A, -A], [A, A], [-A, A]].forEach(([x, y]) => { g += seg(Pj, [x, y, -h], [x, y, h], 'rgba(253,230,138,.6)', 1.2); }); }
      if (m === 'loop') { const L = 0.7, h = 0.14; g += poly([[-L, 0, h], [L, 0, h], [L, 0, -h], [-L, 0, -h]].map(p => Pj(...p)), 'rgba(52,211,153,.06)', 'rgba(52,211,153,.9)', 1.6); }
      g += legend([[C.gold, 'E just above', 'arrow'], [ROSE, 'E just below', 'arrow']].concat(m === 'fields' ? [] : [['rgba(56,189,248,.95)', 'Perpendicular parts', 'arrow'], ['rgba(52,211,153,.9)', 'Tangential parts', 'arrow']]), 8, 8, 190);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['E⊥ above, below', `${sn(Eu[2])}, ${sn(Ed[2])} V/m`], ['E⊥ above − E⊥ below', sn(Eu[2] - Ed[2]) + ' V/m'], ['σ/ε₀', sn(sig / EPS0) + ' V/m'], ['E∥ above, below', `${sn(Eu[0])}, ${sn(Ed[0])} V/m (equal)`], ['Angle of E above, below the normal', `${f2(Math.atan2(Eu[0], Eu[2]) / RAD, 1)}°, ${f2(Math.atan2(Ed[0], Ed[2]) / RAD, 1)}°`]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  window.Sims14Kit = { vcol, mesh, graph2 };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { potland: window.mountPotLand, vref: window.mountVRef, laplace: window.mountLaplace, contpot: window.mountContPot, bcsheet: window.mountBCSheet });
}
