// Electrostatics, Griffiths 2.2: flux and Gauss's law (2.2.1), applications (2.2.3), curl of E (2.2.4).
{
  const { C, f2, loop } = window.SimKit;
  const { txt, ln, DASH, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, glassSphere, glassCylA, poly, hull, add, mul, dotp, crv, seg, vec, lab, away, axes, ROSE, GREEN } = { ...window.Sims11Kit, glassCylA: null };
  const { K, sub, norm, sn, cs, SCS, RO, HINT, ball, plane, setup } = window.Sims12Kit;
  const EPS0 = 8.8541878128e-12, VIO = '#a78bfa';
  const fib = n => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996323; return [r * Math.cos(t), r * Math.sin(t), y]; });
  // small 2D graph in a corner of the picture
  const inset = (f, x0, x1, cur, title, xl = 'r', opts = {}) => {
    const W = opts.w || 200, H = opts.h || 110, X = VW - W - 22, Y = VH - H - 30, N = 120;
    let ys = []; for (let i = 0; i <= N; i++) ys.push(f(x0 + (x1 - x0) * i / N));
    const fin = ys.filter(isFinite), lo = opts.lo != null ? opts.lo : Math.min(0, ...fin), hi = opts.hi != null ? opts.hi : Math.max(...fin, 1e-30);
    const px = x => X + W * (x - x0) / (x1 - x0), py = y => Y + H - H * (Math.max(lo, Math.min(hi, y)) - lo) / ((hi - lo) || 1);
    let d = ''; ys.forEach((y, i) => { if (isFinite(y)) d += (d ? 'L' : 'M') + px(x0 + (x1 - x0) * i / N).toFixed(1) + ' ' + py(y).toFixed(1); });
    let g = `<rect x="${X - 12}" y="${Y - 24}" width="${W + 24}" height="${H + 48}" rx="8" fill="rgba(7,11,26,.84)" stroke="rgba(232,236,255,.15)"/>`
      + ln(X, py(0), X + W, py(0), 'rgba(232,236,255,.5)', 1) + ln(X, Y, X, Y + H, 'rgba(232,236,255,.5)', 1)
      + (opts.mark || []).map(m => ln(px(m), Y, px(m), Y + H, 'rgba(232,236,255,.25)', 1, DASH)).join('')
      + `<path d="${d}" fill="none" stroke="${opts.c || C.sky}" stroke-width="2"/>` + txt(X + W / 2, Y - 9, title, '#e2e8f0', 11.5) + txt(X + W, Y + H + 16, xl + ' →', '#9aa4c7', 11, 'end');
    if (cur != null && isFinite(f(cur))) g += dot(px(cur), py(f(cur)), C.gold, 5);
    return g;
  };
  const cube = (Pj, a, c = 'rgba(125,211,252,.6)') => { let g = ''; const P = [-a, a]; for (const x of P) for (const y of P) { g += seg(Pj, [x, y, -a], [x, y, a], c, 1.4); g += seg(Pj, [x, -a, y], [x, a, y], c, 1.4); g += seg(Pj, [-a, x, y], [a, x, y], c, 1.4); }
    const pts = []; for (const x of P) for (const y of P) for (const z of P) pts.push(Pj(x, y, z)); return poly(hull(pts), 'rgba(56,189,248,.08)') + g; };
  let gid = 0;

  /* ---------- 2.2.1 Field lines, flux and Gauss's law ---------- */
  const GF = { sphere: 'Gaussian sphere', cube: 'Gaussian cube', egg: 'Odd-shaped surface (an egg)' };
  window.mountGaussFlux = function (el, preset = {}) {
    const { ui, V, home } = setup(el, "Try it: flux through a closed surface",
      'q₁ sits near the centre and q₂ can be moved along the x axis. Field lines start on positive charges and end on negative ones. The see-through surface is a Gaussian surface. The flux Φ = ∮E · da is worked out numerically over the surface and compared with Q_enc/ε₀. Move q₂ outside: its lines go in and come out again, so it adds nothing. Change the shape: the flux does not change. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Closed surface', value: preset.m || 'sphere', options: Object.entries(GF) },
       { key: 'q1', label: 'q₁ (nC)', min: -3, max: 3, step: 0.5, value: 2 },
       { key: 'q2', label: 'q₂ (nC)', min: -3, max: 3, step: 0.5, value: -1 },
       { key: 'x2', label: 'Position of q₂: x (m)', min: -2.6, max: 2.6, step: 0.05, value: 1.9 },
       { key: 'R', label: 'Size of the surface (m)', min: 0.6, max: 1.6, step: 0.05, value: 1.1 }], 4, -24, 20);
    const gs = 'gf' + (++gid);
    const paint = () => {
      const m = ui.p.m, R = ui.p.R, Pj = makeProj(V, 80);
      const Q = [{ q: ui.p.q1 * 1e-9, p: [-0.25, 0.1, 0] }, { q: ui.p.q2 * 1e-9, p: [ui.p.x2, 0, 0] }];
      const E = X => Q.reduce((a, c) => { const r = sub(X, c.p), n = norm(r); return n < 1e-6 ? a : add(a, mul(r, K * c.q / n ** 3)); }, [0, 0, 0]);
      // surface: point and outward area vector for parameters
      const egg = (t, f) => { const s = Math.sin(t), c = Math.cos(t), k = 1 + 0.35 * c; return [R * 0.8 * s * Math.cos(f), R * 0.8 * s * Math.sin(f) * 1.15, R * 1.25 * c * k * 0.85]; };
      const inside = X => m === 'sphere' ? norm(X) < R : m === 'cube' ? Math.max(...X.map(Math.abs)) < R : (() => { // egg: compare with the surface along the same direction
        const n = norm(X); if (n < 1e-9) return true; const t = Math.acos(X[2] / n), f = Math.atan2(X[1] / 1.15, X[0]); return n < norm(egg(t, f)); })();
      let flux = 0;
      if (m === 'cube') { const n = 36, h = 2 * R / n; for (let ax = 0; ax < 3; ax++) for (const sg of [-1, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const u = -R + (i + 0.5) * h, v = -R + (j + 0.5) * h, X = [0, 0, 0]; X[ax] = sg * R; X[(ax + 1) % 3] = u; X[(ax + 2) % 3] = v; flux += sg * E(X)[ax] * h * h; } }
      else { const nt = 60, nf = 90, S = m === 'sphere' ? (t, f) => [R * Math.sin(t) * Math.cos(f), R * Math.sin(t) * Math.sin(f), R * Math.cos(t)] : egg;
        for (let i = 0; i < nt; i++) for (let j = 0; j < nf; j++) { const t = (i + 0.5) * Math.PI / nt, f = (j + 0.5) * 2 * Math.PI / nf, dt = Math.PI / nt, df = 2 * Math.PI / nf, e = 1e-4;
          const X = S(t, f), Tt = mul(sub(S(t + e, f), S(t - e, f)), 1 / (2 * e)), Tf = mul(sub(S(t, f + e), S(t, f - e)), 1 / (2 * e)), da = [Tt[1] * Tf[2] - Tt[2] * Tf[1], Tt[2] * Tf[0] - Tt[0] * Tf[2], Tt[0] * Tf[1] - Tt[1] * Tf[0]];
          flux += dotp(E(X), da) * dt * df; } }
      const Qenc = Q.filter(c => inside(c.p)).reduce((a, c) => a + c.q, 0), near = Q.some(c => c.q && Math.abs(norm(c.p) - R) < 0.06 && m === 'sphere');
      let g = axes(Pj, 2.4);
      if (m === 'sphere') g += glassSphere(Pj, R, 80, gs);
      else if (m === 'cube') g += cube(Pj, R);
      else { const pts = []; for (let i = 0; i <= 24; i++) for (let j = 0; j < 24; j++) pts.push(Pj(...egg(i * Math.PI / 24, j * Math.PI / 12))); g += poly(hull(pts), 'rgba(56,189,248,.12)', 'rgba(125,211,252,.55)', 1.4); [0, 1, 2].forEach(k => { g += crv(Pj, u => egg(u * Math.PI, k * Math.PI / 3), 40, 'rgba(125,211,252,.25)', 1) + crv(Pj, u => egg(u * Math.PI, k * Math.PI / 3 + Math.PI), 40, 'rgba(125,211,252,.25)', 1); }); }
      // field lines from positive charges (or from negative ones if all are negative)
      const src = Q.filter(c => c.q > 0).length ? Q.filter(c => c.q > 0) : Q.filter(c => c.q < 0), dir = src.length && src[0].q > 0 ? 1 : -1;
      src.forEach(c => { fib(Math.round(Math.abs(c.q) * 1e9 * 6)).forEach(d0 => {
        let X = add(c.p, mul(d0, 0.12)), pts = [X], crossOut = 0;
        for (let s = 0; s < 140; s++) { const e = E(X), n = norm(e); if (!n) break; const st = 0.045 * Math.min(2.5, 0.4 + norm(sub(X, c.p))); const X2 = add(X, mul(e, dir * st / n)); if (inside(X) !== inside(X2)) crossOut++; X = X2; pts.push(X); if (Q.some(o => o !== c && norm(sub(X, o.p)) < 0.1) || norm(X) > 3.2) break; }
        g += `<polyline points="${pts.map(p => Pj(...p)).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="rgba(253,230,138,.55)" stroke-width="1.2"/>`;
        const k = Math.floor(pts.length / 2); if (pts.length > 4) g += vec(Pj, pts[k], mul(sub(pts[k + 1], pts[k]), dir * 3), 'rgba(253,230,138,.8)', '', 1.2);
      }); });
      Q.forEach((c, i) => { if (c.q) g += ball(Pj, c.p, c.q, 10, `q${i + 1}`); });
      g += legend([['rgba(253,230,138,.9)', 'Field lines', 'line'], ['rgba(125,211,252,.8)', 'Closed (Gaussian) surface', 'line']], 8, 8, 200);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['Charge enclosed Q_enc', f2(Qenc * 1e9) + ' nC'], ['Flux Φ = ∮E · da (numerical)', sn(flux) + ' N m²/C'], ['Q_enc/ε₀', sn(Qenc / EPS0) + ' N m²/C'], ['q₂ is', inside(Q[1].p) ? 'inside the surface' : 'outside: adds no flux'], ['Note', near ? 'q₁ is almost on the surface' : 'Same flux for any shape']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2.2.3 Applications of Gauss's law ---------- */
  const GA = { ball: 'Uniform solid sphere (Ex. 2.3, Prob. 2.12)', shell: 'Spherical shell (Prob. 2.11)', cyl: 'Long cylinder, ρ = ks (Ex. 2.4)', plane: 'Infinite plane σ (Ex. 2.5)', plates: 'Two planes +σ and −σ (Ex. 2.6)' };
  window.mountGaussApp = function (el, preset = {}) {
    const { ui, V, home } = setup(el, "Try it: choosing a Gaussian surface",
      'Pick a charge distribution. The gold surface is the Gaussian surface that matches its symmetry: a sphere, a coaxial cylinder or a pillbox. On it E has the same size everywhere and is perpendicular to the surface, so ∮E · da becomes E × (area). Change the size of the Gaussian surface and watch E(r) on the graph. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Charge distribution', value: preset.m || 'ball', options: Object.entries(GA) },
       { key: 'r', label: 'Gaussian surface: r, s or height (m)', min: 0.1, max: 2.2, step: 0.05, value: 1.5 },
       { key: 'Q', label: 'Amount of charge (scale)', min: 1, max: 10, step: 0.5, value: 5 }], 2, -28, 22);
    const gs = 'ga' + (++gid);
    const paint = () => {
      const m = ui.p.m, r = ui.p.r, Qs = ui.p.Q, Pj = makeProj(V, 78), a = 1;
      let g = axes(Pj, 2.3), Ef, enc, area, unit, title, E, x0 = 0, x1 = 2.4, xl = 'r', mark = [a];
      if (m === 'ball' || m === 'shell') {
        const q = Qs * 1e-9; Ef = x => (m === 'shell' && x < a) ? 0 : K * q * (x < a ? x / a ** 3 : 1 / (x * x));
        enc = m === 'shell' ? (r < a ? 0 : q) : q * Math.min(1, (r / a) ** 3); area = 4 * Math.PI * r * r; E = enc / (EPS0 * area);
        g += m === 'ball' ? `<defs><radialGradient id="${gs}"><stop offset="0" stop-color="#f87171" stop-opacity=".55"/><stop offset="1" stop-color="#f87171" stop-opacity=".25"/></radialGradient></defs><circle cx="${Pj(0, 0, 0)[0].toFixed(1)}" cy="${Pj(0, 0, 0)[1].toFixed(1)}" r="${78 * a}" fill="url(#${gs})" stroke="rgba(248,113,113,.6)"/>`
          : `<circle cx="${Pj(0, 0, 0)[0].toFixed(1)}" cy="${Pj(0, 0, 0)[1].toFixed(1)}" r="${78 * a}" fill="rgba(248,113,113,.08)" stroke="rgba(248,113,113,.85)" stroke-width="3"/>`;
        g += glassSphere(Pj, r, 78, gs + 'g').replace(/rgba\(125,211,252,\.55\)/, 'rgba(253,230,138,.8)');
        fib(26).forEach(d => { const P = mul(d, r); g += vec(Pj, P, mul(d, E > 0 ? 0.25 + 0.5 * E / (Ef(a) || 1) : 0), C.gold, '', 1.8); });
        unit = 'r̂'; title = '|E| against r';
      } else if (m === 'cyl') {
        const k = Qs * 1e-9, L = 2.4; Ef = x => x < a ? k * x * x / (3 * EPS0) : k * a ** 3 / (3 * EPS0 * x); xl = 's';
        enc = 2 / 3 * Math.PI * k * 1 * Math.min(r, a) ** 3; area = 2 * Math.PI * r * 1; E = enc / (EPS0 * area);
        const ring = (s, z) => u => [s * Math.cos(u * 2 * Math.PI), s * Math.sin(u * 2 * Math.PI), z];
        const tube = (s, z0, z1, col, fill) => { const pts = []; for (let i = 0; i < 48; i++) { pts.push(Pj(...ring(s, z0)(i / 48))); pts.push(Pj(...ring(s, z1)(i / 48))); } return poly(hull(pts), fill, 'none') + crv(Pj, ring(s, z0), 60, col, 1.4) + crv(Pj, ring(s, z1), 60, col, 1.4); };
        g += tube(a, -L / 2, L / 2, 'rgba(248,113,113,.7)', 'rgba(248,113,113,.18)') + tube(r, -0.5, 0.5, 'rgba(253,230,138,.9)', 'rgba(253,230,138,.08)');
        for (let i = 0; i < 12; i++) for (const z of [-0.3, 0.3]) { const u = i / 12, d = [Math.cos(u * 2 * Math.PI), Math.sin(u * 2 * Math.PI), 0]; g += vec(Pj, ring(r, z)(u), mul(d, 0.2 + 0.5 * E / (Ef(a) || 1)), C.gold, '', 1.8); }
        g += lab(Pj, [r + 0.15, 0, 0.62], 'l = 1 m', '#fde68a', 12);
        unit = 'ŝ'; title = '|E| against s';
      } else {
        const sig = Qs * 1e-9, S = 1.5; x0 = -2.2; x1 = 2.2; xl = 'z'; mark = m === 'plates' ? [-0.5, 0.5] : [0];
        Ef = m === 'plane' ? x => Math.sign(x) * sig / (2 * EPS0) : x => Math.abs(x) < 0.5 ? sig / EPS0 : 0;
        const sheet = (z, c) => poly([[-S, -S, z], [S, -S, z], [S, S, z], [-S, S, z]].map(p => Pj(...p)), c, 'rgba(232,236,255,.3)');
        if (m === 'plane') g += sheet(0, 'rgba(248,113,113,.22)'); else g += sheet(-0.5, 'rgba(248,113,113,.25)') + sheet(0.5, 'rgba(56,189,248,.25)') + lab(Pj, [S, S, -0.5], '+σ', '#f87171', 13, 14) + lab(Pj, [S, S, 0.5], '−σ', '#38bdf8', 13, 14);
        const z = Math.min(2.1, r), A = 0.36, box = (zz) => [[-A, -A, zz], [A, -A, zz], [A, A, zz], [-A, A, zz]].map(p => Pj(...p));
        const lo = m === 'plane' ? -z : -0.5 - 0.0, hi = m === 'plane' ? z : -0.5 + z;   // pillbox: plane – symmetric; plates – bottom below +σ, top at height z above it
        const zb = m === 'plane' ? -z : -0.5 - 0.3, zt = m === 'plane' ? z : -0.5 + z - 0.3;
        g += poly(box(zb), 'rgba(253,230,138,.10)', 'rgba(253,230,138,.8)') + poly(box(zt), 'rgba(253,230,138,.14)', 'rgba(253,230,138,.8)');
        [[-A, -A], [A, -A], [A, A], [-A, A]].forEach(([x, y]) => { g += seg(Pj, [x, y, zb], [x, y, zt], 'rgba(253,230,138,.6)', 1.2); });
        [zb, zt].forEach(zz => { const e = Ef(zz + (m === 'plane' ? 0 : 0)); if (e) g += vec(Pj, [0, 0, zz], [0, 0, (e > 0 ? 1 : -1) * Math.min(0.9, 0.3 + 0.5 * Math.abs(e) / (sig / EPS0))], C.gold, 'E', 2.4); });
        enc = m === 'plane' ? sig * (2 * A) ** 2 : (zt > -0.5 && zb < -0.5 ? sig : 0) * (2 * A) ** 2 + (zt > 0.5 ? -sig * (2 * A) ** 2 : 0);
        area = (2 * A) ** 2; E = Math.abs(Ef(m === 'plane' ? z : zt));
        unit = 'n̂'; title = m === 'plane' ? 'E_z against z' : 'E_z against z (plates at ±0.5)';
        g += inset(Ef, x0, x1, m === 'plane' ? z : zt, title, xl, { lo: -sig / EPS0 * 1.1, hi: sig / EPS0 * 1.1, mark });
        g += legend([['rgba(248,113,113,.8)', 'The charge', 'line'], ['rgba(253,230,138,.9)', 'Gaussian pillbox', 'line'], [C.gold, 'E on the pillbox', 'arrow']], 8, 8, 190);
        g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end'); ui.svg.innerHTML = SCS(g);
        RO(ui, m === 'plane' ? [['Pillbox lid area A', f2(area, 3) + ' m²'], ['Q_enc = σA', sn(enc) + ' C'], ['Flux through both lids: 2EA', sn(2 * E * area) + ' N m²/C'], ['E = σ/2ε₀ (any height)', sn(E) + ' N/C'], ['Sides of the pillbox', 'no flux (E ∥ side)']]
          : [['Field between the plates', sn(sig / EPS0) + ' N/C (σ/ε₀)'], ['Field outside the plates', '0 (the two fields cancel)'], ['Top of the pillbox is', zt < -0.5 ? 'below +σ' : zt < 0.5 ? 'between the plates' : 'above both plates'], ['Q_enc', sn(enc) + ' C'], ['E at the top lid', sn(E) + ' N/C']]);
        return;
      }
      g += inset(x => Math.abs(Ef(x)), 0.02, x1, r, title, xl, { mark });
      g += legend([['rgba(248,113,113,.8)', 'The charge', 'line'], ['rgba(253,230,138,.9)', 'Gaussian surface', 'line'], [C.gold, 'E on the surface', 'arrow']], 8, 8, 190);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['Gaussian surface', m === 'cyl' ? `cylinder, s = ${f2(r)} m, l = 1 m` : `sphere, r = ${f2(r)} m`], [m === 'cyl' ? 'Area of the curved side 2πsl' : 'Area 4πr²', f2(area, 3) + ' m²'], ['Q_enc', sn(enc) + ' C'], ['E = Q_enc/(ε₀ × area)', sn(E) + ' N/C, along ' + unit], ['Inside or outside the charge?', r < a ? 'inside' : 'outside']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2.2.4 The curl of E: line integrals are path independent ---------- */
  const CE = { arc: 'Path 1: arc, then straight out', line: 'Path 2: straight line from a to b', wig: 'Path 3: a wiggly path', loop: 'Closed loop: a → b → a' };
  window.mountCurlE = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: ∫E · dl does not depend on the path',
      'A point charge q sits at the origin. A test point walks from a to b along the chosen path; the path is coloured by the running value of ∫E · dl. Only the part of dl along r̂ counts, because E points along r̂. Every path from a to b gives the same answer, kq(1/r_a − 1/r_b), and every closed loop gives zero. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Path', value: preset.m || 'arc', options: Object.entries(CE) },
       { key: 'q', label: 'q (nC)', min: -5, max: 5, step: 0.5, value: 3 },
       { key: 'rb', label: 'Distance of b: r_b (m)', min: 0.6, max: 2.4, step: 0.05, value: 2 },
       { key: 'ang', label: 'Angle of b round the z axis (°)', min: 10, max: 330, step: 5, value: 120 }], 3, -30, 26);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, q = ui.p.q * 1e-9, rb = ui.p.rb, ang = ui.p.ang * RAD, Pj = makeProj(V, 85);
      const A = [0.8, 0, 0.3], B = [rb * Math.cos(ang) * 0.92, rb * Math.sin(ang) * 0.92, rb * 0.39], ra = norm(A), rbb = norm(B);
      const E = X => { const n = norm(X); return mul(X, K * q / n ** 3); };
      const slerp = (u) => { const a = mul(A, 1 / ra), b = mul(B, 1 / rbb), w = Math.acos(Math.max(-1, Math.min(1, dotp(a, b)))); return add(mul(a, Math.sin((1 - u) * w) / Math.sin(w)), mul(b, Math.sin(u * w) / Math.sin(w))); };
      const P1 = u => u < 0.5 ? mul(slerp(u * 2), ra) : mul(slerp(1), ra + (rbb - ra) * (u - 0.5) * 2);
      const P2 = u => add(A, mul(sub(B, A), u));
      const P3 = u => { const base = mul(slerp(u), ra + (rbb - ra) * u), w = Math.sin(u * Math.PI * 5) * 0.35 * Math.sin(u * Math.PI); return add(base, [0, 0, w]); };
      const path = m === 'arc' ? P1 : m === 'line' ? P2 : m === 'wig' ? P3 : (u => u < 0.5 ? P3(u * 2) : P1(2 - u * 2));
      const N = 400; let I = 0; const run = [0], pts = [path(0)];
      for (let i = 1; i <= N; i++) { const X = path(i / N), Xm = mul(add(X, pts[i - 1]), 0.5); I += dotp(E(Xm), sub(X, pts[i - 1])); run.push(I); pts.push(X); }
      const exact = K * q * (1 / ra - 1 / rbb), big = Math.max(...run.map(Math.abs), 1e-30);
      let g = axes(Pj, 2.4) + ball(Pj, [0, 0, 0], q || 1, 12, 'q');
      for (let i = 1; i <= N; i += 2) { const v = run[i] / big, c = Math.abs(v) < 0.02 ? 'rgba(232,236,255,.45)' : v >= 0 ? `rgba(253,230,138,${(0.35 + 0.65 * v).toFixed(2)})` : `rgba(244,114,182,${(0.35 - 0.65 * v).toFixed(2)})`; const a = Pj(...pts[i - 1]), b = Pj(...pts[Math.min(N, i + 1)]); g += ln(a[0], a[1], b[0], b[1], c, 3.2); }
      // walker
      const k = Math.floor((t * 0.25 % 1) * N), W = pts[k];
      g += vec(Pj, W, mul(E(W), 0.5 / (K * Math.abs(q || 1e-9) / 0.64)), C.sky, 'E', 2.2) + (() => { const s = Pj(...W); return dot(s[0], s[1], C.ink, 4.5); })();
      [[A, 'a'], [B, 'b']].forEach(([P, s]) => { const p = Pj(...P); g += dot(p[0], p[1], s === 'a' ? GREEN : ROSE, 6) + txt(p[0] + 12, p[1] - 8, s, s === 'a' ? GREEN : ROSE, 15); });
      g += seg(Pj, [0, 0, 0], A, 'rgba(52,211,153,.35)', 1.2, DASH) + seg(Pj, [0, 0, 0], B, 'rgba(244,114,182,.35)', 1.2, DASH);
      g += legend([['rgba(253,230,138,.95)', 'Path: grey while ∫E · dl is 0, then gold (+) or pink (−)', 'line'], [C.sky, 'E at the moving point', 'arrow']], 8, 8, 330);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const loopd = m === 'loop';
      RO(ui, [['r_a, r_b', `${f2(ra)} m, ${f2(rbb)} m`], [loopd ? '∮E · dl round the loop' : '∫E · dl along this path', sn(Math.abs(I) < big * 1e-3 && loopd ? 0 : I) + ' V'], [loopd ? 'Expected: 0' : 'kq(1/r_a − 1/r_b)', loopd ? '0 V' : sn(exact) + ' V'], ['Running value at the moving point', sn(Math.abs(run[k]) < big * 1e-9 ? 0 : run[k]) + ' V'], ['Work by E on a 1 nC charge', sn(I * 1e-9) + ' J']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    if (!still) loop(el, dt => { t += dt; paint(); });
  };

  window.Sims13Kit = { EPS0, fib, inset, cube };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { gaussflux: window.mountGaussFlux, gaussapp: window.mountGaussApp, curle: window.mountCurlE });
}
