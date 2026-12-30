// Electrostatics, Griffiths 2.5: conductors (2.5.1), induced charges (2.5.2), surface charge and force (2.5.3), capacitors (2.5.4).
{
  const { C, f2, shell, loop, arrow } = window.SimKit;
  const { txt, ln, DASH, layout, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, glassSphere, poly, add, mul, dotp, crv, seg, vec, lab, away, axes, ROSE, GREEN } = window.Sims11Kit;
  const { K, sub, norm, sn, SCS, RO, HINT, plane, setup } = window.Sims12Kit;
  const { EPS0, fib } = window.Sims13Kit;
  const VIO = '#a78bfa', METAL = 'rgba(148,163,184,.22)', METAL_E = 'rgba(203,213,225,.55)';
  // 2D cross-section helpers: world x ∈ [−3, 3], y ∈ [−2, 2]
  const S2 = 100, X = x => VW / 2 + S2 * x, Y = y => VH / 2 - S2 * y;
  const circ = (cx, cy, r, fill, stroke, w = 1.5) => `<circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="${(S2 * r).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const sign = (x, y, s, op, size = 14) => txt(X(x), Y(y) + size * 0.33, s > 0 ? '+' : '−', s > 0 ? `rgba(248,113,113,${op})` : `rgba(56,189,248,${op})`, size, 'middle', 'font-weight="700"');
  const arr2 = (x, y, dx, dy, c, w = 2, op = 1) => arrow(X(x), Y(y), X(x + dx), Y(y + dy), c, op, w);
  // trace a field line from (x, y) along +E (dir = 1) or −E (dir = −1) until stop() says so
  const trace = (E, x, y, dir, stop, h = 0.03, max = 500) => {
    let d = `M${X(x).toFixed(1)} ${Y(y).toFixed(1)}`, mid = null;
    for (let i = 0; i < max; i++) {
      const e = E(x, y), m = Math.hypot(e[0], e[1]); if (!(m > 0)) break;
      const k1 = [dir * e[0] / m, dir * e[1] / m], e2 = E(x + h * k1[0] / 2, y + h * k1[1] / 2), m2 = Math.hypot(e2[0], e2[1]) || 1;
      x += h * dir * e2[0] / m2; y += h * dir * e2[1] / m2; d += `L${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
      if (i === 40) mid = [x, y, dir * e2[0] / m2, dir * e2[1] / m2];
      if (stop(x, y) || Math.abs(x) > 3.2 || Math.abs(y) > 2.2) break;
    }
    return { d, mid };
  };
  const pathOf = (tr, c, w = 1.4) => `<path d="${tr.d}" fill="none" stroke="${c}" stroke-width="${w}"/>` + (tr.mid ? arrow(X(tr.mid[0]) - 6 * tr.mid[2], Y(tr.mid[1]) + 6 * tr.mid[3], X(tr.mid[0]) + 4 * tr.mid[2], Y(tr.mid[1]) - 4 * tr.mid[3], c, 1, w) : '');
  // field of point charges in the plane: list of [q (C), x, y]
  const Epts = Q => (x, y) => { let ex = 0, ey = 0; Q.forEach(([q, a, b]) => { const dx = x - a, dy = y - b, r = Math.max(Math.hypot(dx, dy), 0.03); ex += K * q * dx / r ** 3; ey += K * q * dy / r ** 3; }); return [ex, ey]; };
  const flat = (el, ui, cols) => { layout(el, ui, cols); ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400'; };

  /* ---------- 2.5.1 A conductor reaching equilibrium ---------- */
  const CF = { slab: 'Metal slab in an outside field (Fig. 2.42)', sphere: 'Metal sphere in an outside field', charged: 'Charge put inside a metal ball moves to its surface' };
  window.mountCondField = function (el, preset = {}) {
    const ui = shell(el, 'Try it: why E = 0 inside a conductor',
      'Slide "charges moved" from 0 to 100 %. The outside field E₀ pushes free charges in the metal until they pile up on the surface. Their own field E₁ points the other way and grows until it cancels E₀ completely inside. Then the metal is an equipotential and the field just outside meets the surface at right angles. In the last view, charge put inside a ball spreads out to the surface, which lowers its energy.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'slab', options: Object.entries(CF) },
       { key: 'E0', label: 'Outside field E₀ (V/m), or charge Q (nC)', min: 1, max: 10, step: 0.5, value: 5 },
       { key: 'f', label: 'Charges moved so far (%)', min: 0, max: 100, step: 1, value: preset.f ?? 100 }]);
    flat(el, ui, 2);
    const paint = () => {
      const m = ui.p.m, f = ui.p.f / 100, E0 = ui.p.E0 * 100; let g = '', ro;
      if (m === 'slab') {
        g += `<rect x="${X(-1)}" y="${Y(1.4)}" width="${2 * S2}" height="${2.8 * S2}" fill="${METAL}" stroke="${METAL_E}" stroke-width="1.5" rx="6"/>`;
        for (let i = 0; i < 9; i++) { const y = -1.2 + i * 0.3; g += sign(-0.88, y, -1, f) + sign(0.88, y, 1, f); }
        for (let j = 0; j < 5; j++) { const y = -1.6 + 0.8 * j + 0.4 * 0; [-2.7, -1.9, 1.3, 2.1].forEach(x => { g += arr2(x, y - 0.0, 0.55, 0, C.gold, 2); }); if (1 - f > 0.01) [-0.6, 0.05].forEach(x => { g += arr2(x, y, 0.55 * (1 - f), 0, C.gold, 2); }); }
        if (f > 0.01) g += arr2(0.45, 1.25, -0.55 * f, 0, C.sky, 2.4) + txt(X(0.2), Y(1.25) - 10, 'E₁', C.sky, 13);
        g += txt(X(-2.4), Y(1.85), 'E₀', C.gold, 14) + txt(X(0), Y(-1.7), 'metal', '#cbd5e1', 13);
        ro = [['E inside = E₀ − E₁', sn((1 - f) * E0) + ' V/m'], ['Induced field E₁ (opposite to E₀)', sn(f * E0) + ' V/m'], ['Surface charge σ = ε₀E₁', sn(EPS0 * f * E0) + ' C/m²'], ['Field outside', 'E₀, unchanged'], ['Equilibrium?', f >= 1 ? 'yes: E = 0 inside, V constant' : 'not yet: charges still flowing']];
      } else if (m === 'sphere') {
        const R = 1, Ef = (x, y) => { const r = Math.hypot(x, y); if (r < R) return [(1 - f) * E0, 0]; const c = x / r, s = y / r, k = f * E0 * R ** 3 / r ** 3; return [E0 + k * (3 * c * c - 1), k * 3 * c * s]; };
        for (let i = 0; i < 13; i++) { const y0 = -1.8 + i * 0.3; g += pathOf(trace(Ef, -3.1, y0, 1, (x, y) => f > 0.98 && Math.hypot(x, y) < R), 'rgba(253,230,138,.7)'); }
        if (f > 0.98) for (let i = 0; i < 13; i++) { const y0 = -1.8 + i * 0.3; if (Math.abs(y0) < 0.999) { g += pathOf(trace(Ef, 3.1, y0, -1, (x, y) => Math.hypot(x, y) < R), 'rgba(253,230,138,.7)'); } }
        g += circ(0, 0, R, METAL, METAL_E);
        for (let i = 0; i < 24; i++) { const th = i * 15 * RAD, c = Math.cos(th); if (Math.abs(c) > 0.15) g += sign(0.86 * Math.cos(th), 0.86 * Math.sin(th), c, f * Math.min(1, 0.3 + Math.abs(c)), 10 + 6 * Math.abs(c)); }
        if (1 - f > 0.01) for (let j = -1; j <= 1; j++) g += arr2(-0.3, 0.5 * j, 0.6 * (1 - f), 0, C.gold, 2);
        g += txt(X(-2.6), Y(1.9) + 4, 'E₀ →', C.gold, 14);
        ro = [['E inside', sn((1 - f) * E0) + ' V/m'], ['Largest σ (at the poles) = 3ε₀E₀ × fraction', sn(3 * EPS0 * E0 * f) + ' C/m²'], ['Field lines at the surface', f >= 1 ? 'perpendicular to it' : 'still slanted'], ['Is the sphere an equipotential?', f >= 1 ? 'yes' : 'no'], ['Far away', 'the field is E₀ again']];
      } else {
        const R = 1.3, Q = ui.p.E0 * 1e-9;
        g += circ(0, 0, R, METAL, METAL_E);
        for (let i = 0; i < 60; i++) { const r0 = R * 0.88 * Math.sqrt((i + 0.5) / 60), an = i * 137.508 * RAD, r1 = (1 - f) * r0 + f * R * 0.9; g += sign(r1 * Math.cos(an), r1 * Math.sin(an), 1, 0.9, 12); }
        const W = K * Q * Q / R * (0.6 - 0.1 * f);
        ro = [['Where is the charge?', f >= 1 ? 'all on the surface' : 'still moving outwards'], ['E inside', f >= 1 ? '0' : 'not zero yet'], ['Energy spread through the volume', sn(0.6 * K * Q * Q / R) + ' J (3kQ²/5R)'], ['Energy on the surface', sn(0.5 * K * Q * Q / R) + ' J (kQ²/2R)'], ['Energy now (rough)', sn(W) + ' J']];
      }
      ui.svg.innerHTML = SCS(g);
      RO(ui, ro);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 2.5.2 Induced charges and a cavity (Example 2.10) ---------- */
  const CV = { charge: 'Charge q in a cavity of a neutral metal ball (Ex. 2.10)', ground: 'Same, with the ball grounded', empty: 'Empty cavity, charge outside (a Faraday cage)' };
  window.mountCavity = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a charge hidden in a cavity',
      'A neutral metal ball (grey) has an off-centre cavity. Move the charge q around inside the cavity: the induced −q on the cavity wall (blue) crowds near q, but the +q left on the outside (red) stays perfectly uniform, so the field outside never changes. The metal hides everything except the amount of charge. Ground the ball and the outside field vanishes. Put the charge outside instead: the empty cavity stays field free.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'charge', options: Object.entries(CV) },
       { key: 'sx', label: 'Charge position x (in the cavity)', min: -0.4, max: 0.4, step: 0.02, value: 0.25 },
       { key: 'sy', label: 'Charge position y', min: -0.4, max: 0.4, step: 0.02, value: 0.15 }]);
    flat(el, ui, 2);
    const R = 1.6, cx = -0.45, cr = 0.65, q = 1e-9;
    const paint = () => {
      const m = ui.p.m; let g = circ(0, 0, R, METAL, METAL_E, 2) + circ(cx, 0, cr, '#070b1a', METAL_E, 1.5);
      let s = [ui.p.sx, ui.p.sy]; const sm = Math.hypot(...s); if (sm > 0.45) s = s.map(v => v * 0.45 / sm);
      const ro = [];
      if (m !== 'empty') {
        const P = [cx + s[0], s[1]], d = Math.hypot(...s), Qc = [[q, P[0], P[1]]];
        if (d > 0.01) Qc.push([-q * cr / d, cx + s[0] * cr * cr / (d * d), s[1] * cr * cr / (d * d)]);
        const Ein = Epts(Qc);
        for (let i = 0; i < 16; i++) { const a = i * 22.5 * RAD; g += pathOf(trace(Ein, P[0] + 0.05 * Math.cos(a), P[1] + 0.05 * Math.sin(a), 1, (x, y) => Math.hypot(x - cx, y) > cr, 0.015), 'rgba(253,230,138,.8)', 1.3); }
        // σ on the cavity wall from E just inside it
        for (let i = 0; i < 28; i++) { const a = i * (360 / 28) * RAD, n = [Math.cos(a), Math.sin(a)], e = Ein(cx + 0.97 * cr * n[0], 0.97 * cr * n[1]), sg = -(e[0] * n[0] + e[1] * n[1]); const base = K * q / (cr * cr); g += sign(cx + 0.9 * cr * n[0], 0.9 * cr * n[1], -1, Math.min(1, 0.15 + 0.6 * Math.abs(sg) / base), Math.min(18, 8 + 6 * Math.abs(sg) / base)); }
        if (m === 'charge') {
          for (let i = 0; i < 24; i++) { const a = i * 15 * RAD; g += sign(1.47 * Math.cos(a), 1.47 * Math.sin(a), 1, 0.85, 12); }
          const Eout = Epts([[q, 0, 0]]);
          for (let i = 0; i < 16; i++) { const a = (i + 0.5) * 22.5 * RAD; g += pathOf(trace(Eout, R * Math.cos(a), R * Math.sin(a), 1, () => false), 'rgba(253,230,138,.6)', 1.3); }
        }
        g += dot(X(P[0]), Y(P[1]), '#f87171', 7) + txt(X(P[0]), Y(P[1]) - 12, 'q', '#fca5a5', 13);
        ro.push(['Charge on the cavity wall', '−q (always)'], ['Charge on the outer surface', m === 'charge' ? '+q, spread uniformly' : '0 (drained to earth)'], ['Field outside at r = 2.5 m', m === 'charge' ? sn(K * q / 6.25) + ' V/m, radial (= kq/r²)' : '0'], ['Field in the metal', '0'], ['Does moving q change the outside?', 'no']);
      } else {
        const D = 2.6, Qs = [[q, D, 0], [-q * R / D, R * R / D, 0], [q * R / D, 0, 0]], Eo = Epts(Qs);
        for (let i = 0; i < 18; i++) { const a = i * 20 * RAD; g += pathOf(trace(Eo, D + 0.05 * Math.cos(a), 0.05 * Math.sin(a), 1, (x, y) => Math.hypot(x, y) < R, 0.02), 'rgba(253,230,138,.7)', 1.3); }
        for (let i = 0; i < 28; i++) { const a = i * (360 / 28) * RAD, n = [Math.cos(a), Math.sin(a)], e = Eo(1.03 * R * n[0], 1.03 * R * n[1]), sg = e[0] * n[0] + e[1] * n[1], base = K * q / (D * D); if (Math.abs(sg) > 0.05 * base) g += sign(0.92 * R * n[0], 0.92 * R * n[1], sg, Math.min(1, 0.2 + 0.4 * Math.abs(sg) / base), Math.min(18, 8 + 3 * Math.abs(sg) / base)); }
        g += dot(X(D), Y(0), '#f87171', 7) + txt(X(D), Y(0) - 12, 'q', '#fca5a5', 13) + txt(X(cx), Y(0) + 4, 'E = 0', '#9aa4c7', 13);
        ro.push(['Field in the cavity', '0 (no field lines can live there)'], ['Charge on the cavity wall', '0'], ['Charge on the outer surface', '− near q, + far side; total 0'], ['Field in the metal', '0'], ['Everyday example', 'a car in a thunderstorm; a Faraday cage']);
      }
      g += txt(X(0.75), Y(-1.2), 'metal', '#cbd5e1', 13);
      ui.svg.innerHTML = SCS(g);
      RO(ui, ro);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 2.5.3 The force on a surface charge ---------- */
  const PR = { patch: 'A small patch: E_patch + E_other (Fig. 2.50)', sphere: 'Outward pressure on a charged sphere', hemi: 'The two hemispheres push apart (Prob. 2.42)' };
  window.mountPressure = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the outward pull on a charged conductor',
      'Just outside a conductor E = σ/ε₀; inside E = 0. Which field pushes on the surface charge? Split the field into the part made by a tiny patch itself (±σ/2ε₀, pointing away on both sides) and the part made by everything else (E_other, smooth across the patch). The patch cannot push itself, so the force per area is σE_other = σ²/2ε₀, the average of the fields above and below. It always pulls outwards, whatever the sign of σ. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'patch', options: Object.entries(PR) },
       { key: 's', label: 'σ (μC/m²)', min: -30, max: 30, step: 1, value: 15 },
       { key: 'R', label: 'Sphere radius R (m)', min: 0.05, max: 0.5, step: 0.01, value: 0.2 }], 3, -30, 20);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, sg = ui.p.s * 1e-6, R = ui.p.R, f = sg * sg / (2 * EPS0), Pj = makeProj(V, 85); let g = '';
      if (m === 'patch') {
        const L = 1.6; g += poly([[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]].map(p => Pj(...p)), METAL, METAL_E);
        g += poly([[-L, -L, 0], [L, -L, 0], [L, -L, -0.5], [-L, -L, -0.5]].map(p => Pj(...p)), 'rgba(148,163,184,.12)', METAL_E);
        const pa = 0.35; g += poly([[-pa, -pa, 0.005], [pa, -pa, 0.005], [pa, pa, 0.005], [-pa, pa, 0.005]].map(p => Pj(...p)), sg >= 0 ? 'rgba(248,113,113,.45)' : 'rgba(56,189,248,.45)', '#e8ecff');
        const u = Math.sign(sg) || 1, h = 0.55;
        g += vec(Pj, [-1.2, -0.6, 0.08], [0, 0, u * h], C.sky, 'E_patch', 2.4) + vec(Pj, [-1.2, -0.6, -0.08], [0, 0, -u * h], C.sky, '', 2.4);
        g += vec(Pj, [-0.2, 1.3, 0.08], [0, 0, u * h], GREEN, 'E_other', 2.4) + vec(Pj, [-0.2, 1.3, -0.08], [0, 0, u * h], GREEN, '', 2.4);
        g += vec(Pj, [1.2, -0.7, 0.08], [0, 0, u * 2 * h], C.gold, 'E above = σ/ε₀', 3) + lab(Pj, [1.2, -0.7, -0.35], 'E below = 0', C.gold, 12);
        g += vec(Pj, [0, 0, 0.02], [0, 0, 0.8], ROSE, 'f', 3.4);
        g += legend([[C.sky, 'Field of the patch (±σ/2ε₀)', 'arrow'], [GREEN, 'Field of everything else', 'arrow'], [C.gold, 'Total field', 'arrow'], [ROSE, 'Force on the patch (outward)', 'arrow']], 8, 8, 230);
      } else {
        const r = 1.1, gap = m === 'hemi' ? 0.25 + 0.1 * Math.sin(t * 2) : 0;
        if (m === 'sphere') g += glassSphere(Pj, r, 85, 'prs');
        else for (const sgn of [1, -1]) { for (let k = 0; k <= 4; k++) { const th = k * 22.5 * RAD; g += crv(Pj, u => [r * Math.sin(th) * Math.cos(u * 2 * Math.PI), r * Math.sin(th) * Math.sin(u * 2 * Math.PI), sgn * (r * Math.cos(th) + gap)], 60, METAL_E, 1.2); } for (let k = 0; k < 8; k++) { const ph = k * 45 * RAD; g += crv(Pj, u => [r * Math.sin(u * Math.PI / 2) * Math.cos(ph), r * Math.sin(u * Math.PI / 2) * Math.sin(ph), sgn * (r * Math.cos(u * Math.PI / 2) + gap)], 30, METAL_E, 1); } }
        fib(40).forEach(d => { const o = add(mul(d, r), [0, 0, Math.sign(d[2]) * gap]); g += vec(Pj, o, mul(d, 0.12 + 0.35 * Math.min(1, f / 20)), ROSE, '', 1.8); });
        if (m === 'hemi') g += vec(Pj, [0, 0, r + gap], [0, 0, 0.7], C.gold, 'F', 3.4) + vec(Pj, [0, 0, -r - gap], [0, 0, -0.7], C.gold, 'F', 3.4);
        g += legend([[ROSE, 'Outward pressure σ²/2ε₀', 'arrow']].concat(m === 'hemi' ? [[C.gold, 'Net force on each half', 'arrow']] : []), 8, 8, 220);
      }
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const Q = 4 * Math.PI * R * R * sg;
      RO(ui, [['E just outside, σ/ε₀', sn(sg / EPS0) + ' V/m'], ['E_other = average field', sn(sg / (2 * EPS0)) + ' V/m'], ['Pressure f = σ²/2ε₀', sn(f) + ' N/m² (Pa)'], [m === 'patch' ? 'Same as ε₀E²/2' : `Charge on the sphere, Q = 4πR²σ`, m === 'patch' ? sn(EPS0 * (sg / EPS0) ** 2 / 2) + ' Pa' : sn(Q) + ' C'], ['Force between hemispheres πR²σ²/2ε₀', sn(Math.PI * R * R * f) + ' N']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    loop(el, dt => { t += dt; paint(); }, { active: () => ui.p.m === 'hemi' });
  };

  /* ---------- 2.5.4 Capacitors ---------- */
  const CP = { plates: 'Parallel plates (Example 2.11)', spheres: 'Concentric spheres (Example 2.12)', coax: 'Coaxial cylinders (Prob. 2.43)' };
  window.mountCapBuild = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: capacitance from geometry',
      'Put +Q on one conductor and −Q on the other. The field between them, and so the potential difference V, is proportional to Q; their ratio C = Q/V depends only on the shapes and sizes. Change the sizes and the voltage and read C, Q and the stored energy ½CV², which equals the field energy (ε₀/2)∫E² dτ. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Capacitor', value: preset.m || 'plates', options: Object.entries(CP) },
       { key: 'a', label: 'Plate side (cm), or inner radius a (cm)', min: 1, max: 20, step: 0.5, value: 10 },
       { key: 'b', label: 'Gap d (mm), or outer radius b (cm)', min: 0.5, max: 30, step: 0.5, value: 5 },
       { key: 'V', label: 'Voltage V (V)', min: 1, max: 500, step: 1, value: 100 }], 3, -30, 22);
    const paint = () => {
      const m = ui.p.m, Vv = ui.p.V, Pj = makeProj(V, 80); let g = '', Cc, Eat, note;
      if (m === 'plates') {
        const A = (ui.p.a / 100) ** 2, d = ui.p.b / 1000; Cc = EPS0 * A / d; Eat = Vv / d;
        const L = 0.6 + ui.p.a / 20 * 1.2, h = 0.15 + ui.p.b / 30 * 1.4;
        const pl = (z, c) => poly([[-L, -L, z], [L, -L, z], [L, L, z], [-L, L, z]].map(p => Pj(...p)), c, METAL_E);
        g += pl(-h, 'rgba(56,189,248,.25)');
        for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) g += vec(Pj, [i * L / 2.6, j * L / 2.6, h - 0.04], [0, 0, -2 * h + 0.12], 'rgba(253,230,138,.8)', '', 1.6);
        g += pl(h, 'rgba(248,113,113,.25)');
        for (let i = -2; i <= 2; i++) { g += lab(Pj, [i * L / 2.6, L * 0.8, h], '+', '#fca5a5', 14) + lab(Pj, [i * L / 2.6, L * 0.8, -h], '−', '#7dd3fc', 16); }
        note = ['C = ε₀A/d', `A = ${sn(A)} m², d = ${sn(d)} m`];
      } else if (m === 'spheres') {
        const a = ui.p.a / 100, b = Math.max(ui.p.b, ui.p.a + 0.5) / 100; Cc = 4 * Math.PI * EPS0 * a * b / (b - a); Eat = Cc * Vv / (4 * Math.PI * EPS0 * ((a + b) / 2) ** 2);
        const ra = 0.25 + 0.9 * a / 0.3, rb = 0.4 + 1.2 * b / 0.305;
        g += glassSphere(Pj, rb, 80, 'cb1') + glassSphere(Pj, ra, 80, 'cb2');
        fib(26).forEach(dd => { g += vec(Pj, mul(dd, ra * 1.05), mul(dd, (rb - ra) * 0.8), 'rgba(253,230,138,.8)', '', 1.5); });
        g += lab(Pj, [0, 0, ra * 0.3], '+Q', '#fca5a5', 13) + lab(Pj, [0, 0, rb + 0.15], '−Q', '#7dd3fc', 13);
        note = ['C = 4πε₀ab/(b − a)', `a = ${sn(a)} m, b = ${sn(b)} m`];
      } else {
        const a = ui.p.a / 100, b = Math.max(ui.p.b, ui.p.a + 0.5) / 100; Cc = 2 * Math.PI * EPS0 / Math.log(b / a); Eat = Vv / (((a + b) / 2) * Math.log(b / a));
        const ra = 0.2 + 0.6 * a / 0.2, rb = Math.max(ra + 0.15, 0.4 + 1.0 * b / 0.3), H = 1.5;
        for (const [r, c] of [[rb, 'rgba(56,189,248,.6)'], [ra, 'rgba(248,113,113,.75)']]) { g += crv(Pj, u => [r * Math.cos(u * 2 * Math.PI), r * Math.sin(u * 2 * Math.PI), H], 60, c, 1.6) + crv(Pj, u => [r * Math.cos(u * 2 * Math.PI), r * Math.sin(u * 2 * Math.PI), -H], 60, c, 1.6); for (let k = 0; k < 8; k++) { const ph = k * 45 * RAD; g += seg(Pj, [r * Math.cos(ph), r * Math.sin(ph), -H], [r * Math.cos(ph), r * Math.sin(ph), H], c, 1); } }
        for (let k = 0; k < 8; k++) for (const z of [-0.8, 0, 0.8]) { const ph = (k * 45 + 22.5) * RAD, dd = [Math.cos(ph), Math.sin(ph), 0]; g += vec(Pj, add(mul(dd, ra * 1.05), [0, 0, z]), mul(dd, (rb - ra) * 0.8), 'rgba(253,230,138,.8)', '', 1.5); }
        note = ['C per metre = 2πε₀/ln(b/a)', `a = ${sn(a)} m, b = ${sn(b)} m (C given per metre)`];
      }
      g += legend([[C.gold, 'E between the conductors', 'arrow']], 8, 8, 200) + txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const Q = Cc * Vv;
      RO(ui, [[note[0], sn(Cc) + (m === 'coax' ? ' F/m' : ' F')], ['Q = CV', sn(Q) + (m === 'coax' ? ' C/m' : ' C')], [m === 'plates' ? 'E between = V/d' : 'E halfway between', sn(Eat) + ' V/m'], ['Energy ½CV²', sn(0.5 * Cc * Vv * Vv) + (m === 'coax' ? ' J/m' : ' J')], ['Sizes', note[1]]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { condfield: window.mountCondField, cavity: window.mountCavity, pressure: window.mountPressure, capbuild: window.mountCapBuild });
}
