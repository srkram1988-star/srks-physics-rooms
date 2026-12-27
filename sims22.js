// Nanoscience Module 2, Unit 9 (Kulkarni 11.6.2 and 11.7 to 11.9): metal-organic frameworks, core-shell particles, metamaterials, lotus and gecko effects.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, poly, seg, ROSE, GREEN } = window.Sims11Kit;
  const { sn } = window.Sims12Kit;
  const { SB, RO, setup, DIM, INK, VIO, hint, box, rect, graph, second, player } = window.NanoKit;
  const { model } = window.CarbonKit, GOLD = C.gold, SKY = C.sky, PI = Math.PI;
  let gid = 0;

  /* ---------- 8. Metal-organic framework ---------- */
  // Zn₄O nodes joined by 1, 2 or 3 benzene rings: distance between nodes (nm) and mass of one Zn₄O(linker)₃ unit (g/mol)
  const LINK = { 1: ['One ring (MOF-5)', 1.29, 769.9], 2: ['Two rings', 1.71, 998.2], 3: ['Three rings', 2.15, 1226.5] };
  window.mountMofCube = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: build a metal–organic framework',
      'Violet balls are the metal nodes (zinc and oxygen). Grey rods with blue rings are the organic linkers. The rest is empty space where gas molecules (gold) can stay. Choose a longer linker: the frame keeps its shape, the holes grow and the density falls. All three frames are drawn to the same scale. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Linker', value: String(preset.m || 1), options: Object.entries(LINK).map(([k, v]) => [k, v[0]]) }, { key: 'g', label: 'Gas molecules in each hole', min: 0, max: 12, step: 1, value: 4 }], 1, -28, 20);
    const paint = () => {
      const [, L, M] = LINK[ui.p.m], rings = +ui.p.m, Pj = makeProj(V, 51), at = [], b = [], node = {}, k = [-1, 0, 1];
      for (const x of k) for (const y of k) for (const z of k) { node[[x, y, z]] = at.length; at.push([[x * L, y * L, z * L], VIO, 11]); }
      for (const x of k) for (const y of k) for (const z of k) for (let d = 0; d < 3; d++) { const q = [x, y, z]; if (q[d] === 1) continue; const e = q.slice(); e[d]++; b.push([node[q], node[e], '#94a3b8', 2.4]);
        for (let r = 0; r < rings; r++) { const c = [x * L, y * L, z * L]; c[d] += L / 2 + (r - (rings - 1) / 2) * 0.43; const u = d, v = (d + 1) % 3, s = at.length; for (let i = 0; i < 6; i++) { const p = c.slice(); p[u] += 0.14 * Math.cos(i * PI / 3); p[v] += 0.14 * Math.sin(i * PI / 3); at.push([p, SKY, 2.6]); b.push([s + i, s + (i + 1) % 6, SKY, 2]); } } }
      let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (const x of [-.5, .5]) for (const y of [-.5, .5]) for (const z of [-.5, .5]) for (let i = 0; i < 12; i++) { const p = [x, y, z].map(v => v * L + (rnd() - 0.5) * (L - 0.55)); if (i < ui.p.g) at.push([p, GOLD, 4.5]); }
      const rho = M * 1.66054e-3 / L ** 3; ui.svg.innerHTML = SB(model(Pj, at, b) + legend([[VIO, 'Metal node', 'dot'], [SKY, 'Organic linker', 'line'], [GOLD, 'Stored gas', 'dot']], 8, 8, 140) + hint());
      RO(ui, [['Node to node', f2(L) + ' nm'], ['Volume of one cube', f2(L ** 3) + ' nm³'], ['Density of the frame', f2(rho) + ' g/cm³'], ['Compare: water', '1.00 g/cm³'], ['Compare: zinc oxide', '5.6 g/cm³']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 9. Core-shell particles ---------- */
  // Quasi-static resonance of a gold shell (Drude, ε = 10.5 − (9.01 eV/E)²) on a core εc in a medium εm
  const shellRes = (x, ec, em = 1.77) => { const f = x ** 3, A = 2 - 2 * f, B = ec + 4 * em + 2 * f * ec + 2 * f * em, D = 2 * em * ec * (1 - f); // A ε² + B ε + D = 0
    const e = f > 1e-9 ? (-B - Math.sqrt(B * B - 4 * A * D)) / 2 / A : -2 * em; return 1239.84 / (9.01 / Math.sqrt(10.5 - e)); };
  const CS = { gold: 'Silica core, gold shell: colour', qd: 'CdSe core, ZnS shell: brighter light', bubble: 'Core removed: hollow particle' };
  window.mountCoreShell = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: core and shell',
      'The particle is cut open. Gold shell: the free electrons of the shell swing with the light, and a thin shell on a large core does this at a longer wavelength, so the thickness tunes the colour (simple model for particles much smaller than the wavelength, in water). CdSe with ZnS: the shell has the larger gap, so electron and hole stay in the core and give light. Hollow: dissolve the core and the shell stays.',
      [{ type: 'select', key: 'm', label: 'Particle', value: preset.m || 'gold', options: Object.entries(CS) }, { key: 'r', label: 'Core radius (nm)', min: 2, max: 60, step: 1, value: preset.r || 20 }, { key: 't', label: 'Shell thickness (nm)', min: 1, max: 20, step: 0.5, value: preset.t || 4 }], 2, 0, 0);
    const paint = () => {
      const { m, r, t } = ui.p, R = r + t, sc = 120 / R, x = r / R, c = 145, cy = 200, id = 'cs' + (++gid), S = m === 'gold' ? ['#fbbf24', '#7a4a06'] : m === 'qd' ? ['#a78bfa', '#3b2a78'] : ['#38bdf8', '#0b3a5c'], K = m === 'gold' ? ['#e2e8f0', '#64748b'] : ['#f87171', '#7f1d1d'];
      let g = `<defs><radialGradient id="${id}s" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${S[0]}"/><stop offset="1" stop-color="${S[1]}"/></radialGradient><radialGradient id="${id}c" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${K[0]}"/><stop offset="1" stop-color="${K[1]}"/></radialGradient></defs>`;
      g += `<circle cx="${c}" cy="${cy}" r="${R * sc}" fill="url(#${id}s)"/>`; const W = q => `M${c} ${cy}L${c + q} ${cy}A${q} ${q} 0 0 0 ${c} ${cy - q}Z`; g += `<path d="${W(R * sc)}" fill="${S[1]}" stroke="${S[0]}" stroke-width="1.5"/>` + (m === 'bubble' ? `<path d="${W(r * sc)}" fill="#070b1a" stroke="${S[0]}" stroke-width="1.5"/>` : `<path d="${W(r * sc)}" fill="url(#${id}c)" stroke="#070b1a"/>`);
      g += txt(c, 352, `r = ${r} nm,  t = ${t} nm`, GOLD, 14) + txt(c, 40, m === 'bubble' ? 'hollow inside' : 'cut open to show the core', DIM, 12); const f = 1 - x ** 3;
      if (m === 'gold') {
        const l = shellRes(x, 2.04), G = graph(345, 50, 235, 280, 0.2, 1, 500, 1100), vis = l < 780; for (let i = 0; i < 40; i++) { const w = 500 + 7 * i, h = 130 - (w - 500) * 130 / 145; g += rect(345, G.py(w + 7), 235, G.py(w) - G.py(w + 7) + 0.6, `hsla(${Math.max(0, h).toFixed(0)},85%,50%,.22)`); }
        const xs = Math.min(0.955, x); g += G.path(v => Math.min(1100, shellRes(v, 2.04)), SKY, 2.8, 0.2, 0.96) + G.frame('core radius ÷ whole radius →', 'wavelength taken up (nm)') + dot(G.px(Math.max(0.2, xs)), G.py(Math.min(1100, shellRes(xs, 2.04))), GOLD, 7); [600, 800, 1000].forEach(v => { g += txt(339, G.py(v) + 4, v, DIM, 11, 'end'); }); [0.2, 0.4, 0.6, 0.8, 1].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11); }); g += txt(462, G.py(800) - 6, 'infrared above this', DIM, 11);
        ui.svg.innerHTML = SB(g); RO(ui, [['Core ÷ whole radius', f2(x)], ['Gold, share of the volume', f2(100 * f, 0) + ' %'], ['Strongest at', f2(l, 0) + ' nm'], ['Region', vis ? 'visible' : 'near infrared'], ['Solid gold ball, same model', f2(shellRes(0, 2.04), 0) + ' nm']]);
      } else if (m === 'qd') {
        const X = [330, 330 + 125 * (1 - x) + 20, 0, 590]; X[2] = 920 - X[1]; const cb = 110, vb = 260, lev = (a, b) => ln(X[0], a, X[1], a, VIO, 3) + ln(X[1], a, X[1], b, VIO, 2) + ln(X[1], b, X[2], b, ROSE, 3) + ln(X[2], b, X[2], a, VIO, 2) + ln(X[2], a, X[3], a, VIO, 3);
        g += rect(X[1], 60, X[2] - X[1], 280, 'rgba(248,113,113,.10)') + lev(cb, cb + 45) + lev(vb + 40, vb) + dot(460, cb + 36, SKY, 8) + txt(460, cb + 40, '−', '#070b1a', 13) + dot(460, vb + 9, ROSE, 8) + txt(460, vb + 13, '+', '#070b1a', 13) + arrow(460, cb + 50, 460, vb - 6, GOLD, 1, 2.6) + txt(470, 210, 'light', GOLD, 13, 'start') + txt(460, 52, 'CdSe core: gap 1.74 eV', INK, 13) + txt(460, 362, 'ZnS shell on both sides: gap 3.6 eV', VIO, 13) + txt(326, 200, 'E ↑', DIM, 12, 'end');
        ui.svg.innerHTML = SB(g); RO(ui, [['Shell, share of the volume', f2(100 * f, 0) + ' %'], ['Gap of the core', '1.74 eV (bulk value)'], ['Gap of the shell', '3.6 eV'], ['Electron and hole', 'held inside the core'], ['Surface defects', 'covered by the shell']]);
      } else { const G = graph(345, 60, 230, 270, 0, 1, 0, 1); g += G.path(v => 1 - v ** 3, SKY, 2.8) + G.frame('hollow radius ÷ whole radius →', 'density ÷ density of the solid') + dot(G.px(x), G.py(f), GOLD, 7); [0, 0.5, 1].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11) + txt(339, G.py(v) + 4, v, DIM, 11, 'end'); });
        ui.svg.innerHTML = SB(g); RO(ui, [['Hollow ÷ whole radius', f2(x)], ['Empty volume', f2(100 * x ** 3, 0) + ' %'], ['Average density ÷ solid', f2(f)], ['Outer diameter', f2(2 * R, 0) + ' nm'], ['Name in the book', 'quantum bubble']]); }
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 10. Metamaterials ---------- */
  const MM = { ray: 'One surface: which way does the ray bend?', lens: 'Flat slab as a lens' };
  window.mountMetaRef = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: positive and negative refraction',
      'Choose ε and μ of the lower material. Both positive: ordinary glass, and the ray crosses to the other side of the normal. Both negative: the index n is negative, and the ray bends back to the side it came from. Only one negative: no wave can travel inside, and it dies away near the surface. Flat slab: with n = −1 the rays from a point meet again, first inside the slab and then beyond it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'ray', options: Object.entries(MM) }, { key: 'e', label: 'ε (relative)', min: -4, max: 4, step: 0.1, value: preset.e ?? -1.5 }, { key: 'u', label: 'μ (relative)', min: -4, max: 4, step: 0.1, value: preset.u ?? -1.5 }, { key: 'i', label: 'Angle of incidence (°)', min: 0, max: 80, step: 1, value: 40 }], 3, 0, 0);
    const paint = () => {
      const { m, e, u, i } = ui.p, prod = e * u, prop = prod > 1e-9, n = prop ? Math.sign(e) * Math.sqrt(prod) : 0, neg = n < 0, mat = neg ? 'rgba(167,139,250,.22)' : prop ? 'rgba(56,189,248,.18)' : 'rgba(148,163,184,.18)'; let g = '', ro;
      const kind = prop ? (neg ? 'double negative (DNG)' : 'ordinary') : e < 0 && u > 0 ? 'only ε negative (ENG)' : u < 0 && e > 0 ? 'only μ negative (MNG)' : 'ε or μ is zero';
      if (m === 'ray') {
        const X = 300, Y = 200, a = i * RAD, s = prop ? Math.sin(a) / n : 9, ok = Math.abs(s) <= 1, b = ok ? Math.asin(s) : 0, Lr = 185; g += rect(0, Y, VW, VH - Y, mat) + ln(0, Y, VW, Y, INK, 2) + ln(X, 20, X, 385, 'rgba(232,236,255,.45)', 1.4, DASH) + txt(X + 8, 34, 'normal', DIM, 12, 'start') + txt(20, Y - 12, 'air, n = 1', DIM, 13, 'start') + txt(20, 385, prop ? `material, n = ${f2(n).replace('-', '−')}` : 'material: no travelling wave', INK, 13, 'start');
        const p = [X - Lr * Math.sin(a), Y - Lr * Math.cos(a)]; g += arrow(p[0], p[1], X - 4 * Math.sin(a), Y - 4 * Math.cos(a), GOLD, 1, 4) + arrow(X, Y, X + 120 * Math.sin(a), Y - 120 * Math.cos(a), 'rgba(253,230,138,.45)', 1, ok ? 1.6 : 4);
        if (ok) { g += arrow(X, Y, X + Lr * Math.sin(b), Y + Lr * Math.cos(b), neg ? VIO : SKY, 1, 4); if (neg) g += arrow(X, Y, X - Lr * Math.sin(b), Y + Lr * Math.cos(b), 'rgba(56,189,248,.35)', 1, 1.6) + txt(X - Lr * Math.sin(b) + 8, Y + Lr * Math.cos(b) - 6, `glass with n = +${f2(-n)}`, 'rgba(125,211,252,.8)', 12, 'start'); }
        else if (!prop) for (let q = 0; q < 14; q++) g += rect(X - 70, Y + q * 5, 140, 5, `rgba(253,230,138,${(0.5 * Math.exp(-q / 4)).toFixed(3)})`);
        ro = [['Type', kind], ['n', prop ? f2(n).replace('-', '−') : 'imaginary'], ['Angle of refraction', ok ? f2(b / RAD, 1).replace('-', '−') + '°' : prop ? 'total reflection' : 'none'], ['Refracted ray', ok ? (i === 0 ? 'straight on' : neg ? 'same side of the normal' : 'other side of the normal') : 'no ray']];
      } else {
        const x0 = 210, d = 190, s = 95, Y = 200, x1 = x0 + d; g += rect(x0, 30, d, 340, mat, 'rgba(232,236,255,.5)') + dot(x0 - s, Y, GOLD, 8) + txt(x0 - s, Y + 28, 'object', GOLD, 13) + txt(x0 + d / 2, 22, prop ? `slab, n = ${f2(n).replace('-', '−')}` : 'slab: no travelling wave', INK, 13);
        for (const q of [-36, -24, -12, 12, 24, 36]) { const a = q * RAD, y1 = Y + s * Math.tan(a), ss = prop ? Math.sin(a) / n : 9; g += ln(x0 - s, Y, x0, y1, GOLD, 2); if (Math.abs(ss) > 1) continue; const b = Math.asin(ss), y2 = y1 + d * Math.tan(b); g += ln(x0, y1, x1, y2, neg ? VIO : SKY, 2) + ln(x1, y2, VW, y2 + (VW - x1) * Math.tan(a), GOLD, 2); }
        const good = neg && Math.abs(n + 1) < 0.051; if (good) g += dot(x0 + s, Y, ROSE, 7) + dot(x1 + d - s, Y, ROSE, 7) + txt(x0 + s, Y + 92, 'first image', ROSE, 13) + txt(x1 + d - s, Y + 92, 'second image', ROSE, 13);
        ro = [['Type', kind], ['n', prop ? f2(n).replace('-', '−') : 'imaginary'], ['Result', good ? 'every ray meets again: a perfect flat lens' : neg ? 'rays cross, but not at one point' : prop ? 'rays go on spreading' : 'no light gets through a thick slab'], ['Best choice', 'ε = μ = −1']];
      }
      ui.svg.innerHTML = SB(g); RO(ui, ro);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 11. Lotus effect ---------- */
  const LM = { smooth: 'Smooth surface', wenzel: 'Rough surface, water fills the gaps', cassie: 'Rough surface, air stays in the gaps (lotus)' };
  window.mountLotus = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a water drop on a leaf',
      'The contact angle is measured through the water. Below 90° the surface is hydrophilic, above 90° hydrophobic, and above 150° superhydrophobic. Start with wax on a smooth surface, then make it rough. Roughness with trapped air turns an ordinary wax into a lotus leaf: the drop touches only the tips, rolls off and takes the dust with it.',
      [{ type: 'select', key: 'm', label: 'Surface', value: preset.m || 'cassie', options: Object.entries(LM) }, { key: 'y', label: 'Angle on the smooth material (°)', min: 20, max: 120, step: 1, value: preset.y || 105 }, { key: 'f', label: 'Solid touched by the drop, f (%)', min: 2, max: 100, step: 1, value: 5 }, { key: 'r', label: 'Roughness r (true area ÷ flat area)', min: 1, max: 3, step: 0.05, value: 1.5 }], 3, 0, 0);
    const paint = () => {
      const { m, y, r } = ui.p, f = ui.p.f / 100, cy = Math.cos(y * RAD), c = Math.max(-1, Math.min(1, m === 'smooth' ? cy : m === 'wenzel' ? r * cy : f * (cy + 1) - 1)), th = Math.acos(c), Y = 310, X = 300, id = 'lt' + (++gid);
      // spherical cap of fixed volume: V = πR³(2 + cosθ)(1 − cosθ)²/3
      const R = Math.min(400, 118 * Math.cbrt(4 / Math.max(1e-3, (2 + c) * (1 - c) ** 2))), a = R * Math.sin(th), top = Y - R * (1 - c), big = th > PI / 2 ? 1 : 0; let g = `<defs><radialGradient id="${id}" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".95"/><stop offset=".5" stop-color="#38bdf8" stop-opacity=".65"/><stop offset="1" stop-color="#1d4ed8" stop-opacity=".75"/></radialGradient></defs>`;
      g += rect(0, Y + (m === 'smooth' ? 0 : 22), VW, VH - Y, '#14532d'); if (m !== 'smooth') { const st = 24, w = m === 'cassie' ? Math.max(3, st * Math.sqrt(f)) : 11; for (let q = 0; q < VW; q += st) { const x = q + st / 2; g += rect(x - w / 2, Y, w, 24, '#16a34a'); if (m === 'wenzel' && Math.abs(x - X) < a) g += rect(x + w / 2, Y, st - w, 22, 'rgba(56,189,248,.65)'); } }
      g += R > 399 ? rect(0, Y - 12, VW, 12, 'rgba(56,189,248,.6)') : a < 1 ? `<circle cx="${X}" cy="${Y - R}" r="${R}" fill="url(#${id})"/>` : `<path d="M${X - a} ${Y}A${R} ${R} 0 ${big} 1 ${X + a} ${Y}Z" fill="url(#${id})" stroke="#7dd3fc" stroke-width="1.5"/>`;
      if (R < 399) { const tx = X + a, L = 85; g += arrow(tx, Y, tx - L * c, Y - L * Math.sin(th), GOLD, 1, 2.6) + ln(tx, Y, tx - 60, Y, GOLD, 2, DASH) + `<path d="M${tx - 30} ${Y}A30 30 0 0 1 ${tx - 30 * c} ${Y - 30 * Math.sin(th)}" fill="none" stroke="${GOLD}" stroke-width="2"/>`; }
      const D = th / RAD, k = D > 150 ? 'superhydrophobic' : D > 90 ? 'hydrophobic' : D >= 20 ? 'hydrophilic' : 'superhydrophilic'; g += box(8, 8, 205, 54) + txt(110, 30, `contact angle ${f2(D, 0)}°`, GOLD, 16) + txt(110, 51, k, INK, 14); if (m === 'cassie') g += txt(590, 392, 'air between the bumps', '#bbf7d0', 12, 'end');
      ui.svg.innerHTML = SB(g); RO(ui, [['Smooth material', y + '°'], ['On this surface', f2(D, 1) + '°'], ['Formula', m === 'smooth' ? 'Young' : m === 'wenzel' ? 'cos θ* = r cos θ' : 'cos θ* = f(cos θ + 1) − 1'], ['Drop touches', m === 'cassie' ? f2(100 * f, 0) + ' % solid, rest air' : 'only solid']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 12. Gecko effect ---------- */
  window.mountGecko = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: hang a gecko on a wall',
      'Each hair holds the wall with a tiny van der Waals force. Add up the forces of all the hairs in contact and compare the sum (green) with the weight (pink). Tilt the hairs: when the angle between hair and wall reaches about 30° the hairs peel off, and this is how the gecko lifts its foot. A single hair can hold at most about 200 μN along the wall.',
      [{ key: 'M', label: 'Mass of the animal or robot (g)', min: 5, max: 1000, step: 5, value: 50 }, { key: 'N', label: 'Hairs in contact (thousands)', min: 0.5, max: 100, step: 0.5, value: 5 }, { key: 'F', label: 'Force of one hair (μN)', min: 10, max: 200, step: 5, value: 200 }, { key: 'A', label: 'Angle of the hairs to the wall (°)', min: 5, max: 45, step: 1, value: 15 }], 4, 0, 0);
    const paint = () => {
      const { M, N, F, A } = ui.p, W = M / 1000 * 9.8, off = A >= 30, H = off ? 0 : N * 1000 * F * 1e-6, ok = H >= W, wx = 95, a = A * RAD; let g = rect(0, 0, wx, VH, '#334155') + ln(wx, 0, wx, VH, '#94a3b8', 2) + txt(48, 200, 'wall', INK, 14);
      const L = 78, dx = L * Math.sin(a), gap = off ? 16 : 0, X = wx + dx + gap, n = 16, y0 = 110, st = 9; g += `<path d="M${X} ${y0 - 14}h26q14 0 14 14v${n * st + 6}q0 14 -14 14h-26z" fill="#65a30d"/>`; for (let i = 0; i < n; i++) { const y = y0 + i * st; g += ln(X, y, wx + gap, y - L * Math.cos(a) * 0.55, '#fde68a', 1.8); for (const q of [-3, 0, 3]) g += ln(wx + gap + 5, y - L * Math.cos(a) * 0.55 + 2, wx + gap, y - L * Math.cos(a) * 0.55 + q, '#fde68a', 1); }
      const bx = X + 40; g += `<path d="M${bx + 62} 250C${bx + 60} 300 ${bx + 95} 320 ${bx + 70} 372C${bx + 100} 335 ${bx + 112} 300 ${bx + 104} 250Z" fill="#4d7c0f"/><path d="M${bx - 6} 170Q${bx + 30} 150 ${bx + 62} 172M${bx - 6} 214Q${bx + 30} 240 ${bx + 62} 224" fill="none" stroke="#65a30d" stroke-width="13" stroke-linecap="round"/><ellipse cx="${bx + 84}" cy="198" rx="33" ry="66" fill="#4d7c0f"/><ellipse cx="${bx + 80}" cy="116" rx="25" ry="32" fill="#65a30d"/><circle cx="${bx + 66}" cy="104" r="5" fill="#fde68a"/><circle cx="${bx + 65}" cy="104" r="2.5" fill="#070b1a"/>` + txt(bx + 84, 204, M + ' g', '#fff', 14);
      const s = 130 / Math.max(W, Math.min(H, 3 * W), 0.05), cx = bx + 175, up = Math.min(H, 3 * W) * s; if (H > 0) g += arrow(cx, 214, cx, 214 - Math.max(10, up), GREEN, 1, 5) + txt(cx + 12, 214 - Math.max(24, up / 2), 'grip', GREEN, 14, 'start'); g += arrow(cx, 222, cx, 222 + Math.max(10, W * s), ROSE, 1, 5) + txt(cx + 12, 226 + Math.max(24, W * s / 2), 'weight', ROSE, 14, 'start');
      g += box(405, 14, 185, 56) + txt(497, 37, off ? 'hairs peeled off' : ok ? 'holds' : 'slips', off || !ok ? ROSE : GREEN, 17) + txt(497, 58, off ? 'angle is 30° or more' : `grip ÷ weight = ${H / W > 999 ? sn(H / W) : f2(H / W, 1)}`, INK, 13); ui.svg.innerHTML = SB(g);
      RO(ui, [['Weight Mg', f2(W, 2) + ' N'], ['Grip = N × F', f2(H, 2) + ' N'], ['Hairs needed', Math.ceil(W / (F * 1e-6)).toLocaleString('en-IN')], ['Share of all 6.5 million hairs', f2(100 * W / (F * 1e-6) / 6.5e6, 2) + ' %'], ['Result', off ? 'foot comes off' : ok ? 'holds' : 'slips']]);
    };
    ui.onChange(paint); paint();
  };

  window.NanoShell = { shellRes };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { mofcube: window.mountMofCube, coreshell: window.mountCoreShell, metaref: window.mountMetaRef, lotus: window.mountLotus, gecko: window.mountGecko });
}
