// Modern Physics Module 4 (Krane, 3rd edition, 6.1 to 6.8): atoms, Rutherford scattering, line spectra, Bohr model, Franck-Hertz, correspondence.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, glassSphere, poly, crv, seg, ROSE, GREEN } = window.Sims11Kit;
  const { sn } = window.Sims12Kit;
  const { SB, RO, setup, DIM, INK, VIO, hint, box, rect, graph, second, player } = window.NanoKit;
  const { rng, gauss, ticks, mn, FAINT } = window.ModernKit;
  const GOLD = C.gold, SKY = C.sky, PI = Math.PI, HC = 1239.842, RY = 13.605693, RINF = 1.0973731568e7, KE = 1.43996; // KE = e²/4πε₀ in eV nm or MeV fm
  // Z, mass number, density g/cm³, molar mass
  const EL = { au: ['Gold', 79, 197, 19.3, 197], ag: ['Silver', 47, 108, 10.5, 107.9], cu: ['Copper', 29, 64, 8.96, 63.5], al: ['Aluminium', 13, 27, 2.70, 27.0] };
  const elOpt = Object.entries(EL).map(([k, v]) => [k, `${v[0]} (Z = ${v[1]})`]), PJ = { a: ['Alpha particle', 2], p: ['Proton', 1] }, pjOpt = Object.entries(PJ).map(([k, v]) => [k, v[0]]);
  const Rn = A => 1.2 * Math.cbrt(A), dens = e => 6.02214e23 * EL[e][3] / EL[e][4] * 1e6;
  const deg = v => f2(v / RAD, 1) + '°', yl = (G, L, fmt = mn) => L.map(v => txt(G.px(0) * 0 + G.x0 - 6, G.py(v) + 4, fmt(v), DIM, 11, 'end')).join('');
  const gr = (x, ...a) => Object.assign(graph(x, ...a), { x0: x });
  const hue = l => l < 380 ? '#a78bfa' : l > 750 ? '#f87171' : (() => { const T = [[380, 270], [440, 245], [490, 190], [510, 140], [560, 85], [580, 55], [600, 38], [645, 5], [750, 0]]; let i = 0; while (l > T[i + 1][0]) i++; const [a, p] = T[i], [b, q] = T[i + 1]; return `hsl(${(p + (q - p) * (l - a) / (b - a)).toFixed(0)},95%,${l > 700 || l < 410 ? 42 : 55}%)`; })();
  const lamU = l => l < 0.1 ? f2(l * 1000, 1) + ' pm' : l < 10 ? f2(l, 2) + ' nm' : l < 10000 ? f2(l, 1) + ' nm' : l < 1e6 ? f2(l / 1000, 1) + ' μm' : l < 1e9 ? f2(l / 1e6, 2) + ' mm' : sn(l * 1e-9) + ' m';
  const region = l => l < 10 ? 'X-rays' : l < 380 ? 'ultraviolet' : l <= 750 ? 'visible' : l < 1e6 ? 'infrared' : 'radio waves';

  /* ---------- 1. How big is an atom? ---------- */
  const SOL = { fe: ['Iron', 7.87, 55.85], al: ['Aluminium', 2.70, 26.98], cu: ['Copper', 8.96, 63.55], ag: ['Silver', 10.5, 107.9], au: ['Gold', 19.3, 197.0], na: ['Sodium', 0.97, 22.99], pb: ['Lead', 11.34, 207.2] };
  window.mountAtomPack = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: find the size of an atom from a lump of metal',
      'Weigh one mole, divide by the density to get its volume, and share that volume among 6.02 × 10²³ atoms. If the atoms are balls that touch, the cube root of one share is the diameter. Try heavy and light metals: the answer is always 0.2 to 0.4 nm. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Element', value: preset.m || 'fe', options: Object.entries(SOL).map(([k, v]) => [k, v[0]]) }, { key: 'N', label: 'Atoms along an edge of the picture', min: 2, max: 7, step: 1, value: 5 }], 1, -30, 22);
    const paint = () => {
      const [nm, rho, M] = SOL[ui.p.m], N = ui.p.N, v = M / rho / 6.02214e23, d = Math.cbrt(v) * 1e7, Pj = makeProj(V, 62), a = 0.62 * d / 0.228, k = Math.min(1, 3.3 / (N * a)), P = []; let g = `<defs><radialGradient id="apk" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0c4a6e"/></radialGradient></defs>`;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let l = 0; l < N; l++) if ([i, j, l].some(q => q === 0 || q === N - 1)) P.push(Pj(...[i, j, l].map(q => (q - (N - 1) / 2) * a * k)));
      P.sort((p, q) => q[2] - p[2]).forEach(p => { g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(31 * a * k).toFixed(1)}" fill="url(#apk)"/>`; });
      g += txt(300, 385, `edge of this cube: ${f2(N * d, 2)} nm`, GOLD, 14) + hint(); ui.svg.innerHTML = SB(g);
      RO(ui, [['Volume of one mole', f2(M / rho, 2) + ' cm³'], ['Volume of one atom', sn(v) + ' cm³'], ['Diameter of the atom', f2(d, 3) + ' nm'], ['Atoms across a 0.05 mm hair', sn(5e4 / d)], ['Green light (500 nm) covers', f2(500 / d, 0) + ' atoms']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2. The Thomson atom ---------- */
  const TM = { atom: 'One alpha particle through one atom (3D)', walk: 'Many small pushes: a random walk' };
  window.mountThomson = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: scattering by a Thomson atom',
      'Blue dots are electrons in a ball of positive charge. An alpha particle that passes through is pushed only about 0.01°, so the bend is drawn 2000 times too large. Random walk: in a foil the pushes come from about 10⁴ atoms, up or down by chance. The total grows only as √N, about 1°. To pass 90° nearly all pushes would have to go one way.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'atom', options: Object.entries(TM) }, { type: 'select', key: 'e', label: 'Foil', value: 'au', options: elOpt }, { key: 'b', label: 'Impact parameter b ÷ R', min: 0, max: 1, step: 0.02, value: 0.5 }, { key: 'K', label: 'Alpha energy K (MeV)', min: 1, max: 10, step: 0.5, value: 3 }, { key: 'lg', label: 'Atoms in the foil: 10 to the power', min: 1, max: 4, step: 0.1, value: 4 }], 3, -20, 20);
    second(el);
    const paint = () => {
      const { m, e, b, K, lg } = ui.p, Z = EL[e][1], R = { au: 0.179, ag: 0.175, cu: 0.157, al: 0.182 }[e], q = KE * 2 * Z / (R * K * 1e6), th = q * b * Math.sqrt(1 - b * b), av = q / 4; let g = '';
      if (m === 'atom') {
        const Pj = makeProj(V, 62), r = rng(4), S = 1.75, P = []; g += glassSphere(Pj, S, 62, 'thsp'); for (let i = 0; i < Z; i++) { const c = 2 * r() - 1, f = 2 * PI * r(), u = S * 0.95 * Math.cbrt(r()), s = Math.sqrt(1 - c * c); P.push(Pj(u * s * Math.cos(f), u * s * Math.sin(f), u * c)); }
        P.sort((x, y) => y[2] - x[2]).forEach(p => { g += dot(p[0], p[1], SKY, 3.4); });
        const y = b * S, x1 = Math.sqrt(Math.max(0, S * S - y * y)), a = Math.min(1.2, th * 2000), n = 24, L = []; for (let i = 0; i <= n; i++) L.push([-x1 + 2 * x1 * i / n, 0, y + (i / n) ** 2 * x1 * Math.tan(a)]); const E = L[n], D = Math.max(0.3, 3.4 - x1); L.push([E[0] + D * Math.cos(a), 0, E[2] + D * Math.sin(a)]); L.unshift([-3.9, 0, y]);
        const pt = L.map(p => Pj(...p)); g += `<polyline points="${pt.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${GOLD}" stroke-width="3.2"/>`; const u = pt[pt.length - 2], w = pt[pt.length - 1]; g += arrow(u[0], u[1], w[0], w[1], GOLD, 1, 3.2) + seg(Pj, [-3.9, 0, y], [3.6, 0, y], FAINT, 1.3, DASH) + seg(Pj, [-3.9, 0, 0], [3.6, 0, 0], FAINT, 1, DASH) + seg(Pj, [-3, 0, 0], [-3, 0, y], ROSE, 2) + txt(Pj(-3, 0, y / 2)[0] - 8, Pj(-3, 0, y / 2)[1] + 4, 'b', ROSE, 15, 'end') + txt(pt[0][0] + 4, pt[0][1] - 10, 'alpha', GOLD, 13, 'start') + hint();
        RO(ui, [['Radius R of the atom', f2(R, 3) + ' nm'], ['Bend at this b', f2(th / RAD, 4) + '°'], ['Book estimate of the average', f2(av / RAD, 3) + '°'], ['Observed, 1 in 10⁴', 'more than 90°'], ['Drawn', '2000 × too large']]);
      } else {
        const N = Math.round(10 ** lg), t = av / RAD, W = 3.2 * Math.sqrt(N) * t, G = gr(60, 50, 510, 270, 0, N, -W, W); for (let k = 0; k < 14; k++) { const r = rng(k + 7), p = []; let s = 0; const st = Math.max(1, Math.floor(N / 250)); for (let i = 0; i <= N; i++) { if (i % st === 0) p.push(G.px(i).toFixed(1) + ',' + G.py(Math.max(-W, Math.min(W, s))).toFixed(1)); s += r() < 0.5 ? t : -t; } g += `<polyline points="${p.join(' ')}" fill="none" stroke="${k ? 'rgba(56,189,248,.45)' : GOLD}" stroke-width="${k ? 1.3 : 2.4}"/>`; }
        g += G.path(x => t * Math.sqrt(x), VIO, 2.4, 0, N, DASH) + G.path(x => -t * Math.sqrt(x), VIO, 2.4, 0, N, DASH) + ln(60, G.py(0), 570, G.py(0), FAINT, 1) + G.frame('atoms passed →', 'total angle (degrees)') + ticks(G, 320, [0, N / 2, N], v => f2(v, 0)) + yl(G, [-W / 1.6, 0, W / 1.6], v => mn(f2(v, 2))) + txt(562, 70, 'violet: ± √N θₐᵥ', VIO, 13, 'end');
        const need = 90 / t; RO(ui, [['One push θₐᵥ', f2(t, 3) + '°'], ['Pushes N', N], ['Likely total √N θₐᵥ', f2(Math.sqrt(N) * t, 2) + '°'], ['Pushes needed for 90°', sn(need)], ['Chance, all one way', '1 in 10^(' + Math.round(need * 0.30103) + ')']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 3. Rutherford scattering orbits ---------- */
  const orb = (b, d) => { b = Math.max(b, 0.02); const c = d / 2 / b / b, B = Math.hypot(1 / b, c), f0 = Math.atan2(1 / b, c), rm = 1 / (B - c); return { th: 2 * Math.atan(d / 2 / b), rm, at: (r, s) => { const f = f0 + s * Math.acos(Math.max(-1, Math.min(1, (1 / r + c) / B))); return [-r * Math.cos(f), r * Math.sin(f)]; } }; };
  // the flight past the nucleus against time. a = d/2 and e fix the hyperbola: r = a(e cosh F + 1), t = (a/v)(e sinh F + F), v is the speed far away.
  // at(u): place after the part u of the time between r = Rm on the way in (u = 0) and r = Rm on the way out (u = 1); s is that time times v, in fm
  const flight = (b, d, Rm) => { const a = d / 2, e = Math.hypot(1, Math.max(b, 0.02) / a), o = orb(b, d), F1 = Math.acosh(Math.max(1, (Rm / a - 1) / e)), T = a * (e * Math.sinh(F1) + F1); return { s: 2 * T, rm: a * (1 + e), at: u => { const w = Math.abs(2 * u - 1) * T / a; let lo = 0, hi = F1, F = F1 * Math.abs(2 * u - 1); for (let i = 0; i < 40; i++) { const g = e * Math.sinh(F) + F - w; if (g > 0) hi = F; else lo = F; let n = F - g / (e * Math.cosh(F) + 1); if (!(n >= lo && n <= hi)) n = (lo + hi) / 2; if (Math.abs(n - F) < 1e-13) break; F = n; } const r = a * (e * Math.cosh(F) + 1), p = b === 0 ? [-r, 0] : o.at(r, u < 0.5 ? -1 : 1); return { r, p, v: Math.sqrt(Math.max(0, 1 - d / r)) }; } }; };
  const track = (b, d, Rm, n = 70) => { const o = orb(b, d), P = []; for (let i = -n; i <= n; i++) { const w = i / n, r = o.rm + (Rm - o.rm) * w * w; P.push(o.at(r, Math.sign(w) || 1)); } return P; };
  const RB = { fan: 'Many impact parameters', ring: 'One ring of particles (3D cone)' };
  window.mountRuthOrbit = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: aim at the nucleus',
      'Each particle follows a hyperbola. The impact parameter b says how far off the centre it is aimed. A small b gives a large angle. In the 3D view all particles aimed at a ring of radius b leave along a cone of angle θ. The gold ball is the nucleus, drawn to scale. Lengths are in femtometres: the atom itself would be more than 500 times wider than the picture. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'fan', options: Object.entries(RB) }, { type: 'select', key: 'e', label: 'Target', value: preset.e || 'au', options: elOpt }, { type: 'select', key: 'p', label: 'Projectile', value: 'a', options: pjOpt }, { key: 'b', label: 'Impact parameter b (fm)', min: 0, max: 80, step: 0.5, value: preset.b ?? 14 }, { key: 'K', label: 'Kinetic energy K (MeV)', min: 2, max: 20, step: 0.5, value: 8 }], 2, -14, 24);
    second(el); second(el);
    const paint = () => {
      const { m, e, p, b, K } = ui.p, Z = EL[e][1], d = KE * PJ[p][1] * Z / K, o = orb(b, d), R = Rn(EL[e][2]), sc = m === 'ring' ? 0.0165 : 0.02, Pj = makeProj(V, 62); let g = '';
      const draw = (bb, a, c, w) => { const P = track(bb, d, 175).map(([x, y]) => Pj(x * sc, y * sc * Math.sin(a), y * sc * Math.cos(a))); g += `<polyline points="${P.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`; const u = P[P.length - 6], v = P[P.length - 1]; g += arrow(u[0], u[1], v[0], v[1], c, 1, w); };
      const n = Pj(0, 0, 0); g += seg(Pj, [-3.5, 0, 0], [3.5, 0, 0], FAINT, 1, DASH);
      if (m === 'fan') { for (const q of [5, 10, 20, 30, 40, 50, 60, 75]) for (const a of [0, PI]) draw(q, a, 'rgba(167,139,250,.38)', 1.3); draw(b, 0, SKY, 3); }
      else { for (let i = 0; i < 14; i++) draw(b, 2 * PI * i / 14, 'rgba(56,189,248,.75)', 1.8); g += crv(Pj, u => [-3.4, b * sc * Math.cos(2 * PI * u), b * sc * Math.sin(2 * PI * u)], 60, ROSE, 2.4); const L = 175 * sc, c = Math.cos(o.th), s = Math.sin(o.th); g += crv(Pj, u => [L * c, L * s * Math.cos(2 * PI * u), L * s * Math.sin(2 * PI * u)], 80, GOLD, 2.2); }
      g += dot(n[0], n[1], GOLD, Math.max(4, R * sc * 62)); const q = Pj(-3.45, 0, b * sc / 2); g += seg(Pj, [-3.4, 0, 0], [-3.4, 0, b * sc], ROSE, 2.6) + txt(q[0] - 8, q[1] + 5, 'b', ROSE, 15, 'end') + txt(300, 388, `width of the picture: about ${m === 'ring' ? 590 : 480} fm`, DIM, 12) + hint(); ui.svg.innerHTML = SB(g);
      RO(ui, [['Scattering angle θ', b === 0 ? '180°' : deg(o.th)], ['b = (d/2) cot(θ/2)', f2(b, 1) + ' fm'], ['d = zZe²/4πε₀K', f2(d, 1) + ' fm'], ['Closest distance rₘᵢₙ', f2(b === 0 ? d : o.rm, 1) + ' fm'], ['Nuclear radius', f2(R, 1) + ' fm' + ((b === 0 ? d : o.rm) < R ? ': it is touched' : '')]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 4. Testing the formula ---------- */
  const GMD = [[150, 33.1], [135, 43.0], [120, 51.9], [105, 69.5], [75, 211], [60, 477], [45, 1435], [37.5, 3300], [30, 7800], [22.5, 27300], [15, 132000]];
  const TT = { th: 'Angle θ, with the counts of 1913', t: 'Foil thickness t', Z: 'Nuclear charge Z', K: 'Kinetic energy K' };
  window.mountRuthTest = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: the four tests of Geiger and Marsden',
      'Choose what to vary. The curve is Rutherford’s formula and the gold dot is your setting. Under “Angle” the pink dots are the counts of Geiger and Marsden for gold (1913). From 150° to 15° the count grows about 4000 times, and the formula follows. The scale goes in powers of ten. For the other three tests the curve shows the shape the formula predicts.',
      [{ type: 'select', key: 'm', label: 'Vary', value: preset.m || 'th', options: Object.entries(TT) }, { type: 'select', key: 'e', label: 'Foil', value: 'au', options: elOpt }, { key: 'th', label: 'Angle θ (°)', min: 10, max: 170, step: 1, value: 60 }, { key: 't', label: 'Thickness t (μm)', min: 0.2, max: 5, step: 0.1, value: 2 }, { key: 'K', label: 'Energy K (MeV)', min: 2, max: 10, step: 0.1, value: 8 }], 3, 0, 0);
    second(el);
    const paint = () => {
      const { m, e, th, t, K } = ui.p, Z = EL[e][1], n = dens(e), N = (Z, n, t, K, th, r = 0.1) => n * t * 1e-6 / 4 / r / r * (2 * Z / 2 / K * KE * 1e-15) ** 2 / Math.sin(th * RAD / 2) ** 4, now = N(Z, n, t, K, th), G0 = [70, 50, 500, 280]; let g = '';
      if (m === 'th') { const G = gr(...G0, 0, 180, 1, 7), s = 29.5; g += G.path(x => Math.log10(s / Math.sin(x * RAD / 2) ** 4), VIO, 2.8, 8, 180) + G.frame('scattering angle θ (°) →', 'counts in a fixed time') + ticks(G, 330, [0, 30, 60, 90, 120, 150, 180]) + yl(G, [1, 2, 3, 4, 5, 6, 7], v => '10' + '¹²³⁴⁵⁶⁷'[v - 1]) + GMD.map(([a, c]) => dot(G.px(a), G.py(Math.log10(c)), ROSE, 5)).join('') + dot(G.px(th), G.py(Math.log10(s / Math.sin(th * RAD / 2) ** 4)), GOLD, 8) + legend([[VIO, '1/sin⁴(θ/2)', 'line'], [ROSE, 'Counts, gold foil', 'dot']], 380, 60, 165); }
      else { const [x, a, b, lab, tk] = m === 't' ? [t, 0, 5, 'thickness t (μm) →', [0, 1, 2, 3, 4, 5]] : m === 'Z' ? [Z * Z, 0, 6500, 'Z² →', [0, 2000, 4000, 6000]] : [K, 2, 10, 'kinetic energy K (MeV) →', [2, 4, 6, 8, 10]], F = u => m === 't' ? N(Z, n, u, K, th) : m === 'Z' ? N(Math.sqrt(u), 6e28, t, K, th) : N(Z, n, t, u, th), top = Math.max(F(a || 1e-6), F(b)), G = gr(...G0, a, b, 0, 1.08);
        g += G.path(u => F(u) / top, VIO, 2.8) + G.frame(lab, 'number (largest = 1)') + ticks(G, 330, tk) + yl(G, [0, 0.5, 1]) + dot(G.px(x), G.py(F(x) / top), GOLD, 8); if (m === 'Z') Object.values(EL).forEach(v => { const u = v[1] ** 2; g += ln(G.px(u), 330, G.px(u), G.py(F(u) / top), FAINT, 1.2, DASH) + txt(G.px(u), G.py(F(u) / top) - 14, v[0], INK, 12, u > 5000 ? 'end' : 'middle'); }); g += txt(330, 28, { t: 'N ∝ t: a straight line', Z: 'N ∝ Z² (same number of atoms in each foil)', K: 'N ∝ 1/K²' }[m], GOLD, 14); }
      ui.svg.innerHTML = SB(g);
      RO(ui, [['Nuclei per m³, n', sn(n)], ['1/sin⁴(θ/2)', f2(1 / Math.sin(th * RAD / 2) ** 4, 1)], ['N(θ) at 10 cm', sn(now * 1e-4) + ' per cm²'], ['Hits on 1 cm² if 10⁶ alphas per s arrive', f2(now * 1e-4 * 6e7, 1) + ' per min'], ['Compared with 90°', f2(0.25 / Math.sin(th * RAD / 2) ** 4, 2) + ' ×']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 5. Closest approach ---------- */
  window.mountClosest = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: how close does it come?',
      'Press Play. As the projectile comes nearer, kinetic energy (blue) turns into potential energy (pink). Their sum stays the same. For a head-on shot (b = 0) all of it is changed at the distance d, and the particle turns back. With b > 0 it stays farther away and always keeps some speed. Raise K for a light nucleus until the gold ball is touched: there the formula fails.',
      [{ type: 'select', key: 'e', label: 'Target', value: preset.e || 'au', options: elOpt }, { type: 'select', key: 'p', label: 'Projectile', value: 'a', options: pjOpt }, { key: 'K', label: 'Kinetic energy K (MeV)', min: 2, max: 40, step: 0.5, value: 8 }, { key: 'b', label: 'Impact parameter b (fm)', min: 0, max: 40, step: 0.5, value: preset.b ?? 0 }, { key: 't', label: 'Time (0 = closest)', min: -1, max: 1, step: 0.005, value: 0 }], 3, 0, 0);
    second(el);
    const paint = () => {
      const { e, p, K, b, t } = ui.p, Z = EL[e][1], R = Rn(EL[e][2]), d = KE * PJ[p][1] * Z / K, o = orb(b, d), rm = b === 0 ? d : o.rm, W = 110, sc = 1.35, X = x => 150 + sc * x, Y = y => 215 - sc * y, r = flight(b, d, W).at((t + 1) / 2).r, U = K * d / r; let g = '';
      const P = track(b, d, 150); g += `<clipPath id="clo"><rect x="4" y="24" width="300" height="350"/></clipPath><g clip-path="url(#clo)">` + `<polyline points="${P.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="none" stroke="rgba(56,189,248,.55)" stroke-width="2.2"/>` + `<circle cx="${X(0)}" cy="${Y(0)}" r="${sc * rm}" fill="none" stroke="${GOLD}" stroke-dasharray="5 4"/>` + dot(X(0), Y(0), GOLD, Math.max(3, sc * R)); const q = b === 0 ? [-r, 0] : o.at(r, Math.sign(t) || 1); g += ln(X(0), Y(0), X(q[0]), Y(q[1]), FAINT, 1.4) + dot(X(q[0]), Y(q[1]), SKY, 7) + '</g>' + txt(150, 388, `dashed circle: r_min = ${f2(rm, 1)} fm`, GOLD, 13);
      const G = gr(345, 50, 230, 240, 0, W, 0, 1.25); g += G.path(x => Math.min(1.25, d / Math.max(x, 0.1)), ROSE, 2.6) + ln(345, G.py(1), 575, G.py(1), INK, 1.6) + txt(572, G.py(1) - 7, 'total energy E = K', INK, 12, 'end') + G.frame('distance r (fm) →', 'energy ÷ K') + ticks(G, 290, [0, 25, 50, 75, 100]) + rect(345, 50, G.px(Math.min(W, R)) - 345, 240, 'rgba(253,230,138,.2)') + dot(G.px(r), G.py(Math.min(1.25, U / K)), ROSE, 7) + ln(G.px(r), G.py(U / K), G.px(r), G.py(1), SKY, 4) + ln(G.px(r), G.py(0), G.px(r), G.py(U / K), ROSE, 2, DASH);
      const wK = 230 * (1 - U / K); g += txt(345, 348, 'K', SKY, 12, 'start') + txt(575, 348, 'U', ROSE, 12, 'end') + rect(345, 354, wK, 18, SKY) + rect(345 + wK, 354, 230 - wK, 18, ROSE); ui.svg.innerHTML = SB(g);
      RO(ui, [['Head-on distance d', f2(d, 1) + ' fm'], ['rₘᵢₙ for this b', f2(rm, 1) + ' fm'], ['U now', f2(U, 2) + ' MeV'], ['Kinetic energy now', f2(K - U, 2) + ' MeV'], ['Nuclear radius', f2(R, 1) + ' fm: ' + (rm < R ? 'touched, formula fails' : 'not reached')]]);
    };
    player(el, ui, 't', 5, paint); ui.onChange(paint); paint();
  };

  /* ---------- 6. Line spectra ---------- */
  // wavelength (nm), strength, absorbed by the cold gas?
  const LN = { H: ['Hydrogen', [[656.3, 1, 0], [486.1, 0.7, 0], [434.0, 0.5, 0], [410.2, 0.4, 0], [397.0, 0.3, 0], [121.6, 1, 1], [102.6, 0.7, 1], [97.3, 0.5, 1], [95.0, 0.4, 1], [93.8, 0.35, 1]]], Na: ['Sodium', [[589.0, 1, 1], [589.6, 0.9, 1], [568.8, 0.3, 0], [498.3, 0.25, 0], [330.2, 0.5, 1], [285.3, 0.4, 1]]], Hg: ['Mercury', [[579.1, 0.7, 0], [577.0, 0.7, 0], [546.1, 1, 0], [435.8, 0.9, 0], [404.7, 0.6, 0], [365.0, 0.8, 0], [313.0, 0.5, 0], [253.7, 1, 1], [185.0, 0.7, 1]]], He: ['Helium', [[706.5, 0.4, 0], [667.8, 0.6, 0], [587.6, 1, 0], [501.6, 0.6, 0], [492.2, 0.4, 0], [471.3, 0.35, 0], [447.1, 0.7, 0], [388.9, 0.7, 0], [58.4, 1, 1], [53.7, 0.6, 1]]], Ne: ['Neon', [[703.2, 0.6, 0], [692.9, 0.6, 0], [671.7, 0.5, 0], [659.9, 0.5, 0], [640.2, 1, 0], [633.4, 0.7, 0], [614.3, 0.8, 0], [585.2, 0.8, 0], [540.1, 0.4, 0], [74.4, 0.8, 1], [73.6, 1, 1]]] };
  const LM = { em: 'Emission: light from the glowing gas', ab: 'Absorption: white light through cold gas', co: 'Continuous: a glowing solid' };
  window.mountLineSpec = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: line spectra',
      'Compare the emission and the absorption spectrum of the same gas, first in the visible range and then in the ultraviolet. Many lines that the gas gives out are not taken in by the cold gas. Hydrogen is the clearest case: no visible line is absorbed, only the ultraviolet ones. Unit 24 explains why.',
      [{ type: 'select', key: 'm', label: 'Spectrum', value: preset.m || 'em', options: Object.entries(LM) }, { type: 'select', key: 'e', label: 'Gas', value: preset.e || 'H', options: Object.entries(LN).map(([k, v]) => [k, v[0]]) }, { type: 'select', key: 'r', label: 'Range', value: preset.r || 'v', options: [['v', 'Visible: 380 to 750 nm'], ['u', 'Ultraviolet: 50 to 400 nm']] }], 1, 0, 0);
    second(el); second(el);
    const paint = () => {
      const { m, e, r } = ui.p, [a, b] = r === 'v' ? [380, 750] : [50, 400], X = l => 30 + 540 * (l - a) / (b - a), L = LN[e][1].filter(l => l[0] >= a && l[0] <= b), on = m === 'co' ? [] : m === 'ab' ? L.filter(l => l[2]) : L, uv = r === 'u'; let g = '';
      const src = m === 'co' ? 'hot solid' : m === 'ab' ? 'white light' : 'glowing gas'; g += rect(30, 70, 70, 60, m === 'em' ? 'rgba(167,139,250,.35)' : 'rgba(255,255,255,.75)', INK) + txt(65, 56, src, INK, 12); if (m === 'ab') g += rect(150, 70, 70, 60, 'rgba(56,189,248,.18)', SKY) + txt(185, 56, 'cold ' + LN[e][0].toLowerCase(), SKY, 12);
      g += ln(100, 100, m === 'ab' ? 150 : 290, 100, '#fff', 3) + (m === 'ab' ? ln(220, 100, 290, 100, '#fff', 3) : '') + rect(262, 62, 6, 30, '#94a3b8') + rect(262, 108, 6, 30, '#94a3b8') + txt(265, 54, 'slit', DIM, 11) + poly([[290, 130], [330, 60], [370, 130]], 'rgba(186,230,253,.25)', '#bae6fd', 1.6) + txt(330, 150, 'prism', DIM, 12);
      for (let i = 0; i < 9; i++) g += ln(348, 98, 470, 66 + i * 9, `hsla(${i * 32},90%,60%,.75)`, 1.6); g += ln(472, 50, 472, 152, INK, 3) + txt(482, 104, 'film', DIM, 12, 'start');
      const bg = m === 'em' ? '#04070f' : null; if (bg) g += rect(30, 205, 540, 90, bg, FAINT); else for (let i = 0; i < 180; i++) { const l = a + (b - a) * (i + 0.5) / 180; g += rect(30 + 3 * i, 205, 3.4, 90, l < 380 ? `rgba(167,139,250,${uv ? 0.55 : 0.3})` : hue(l)); }
      on.forEach(([l, s]) => { g += rect(X(l) - 1.6, 205, 3.2, 90, m === 'ab' ? '#02040a' : l < 380 ? `rgba(196,181,253,${0.45 + 0.55 * s})` : hue(l), 'none'); }); let last = -99, up = 0; on.slice().sort((p, q) => p[0] - q[0]).forEach(([l]) => { const x = X(l); up = x - last < 40 ? (up + 1) % 4 : 0; last = x; g += txt(x, 198 - 13 * up, f2(l, 1), INK, 10.5); });
      for (let l = Math.ceil(a / 50) * 50; l <= b; l += 50) g += ln(X(l), 295, X(l), 302, INK, 1) + txt(X(l), 318, l, DIM, 11); g += txt(570, 342, 'wavelength (nm)', DIM, 12, 'end') + txt(300, 372, m === 'co' ? 'every wavelength is present' : m === 'ab' ? (on.length ? 'dark lines where the gas has taken light away' : 'no dark line in this range') : (on.length ? 'only separate bright lines' : 'no line in this range'), GOLD, 14); ui.svg.innerHTML = SB(g);
      RO(ui, [['Gas', m === 'co' ? 'not used' : LN[e][0]], ['Emission lines in this range', L.length], ['Absorbed by the cold gas', L.filter(l => l[2]).length], ['Strongest line', L.length ? f2(L.slice().sort((p, q) => q[1] - p[1])[0][0], 1) + ' nm' : '—'], ['Use', 'the lines name the element']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 7. Hydrogen series and the Ritz principle ---------- */
  const SER = ['', 'Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund'], SCOL = ['', VIO, SKY, ROSE, GOLD, GREEN], lamH = (n0, n) => 1e9 / RINF * n0 * n0 * n * n / (n * n - n0 * n0);
  window.mountHSeries = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: the hydrogen series',
      'Series: every row is one series. Its lines crowd together towards the series limit (dashed). One formula, λ = (limit) × n²/(n² − n₀²), gives them all. Ritz: the bars are frequencies. Two lines placed end to end have exactly the length of a third line.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'rows', options: [['rows', 'The five series'], ['ritz', 'Ritz combination principle']] }, { key: 'n0', label: 'Series n₀ (or lowest level)', min: 1, max: 5, step: 1, value: preset.n0 || 2 }, { key: 'k', label: 'Line in the series (1st, 2nd …)', min: 1, max: 12, step: 1, value: 1 }, { key: 'j', label: 'Ritz: second step', min: 1, max: 5, step: 1, value: 1 }], 3, 0, 0);
    const paint = () => {
      const { m, n0, k, j } = ui.p, n = n0 + k, l = lamH(n0, n), lim = 1e9 / RINF * n0 * n0; let g = '';
      if (m === 'rows') {
        const X = v => 90 + 480 * (Math.log10(v) - 1.9) / 2.1; g += rect(X(380), 40, X(750) - X(380), 290, 'rgba(52,211,153,.10)') + txt((X(380) + X(750)) / 2, 32, 'visible', GREEN, 12);
        for (let s = 1; s <= 5; s++) { const y = 40 + (s - 1) * 58; g += rect(90, y + 8, 480, 42, 'rgba(4,7,15,.8)', s === n0 ? GOLD : FAINT) + txt(82, y + 34, SER[s], s === n0 ? GOLD : INK, 13, 'end'); for (let q = s + 1; q < s + 30; q++) { const v = lamH(s, q); g += ln(X(v), y + 9, X(v), y + 49, v >= 380 && v <= 750 ? hue(v) : SCOL[s], q - s < 8 ? 2 : 1); } const L = X(1e9 / RINF * s * s); g += ln(L, y + 4, L, y + 54, INK, 1.4, 'stroke-dasharray="3 3"'); }
        const x = X(l), y = 40 + (n0 - 1) * 58; g += ln(x, y + 2, x, y + 56, '#fff', 3.4) + poly([[x, y + 8], [x - 6, y - 3], [x + 6, y - 3]], GOLD); [100, 200, 500, 1000, 2000, 5000].forEach(v => { g += ln(X(v), 330, X(v), 337, INK, 1) + txt(X(v), 352, v, DIM, 11); }); g += txt(570, 374, 'wavelength (nm), equal steps = equal factors', DIM, 12, 'end');
        RO(ui, [['Series', SER[n0] + ', n₀ = ' + n0], ['Line', `n = ${n} → ${n0}`], ['Wavelength', lamU(l)], ['Series limit', lamU(lim)], ['Region', region(l)]]);
      } else {
        const n2 = n + j, F = (a, b) => 3289.84 * (1 / a / a - 1 / b / b), a = F(n0, n), b = F(n, n2), c = F(n0, n2), S = 440 / c, bar = (x, y, w, col, t) => rect(x, y, w, 40, col, '#fff') + (w > 150 ? txt(x + w / 2, y + 25, t, '#070b1a', 13) : '');
        g += txt(300, 50, `levels ${n0}, ${n} and ${n2}`, INK, 16) + bar(80, 95, a * S, SKY, `${n} → ${n0}: ${f2(a, 1)} THz`) + bar(80 + a * S, 95, b * S, GREEN, `${n2} → ${n}: ${f2(b, 1)} THz`) + bar(80, 165, c * S, GOLD, `${n2} → ${n0}: ${f2(c, 1)} THz`) + ln(80 + c * S, 85, 80 + c * S, 215, INK, 1.4, DASH);
        g += txt(80, 250, `${n} → ${n0}   ${f2(a, 1)} THz`, SKY, 14, 'start') + txt(80, 275, `${n2} → ${n}   ${f2(b, 1)} THz`, GREEN, 14, 'start') + txt(80, 300, `sum       ${f2(a + b, 1)} THz`, INK, 14, 'start') + txt(80, 325, `${n2} → ${n0}   ${f2(c, 1)} THz`, GOLD, 14, 'start') + txt(80, 82, 'bar length = frequency', DIM, 12, 'start');
        RO(ui, [[`λ of ${n} → ${n0}`, lamU(lamH(n0, n))], [`λ of ${n2} → ${n}`, lamU(lamH(n, n2))], [`λ of ${n2} → ${n0}`, lamU(lamH(n0, n2))], ['Frequencies', 'add'], ['Wavelengths', 'do not add']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 8. Which radii are allowed? ---------- */
  window.mountBohrFree = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: which orbits does Bohr allow?',
      'Coulomb’s law alone allows a circular orbit of any radius, like a satellite. Slide r and read the angular momentum. Bohr’s rule L = nħ picks out only r = a₀, 4a₀, 9a₀, 16a₀ … (green). On the right: kinetic energy, potential energy and total energy at each radius. E is always half of U, and K = −E.',
      [{ type: 'select', key: 'Z', label: 'Atom', value: String(preset.Z || 1), options: [['1', 'Hydrogen (Z = 1)'], ['2', 'He⁺ (Z = 2)'], ['3', 'Li²⁺ (Z = 3)']] }, { key: 'r', label: 'Radius r ÷ a₀', min: 0.5, max: 18, step: 0.05, value: preset.r || 6 }], 1, 0, 0);
    const paint = () => {
      const { r } = ui.p, Z = +ui.p.Z, U = -2 * RY * Z / r, E = U / 2, L = Math.sqrt(Z * r), n = Math.round(L), rn = n * n / Z, ok = n >= 1 && Math.abs(r - rn) <= 0.026, cx = 150, cy = 200, sc = 7.6; let g = '';
      for (let k = 1; k * k / Z <= 18.2; k++) g += `<circle cx="${cx}" cy="${cy}" r="${(sc * k * k / Z).toFixed(1)}" fill="none" stroke="rgba(52,211,153,.65)" stroke-width="1.5"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="${(sc * r).toFixed(1)}" fill="none" stroke="${ok ? GREEN : ROSE}" stroke-width="3" ${ok ? '' : DASH}/>` + dot(cx, cy, C.pos, 5); const a = 0.7, x = cx + sc * r * Math.cos(a), y = cy - sc * r * Math.sin(a), D = sc * r > 34 ? 26 : 12; g += arrow(x, y, x - D * Math.cos(a), y + D * Math.sin(a), GOLD, 1, 2.6) + arrow(x, y, x - 34 * Math.sin(a), y - 34 * Math.cos(a), SKY, 1, 2.6) + dot(x, y, SKY, 7) + txt(cx, 384, ok ? `n = ${n}: allowed, no radiation` : 'not a Bohr orbit', ok ? GREEN : ROSE, 14);
      const t = 30 * Z * Z, G = gr(360, 50, 215, 290, 0, 18, -t, t / 2), cl = v => Math.max(-t, Math.min(t / 2, v)); for (let k = 1; k * k / Z <= 18; k++) g += ln(G.px(k * k / Z), 50, G.px(k * k / Z), 340, 'rgba(52,211,153,.45)', 1.2, DASH); g += ln(360, G.py(0), 575, G.py(0), INK, 1) + G.path(u => cl(RY * Z / Math.max(u, 0.05)), SKY, 2.4) + G.path(u => cl(-2 * RY * Z / Math.max(u, 0.05)), ROSE, 2.4) + G.path(u => cl(-RY * Z / Math.max(u, 0.05)), GOLD, 2.8) + dot(G.px(r), G.py(cl(-U / 2)), SKY, 5) + dot(G.px(r), G.py(cl(U)), ROSE, 5) + dot(G.px(r), G.py(cl(E)), GOLD, 6) + G.frame('r ÷ a₀ →', 'energy (eV)') + ticks(G, 340, [0, 4, 9, 16]) + yl(G, [-t, -t / 2, 0, t / 2], v => mn(f2(v, 0))) + legend([[SKY, 'Kinetic K', 'line'], [ROSE, 'Potential U', 'line'], [GOLD, 'Total E', 'line']], 462, 262, 112); ui.svg.innerHTML = SB(g);
      RO(ui, [['Radius', f2(r * 0.0529177, 3) + ' nm'], ['Angular momentum L', f2(L, 2) + ' ħ'], ['Speed', sn(2.18769e6 * Math.sqrt(Z / r)) + ' m/s'], ['K and U', f2(-E, 2) + ' and ' + mn(f2(U, 2)) + ' eV'], ['Total energy E', mn(f2(E, 2)) + ' eV']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 9. Levels, emission, absorption, ions ---------- */
  const HL = { em: 'Emission: the electron falls', ab: 'Absorption: a photon hits an atom in n = 1' };
  window.mountHLevels = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: energy levels and photons',
      'Emission: choose the upper and the lower level and read the photon. Arrows that end on the same level make one series. Absorption: a cold atom sits in n = 1. Slide the photon energy. Only an exact match with a higher level is absorbed, or any energy above 13.6 eV (times Z²), which frees the electron. For ions with one electron all energies are Z² times larger.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'em', options: Object.entries(HL) }, { key: 'a', label: 'Upper level n₁', min: 2, max: 8, step: 1, value: preset.a || 3 }, { key: 'b', label: 'Lower level n₂', min: 1, max: 7, step: 1, value: preset.b || 2 }, { key: 'Z', label: 'Nuclear charge Z', min: 1, max: 4, step: 1, value: preset.Z || 1 }, { key: 'E', label: 'Photon energy ÷ Z² (eV)', min: 1, max: 18, step: 0.01, value: 10.2 }], 4, 0, 0);
    const paint = () => {
      const { m, a, b, Z } = ui.p, S = Z * Z, En = n => -RY * S / n / n, Y = e => 70 + 285 * (-e / RY / S), x0 = 70, x1 = 400; let g = '', ro; const base = e => Y(e);
      g += rect(x0, 26, x1 - x0, 44, 'rgba(148,163,184,.18)') + txt(x1 + 8, 52, 'free electron, E > 0', DIM, 12, 'start') + ln(x0, 70, x1, 70, INK, 1.4, DASH);
      for (let n = 1; n <= 8; n++) { const y = base(En(n)), on = m === 'em' && (n === a || n === b); g += ln(x0, y, x1, y, on ? GOLD : 'rgba(232,236,255,.55)', on ? 3 : 1.5); if (n <= 4 || (n === a && m === 'em')) g += txt(x0 - 8, y + (n > 4 ? -2 : 5), n > 4 ? '' : 'n = ' + n, on ? GOLD : INK, 12, 'end') + (n <= 3 ? txt(x1 + 8, y + 5, mn(f2(En(n), 2)) + ' eV', on ? GOLD : DIM, 12, 'start') : ''); }
      if (m === 'em') {
        if (a > b) { let i = 0; for (let n = b + 1; n <= 8; n++) { const x = x0 + 30 + 38 * i++; g += arrow(x, Y(En(n)), x, Y(En(b)) - 1, n === a ? VIO : 'rgba(167,139,250,.35)', 1, n === a ? 4 : 1.5); } const E = En(a) - En(b), l = HC / E; g += box(420, 170, 170, 96) + txt(505, 192, 'photon given out', DIM, 12) + txt(505, 218, f2(E, 2) + ' eV', VIO, 18) + txt(505, 243, lamU(l), l >= 380 && l <= 750 ? hue(l) : INK, 16) + txt(505, 259, region(l), DIM, 11); ro = [['Jump', `${a} → ${b}`], ['Energy', f2(E, 3) + ' eV'], ['Wavelength', lamU(l)], ['Series', Z > 1 ? 'ends on n = ' + b : SER[b] || 'n₂ = ' + b], ['Region', region(l)]]; }
        else { g += txt(235, 210, 'choose n₁ larger than n₂', ROSE, 16); ro = [['Jump', 'none'], ['Rule', 'n₁ > n₂ for emission']]; }
      } else {
        const e = ui.p.E * S; let hit = 0; for (let n = 2; n <= 8; n++) if (Math.abs(ui.p.E - RY * (1 - 1 / n / n)) < 0.0101) hit = n; const ion = ui.p.E >= RY, y = ion ? Math.max(30, 70 - (ui.p.E - RY) * 9) : Y(En(1) + e), c = hit || ion ? GREEN : ROSE;
        g += arrow(190, Y(En(1)), 190, y, c, 1, 4) + ln(150, y, 230, y, c, 2.4, hit ? '' : DASH) + dot(190, Y(En(1)), SKY, 7) + txt(245, y - 8, ion ? 'electron set free' : hit ? `absorbed: n = 1 → ${hit}` : 'no level here: photon passes', c, 14, 'start'); ro = [['Photon', f2(e, 2) + ' eV, ' + lamU(HC / e)], ['Result', ion ? 'atom is ionized' : hit ? 'atom excited to n = ' + hit : 'not absorbed'], ['Energy left for the electron', ion ? f2(e - RY * S, 2) + ' eV' : '—'], ['Exact energies (÷ Z²)', '10.20, 12.09, 12.75 … eV'], ['Ionization energy', f2(RY * S, 1) + ' eV']];
      }
      ui.svg.innerHTML = SB(g); RO(ui, ro);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 10. Franck-Hertz ---------- */
  const FG = { hg: ['Mercury: 4.9 eV', 4.9], na: ['Sodium: 2.1 eV', 2.1], h: ['Atomic hydrogen: 10.2 eV', 10.2] };
  window.mountFHertz = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: the Franck–Hertz experiment',
      'Electrons leave the cathode C, gain energy up to the grid G, and must still have more than eV₀ to reach the plate P. The middle picture follows the energy of one electron. When it reaches the excitation energy of the atom, it gives all of it away (gold star) and starts again. If that happens just before the grid, it cannot reach P and the current falls.',
      [{ type: 'select', key: 'm', label: 'Gas in the tube', value: preset.m || 'hg', options: Object.entries(FG).map(([k, v]) => [k, v[0]]) }, { key: 'V', label: 'Accelerating voltage V', min: 0.5, max: 30, step: 0.1, value: preset.V || 11 }, { key: 'V0', label: 'Retarding voltage V₀', min: 0.3, max: 2, step: 0.1, value: 1.5 }], 2, 0, 0);
    const memo = {}; const curve = (E, V0) => { const k = E + '_' + V0; if (memo[k]) return memo[k]; const raw = v => v <= V0 ? 0 : v ** 1.15 * ((v % E) > V0 ? 1 : v < E ? 0 : 0.3), A = []; for (let i = 0; i <= 300; i++) { let s = 0, w = 0; for (let q = -8; q <= 8; q++) { const g = Math.exp(-(q * q) / 18); s += g * raw(Math.max(0, i / 10 + q * 0.1)); w += g; } A.push(s / w); } return (memo[k] = A); };
    const paint = () => {
      const { m, V, V0 } = ui.p, E = FG[m][1], A = curve(E, V0), top = Math.max(...A) * 1.08, n = Math.floor(V / E + 1e-9), left = V - n * E, X = f => 40 + 170 * f; let g = '';
      g += rect(22, 40, 240, 110, 'rgba(167,139,250,.10)', FAINT) + ln(40, 55, 40, 135, ROSE, 4) + ln(210, 50, 210, 140, INK, 3, 'stroke-dasharray="6 5"') + ln(246, 55, 246, 135, SKY, 4) + txt(40, 32, 'C', ROSE, 14) + txt(210, 32, 'G', INK, 14) + txt(246, 32, 'P', SKY, 14); { const r = rng(5); for (let i = 0; i < 34; i++) g += `<circle cx="${(48 + 155 * r()).toFixed(1)}" cy="${(50 + 90 * r()).toFixed(1)}" r="3.6" fill="rgba(148,163,184,.55)"/>`; }
      const star = (x, y) => txt(x, y + 5, '★', GOLD, 17); g += ln(40, 95, X(1), 95, SKY, 2.4); for (let k = 1; k <= n; k++) g += star(X(k * E / V), 95); const pass = left > V0; g += pass ? arrow(X(1), 95, 243, 95, SKY, 1, 2.4) : arrow(X(1), 95, 226, 95, ROSE, 1, 2.4) + txt(228, 116, '✕', ROSE, 14);
      const Q = gr(40, 195, 170, 130, 0, 1, 0, E * 1.15), pts = []; for (let i = 0; i <= 300; i++) { const u = V * i / 300; pts.push(Q.px(i / 300).toFixed(1) + ',' + Q.py(u - Math.min(n, Math.floor(u / E + 1e-9)) * E).toFixed(1)); } g += `<polyline points="${pts.join(' ')}" fill="none" stroke="${GOLD}" stroke-width="2.4"/>` + Q.frame('from C to G →', '') + txt(44, 186, 'energy of the electron (eV)', DIM, 12, 'start') + ln(40, Q.py(E), 210, Q.py(E), ROSE, 1.3, DASH) + txt(214, Q.py(E) + 4, f2(E, 1), ROSE, 12, 'start') + ln(40, Q.py(V0), 210, Q.py(V0), SKY, 1.3, DASH) + txt(214, Q.py(V0) + 4, 'eV₀', SKY, 12, 'start');
      const G = gr(320, 50, 258, 275, 0, 30, 0, top); g += G.path(v => A[Math.min(300, Math.round(v * 10))], VIO, 2.6, undefined, undefined, '', 300) + G.frame('accelerating voltage V →', '') + txt(320, 28, 'current', DIM, 12, 'start') + ticks(G, 325, [0, 10, 20, 30]); for (let k = 1; k * E <= 30; k++) if (E > 3 || k % 3 === 0) g += ln(G.px(k * E), 50, G.px(k * E), 325, 'rgba(251,113,133,.45)', 1.2, DASH) + txt(G.px(k * E), 44, f2(k * E, 1), ROSE, 10.5); g += dot(G.px(V), G.py(A[Math.round(V * 10)]), GOLD, 7); ui.svg.innerHTML = SB(g);
      RO(ui, [['Atoms excited by each electron', n], ['Energy left at the grid', f2(left, 1) + ' eV'], ['Reaches the plate?', pass ? 'yes' : 'no'], ['Distance between the drops', f2(E, 1) + ' V'], ['Light from the gas', f2(HC / E, 0) + ' nm']]);
    };
    player(el, ui, 'V', 9, paint); ui.onChange(paint); paint();
  };

  /* ---------- 11. Correspondence ---------- */
  window.mountCorresp = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: where quantum meets classical',
      'Classical physics: a circling charge radiates at the frequency of its rotation (blue). Bohr: the photon of the jump n → n − 1 has its own frequency (violet). For small n they disagree. Raise n and the two curves join. The orbits on the left crowd together, so the jumps begin to look like a smooth spiral.',
      [{ type: 'select', key: 'm', label: 'Graph', value: preset.m || 'f', options: [['f', 'Both frequencies'], ['r', 'Their ratio']] }, { key: 'lg', label: 'Orbit n: 10 to the power', min: 0.3, max: 4, step: 0.02, value: preset.lg ?? 0.48 }], 1, 0, 0);
    const paint = () => {
      const { m, lg } = ui.p, n = Math.max(2, Math.round(10 ** lg)), F = 6.579684e15, fo = k => F / k ** 3, fp = k => F / 2 * (2 * k - 1) / (k * k * (k - 1) ** 2), q = fp(n) / fo(n), cx = 140, cy = 200; let g = '';
      for (let k = n; k >= Math.max(1, n - 14); k--) { const r = 118 * (k / n) ** 2; g += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${k === n ? SKY : k === n - 1 ? GREEN : 'rgba(232,236,255,.3)'}" stroke-width="${k >= n - 1 ? 2.6 : 1.1}"/>`; } const r1 = 118, r2 = 118 * ((n - 1) / n) ** 2; g += dot(cx, cy, C.pos, 5) + (r1 - r2 > 8 ? arrow(cx + r1 * 0.707, cy - r1 * 0.707, cx + r2 * 0.707, cy - r2 * 0.707, VIO, 1, 3) : '') + dot(cx + r1 * 0.707, cy - r1 * 0.707, SKY, 6) + txt(cx, 50, `n = ${n}`, GOLD, 18) + txt(cx, 355, 'picture zoomed to fit orbit n', DIM, 12);
      const pw = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = v => String(v).split('').map(c => pw[c]).join(''); if (m === 'f') { const G = gr(330, 50, 245, 280, 0.3, 4, 3, 16); g += G.path(x => Math.log10(fo(10 ** x)), SKY, 3) + G.path(x => Math.log10(fp(10 ** x)), VIO, 2.2, undefined, undefined, 'stroke-dasharray="7 5"') + G.frame('n →', 'frequency (Hz)') + ticks(G, 330, [1, 2, 3, 4], v => '10' + sup(v)) + yl(G, [4, 7, 10, 13, 16], v => '10' + sup(v)) + dot(G.px(Math.log10(n)), G.py(Math.log10(fo(n))), SKY, 6) + dot(G.px(Math.log10(n)), G.py(Math.log10(fp(n))), VIO, 6) + legend([[SKY, 'Rotation (classical)', 'line'], [VIO, 'Photon (quantum)', 'line']], 412, 60, 164); }
      else { const G = gr(330, 50, 245, 280, 0.3, 4, 0.8, 3.1); g += G.path(x => fp(10 ** x) / fo(10 ** x), VIO, 2.8) + ln(330, G.py(1), 575, G.py(1), GREEN, 1.6, DASH) + G.frame('n →', 'photon ÷ rotation') + ticks(G, 330, [1, 2, 3, 4], v => '10' + sup(v)) + yl(G, [1, 2, 3]) + dot(G.px(Math.log10(n)), G.py(q), GOLD, 7); }
      ui.svg.innerHTML = SB(g); const rn = 0.0529177e-9 * n * n; RO(ui, [['Rotation frequency', sn(fo(n)) + ' Hz'], ['Photon frequency', sn(fp(n)) + ' Hz'], ['Photon ÷ rotation', f2(q, 4)], ['Difference', f2(100 * (q - 1), n > 100 ? 2 : 1) + ' %'], ['Radius of the orbit', rn < 1e-6 ? f2(rn * 1e9, 2) + ' nm' : rn < 1e-3 ? f2(rn * 1e6, 1) + ' μm' : f2(rn * 1e3, 1) + ' mm']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 12. Where the Bohr model fails ---------- */
  const NM = { h: ['Hydrogen', 1836.153, 1], d: ['Deuterium', 3670.483, 1], ps: ['Positronium (nucleus = positron)', 1, 1], mu: ['Muonic hydrogen (muon, 207 mₑ)', 1836.153, 206.768], im: ['Imaginary nucleus of 5 mₑ', 5, 1] };
  window.mountRedMass = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: repairs and failures of the Bohr model',
      'Moving nucleus: both bodies circle their centre of mass, so the electron mass must be replaced by the reduced mass m. For hydrogen the nucleus moves too little to be seen, but the wavelengths change by 0.05 %. This error can be repaired. Ring or cloud: Bohr’s flat ring with L = ħ against dots where the electron of a real hydrogen atom is found. This error cannot be repaired. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'cm', options: [['cm', 'The nucleus also moves'], ['cloud', 'Flat ring or round cloud?']] }, { type: 'select', key: 'e', label: 'System', value: preset.e || 'im', options: Object.entries(NM).map(([k, v]) => [k, v[0]]) }, { key: 't', label: 'Time (turns)', min: 0, max: 1, step: 0.01, value: 0.1 }, { key: 'n', label: 'Measurements in the cloud', min: 100, max: 1500, step: 100, value: 900 }], 2, -25, 28);
    second(el);
    const paint = () => {
      const { m, e, t, n } = ui.p, Pj = makeProj(V, 62), [nm, M, ml] = NM[e], mu = M * ml / (M + ml); let g = '';
      if (m === 'cm') {
        const S = 2.5, a = S * M / (M + ml), b = S * ml / (M + ml), f = 2 * PI * t, el3 = [a * Math.cos(f), a * Math.sin(f), 0], nu = [-b * Math.cos(f), -b * Math.sin(f), 0]; g += crv(Pj, u => [a * Math.cos(2 * PI * u), a * Math.sin(2 * PI * u), 0], 90, 'rgba(56,189,248,.7)', 2) + crv(Pj, u => [b * Math.cos(2 * PI * u), b * Math.sin(2 * PI * u), 0], 60, 'rgba(248,113,113,.8)', 2) + seg(Pj, el3, nu, FAINT, 1.4, DASH); const p = Pj(...el3), q = Pj(...nu), c = Pj(0, 0, 0); g += dot(q[0], q[1], C.pos, e === 'ps' ? 8 : 12) + dot(p[0], p[1], SKY, 8) + `<path d="M${c[0] - 6} ${c[1]}h12M${c[0]} ${c[1] - 6}v12" stroke="${GOLD}" stroke-width="2.4"/>` + legend([[SKY, e === 'mu' ? 'Muon' : 'Electron', 'dot'], [C.pos, e === 'ps' ? 'Positron' : 'Nucleus', 'dot'], [GOLD, 'Centre of mass (+)', 'line']], 8, 8, 160) + hint();
        const l = 1e9 / RINF * 7.2 / mu; RO(ui, [['Reduced mass m', f2(mu, mu > 10 ? 1 : 5) + ' mₑ'], ['Ground state energy', mn(f2(-RY * mu, mu > 10 ? 0 : 3)) + ' eV'], ['3 → 2 line', lamU(l) + (e === 'h' || e === 'd' ? ' (' + f2(l, 2) + ')' : '')], ['With a fixed nucleus', lamU(1e9 / RINF * 7.2 / ml)], ['Change of λ', '+' + f2(100 * (ml / mu - 1), mu > 0.99 && mu < 1 ? 3 : 1) + ' %']]);
      } else {
        const r = rng(9), P = []; for (let i = 0; i < n; i++) { const x = -Math.log(Math.max(1e-12, r() * r() * r())) / 2 * 0.85, c = 2 * r() - 1, f = 2 * PI * r(), s = Math.sqrt(1 - c * c); P.push([Pj(x * s * Math.cos(f), x * s * Math.sin(f), x * c)]); } g += P.map(([p]) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.9" fill="#c4b5fd" fill-opacity=".7"/>`).join('') + crv(Pj, u => [0.85 * Math.cos(2 * PI * u), 0.85 * Math.sin(2 * PI * u), 0], 80, GREEN, 3.4); const c = Pj(0, 0, 0); g += dot(c[0], c[1], C.pos, 5) + legend([[GREEN, 'Bohr orbit n = 1', 'line'], ['#c4b5fd', 'Electron found here', 'dot']], 8, 8, 165) + hint();
        RO(ui, [['L in the Bohr model', '1 ħ'], ['L from experiment', '0'], ['Bohr: Δz Δp_z', '0 × 0 = 0'], ['Needed: Δz Δp_z', 'at least ħ/2'], ['Energy E₁', '−13.6 eV in both']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    drag3D(ui, V, home, paint); player(el, ui, 't', 4, paint); ui.onChange(paint); paint();
  };

  window.ModernAtoms = { flight, EL, elOpt, PJ, pjOpt, Rn, dens, hue, lamU, region, SOL, orb, track, GMD, LN, SER, lamH, FG, NM, KE, RY, HC, RINF };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { atompack: window.mountAtomPack, thomson: window.mountThomson, ruthorbit: window.mountRuthOrbit, ruthtest: window.mountRuthTest, closest: window.mountClosest, linespec: window.mountLineSpec, hseries: window.mountHSeries, bohrfree: window.mountBohrFree, hlevels: window.mountHLevels, fhertz: window.mountFHertz, corresp: window.mountCorresp, redmass: window.mountRedMass });
}
