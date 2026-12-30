// Nanoscience Module 1, Units 1-2 (Chattopadhyay & Banerjee 5.1 to 5.3.6c): scale, size effects, Bohr orbits, matter waves, packets, Schrödinger equation, wells, steps, barriers.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, dot, legend, makeProj, drag3D, glassSphere, poly, hull, add, mul, crv, seg, vec, lab, ROSE, GREEN } = window.Sims11Kit;
  const { sn, HINT, plane } = window.Sims12Kit;
  // x_y in a label becomes a real subscript: SB for SVG text, SH for HTML
  const SB = g => g.replace(/>([^<>]*_[^<>]*)</g, (_, t) => '>' + t.replace(/([A-Za-z*])_([A-Za-z]+)/g, '$1<tspan dy="3" font-size="75%">$2</tspan><tspan dy="-3">\u200b</tspan>') + '<');
  const SH = t => String(t).replace(/([A-Za-z*])_(B(?=T)|[A-Za-z]+)/g, '$1<sub>$2</sub>');
  const RO = (ui, items) => window.Sims12Kit.RO(ui, items.map(([a, b]) => [SH(a), SH(b)]));
  const setup = (el, title, note, ctrls, ...r) => window.Sims12Kit.setup(el, title, SH(note), ctrls.map(c => ({ ...c, label: SH(c.label) })), ...r);
  const VIO = C.violet, DIM = '#9aa4c7', INK = '#e2e8f0';
  const E0 = 0.3760302, HB2 = 0.0380998;         // h²/8m and ħ²/2m for a free electron, in eV nm²
  const hint = () => txt(VW - 12, 20, HINT, DIM, 12, 'end');
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="rgba(7,11,26,.78)" stroke="rgba(232,236,255,.15)"/>`;
  const rect = (x, y, w, h, f, s = 'none') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${f}" stroke="${s}"/>`;
  // a graph frame: returns pixel maps and helpers
  const graph = (x, y, w, h, x0, x1, y0, y1) => {
    const px = v => x + w * (v - x0) / (x1 - x0), py = v => y + h - h * (v - y0) / (y1 - y0), clip = v => Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), v));
    const pts = (f, a = x0, b = x1, n = 300) => Array.from({ length: n + 1 }, (_, i) => { const u = a + (b - a) * i / n; return [px(u), py(clip(f(u)))]; });
    const path = (f, c, wd = 2.2, a, b, extra = '', n) => `<polyline points="${pts(f, a, b, n).map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-linejoin="round" ${extra}/>`;
    const fill = (f, c, a, b, base = 0) => poly([[px(a), py(base)], ...pts(f, a, b), [px(b), py(base)]], c);
    const frame = (xl, yl, dy = 36) => ln(x, y + h, x + w, y + h, 'rgba(232,236,255,.45)', 1.2) + ln(x, y, x, y + h, 'rgba(232,236,255,.45)', 1.2) + (xl ? txt(x + w, y + h + dy, xl, DIM, 12, 'end') : '') + (yl ? txt(x + 4, y - 7, yl, DIM, 12, 'start') : '');
    return { px, py, path, fill, frame };
  };
  // move the second drop-down up beside the first one
  const second = el => { const l = [...el.querySelectorAll('.dp-sliders label')].find(n => n.querySelector('select')); if (l) el.querySelector('.dp-drops').append(l); };
  // Play / Pause button that runs one slider from its lowest to its highest value, over and over
  const player = (el, ui, key, secs, paint) => {
    const b = document.createElement('button'), inp = el.querySelector(`[data-k="${key}"]`); b.type = 'button'; b.className = 'btn ghost'; b.textContent = '▶ Play';
    const row = document.createElement('div'); row.className = 'stm-bar'; row.append(b); (el.querySelector('.stm-pair') || el.querySelector('svg')).after(row); let on = false, last = 0, v = 0, slow = 1, seen = true;
    const more = (t, l, f) => { const n = document.createElement('button'); n.type = 'button'; n.className = 'btn ghost'; n.textContent = t; if (l) n.setAttribute('aria-label', l); n.addEventListener('click', () => f(n)); row.append(n); return n; };
    if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(el);
    const lo = +inp.min, hi = +inp.max, st = +inp.step, dp = (String(inp.step).split('.')[1] || '').length;
    const tick = now => { if (!on || !el.isConnected) return; if (!seen) { last = now; requestAnimationFrame(tick); return; } v += Math.min(0.05, (now - last) / 1000) * slow * (hi - lo) / secs; last = now; if (v > hi) v = lo; show(); requestAnimationFrame(tick); }, show = () => { ui.p[key] = +(Math.round(v / st) * st).toFixed(dp); inp.value = ui.p[key]; const s = el.querySelector(`[data-v="${key}"]`); if (s) s.textContent = '= ' + ui.p[key]; paint(); };
    const set = s => { on = s; b.textContent = on ? '❚❚ Pause' : '▶ Play'; if (on) { v = +ui.p[key]; last = performance.now(); requestAnimationFrame(tick); } };
    more('Step', 'Pause and move on by a small step', () => { set(false); v = +ui.p[key] + Math.max(st, (hi - lo) / secs / 25); if (v > hi + 1e-9) v = lo; show(); }); more('Slow motion', '', n => { slow = slow === 1 ? 0.25 : 1; n.classList.toggle('ghost', slow === 1); n.setAttribute('aria-pressed', slow !== 1); }); b.addEventListener('click', () => set(!on)); inp.addEventListener('pointerdown', () => set(false));
  };
  const nm = v => v >= 1 ? f2(v, v < 10 ? 2 : 1) + ' m' : v >= 1e-3 ? f2(v * 1e3, 2) + ' mm' : v >= 1e-6 ? f2(v * 1e6, 2) + ' μm' : f2(v * 1e9, 2) + ' nm';
  const tsec = v => v >= 1 ? f2(v, 2) + ' s' : v >= 1e-3 ? f2(v * 1e3, 2) + ' ms' : v >= 1e-6 ? f2(v * 1e6, 2) + ' μs' : v >= 1e-9 ? f2(v * 1e9, 2) + ' ns' : sn(v) + ' s';
  const eV = (v, d) => Math.abs(v) >= 1 ? f2(v, 2).replace('-', '−') + ' eV' : Math.abs(v) >= 1e-3 ? f2(v * 1e3, d ?? 1).replace('-', '−') + ' meV' : sn(v) + ' eV';

  /* ---------- 1. The nanoscale ---------- */
  const NS = { scale: 'The size scale, 1 m to 0.1 nm', surf: 'Atoms on the surface of a small cube (3D)' };
  window.mountNanoScale = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: how small is nano?',
      'Slide the marker down the ladder of sizes. Every step to the right is ten times smaller. Blue marks things made by nature and gold marks things made by people. Then choose the cube of atoms: gold atoms lie on the surface and blue ones are inside. The fewer atoms along an edge, the larger the share that sits on the surface.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'scale', options: Object.entries(NS) },
       { key: 'lg', label: 'Size: 10 to the power (m)', min: -10, max: 0, step: 0.1, value: -8 },
       { key: 'N', label: 'Atoms along an edge', min: 2, max: 9, step: 1, value: 4 }], 2, -30, 22);
    const NAT = [[-3, 'ant’s leg ~1 mm'], [-4.3, 'human hair ~50 μm'], [-5.5, 'red blood cell ~3 μm'], [-7.6, 'polio virus ~25 nm'], [-9, 'DNA width ~1–2 nm']], ART = [[-3.2, 'pin head ~0.7 mm'], [-4.6, 'MEMS part ~10–50 μm'], [-7, 'microchip feature <100 nm'], [-7.85, 'quantum corral ~14 nm'], [-8.5, 'nanotube ~3 nm']];
    const paint = () => {
      let g = '';
      if (ui.p.m === 'scale') {
        const s = 10 ** ui.p.lg, X = v => 30 + 54 * -v, y = 200;
        g += rect(X(-4), 40, X(-7) - X(-4), 300, 'rgba(56,189,248,.07)') + rect(X(-7), 40, X(-9) - X(-7), 300, 'rgba(167,139,250,.20)');
        g += txt((X(-4) + X(-7)) / 2, 32, 'micro world', C.sky, 13) + txt((X(-7) + X(-9)) / 2, 32, '1–100 nm', VIO, 13);
        g += ln(X(0), y, X(-10), y, INK, 2);
        ['1 m', '', '1 cm', '1 mm', '', '', '1 μm', '100 nm', '10 nm', '1 nm', '0.1 nm'].forEach((t, i) => { g += ln(X(-i), y - 6, X(-i), y + 6, INK, 1.4) + txt(X(-i), y + 21, t, INK, 11); });
        NAT.forEach(([v, t], i) => { const yy = [160, 130, 100, 130, 75][i]; g += ln(X(v), y, X(v), yy + 5, C.sky, 1, DASH) + dot(X(v), y, C.sky, 5) + txt(Math.min(X(v), 520), yy, t, C.sky, 11.5); });
        ART.forEach(([v, t], i) => { const yy = [250, 280, 250, 310, 280][i]; g += ln(X(v), y, X(v), yy - 12, C.gold, 1, DASH) + dot(X(v), y, C.gold, 5) + txt(Math.min(X(v), 520), yy, t, C.gold, 11.5); });
        const x = X(ui.p.lg); g += ln(x, 46, x, 336, '#fff', 2) + txt(Math.max(60, Math.min(540, x)), 360, nm(s), '#fff', 16);
        const inNano = s >= 0.99e-9 && s <= 1.01e-7;
        RO(ui, [['Size', nm(s)], ['In metres', sn(s) + ' m'], ['Compared with a 50 μm hair', s < 5e-5 ? sn(5e-5 / s) + ' × thinner' : sn(s / 5e-5) + ' × wider'], ['Atoms side by side (0.25 nm each)', s < 2.5e-10 ? 'less than 1' : sn(Math.round(s / 2.5e-10))], ['Region', inNano ? 'nano (1–100 nm)' : s < 1e-9 ? 'single atoms' : s < 1e-4 ? 'micro' : 'everyday (macro)']]);
      } else {
        const N = ui.p.N, Pj = makeProj(V, 62), a = 3.4 / (N - 1 || 1), P = [];
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) { const sf = [i, j, k].some(q => q === 0 || q === N - 1), p = Pj(-1.7 + i * a, -1.7 + j * a, -1.7 + k * a); P.push([p, sf]); }
        P.sort((u, v) => v[0][2] - u[0][2]);
        const r = Math.min(26, 62 * a * 0.36);
        P.forEach(([p, sf]) => { g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${sf ? '#fde68a' : '#38bdf8'}" fill-opacity="${sf ? 0.42 : 0.95}" stroke="#070b1a" stroke-width="1"/>`; });
        g += legend([[C.gold, 'Atom on the surface', 'dot'], [C.sky, 'Atom inside', 'dot']], 8, 8, 170) + hint();
        const inn = Math.max(0, N - 2) ** 3, tot = N ** 3;
        RO(ui, [['Atoms in the cube, N³', tot], ['On the surface', tot - inn], ['Share on the surface', f2(100 * (1 - inn / tot), 1) + ' %'], ['Edge (0.25 nm per atom)', f2(N * 0.25, 2) + ' nm'], ['A 1 μm cube for comparison', f2(100 * (1 - (1 - 2 / 4000) ** 3), 2) + ' %']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2. Size effects before quantum theory ---------- */
  const SF = { pend: 'Simple pendulum: smaller is faster', heat: 'Hot block cooling: smaller is faster' };
  window.mountSizeFx = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: shrink it and it responds faster',
      'Pendulum: shorten the string and read the period from T = 2π√(l/g). Hot block: the lower block is the upper one with every length divided by s. Its time constant τ = lCV/(k a) falls as 1/s², so it cools s² times faster. Press Play to run the clock.',
      [{ type: 'select', key: 'm', label: 'System', value: preset.m || 'pend', options: Object.entries(SF) },
       { key: 'lg', label: 'Pendulum length: 10 to the power (m)', min: -6, max: 0, step: 0.1, value: -1 },
       { key: 's', label: 'Shrink factor s', min: 1, max: 10, step: 0.5, value: 3 },
       { key: 't', label: 'Time t', min: 0, max: 3, step: 0.01, value: 0.3 }], 3, 0, 0);
    const paint = () => {
      const { m, lg, s, t } = ui.p; let g = '';
      if (m === 'pend') {
        const l = 10 ** lg, T = 2 * Math.PI * Math.sqrt(l / 9.8), G = graph(330, 50, 240, 280, -6, 0, -3, 0.5);
        g += G.frame('log₁₀ of length (m) →', 'log₁₀ of period (s)') + G.path(x => Math.log10(2 * Math.PI * Math.sqrt(10 ** x / 9.8)), C.sky, 2.6);
        [-6, -4, -2, 0].forEach(v => { g += txt(G.px(v), 346, String(v).replace('-', '−'), DIM, 11); }); [-3, -2, -1, 0].forEach(v => { g += txt(322, G.py(v) + 4, String(v).replace('-', '−'), DIM, 11, 'end'); });
        g += dot(G.px(lg), G.py(Math.log10(T)), C.gold, 7);
        const th = 0.45 * Math.cos(2 * Math.PI * t), L = 210, x = 150 + L * Math.sin(th), y = 60 + L * Math.cos(th);
        g += ln(90, 60, 210, 60, INK, 3) + ln(150, 60, x, y, INK, 1.8) + dot(x, y, C.gold, 15) + ln(150, 60, 150, 285, 'rgba(232,236,255,.2)', 1, DASH) + txt(150, 40, 'l = ' + nm(l), INK, 14) + txt(150, 330, 'picture enlarged; one swing shown as t = 1', DIM, 11.5);
        RO(ui, [['Length l', nm(l)], ['Period T', tsec(T)], ['Frequency ν', sn(1 / T) + ' Hz'], ['Faster than a 1 m pendulum by', sn(Math.sqrt(1 / l)) + ' ×'], ['Rule', 'ν ∝ 1/√l']]);
      } else {
        const T1 = Math.exp(-t), T2 = Math.exp(-s * s * t), G = graph(330, 50, 240, 280, 0, 3, 0, 1);
        g += G.frame('time t, in units of τ of the big block →', 'T / T₀') + G.path(x => Math.exp(-x), C.sky, 2.6) + G.path(x => Math.exp(-s * s * x), C.gold, 2.6);
        g += ln(G.px(t), 50, G.px(t), 330, 'rgba(232,236,255,.3)', 1, DASH) + dot(G.px(t), G.py(T1), C.sky, 6) + dot(G.px(t), G.py(T2), C.gold, 6);
        const col = f => `rgb(${Math.round(40 + 208 * f)},${Math.round(80 + 30 * f)},${Math.round(190 - 130 * f)})`;
        const blk = (y, a, f, n, c) => rect(60, y - a / 2, a, a, col(f), 'rgba(232,236,255,.5)') + rect(60 + a, y - a / 10, a, a / 5, '#64748b') + rect(60 + 2 * a, y - a / 2, 10, a, '#1e3a8a', 'rgba(232,236,255,.5)') + txt(60, y + a / 2 + 18, n + ': T/T₀ = ' + f2(f, 3), c, 13, 'start');
        g += blk(115, 90, T1, 'Original', C.sky) + blk(265, 90 / s, T2, 'Shrunk ' + s + ' ×', C.gold) + txt(60, 48, 'hot block, heat channel, cold plate', DIM, 11.5, 'start');
        RO(ui, [['Shrink factor s', s], ['τ(small) / τ(big) = 1/s²', f2(1 / s / s, 4)], ['Cools faster by', f2(s * s, 1) + ' ×'], ['T/T₀, big block', f2(T1, 3)], ['T/T₀, small block', T2 < 5e-4 ? '≈ 0' : f2(T2, 3)]]);
      }
      ui.svg.innerHTML = SB(g);
    };
    player(el, ui, 't', 6, paint); ui.onChange(paint); paint();
  };

  /* ---------- 3. Bohr orbits and electron waves ---------- */
  const BM = { wave: 'Electron wave fitted round the orbit', orbit: 'Orbits, to scale' };
  window.mountBohrNano = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: Bohr orbits of a one-electron atom',
      'Orbit n has radius n²a₀/Z and holds exactly n electron wavelengths, which is why only some orbits are allowed. The picture zooms so that the chosen orbit always fits; the neighbouring orbits are to the same scale. The ladder on the right shows the energies and the photon for the jump from n to n_f. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'wave', options: Object.entries(BM) },
       { key: 'n', label: 'Orbit n', min: 1, max: 6, step: 1, value: 3 },
       { key: 'nf', label: 'Jump to n_f', min: 1, max: 6, step: 1, value: 2 },
       { key: 'Z', label: 'Nuclear charge Z', min: 1, max: 4, step: 1, value: 1 }], 3, -25, 38);
    const paint = () => {
      const { m, n, nf, Z } = ui.p, base = makeProj(V, 62), Pj = (x, y, z) => { const p = base(x, y, z); return [p[0] - 95, p[1], p[2]]; };
      const R = 1.75, r = k => R * k * k / (n * n); let g = '';
      for (let k = 1; k <= 6; k++) if (k !== n && r(k) < 3.1 && r(k) > 0.03) g += crv(Pj, u => [r(k) * Math.cos(2 * Math.PI * u), r(k) * Math.sin(2 * Math.PI * u), 0], 90, k === nf ? 'rgba(52,211,153,.8)' : 'rgba(232,236,255,.22)', 1.4);
      g += crv(Pj, u => [R * Math.cos(2 * Math.PI * u), R * Math.sin(2 * Math.PI * u), 0], 100, m === 'wave' ? 'rgba(56,189,248,.45)' : C.sky, m === 'wave' ? 1.2 : 2.4, m === 'wave' ? DASH : '');
      if (m === 'wave') g += crv(Pj, u => [R * Math.cos(2 * Math.PI * u), R * Math.sin(2 * Math.PI * u), 0.32 * Math.sin(2 * Math.PI * n * u)], 360, C.gold, 2.6);
      const o = Pj(0, 0, 0), q = Pj(R, 0, 0); g += dot(o[0], o[1], C.pos, 8) + txt(o[0], o[1] - 13, '+' + (Z > 1 ? Z : '') + 'e', C.pos, 12); if (m === 'orbit') g += dot(q[0], q[1], C.sky, 7) + txt(q[0] + 14, q[1] + 4, '−e', C.sky, 12);
      // energy ladder
      const En = k => -13.6057 * Z * Z / (k * k), Y = k => 345 - 285 * (1 - 1 / (k * k)), X0 = 440, X1 = 545;
      g += box(415, 36, 178, 330) + txt(504, 55, 'E = 0 (free)', DIM, 11) + ln(X0, 60, X1, 60, 'rgba(232,236,255,.4)', 1, DASH);
      for (let k = 1; k <= 6; k++) g += ln(X0, Y(k), X1, Y(k), k === n ? C.gold : k === nf ? GREEN : 'rgba(232,236,255,.5)', k === n || k === nf ? 3 : 1.4) + (k < 4 || k === n ? txt(X0 - 6, Y(k) + 4, k, DIM, 11, 'end') : '') + (k < 3 || k === n ? txt(X1 + 4, Y(k) + 4, f2(En(k), 1).replace('-', '−'), DIM, 10.5, 'start') : '');
      if (n !== nf) g += arrow(490, Y(n), 490, Y(nf), VIO, 1, 2.4);
      g += hint(); ui.svg.innerHTML = SB(g);
      const rn = 0.0529177 * n * n / Z, dE = Math.abs(En(n) - En(nf));
      RO(ui, [['Radius rₙ = n²a₀/Z', f2(rn, 3) + ' nm'], ['Energy Eₙ', eV(En(n))], ['Electron wavelength 2πrₙ/n', f2(2 * Math.PI * rn / n, 3) + ' nm'], ['Waves round the orbit', n], n === nf ? ['Photon', 'choose n_f ≠ n'] : [n > nf ? 'Photon given out' : 'Photon absorbed', f2(dE, 2) + ' eV, ' + f2(1239.84 / dE, 1) + ' nm']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 4. de Broglie waves ---------- */
  const H = 6.62607015e-34, ME = 9.1093837e-31, QE = 1.602176634e-19, CL = 2.99792458e8;
  const DM = { dg: 'Electrons on a nickel crystal (Davisson–Germer)', el: 'Wavelength of an electron at speed v', pr: 'Wavelength of a proton at speed v', du: 'Wavelength of a dust grain (10⁻⁹ kg)', ba: 'Wavelength of a cricket ball (0.15 kg)' };
  window.mountDeBroglie = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: λ = h/p',
      'Davisson–Germer: electrons speeded up through V volts hit rows of nickel atoms 0.215 nm apart and leave strongly only where the waves from neighbouring rows arrive in step, d sin θ = nλ. Set 54 V: the strong beam is near 50°. The other choices show why we never notice the wave of a cricket ball.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'dg', options: Object.entries(DM) },
       { key: 'V', label: 'Accelerating voltage V (V)', min: 30, max: 200, step: 1, value: 54 },
       { key: 'lg', label: 'Speed: 10 to the power (m/s)', min: -3, max: 7, step: 0.1, value: 1.5 }], 2, 0, 0);
    const paint = () => {
      const { m } = ui.p; let g = '';
      if (m === 'dg') {
        const V = ui.p.V, lam = H / Math.sqrt(2 * ME * QE * V * (1 + QE * V / (2 * ME * CL * CL))) * 1e9, d = 0.215, ox = 300, oy = 300, N = 6;
        for (let j = 0; j < 3; j++) for (let i = -6; i <= 6; i++) g += dot(ox + i * 43 + (j % 2) * 21, oy + 8 + j * 28, j ? '#475569' : '#94a3b8', 9);
        const I = th => { const a = Math.PI * d * Math.sin(th) / lam, s = Math.sin(a); return Math.abs(s) < 1e-6 ? 1 : (Math.sin(N * a) / (N * s)) ** 2; };
        const P = []; for (let k = -170; k <= 170; k++) { const th = k / 2 * Math.PI / 180, r = 14 + 205 * I(th); P.push([ox + r * Math.sin(th), oy - 6 - r * Math.cos(th)]); }
        g += poly([[ox, oy - 6], ...P], 'rgba(167,139,250,.25)', VIO, 2);
        g += arrow(ox - 12, 30, ox - 12, 262, C.sky, 1, 3) + txt(ox - 20, 100, 'electron beam', C.sky, 12, 'end');
        const s1 = lam / d; if (s1 <= 1) { const th = Math.asin(s1); g += arrow(ox, oy - 6, ox + 240 * Math.sin(th), oy - 6 - 240 * Math.cos(th), C.gold, 1, 2.4) + txt(Math.min(545, ox + 252 * Math.sin(th) + 16), Math.max(24, oy - 10 - 246 * Math.cos(th)), 'n = 1', C.gold, 13); }
        g += txt(18, 385, 'nickel surface, row spacing d = 0.215 nm', DIM, 12, 'start') + legend([[VIO, 'Strength of scattered beam', 'line'], [C.gold, 'd sin θ = λ', 'arrow']], 8, 8, 200);
        RO(ui, [['Energy of an electron', V + ' eV'], ['λ = h/√(2meV)', f2(lam, 4) + ' nm'], ['Path difference needed', 'd sin θ = λ'], ['Angle of strong beam', s1 <= 1 ? f2(Math.asin(s1) * 180 / Math.PI, 1) + '°' : 'none (λ > d)'], ['Measured at 54 V', '50°, λ = 0.165 nm']]);
      } else {
        const M = { el: ME, pr: 1.6726e-27, du: 1e-9, ba: 0.15 }[m], v = 10 ** ui.p.lg, gam = 1 / Math.sqrt(1 - (v / CL) ** 2), lam = H / (gam * M * v), lx = Math.log10(lam), X = e => 40 + 520 * (e + 40) / 42;
        g += ln(X(-40), 220, X(2), 220, INK, 2);
        for (let e = -40; e <= 0; e += 5) g += ln(X(e), 214, X(e), 226, INK, 1.2) + txt(X(e), 244, e ? sn(1.0001 * 10 ** e).replace('1.00 × ', '') : '1', DIM, 11);
        [[-15, 'proton', 175], [-10, 'atom', 145], [-8, 'nanoparticle', 175], [-4.3, 'hair', 145]].forEach(([e, t, y]) => { g += ln(X(e), 220, X(e), y + 5, C.sky, 1, DASH) + txt(X(e), y, t, C.sky, 12); });
        const x = X(Math.max(-40, Math.min(2, lx))); g += arrow(x, 330, x, 228, C.gold, 1, 3) + txt(Math.max(90, Math.min(510, x)), 350, 'λ = ' + sn(lam) + ' m', C.gold, 15) + txt(300, 60, 'Wavelength on a scale of lengths (metres)', INK, 14);
        RO(ui, [['Mass', sn(M) + ' kg'], ['Speed', sn(v) + ' m/s'], ['Momentum p', sn(gam * M * v) + ' kg m/s'], ['λ = h/p', sn(lam) + ' m'], ['Wave behaviour', lam > 5e-11 ? 'can be observed' : lam > 1e-15 ? 'hard to see' : 'too small to see']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 5. Wave packets and uncertainty ---------- */
  const WP = { gauss: 'Gaussian wave packet (many waves)', two: 'Two waves added together' };
  window.mountWavePacket = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a wave packet moves like a particle',
      'Blue is the wave, violet is its envelope. The pink dot rides on one crest (phase velocity ω/k) and the gold dot rides on the envelope (group velocity dω/dk). For a free particle the envelope moves twice as fast as the crests, at the speed of the particle. Widen the spread Δk and the packet gets narrower. Units: ħ = m = 1.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'gauss', options: Object.entries(WP) },
       { key: 'k', label: 'Mean wave number k', min: 2, max: 8, step: 0.5, value: 5 },
       { key: 'dk', label: 'Spread Δk', min: 0.1, max: 1, step: 0.05, value: 0.4 },
       { key: 't', label: 'Time t', min: 0, max: 4, step: 0.02, value: 0.6 }], 3, 0, 0);
    const paint = () => {
      const { m, k, dk, t } = ui.p, G = graph(24, 92, 552, 250, -6, 26, -1.15, 1.15); let g = ln(24, G.py(0), 576, G.py(0), 'rgba(232,236,255,.35)', 1) + txt(576, G.py(0) + 18, 'x →', DIM, 12, 'end');
      let f, env, xp, dx, x0 = 0;
      if (m === 'two') { const k2 = k + dk, km = k + dk / 2, w = q => q * q / 2; f = x => 0.5 * (Math.cos(k * x - w(k) * t) + Math.cos(k2 * x - w(k2) * t)); env = x => Math.cos(dk / 2 * x - (w(k2) - w(k)) / 2 * t); x0 = (w(k2) - w(k)) / dk * t; xp = (w(k) + w(k2)) / 2 / km * t; dx = 2 * Math.PI / dk; }
      else { const s = 1 / (2 * dk), T = t / (2 * s * s), D = 1 + T * T, A = D ** -0.25; env = x => A * Math.exp(-((x - k * t) ** 2) / (4 * s * s * D)); f = x => env(x) * Math.cos(k * x - k * k * t / 2 + T * (x - k * t) ** 2 / (4 * s * s * D) - Math.atan(T) / 2); x0 = k * t; xp = k * t / 2; dx = s * Math.sqrt(D); }
      g += G.path(x => env(x), VIO, 1.8, undefined, undefined, '', 500) + G.path(x => -env(x), VIO, 1.8, undefined, undefined, '', 500) + G.path(f, C.sky, 2, undefined, undefined, '', 1200);
      if (x0 < 26) g += dot(G.px(x0), G.py(env(x0)), C.gold, 7); if (xp < 26) g += dot(G.px(xp), G.py(0), ROSE, 6);
      if (m === 'gauss' && x0 + dx < 26) g += arrow(G.px(x0), 356, G.px(x0 + dx), 356, C.gold, 1, 2) + txt(G.px(x0 + dx / 2), 376, 'Δx', C.gold, 13);
      g += legend([[C.sky, 'Real part of ψ', 'line'], [VIO, 'Envelope', 'line'], [C.gold, 'Rides the envelope: v_g', 'dot'], [ROSE, 'Rides a crest: v_ph', 'dot']], 400, 6, 192);
      ui.svg.innerHTML = SB(g);
      const vg = m === 'two' ? k + dk / 2 : k;
      RO(ui, [['Group velocity dω/dk', f2(vg)], ['Phase velocity ω/k', f2(m === 'two' ? (k * k + (k + dk) ** 2) / 4 / (k + dk / 2) : k / 2)], [m === 'two' ? 'Node spacing Δx' : 'Width Δx', f2(dx)], m === 'two' ? ['Δx Δk', '2π (Eq. 5.30)'] : ['Δp = ħΔk', f2(dk)], m === 'two' ? ['Δx Δp', 'h (Eq. 5.31)'] : ['Δx Δp (at least ½ħ)', f2(dx * dk, 3) + ' ħ']]);
    };
    player(el, ui, 't', 8, paint); ui.onChange(paint); paint();
  };

  /* ---------- 6. Shooting for an allowed energy ---------- */
  const WL = { flat: 'Flat floor (the infinite well)', tilt: 'Sloping floor (well in an electric field)', bump: 'Bump in the middle' };
  window.mountShoot = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: guess the energy',
      'The computer starts ψ from zero at the left wall and follows the Schrödinger equation to the right wall for the energy you choose. A physical ψ must be continuous, so it must come back to exactly zero at the right wall. Slide E until the curve turns green: you have found an allowed energy. Between those values there is no acceptable ψ at all.',
      [{ type: 'select', key: 'm', label: 'Well', value: preset.m || 'flat', options: Object.entries(WL) },
       { key: 'E', label: 'Trial energy E (in units of h²/8mL²)', min: 0.2, max: 18, step: 0.05, value: 2.5 }], 1, 0, 0);
    const U = { flat: () => 0, tilt: x => 6 * x, bump: x => Math.abs(x - 0.5) < 0.1 ? 8 : 0 };
    const run = (m, E, N = 400) => { const h = 1 / N, y = [0, h]; for (let i = 1; i < N; i++) y.push(2 * y[i] - y[i - 1] - h * h * Math.PI ** 2 * (E - U[m](i * h)) * y[i]); return y; };
    const levels = {}; Object.keys(U).forEach(m => { const L = []; let a = 0.1, fa = run(m, a)[400]; for (let e = 0.2; e < 19; e += 0.1) { const fb = run(m, e)[400]; if (fa * fb < 0) { let p = a, q = e, fp = fa; for (let i = 0; i < 40; i++) { const c = (p + q) / 2, fc = run(m, c)[400]; if (fp * fc <= 0) q = c; else { p = c; fp = fc; } } L.push((p + q) / 2); } a = e; fa = fb; } levels[m] = L; });
    const paint = () => {
      const { m, E } = ui.p, y = run(m, E), mx = Math.max(...y.map(Math.abs)), G = graph(110, 40, 380, 310, 0, 1, 0, 19), P = graph(110, 40, 380, 310, 0, 1, -1.5, 1.5);
      const near = levels[m].reduce((a, b) => Math.abs(b - E) < Math.abs(a - E) ? b : a), ok = Math.abs(near - E) <= 0.0251, c = ok ? GREEN : ROSE; let g = '';
      g += rect(30, 30, 80, 320, 'rgba(148,163,184,.25)') + rect(490, 30, 80, 320, 'rgba(148,163,184,.25)') + txt(70, 200, 'U → ∞', INK, 13) + txt(530, 200, 'U → ∞', INK, 13);
      g += G.fill(U[m], 'rgba(148,163,184,.25)', 0, 1) + G.path(U[m], '#94a3b8', 1.6);
      levels[m].forEach(e => { g += ln(110, G.py(e), 490, G.py(e), 'rgba(52,211,153,.35)', 1.2, DASH); });
      g += ln(110, G.py(E), 490, G.py(E), C.gold, 1.6) + txt(116, G.py(E) - 6, 'E', C.gold, 13, 'start');
      g += ln(110, P.py(0), 490, P.py(0), 'rgba(232,236,255,.3)', 1) + P.path(x => y[Math.round(x * 400)] / mx * 1.1, c, 3, 0, 1, '', 200) + dot(490, P.py(y[400] / mx * 1.1), c, 6);
      g += txt(300, 376, ok ? 'ψ meets both walls: allowed energy' : 'ψ misses the right wall: not allowed', c, 14); ui.svg.innerHTML = SB(g);
      let nodes = 0; for (let i = 2; i < 396; i++) if (y[i] * y[i + 1] < 0) nodes++;
      RO(ui, [['Trial energy', f2(E) + ' h²/8mL²'], ['ψ at the right wall', f2(ok ? 0 : y[400] / mx, 3).replace('-', '−')], ['Nodes inside the well', nodes], ['Nearest allowed energy', f2(near)], ['Allowed energies here', levels[m].map(v => f2(v, m === 'flat' ? 0 : 1)).join(', ')]]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 7. The infinite well ---------- */
  const MASS = { 1: 'Free electron (m* = m₀)', 0.067: 'GaAs (m* = 0.067 m₀)', 0.013: 'InSb (m* = 0.013 m₀)', 0.19: 'ZnO (m* = 0.19 m₀)' };
  const WM = { both: 'Energy levels with ψₙ', prob: 'Energy levels with |ψₙ|²', one: 'Probability in a part of the well' };
  window.mountNanoWell = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: an electron in an infinite well',
      'Choose the state n, the width L and the material. The levels go as n² and as 1/L²: halve the well and every energy becomes four times larger. In the last view, set the two edges to find the chance of catching the electron between them.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'both', options: Object.entries(WM) },
       { type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 1), options: Object.entries(MASS) },
       { key: 'n', label: 'State n', min: 1, max: 5, step: 1, value: 2 }, { key: 'L', label: 'Width L (nm)', min: 0.5, max: 20, step: 0.5, value: 1 },
       { key: 'a', label: 'From x/L (%)', min: 0, max: 100, step: 5, value: 25 }, { key: 'b', label: 'To x/L (%)', min: 0, max: 100, step: 5, value: 75 }], 4, 0, 0);
    second(el);
    const paint = () => {
      const { m, n, L } = ui.p, ms = +ui.p.ms, E1 = E0 / ms / L / L, a = Math.min(ui.p.a, ui.p.b) / 100, b = Math.max(ui.p.a, ui.p.b) / 100; let g = '';
      const Fp = x => x - Math.sin(2 * Math.PI * n * x) / (2 * Math.PI * n), P = Fp(b) - Fp(a);
      g += rect(40, 20, 60, 330, 'rgba(148,163,184,.25)') + rect(500, 20, 60, 330, 'rgba(148,163,184,.25)') + ln(100, 20, 100, 350, INK, 2) + ln(500, 20, 500, 350, INK, 2) + ln(100, 350, 500, 350, INK, 2) + txt(100, 370, '0', DIM, 12) + txt(500, 370, 'L = ' + L + ' nm', DIM, 12);
      if (m === 'one') {
        const G = graph(100, 40, 400, 310, 0, 1, 0, 2.2), f = x => 2 * Math.sin(n * Math.PI * x) ** 2;
        g += G.fill(f, 'rgba(253,230,138,.35)', a, b) + G.path(f, VIO, 2.8) + ln(G.px(a), 40, G.px(a), 350, C.gold, 1.4, DASH) + ln(G.px(b), 40, G.px(b), 350, C.gold, 1.4, DASH) + txt((G.px(a) + G.px(b)) / 2, 34, 'P = ' + f2(100 * P, 1) + ' %', C.gold, 14);
      } else for (let k = 1; k <= 5; k++) {
        const y = 340 - 300 * k * k / 27, on = k === n, h = m === 'both' ? 15 + 3 * k : 18 + 5 * k, G = graph(100, y - h, 400, h, 0, 1, 0, 1);
        g += ln(100, y, 500, y, on ? C.gold : 'rgba(232,236,255,.3)', on ? 2.2 : 1) + G.path(m === 'both' ? x => Math.sin(k * Math.PI * x) * (k === 1 ? 0.7 : 0.8) : x => Math.sin(k * Math.PI * x) ** 2, on ? (m === 'both' ? C.sky : VIO) : 'rgba(148,163,184,.4)', on ? 3 : 1.4) + txt(92, y + 4, 'n = ' + k, on ? C.gold : DIM, 11.5, 'end') + txt(508, y + 4, eV(E1 * k * k), on ? C.gold : DIM, 11, 'start');
      }
      ui.svg.innerHTML = SB(g);
      RO(ui, [['Eₙ = n²h²/(8m*L²)', eV(E1 * n * n)], ['Ground state E₁', eV(E1)], ['Wavelength 2L/n', f2(2 * L / n) + ' nm'], ['Photon for n + 1 → n', f2(1239.84 / (E1 * (2 * n + 1)), 0) + ' nm'], ['P(' + f2(a) + 'L to ' + f2(b) + 'L)', f2(100 * P, 1) + ' %']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 8. Potential step ---------- */
  const QS = { wave: 'The wave (real part of ψ)', prob: 'The probability |ψ|²' };
  const cx = (a, b) => [a, b], cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], cdv = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, cad = (a, b) => [a[0] + b[0], a[1] + b[1]], ce = t => [Math.cos(t), Math.sin(t)], ab2 = a => a[0] ** 2 + a[1] ** 2;
  window.mountQStep = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: an electron meets a potential step',
      'Electrons come from the left. If E > V₀ part of the wave is still reflected, although a ball would always go on. If E < V₀ everything is reflected, but the wave reaches a little way into the forbidden region, falling by e in a distance 1/k₃. Compare E just above and just below V₀.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'wave', options: Object.entries(QS) },
       { key: 'E', label: 'Energy E (eV)', min: 0.1, max: 10, step: 0.1, value: preset.E || 5 },
       { key: 'V0', label: 'Step height V₀ (eV)', min: 0, max: 8, step: 0.1, value: 3 },
       { key: 't', label: 'Phase of the wave (cycles)', min: 0, max: 1, step: 0.02, value: 0 }], 3, 0, 0);
    const paint = () => {
      const { m, V0, t } = ui.p, E = Math.abs(ui.p.E - V0) < 1e-6 ? ui.p.E + 1e-6 : ui.p.E, k1 = Math.sqrt(E / HB2), q = Math.sqrt(Math.abs(E - V0) / HB2), hi = E > V0;
      const r = hi ? [(k1 - q) / (k1 + q), 0] : cdv([k1, -q], [k1, q]), c = hi ? [2 * k1 / (k1 + q), 0] : cdv([2 * k1, 0], [k1, q]);
      const psi = x => x < 0 ? cad(ce(k1 * x), cm(r, ce(-k1 * x))) : hi ? cm(c, ce(q * x)) : [c[0] * Math.exp(-q * x), c[1] * Math.exp(-q * x)];
      const G = graph(30, 40, 540, 300, -1.5, 1.5, 0, 11), W = m === 'wave' ? graph(30, 40, 540, 300, -1.5, 1.5, -4.4, 2.6) : graph(30, 40, 540, 300, -1.5, 1.5, -0.8, 6.4), ph = ce(-2 * Math.PI * t); let g = '';
      g += rect(G.px(0), G.py(V0), 270, G.py(0) - G.py(V0), 'rgba(248,113,113,.14)') + ln(30, G.py(0), G.px(0), G.py(0), INK, 2) + ln(G.px(0), G.py(0), G.px(0), G.py(V0), INK, 2) + ln(G.px(0), G.py(V0), 570, G.py(V0), INK, 2);
      g += ln(30, G.py(E), 570, G.py(E), C.gold, 1.6, DASH) + txt(36, G.py(E) - 6, 'E = ' + ui.p.E + ' eV', C.gold, 12.5, 'start') + txt(566, G.py(V0) + 16, 'V₀ = ' + V0 + ' eV', INK, 12.5, 'end');
      const f = m === 'wave' ? x => cm(psi(x), ph)[0] : x => ab2(psi(x)), n = 700;
      g += W.path(f, C.sky, 2.6, -1.5, 0, '', n) + W.path(f, hi ? GREEN : ROSE, 2.6, 0, 1.5, '', n);
      g += txt(150, 365, 'Region I', DIM, 13) + txt(440, 365, hi ? 'Region II' : 'Region II: forbidden', DIM, 13) + legend([[C.sky, 'Incident + reflected', 'line'], [hi ? GREEN : ROSE, hi ? 'Transmitted' : 'Dying away', 'line']], 8, 8, 175); ui.svg.innerHTML = SB(g);
      const R = ab2(r);
      RO(ui, [['Reflected R', f2(100 * R, 1) + ' %'], ['Transmitted T', f2(100 * (1 - R), 1) + ' %'], ['Wavelength in region I', f2(2 * Math.PI / k1, 3) + ' nm'], hi ? ['Wavelength in region II', q < 0.05 ? 'very long' : f2(2 * Math.PI / q, 3) + ' nm'] : ['Reach into region II, 1/k₃', q < 0.05 ? 'very long' : f2(1 / q, 3) + ' nm'], ['A classical ball', hi ? 'always goes on' : 'always turns back']]);
    };
    player(el, ui, 't', 2.5, paint); ui.onChange(paint); paint();
  };

  /* ---------- 9. Barrier and STM ---------- */
  const QB = { bar: 'Electron wave through a barrier', stm: 'Scanning tunnelling microscope' };
  window.mountQBarrier = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: tunnelling through a thin barrier',
      'Barrier: with E < V₀ a ball never gets through, but the electron wave leaks out on the far side. Make the barrier thicker and watch T collapse. Microscope: the tip moves over a row of atoms and the tunnelling current follows their shape. Moving the tip 0.1 nm closer multiplies the current by about 8 to 9.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'bar', options: Object.entries(QB) },
       { key: 'E', label: 'Energy E (eV)', min: 0.2, max: 6, step: 0.1, value: 2 }, { key: 'V0', label: 'Height V₀, or work function (eV)', min: 1, max: 6, step: 0.1, value: 4 },
       { key: 'd', label: 'Barrier width, or tip gap (nm)', min: 0.1, max: 1.2, step: 0.02, value: 0.3 }, { key: 't', label: 'Phase, or tip position', min: 0, max: 1, step: 0.01, value: 0.3 }], 4, 0, 0);
    const paint = () => {
      const { m, V0, d, t } = ui.p; let g = '';
      if (m === 'bar') {
        const E = Math.abs(ui.p.E - V0) < 1e-6 ? V0 - 1e-6 : ui.p.E, k = Math.sqrt(E / HB2), q = Math.sqrt(Math.abs(E - V0) / HB2), tun = E < V0;
        const c = tun ? Math.cosh : Math.cos, s = tun ? Math.sinh : Math.sin, sg = tun ? 1 : -1, pd = ce(k * d), dp = [-k * pd[1], k * pd[0]];
        const inn = x => { const u = q * (x - d); return [0, 1].map(i => pd[i] * c(u) + dp[i] / q * s(u)); }, dinn = x => { const u = q * (x - d); return [0, 1].map(i => sg * q * pd[i] * s(u) + dp[i] * c(u)); };
        const p0 = inn(0), d0 = dinn(0), ik = [d0[1] / k, -d0[0] / k], A = [(p0[0] + ik[0]) / 2, (p0[1] + ik[1]) / 2], B = [(p0[0] - ik[0]) / 2, (p0[1] - ik[1]) / 2], T = 1 / ab2(A);
        const psi = x => cdv(x < 0 ? cad(cm(A, ce(k * x)), cm(B, ce(-k * x))) : x < d ? inn(x) : ce(k * x), A), ph = ce(-2 * Math.PI * t), f = x => cm(psi(x), ph)[0];
        const G = graph(30, 40, 540, 300, -1.4, 2, 0, 8), W = graph(30, 40, 540, 300, -1.4, 2, -4, 2.6);
        g += rect(G.px(0), G.py(V0), G.px(d) - G.px(0), G.py(0) - G.py(V0), 'rgba(248,113,113,.2)', 'rgba(232,236,255,.7)') + ln(30, G.py(0), 570, G.py(0), INK, 1.6) + ln(30, G.py(E), 570, G.py(E), C.gold, 1.5, DASH) + txt(36, G.py(E) - 6, 'E', C.gold, 13, 'start') + txt((G.px(0) + G.px(d)) / 2, G.py(0) + 16, 'V₀, d', INK, 12);
        g += W.path(f, C.sky, 2.6, -1.4, 0, '', 500) + W.path(f, ROSE, 2.6, 0, d, '', 200) + W.path(f, GREEN, 2.6, d, 2, '', 500) + txt(130, 365, 'Region I', DIM, 13) + txt(480, 365, 'Region III', DIM, 13);
        const kd = q * d, ap = 16 * E * (V0 - E) / V0 / V0 * Math.exp(-2 * kd);
        RO(ui, [['Transmitted T (exact)', sn(T)], ['Thick-barrier formula', tun && kd > 1 ? sn(ap) : tun ? 'needs k₃d ≫ 1' : 'E > V₀'], ['k₃', tun ? f2(q, 2) + ' per nm' : 'E > V₀'], ['k₃d', tun ? f2(kd, 2) : 'not used'], ['A classical ball', tun ? 'never gets through' : 'always gets through']]);
      } else {
        const kap = Math.sqrt(V0 / HB2), a = 0.25, S = 130, x0 = 45, bump = x => 0.03 * Math.cos(2 * Math.PI * x / a), X = x => x0 + 510 * x / 2, x = 2 * t, sy = 330, prof = u => d - bump(u), I = u => Math.exp(-2 * kap * prof(u)), Imax = Math.exp(-2 * kap * (d - 0.03)), G = graph(x0, 45, 510, 85, 0, 2, 0, 1.1);
        for (let i = 0; i <= 8; i++) g += `<circle cx="${X(i * a)}" cy="${sy + 30}" r="30" fill="#334155" stroke="#94a3b8"/>`;
        const ty = sy - 6 - d * S; g += poly([[X(x), ty], [X(x) - 26, ty - 60], [X(x) + 26, ty - 60]], '#cbd5e1', '#fff') + dot(X(x), ty, C.gold, 5) + ln(X(x), ty + 6, X(x), sy - 2, GREEN, 1 + 3 * I(x) / Imax, 'stroke-dasharray="3 4"') + txt(X(x) + 12, (ty + sy) / 2 + 4, 'e⁻', GREEN, 13, 'start');
        g += `<rect x="${x0 - 8}" y="24" width="530" height="116" rx="8" fill="rgba(7,11,26,.88)" stroke="rgba(232,236,255,.15)"/>` + G.frame('', 'tunnelling current at constant height (largest = 1)') + G.path(u => I(u) / Imax, GREEN, 2.4) + dot(G.px(x), G.py(I(x) / Imax), C.gold, 6);
        RO(ui, [['Gap under the tip', f2(prof(x), 3) + ' nm'], ['Decay constant k₃', f2(kap, 2) + ' per nm'], ['Current ∝ e^(−2k₃d)', sn(I(x))], ['0.1 nm closer multiplies I by', f2(Math.exp(0.2 * kap), 1)], ['Peak to valley current', f2(Math.exp(2 * kap * 0.06), 2) + ' ×']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    player(el, ui, 't', 4, paint); ui.onChange(paint); paint();
  };

  window.NanoKit = { SB, RO, setup, E0, HB2, VIO, DIM, INK, hint, box, rect, graph, second, player, eV, MASS };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanoscale: window.mountNanoScale, sizefx: window.mountSizeFx, bohrnano: window.mountBohrNano, debroglie: window.mountDeBroglie, wavepacket: window.mountWavePacket, shoot: window.mountShoot, nanowell: window.mountNanoWell, qstep: window.mountQStep, qbarrier: window.mountQBarrier });
}
