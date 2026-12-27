// Modern Physics Module 3 (Krane 4.1 to 4.7): electron diffraction, double slits with particles, uncertainty, wave packets, probability.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, poly, crv, seg, ROSE, GREEN } = window.Sims11Kit;
  const { sn } = window.Sims12Kit;
  const { SB, RO, setup, DIM, INK, VIO, hint, box, rect, graph, second, player } = window.NanoKit;
  const GOLD = C.gold, SKY = C.sky, PI = Math.PI, HBAR = 1.054571817e-34, HP = 6.62607015e-34, QE = 1.602176634e-19, ME = 9.1093837e-31;
  const rng = seed => { let s = seed * 7919 + 13; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const gauss = r => Math.sqrt(-2 * Math.log(Math.max(1e-12, r()))) * Math.cos(2 * PI * r());
  const sinc = x => Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x;
  const FAINT = 'rgba(232,236,255,.25)', mn = v => String(v).replace('-', '−');
  const ticks = (G, y, L, fmt = mn) => L.map(v => ln(G.px(v), y, G.px(v), y + 5, FAINT, 1) + txt(G.px(v), y + 18, fmt(v), DIM, 11)).join('');

  /* ---------- 1. Electron diffraction rings ---------- */
  const lamE = V => 1.22643 / Math.sqrt(V * (1 + 0.97847e-6 * V)); // nm, relativistic
  const FOIL = { graphite: ['Graphite', [0.213, 0.123]], gold: ['Gold', [0.2355, 0.2039, 0.1442, 0.1230]], al: ['Aluminium', [0.2338, 0.2025, 0.1431, 0.1221]] };
  const RM = { ring: 'Powder foil (many tiny crystals): rings', spot: 'One single crystal: spots' };
  window.mountRingDiff = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: G. P. Thomson’s electron rings',
      'Electrons are speeded up through V, pass through a thin foil and hit a screen 20 cm away. A foil of many tiny crystals gives rings. One single crystal gives spots. Raise the voltage: the momentum grows, λ = h/p falls, and the whole pattern shrinks. A pattern that obeys λ = h/p at every voltage is the evidence. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Target', value: preset.m || 'ring', options: Object.entries(RM) }, { type: 'select', key: 'f', label: 'Material', value: preset.f || 'graphite', options: Object.entries(FOIL).map(([k, v]) => [k, v[0]]) }, { key: 'V', label: 'Accelerating voltage (kV)', min: 2, max: 20, step: 0.5, value: 5 }], 1, -52, 16);
    second(el);
    const paint = () => {
      const { m, f } = ui.p, U = ui.p.V * 1000, lam = lamE(U), Pj = makeProj(V, 62), D = FOIL[f][1], mm = 0.045, S = [2.3, 0, 0], rad = d => 200 * Math.tan(2 * Math.asin(lam / 2 / d)); let g = '';
      const disc = Array.from({ length: 60 }, (_, i) => Pj(S[0], 2.1 * Math.cos(i * PI / 30), 2.1 * Math.sin(i * PI / 30)));
      g += poly(disc, 'rgba(52,211,153,.10)', 'rgba(232,236,255,.45)', 1.6);
      if (m === 'ring') D.forEach((d, k) => { const r = rad(d) * mm; if (r > 2.1) return; g += crv(Pj, u => [S[0], r * Math.cos(2 * PI * u), r * Math.sin(2 * PI * u)], 80, `rgba(110,231,183,${0.95 - 0.15 * k})`, 4 - 0.6 * k); for (const a of [0, 0.25, 0.5, 0.75]) g += seg(Pj, [-0.9, 0, 0], [S[0], r * Math.cos(2 * PI * a), r * Math.sin(2 * PI * a)], 'rgba(253,230,138,.25)', 1); });
      else for (let h = -9; h <= 9; h++) for (let k = -9; k <= 9; k++) { const s = rad(D[f === 'graphite' ? 0 : 1]) * mm, y = f === 'graphite' ? s * (h + k / 2) : s * h, z = f === 'graphite' ? s * k * 0.866 : s * k, r = Math.hypot(y, z); if (r < 2.05) { const p = Pj(S[0], y, z); g += dot(p[0], p[1], h || k ? '#6ee7b7' : '#fff', Math.max(1.6, 7 - 2.6 * r)); } }
      const c = Pj(...S); if (m === 'ring') g += dot(c[0], c[1], '#fff', 6);
      g += poly([[-0.9, -0.55, -0.55], [-0.9, 0.55, -0.55], [-0.9, 0.55, 0.55], [-0.9, -0.55, 0.55]].map(p => Pj(...p)), 'rgba(253,230,138,.35)', GOLD, 1.6);
      const a = Pj(-3.6, 0, 0), b = Pj(-0.95, 0, 0), t = Pj(-0.9, 0, 0.75), q = Pj(2.3, 0, 2.3); g += arrow(a[0], a[1], b[0], b[1], SKY, 1, 3.5) + txt(a[0], a[1] - 14, 'electrons', SKY, 13) + txt(t[0], t[1] - 4, 'foil', GOLD, 13) + txt(q[0], q[1] - 4, 'screen', DIM, 13) + hint();
      ui.svg.innerHTML = SB(g);
      RO(ui, [['Kinetic energy', f2(U / 1000, 1) + ' keV'], ['λ = h/p', f2(lam * 1000, 1) + ' pm'], ['First ring, 2θ', f2(2 * Math.asin(lam / 2 / D[0]) / RAD, 2) + '°'], ['Radius of first ring', f2(rad(D[0]), 1) + ' mm'], ['Spacing d found', f2(D[0], 3) + ' nm']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2. Double slit with particles ---------- */
  // λ (m), slit separation d, slit width a, distance D
  const PT = { e: ['Electrons, 50 keV', 5.355e-12, 2e-6, 0.5e-6, 0.35], n: ['Neutrons, 0.24 meV', 1.85e-9, 126e-6, 22e-6, 5], he: ['Helium atoms, 0.020 eV', 1.015e-10, 8e-6, 1e-6, 0.64], c: ['C₆₀ molecules, 117 m/s', 4.73e-12, 100e-9, 50e-9, 1.2] };
  const lenU = v => v >= 1e-3 ? f2(v * 1e3) + ' mm' : v >= 1e-6 ? f2(v * 1e6, v < 1e-5 ? 2 : 0) + ' μm' : v >= 1e-9 ? f2(v * 1e9, 2) + ' nm' : f2(v * 1e12, 1) + ' pm';
  window.mountESlit = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: particles, one at a time, through two slits',
      'Every particle makes one small spot. With few hits the picture looks random. With many hits the fringes appear, although each particle came alone. Now switch on the detector that tells which slit was used: the fringes go away and only a broad patch is left. C₆₀: drawn as two neighbouring openings of the grating.',
      [{ type: 'select', key: 'm', label: 'Particle', value: preset.m || 'e', options: Object.entries(PT).map(([k, v]) => [k, v[0]]) }, { type: 'select', key: 'w', label: 'Which-slit detector', value: preset.w || 'off', options: [['off', 'Off'], ['on', 'On']] }, { key: 'lg', label: 'Number of particles: 10 to the power', min: 0, max: 3.5, step: 0.05, value: preset.lg ?? 3 }, { key: 's', label: 'Repeat the experiment (run no.)', min: 1, max: 20, step: 1, value: 1 }], 2, 0, 0);
    second(el); const memo = {};
    const paint = () => {
      const { m, w, s } = ui.p, [name, lam, d, a, D] = PT[m], dy = lam * D / d, N = Math.round(10 ** ui.p.lg), sh = d / 2 / dy, W = 6;
      const I = u => w === 'on' ? (sinc(PI * (u - sh) * a / d) ** 2 + sinc(PI * (u + sh) * a / d) ** 2) / 2 : (Math.cos(PI * u) * sinc(PI * u * a / d)) ** 2;
      const key = m + w + s; if (!memo[key]) { const r = rng(s + (w === 'on' ? 50 : 0)), L = []; while (L.length < 3170) { const u = (2 * r() - 1) * W; if (r() < I(u)) L.push([u, r()]); } memo[key] = L; }
      const H = memo[key].slice(0, N), G = graph(215, 262, 370, 95, -W, W, 0, 1.08); let g = '';
      g += rect(215, 40, 370, 190, '#04070f', FAINT) + H.map(([u, v]) => `<circle cx="${G.px(u).toFixed(1)}" cy="${(46 + 178 * v).toFixed(1)}" r="1.7" fill="#6ee7b7" fill-opacity=".85"/>`).join('') + txt(400, 30, 'screen: ' + N + (N === 1 ? ' particle' : ' particles'), GOLD, 14);
      const bins = 60, h = Array(bins).fill(0); H.forEach(([u]) => h[Math.min(bins - 1, Math.floor((u + W) / 2 / W * bins))]++); const area = Array.from({ length: 600 }, (_, i) => I(-W + 2 * W * i / 600)).reduce((p, q) => p + q, 0) / 600, unit = N / bins / area;
      h.forEach((c, i) => { const y = Math.min(1.08, c / unit); g += rect(G.px(-W + 2 * W * i / bins) + 0.5, G.py(y), 370 / bins - 1, G.py(0) - G.py(y), 'rgba(110,231,183,.35)'); });
      g += G.path(I, VIO, 2.2, undefined, undefined, '', 500) + G.frame('position on the screen, in fringe spacings →', '') + ticks(G, 357, [-4, -2, 0, 2, 4]);
      // apparatus
      const y0 = 135; for (let i = 0; i < 5; i++) g += ln(18 + i * 16, 60, 18 + i * 16, 210, 'rgba(56,189,248,.35)', 2);
      g += rect(100, 40, 8, 62, '#94a3b8') + rect(100, 118, 8, 34, '#94a3b8') + rect(100, 168, 8, 62, '#94a3b8');
      for (const c of [110, 160]) for (let k = 1; k <= 5; k++) { const r = k * 17; g += `<path d="M${104 + r * Math.cos(1.1)} ${c - r * Math.sin(1.1)}A${r} ${r} 0 0 1 ${104 + r * Math.cos(1.1)} ${c + r * Math.sin(1.1)}" fill="none" stroke="rgba(56,189,248,${w === 'on' ? 0.12 : 0.4})" stroke-width="1.5"/>`; }
      if (w === 'on') for (const c of [110, 160]) g += `<ellipse cx="116" cy="${c}" rx="5" ry="12" fill="none" stroke="${ROSE}" stroke-width="3"/>` + txt(136, c + 4, 'seen!', ROSE, 12, 'start');
      g += txt(60, 30, 'beam', SKY, 13) + txt(104, 250, 'slits', DIM, 12) + txt(104, 285, 'not to scale', DIM, 11) + legend([[VIO, 'Predicted', 'line'], ['#6ee7b7', 'Counted', 'line']], 20, 310, 130);
      ui.svg.innerHTML = SB(g); RO(ui, [['λ = h/p', lenU(lam)], ['Slit separation d', lenU(d)], ['Slits to screen D', f2(D) + ' m'], ['Fringe spacing λD/d', w === 'on' ? 'no fringes' : lenU(dy)], ['We learn', w === 'on' ? 'which slit (particle)' : 'the wavelength (wave)']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 3. Measuring a classical wave packet ---------- */
  window.mountWaveMeasure = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: measure the wavelength of a short wave',
      'You lay a ruler along a train of N waves, but it is hard to say exactly where the train starts and ends (pink zones, a fraction ε of one wave). Dividing by N gives the wavelength. A longer train gives a better wavelength, but then the wave is spread over a longer space. The product never improves. The second choice does the same with a clock.',
      [{ type: 'select', key: 'm', label: 'Measure', value: preset.m || 'x', options: [['x', 'Wavelength, with a ruler'], ['t', 'Frequency, with a clock']] }, { key: 'l', label: 'One wave: λ (cm) or T (ms)', min: 5, max: 30, step: 0.1, value: 19.6 }, { key: 'N', label: 'Number of waves N', min: 1, max: 20, step: 1, value: preset.N || 5 }, { key: 'e', label: 'Uncertain fraction ε', min: 0.02, max: 0.3, step: 0.01, value: 0.1 }], 3, 0, 0);
    const paint = () => {
      const { m, l, N, e } = ui.p, L = N * l, X0 = 50, W = 500, full = Math.max(L * 1.12, 100), sc = W / full, x = v => X0 + (v + (full - L) / 2) * sc, y = 170, A = 70, sp = m === 'x'; let g = '', p = [];
      for (let i = 0; i <= 900; i++) { const v = -full / 2 + L / 2 + full * i / 900, f = v < 0 || v > L ? 0 : Math.sin(2 * PI * v / l) * Math.min(1, v / l * 3, (L - v) / l * 3); p.push(x(v).toFixed(1) + ',' + (y - A * f).toFixed(1)); }
      const w = Math.max(3, e * l * sc); g += rect(x(0) - w / 2, 80, w, 180, 'rgba(251,113,133,.35)') + rect(x(L) - w / 2, 80, w, 180, 'rgba(251,113,133,.35)') + txt(x(0), 72, 'start?', ROSE, 13) + txt(x(L), 72, 'end?', ROSE, 13);
      g += ln(X0, y, X0 + W, y, FAINT, 1) + `<polyline points="${p.join(' ')}" fill="none" stroke="${SKY}" stroke-width="2.6"/>`;
      g += arrow((x(0) + x(L)) / 2, 285, x(0), 285, GOLD, 1, 2) + arrow((x(0) + x(L)) / 2, 285, x(L), 285, GOLD, 1, 2) + txt(300, 308, sp ? `Δx ≈ Nλ = ${f2(L, 1)} cm` : `Δt ≈ NT = ${f2(L, 1)} ms`, GOLD, 15);
      g += rect(X0, 325, W, 26, 'rgba(253,230,138,.12)', FAINT); const st = full > 300 ? 50 : full > 120 ? 20 : 10; for (let v = 0; v <= full; v += st) g += ln(X0 + v * sc, 325, X0 + v * sc, 337, INK, 1.2) + txt(X0 + v * sc, 366, v, DIM, 11);
      g += txt(X0 + W, 385, sp ? 'ruler (cm)' : 'clock (ms)', DIM, 12, 'end') + txt(300, 36, sp ? `λ = ${f2(l, 1)} ± ${f2(e * l / N, 2)} cm` : `f = ${f2(1000 / l, 1)} ± ${f2(1000 * e / L, 2)} Hz`, INK, 18); ui.svg.innerHTML = SB(g);
      RO(ui, sp ? [['Length of the wave Δx', f2(L, 1) + ' cm'], ['Δλ ~ ελ/N', f2(e * l / N, 3) + ' cm'], ['Product Δx Δλ', f2(e * l * l, 1) + ' cm²'], ['ελ²', f2(e * l * l, 1) + ' cm²'], ['Longer wave?', 'same product']] : [['Duration Δt', f2(L, 1) + ' ms'], ['ΔT ~ εT/N', f2(e * l / N, 3) + ' ms'], ['Δf = ΔT/T²', f2(1000 * e / L, 2) + ' Hz'], ['Product Δf Δt', f2(e)], ['ε', f2(e)]]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 4. Single slit and Heisenberg ---------- */
  window.mountSlitUnc = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: squeeze the beam, and it spreads',
      'Electrons fly to the right and must pass a slit of width a. Passing the slit fixes their sideways position to Δx = a. The price is a sideways momentum of about ħ/a. Close the slit and watch the pink arrow and the pattern grow. The violet curve is the diffraction pattern on the screen.',
      [{ type: 'select', key: 'm', label: 'Particle', value: preset.m || 'e', options: [['e', 'Electrons'], ['p', 'Protons (shorter wavelength)']] }, { key: 'a', label: 'Slit width a (nm)', min: 0.3, max: 4, step: 0.05, value: preset.a || 1 }, { key: 'V', label: 'Accelerating voltage (V)', min: 20, max: 400, step: 5, value: 100 }], 2, 0, 0);
    const paint = () => {
      const { m, a, V } = ui.p, lam = m === 'p' ? 0.028602 / Math.sqrt(V) : lamE(V), s1 = Math.min(1, lam / a), th = Math.asin(s1), tu = lam / 2 / PI / a, h = Math.min(140, 34 * a) / 2, xs = 190, xD = 470, y = 200; let g = '';
      for (let i = 0; i < 9; i++) g += arrow(20, 60 + i * 35, 120, 60 + i * 35, 'rgba(56,189,248,.55)', 1, 1.6);
      g += rect(xs - 6, 20, 12, y - h - 20, '#94a3b8') + rect(xs - 6, y + h, 12, 380 - y - h, '#94a3b8');
      const T = Math.min(5, Math.tan(th)); g += `<clipPath id="suc"><rect x="${xs}" y="20" width="${xD - xs}" height="360"/></clipPath><g clip-path="url(#suc)">` + poly([[xs, y - h], [xD, y - h - (xD - xs) * T], [xD, y + h + (xD - xs) * T], [xs, y + h]], 'rgba(56,189,248,.13)') + poly([[xs, y - h], [xD, y - h - (xD - xs) * tu], [xD, y + h + (xD - xs) * tu], [xs, y + h]], 'rgba(253,230,138,.18)') + '</g>';
      g += ln(xD, 20, xD, 380, INK, 3); const p = []; for (let v = 20; v <= 380; v += 1) { const t = Math.atan((v - y) / (xD - xs)); p.push(`${(xD + 4 + 105 * sinc(PI * a * Math.sin(t) / lam) ** 2).toFixed(1)},${v}`); } g += `<polyline points="${p.join(' ')}" fill="none" stroke="${VIO}" stroke-width="2.6"/>`;
      const P = 130, q = Math.min(150, 5 * P * tu); g += arrow(xs + 40, y, xs + 40 + P, y, SKY, 1, 3) + txt(xs + 45 + P, y + 4, 'p_y', SKY, 14, 'start') + arrow(xs + 40, y, xs + 40, y - Math.max(3, q), ROSE, 1, 3.4) + arrow(xs + 40, y, xs + 40, y + Math.max(3, q), ROSE, 1, 3.4) + txt(xs + 48, y - Math.max(14, q) - 2, 'Δp_x (drawn 5×)', ROSE, 14, 'start');
      g += arrow(xs - 24, y, xs - 24, y - h, GOLD, 1, 2) + arrow(xs - 24, y, xs - 24, y + h, GOLD, 1, 2) + rect(xs - 78, y - 11, 44, 20, 'rgba(7,11,26,.85)') + txt(xs - 34, y + 4, 'Δx = a', GOLD, 13, 'end') + txt(xD - 6, 34, 'screen', DIM, 12, 'end') + legend([[SKY, 'Central peak', 'line'], [GOLD, 'Spread from ħ/a', 'line']], 200, 346, 150); ui.svg.innerHTML = SB(g);
      RO(ui, [['λ = h/p', f2(lam * 1000, 0) + ' pm'], ['Δpₓ ~ ħ/a', sn(HBAR / a * 1e9) + ' kg m/s'], ['Angle from ħ/a', f2(Math.atan(tu) / RAD, 1) + '°'], ['First minimum, sin θ = λ/a', lam < a ? f2(th / RAD, 1) + '°' : 'none (λ > a)'], ['Δx Δpₓ', '~ ħ, always']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 5. Energy and time ---------- */
  // rest or excitation energy (eV), lifetime (s)
  const LF = { rho: ['ρ meson', 765e6, 4.4e-24], pi0: ['π⁰ meson', 135e6, 8.3e-17], pic: ['Charged π meson', 140e6, 26e-9], at: ['Excited atom (n = 2 of H)', 10.2, 1.6e-9], own: ['Your own particle (100 MeV)', 1e8, 0] };
  const eU = v => v >= 1e6 ? f2(v / 1e6, 1) + ' MeV' : v >= 1e3 ? f2(v / 1e3, 1) + ' keV' : v >= 0.01 ? f2(v, 2) + ' eV' : sn(v) + ' eV';
  window.mountEnergyTime = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a short life means an uncertain energy',
      'The energy of many identical particles is measured. Left: the results on the true energy scale. Right: the same curve magnified until its width ΔE = ħ/τ fills the picture. For the ρ meson the spread is easy to see. For long-lived particles the line on the left is as thin as it can be drawn. The lifetime slider works for your own particle.',
      [{ type: 'select', key: 'm', label: 'Particle', value: preset.m || 'rho', options: Object.entries(LF).map(([k, v]) => [k, v[0]]) }, { key: 'lg', label: 'Lifetime of your own particle: 10 to the power (s)', min: -24, max: -8, step: 0.1, value: -23 }], 1, 0, 0);
    const paint = () => {
      const [name, E0, t0] = LF[ui.p.m], tau = t0 || 10 ** ui.p.lg, dE = HBAR / QE / tau, q = dE / E0, L = (x, w) => (w / 2) ** 2 / (x * x + (w / 2) ** 2), G = graph(35, 60, 245, 270, 0, 2, 0, 1.1), Z = graph(330, 60, 245, 270, -4, 4, 0, 1.1); let g = '';
      g += G.path(x => L(x - 1, Math.max(q, 0.006)), VIO, 2.6, undefined, undefined, '', 800) + G.frame('measured energy ÷ E₀ →', 'number of results: true scale') + ticks(G, 330, [0, 0.5, 1, 1.5, 2]);
      g += Z.fill(x => L(x, 1), 'rgba(167,139,250,.18)', -4, 4) + Z.path(x => L(x, 1), VIO, 2.6) + Z.frame('energy − E₀, in units of ΔE →', 'magnified') + ticks(Z, 330, [-4, -2, 0, 2, 4]) + arrow(Z.px(0), Z.py(0.5), Z.px(-0.5), Z.py(0.5), GOLD, 1, 2) + arrow(Z.px(0), Z.py(0.5), Z.px(0.5), Z.py(0.5), GOLD, 1, 2) + txt(Z.px(0.8), Z.py(0.5) + 5, 'ΔE = ' + eU(dE), GOLD, 13, 'start') + txt(300, 28, name + ': τ = ' + sn(tau) + ' s', INK, 15); ui.svg.innerHTML = SB(g);
      RO(ui, [['Lifetime τ', sn(tau) + ' s'], ['ΔE ~ ħ/τ', eU(dE)], ['ΔE ÷ E₀', sn(q)], ['Can we see it?', q > 1e-3 ? 'yes, clearly' : q > 1e-8 ? 'only with great care' : 'no'], ['Used to find', q > 1e-3 ? 'the lifetime' : '—']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 6. Statistical meaning of Δp, and confinement ---------- */
  const CF = { e: ['Electron', ME], p: ['Proton', 1.67262e-27], b: ['Cricket ball (0.16 kg)', 0.16] };
  window.mountPStat = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: Δp is a standard deviation',
      'First choice: each electron that leaves a slit gives one value of pₓ. The bars count them. The average is zero, but the spread is not. Second choice: shut a particle in a region of width Δx. It must have a momentum of about ħ/Δx, and so a kinetic energy. An electron shut in a nucleus would need about 20 MeV.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'hist', options: [['hist', 'Many measurements of pₓ'], ['conf', 'Energy of a confined particle']] }, { type: 'select', key: 'p', label: 'Particle', value: preset.p || 'e', options: Object.entries(CF).map(([k, v]) => [k, v[0]]) }, { key: 'a', label: 'Slit width a (nm)', min: 0.2, max: 2, step: 0.05, value: 0.5 }, { key: 'lg', label: 'Number of particles: 10 to the power', min: 0.7, max: 4, step: 0.1, value: 3 }, { key: 'x', label: 'Region Δx: 10 to the power (m)', min: -15, max: -6, step: 0.1, value: preset.x ?? -14 }], 3, 0, 0);
    second(el);
    const paint = () => {
      const { m, a } = ui.p; let g = '';
      if (m === 'hist') {
        const N = Math.round(10 ** ui.p.lg), s = HBAR / (a * 1e-9) * 1e25, r = rng(3), W = 16, B = 32, h = Array(B).fill(0); let S = 0, Q = 0; for (let i = 0; i < N; i++) { const p = s * gauss(r); S += p; Q += p * p; const k = Math.floor((p + W) / 2 / W * B); if (k >= 0 && k < B) h[k]++; }
        const rms = Math.sqrt(Math.max(0, Q / N - (S / N) ** 2)), pk = Math.max(...h), G = graph(40, 60, 520, 270, -W, W, 0, 1.15); h.forEach((c, i) => { g += rect(40 + 520 * i / B + 1, G.py(c / pk), 520 / B - 2, G.py(0) - G.py(c / pk), 'rgba(56,189,248,.55)'); });
        g += G.path(x => N * (2 * W / B) / s / Math.sqrt(2 * PI) * Math.exp(-x * x / 2 / s / s) / pk, VIO, 2.4) + G.frame('pₓ (10⁻²⁵ kg m/s) →', 'number of particles') + ticks(G, 330, [-15, -10, -5, 0, 5, 10, 15]) + arrow(G.px(0), G.py(0.55), G.px(-rms), G.py(0.55), GOLD, 1, 2.6) + arrow(G.px(0), G.py(0.55), G.px(rms), G.py(0.55), GOLD, 1, 2.6) + txt(G.px(rms) + 8, G.py(0.55) + 5, 'Δpₓ', GOLD, 15, 'start');
        RO(ui, [['Particles', N], ['Average of pₓ', mn(f2(S / N, 2)) + ' × 10⁻²⁵'], ['Δpₓ = √((pₓ²)ₐᵥ − (pₓ,ₐᵥ)²)', f2(rms, 2) + ' × 10⁻²⁵ kg m/s'], ['ħ/a', f2(s, 2) + ' × 10⁻²⁵ kg m/s'], ['Region Δx = a', f2(a) + ' nm']]);
      } else {
        const [nm, M] = CF[ui.p.p], c = 2.998e8, K = x => { const pc = HBAR / x * c, R = M * c * c; return pc * pc / (Math.sqrt(pc * pc + R * R) + R) / QE; }, x = 10 ** ui.p.x, k = K(x), big = ui.p.p === 'b', lo = big ? -75 : -12, hi = big ? -25 : 9, G = graph(62, 45, 510, 280, -15, -6, lo, hi);
        g += rect(G.px(-14.3), 45, G.px(-13.8) - G.px(-14.3), 280, 'rgba(251,113,133,.18)') + txt(G.px(-14.05), 38, 'nucleus', ROSE, 12) + rect(G.px(-10.2), 45, G.px(-9.7) - G.px(-10.2), 280, 'rgba(56,189,248,.18)') + txt(G.px(-9.95), 38, 'atom', SKY, 12);
        g += G.path(u => Math.log10(K(10 ** u)), VIO, 2.8) + G.frame('log₁₀ of Δx (m) →', '') + ticks(G, 325, [-15, -13, -11, -9, -7]) + (big ? [-75, -65, -55, -45, -35, -25] : [-12, -9, -6, -3, 0, 3, 6, 9]).map(v => txt(56, G.py(v) + 4, mn(v), DIM, 11, 'end')).join('') + txt(72, 316, 'upright: log₁₀ of K (eV)', DIM, 12, 'start') + dot(G.px(ui.p.x), G.py(Math.log10(k)), GOLD, 8);
        RO(ui, [['Particle', nm], ['Region Δx', sn(x) + ' m'], ['Δp ~ ħ/Δx', sn(HBAR / x) + ' kg m/s'], ['Kinetic energy', eU(k)], ['Compare', x < 5e-14 ? 'β electrons: about 1 MeV' : x < 1e-9 && x > 3e-11 ? 'atomic electrons: a few eV' : 'room temperature: 0.026 eV']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 7. Building a wave packet ---------- */
  const PB = { two: 'Two waves: beats', sum: 'Many waves, step 0.5', sinc: 'All wavelengths in a range (same strength)', gauss: 'All wavelengths, Gaussian strength' };
  window.mountPackBuild = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: build a wave packet',
      'The middle wavelength is always 10. The small picture at the top shows which wavelengths are used and how strongly. Two waves give beats. More waves leave fewer places where the sum is large, but the pattern still repeats for ever. Only a continuous range of wavelengths gives one single packet. Widen the range and the packet gets narrower.',
      [{ type: 'select', key: 'm', label: 'Waves added', value: preset.m || 'sum', options: Object.entries(PB) }, { key: 'R', label: 'Wavelengths from 10 − R to 10 + R:  R', min: 0.5, max: 3, step: 0.5, value: preset.R || 1 }, { key: 'z', label: 'Show x from −X to X:  X', min: 50, max: 400, step: 10, value: 100 }], 2, 0, 0);
    const paint = () => {
      const { m, R, z } = ui.p, L = m === 'two' ? [10 - R, 10 + R] : Array.from({ length: Math.round(4 * R) + 1 }, (_, i) => 10 - R + i / 2), k0 = 2 * PI / 10, dk = 2 * PI * 2 * R / 100, G = graph(24, 130, 552, 215, -z, z, -1.1, 1.1), T = graph(170, 34, 260, 60, 6, 14, 0, 1.1); let g = '', f, e = null;
      if (m === 'two' || m === 'sum') { f = x => L.reduce((s, l) => s + Math.cos(2 * PI * x / l), 0) / L.length; L.forEach(l => { g += ln(T.px(l), T.py(0), T.px(l), T.py(1), GOLD, 3); }); if (m === 'two') { const q = PI * (1 / L[0] - 1 / L[1]); e = x => Math.cos(q * x); } }
      else if (m === 'sinc') { e = x => sinc(dk * x / 2); f = x => e(x) * Math.cos(k0 * x); g += rect(T.px(10 - R), T.py(1), T.px(10 + R) - T.px(10 - R), T.py(0) - T.py(1), 'rgba(253,230,138,.6)'); }
      else { const s = dk / 4; e = x => Math.exp(-((s * x) ** 2) / 2); f = x => e(x) * Math.cos(k0 * x); g += T.fill(l => Math.exp(-((2 * PI / l - k0) ** 2) / 2 / s / s), 'rgba(253,230,138,.6)', 6, 14); }
      g += T.frame('', '') + ticks(T, 94, [7, 10, 13]) + txt(300, 24, 'wavelengths used', GOLD, 13) + ln(24, G.py(0), 576, G.py(0), FAINT, 1) + G.path(f, SKY, 1.7, undefined, undefined, '', Math.round(12 * z)) + (e ? G.path(e, VIO, 1.8, undefined, undefined, '', 600) + G.path(x => -e(x), VIO, 1.8, undefined, undefined, '', 600) : '') + ticks(G, 345, [-z, -z / 2, 0, z / 2, z]) + txt(576, 384, 'x →', DIM, 12, 'end'); ui.svg.innerHTML = SB(g);
      const w = m === 'gauss' ? 2 / (dk / 4) : 100 / (2 * R);
      RO(ui, [['Waves added', m === 'two' || m === 'sum' ? L.length : 'infinitely many'], ['Range Δλ', f2(2 * R, 1)], ['Packet size Δx ≈', f2(w, 0)], ['Δx Δλ', f2(w * 2 * R, 0) + (m === 'gauss' ? '' : ' = λ₀²')], ['Repeats?', m === 'two' || m === 'sum' ? 'yes, for ever' : 'no: one packet']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 8. Phase speed and group speed ---------- */
  const GM = { mat: 'De Broglie waves of an electron', light: 'Light in empty space (same speed)', own: 'Book example: choose the speeds' };
  window.mountGroupMove = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: phase speed and group speed',
      'Two waves travel to the right (top) and are added (bottom). The pink dot rides on a crest. The gold dot rides on the hump of the envelope. For the de Broglie waves of an electron the hump moves at twice the speed of the crests, and the hump is what moves with the electron. For light in empty space both speeds are equal. In the book example (λ₁ = 9, λ₂ = 11, v₁ = 6, v₂ = 4) the hump moves at 15, faster than both waves. The speed sliders work only there.',
      [{ type: 'select', key: 'm', label: 'Waves', value: preset.m || 'mat', options: Object.entries(GM) }, { key: 'l1', label: 'λ₁', min: 6, max: 14, step: 0.5, value: 9 }, { key: 'l2', label: 'λ₂', min: 6, max: 14, step: 0.5, value: 11 }, { key: 'v1', label: 'v₁', min: 0, max: 10, step: 0.5, value: 6 }, { key: 'v2', label: 'v₂', min: 0, max: 10, step: 0.5, value: 4 }, { key: 't', label: 'Time t', min: 0, max: 6, step: 0.02, value: 1 }], 5, 0, 0);
    const paint = () => {
      const { m, l1, t } = ui.p, l2 = ui.p.l2 === l1 ? l1 + 0.01 : ui.p.l2, V = (l, u) => m === 'own' ? u : m === 'light' ? 6 : 54 / l, v1 = V(l1, ui.p.v1), v2 = V(l2, ui.p.v2), k1 = 2 * PI / l1, k2 = 2 * PI / l2, w1 = k1 * v1, w2 = k2 * v2, vg = (w1 - w2) / (k1 - k2), vp = (w1 + w2) / (k1 + k2), P = 2 * PI / Math.abs(k1 - k2);
      const f1 = x => Math.cos(k1 * x - w1 * t), f2_ = x => Math.cos(k2 * x - w2 * t), A = graph(24, 30, 361, 50, -50, 48, -1.1, 1.1), B = graph(24, 92, 361, 50, -50, 48, -1.1, 1.1), G = graph(24, 175, 552, 165, -50, 100, -1.1, 1.1), env = x => Math.cos((k1 - k2) / 2 * x - (w1 - w2) / 2 * t); let g = '';
      g += A.path(f1, SKY, 1.6, undefined, undefined, '', 700) + B.path(f2_, GREEN, 1.6, undefined, undefined, '', 700) + txt(28, 24, `λ₁ = ${l1}, v₁ = ${f2(v1)}`, SKY, 12, 'start') + txt(28, 90, `λ₂ = ${f2(l2, 1)}, v₂ = ${f2(v2)}`, GREEN, 12, 'start');
      g += G.path(env, VIO, 1.8, undefined, undefined, '', 500) + G.path(x => -env(x), VIO, 1.8, undefined, undefined, '', 500) + G.path(x => (f1(x) + f2_(x)) / 2, INK, 2, undefined, undefined, '', 900) + ln(24, G.py(0), 576, G.py(0), FAINT, 1) + ticks(G, 340, [-50, -25, 0, 25, 50, 75, 100]) + ln(G.px(0), 165, G.px(0), 340, FAINT, 1, DASH) + txt(576, 380, 'x →', DIM, 12, 'end');
      let xg = vg * t; while (xg > 100) xg -= P; while (xg < -50) xg += P; const s = Math.sign(env(xg)) || 1; if (xg <= 100) g += dot(G.px(xg), G.py(1), GOLD, 7); const xp = vp * t; if (xp < 100) g += dot(G.px(xp), G.py(Math.cos(0) * env(xp)), ROSE, 6);
      g += legend([[GOLD, 'Hump: group speed', 'dot'], [ROSE, 'Crest: phase speed', 'dot']], 400, 6, 172); ui.svg.innerHTML = SB(g);
      RO(ui, [['Group speed Δω/Δk', mn(f2(vg))], ['Phase speed ω/k', f2(vp)], ['Group ÷ phase', vp ? mn(f2(vg / vp)) : '—'], ['Hump has moved', mn(f2(vg * t, 1))], ['Shape', Math.abs(v1 - v2) < 1e-6 ? 'kept: v is the same for all λ' : 'crests slide through the hump']]);
    };
    player(el, ui, 't', 12, paint); ui.onChange(paint); paint();
  };

  /* ---------- 9. Spreading ---------- */
  const SP = { e: ['Electron', 0.115768, 'fs', 1e-15], p: ['Proton', 0.0630, 'ps', 1e-12], c: ['C₆₀ molecule', 0.0882, 'ns', 1e-9] };
  window.mountSpread = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a narrow packet spreads faster',
      'Two packets start with widths Δx₀ (blue and pink). The left picture shows them at time t. The graph shows Δx = √(Δx₀² + (ħt/mΔx₀)²). The packet that starts narrower is soon the wider one, because a small Δx₀ needs a large Δp. Press Play.',
      [{ type: 'select', key: 'm', label: 'Particle', value: preset.m || 'e', options: Object.entries(SP).map(([k, v]) => [k, v[0]]) }, { key: 'a', label: 'Blue: Δx₀ (nm)', min: 0.2, max: 2, step: 0.05, value: 0.5 }, { key: 'b', label: 'Pink: Δx₀ (nm)', min: 0.2, max: 2, step: 0.05, value: 1.5 }, { key: 't', label: 'Time t (fs, ps or ns)', min: 0, max: 30, step: 0.1, value: 8 }], 3, 0, 0);
    const paint = () => {
      const { m, a, b, t } = ui.p, [nm, h, u, su] = SP[m], D = (x, s) => Math.hypot(x, h * s / x), da = D(a, t), db = D(b, t), G = graph(345, 50, 230, 280, 0, 30, 0, 10), A = graph(30, 50, 270, 130, -8, 8, 0, 1.05), B = graph(30, 210, 270, 130, -8, 8, 0, 1.05); let g = '';
      const pk = (Q, x, d, c, cf) => Q.fill(v => x / d * Math.exp(-v * v / 2 / d / d), cf, -8, 8) + Q.path(v => x / d * Math.exp(-v * v / 2 / d / d), c, 2.4) + Q.path(v => Math.exp(-v * v / 2 / x / x), FAINT, 1.4, undefined, undefined, DASH) + ln(30, Q.py(0), 300, Q.py(0), FAINT, 1) + txt(296, Q.py(0) - 112, 'Δx = ' + f2(d) + ' nm', c, 13, 'end');
      g += pk(A, a, da, SKY, 'rgba(56,189,248,.2)') + pk(B, b, db, ROSE, 'rgba(251,113,133,.2)') + ticks(B, 340, [-8, -4, 0, 4, 8]) + txt(300, 380, 'position (nm); dashed: t = 0', DIM, 12, 'end') + txt(30, 34, 'chance of finding the particle', DIM, 12, 'start');
      g += G.path(s => Math.min(10, D(a, s)), SKY, 2.6) + G.path(s => Math.min(10, D(b, s)), ROSE, 2.6) + G.frame(`time (${u}) →`, 'Δx (nm)') + ticks(G, 330, [0, 10, 20, 30]) + [0, 5, 10].map(v => txt(339, G.py(v) + 4, v, DIM, 11, 'end')).join('') + dot(G.px(t), G.py(Math.min(10, da)), SKY, 7) + dot(G.px(t), G.py(Math.min(10, db)), ROSE, 7); ui.svg.innerHTML = SB(g);
      RO(ui, [['Particle', nm], ['Δv, blue: ħ/mΔx₀', sn(h / a * 1e-9 / su) + ' m/s'], ['Δv, pink', sn(h / b * 1e-9 / su) + ' m/s'], ['Blue doubles its width in', f2(Math.sqrt(3) * a * a / h, 1) + ' ' + u], ['Wider now', Math.abs(da - db) < 0.005 ? 'equal' : da > db ? 'blue' : 'pink']]);
    };
    player(el, ui, 't', 8, paint); ui.onChange(paint); paint();
  };

  /* ---------- 10. Random single results, regular averages ---------- */
  window.mountChance = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: one result is random, many are not',
      'Atom: the distance of the electron from the nucleus is measured once in each of N hydrogen atoms, all prepared in the same way. The results differ, yet the bars approach the violet curve of quantum theory. Mirror: a half-silvered mirror lets each photon through or reflects it. Nobody can say what the next photon will do, but the share that goes through settles near one half. Change the run number for a fresh set of results.',
      [{ type: 'select', key: 'm', label: 'Experiment', value: preset.m || 'atom', options: [['atom', 'Position of the electron in identical atoms'], ['mirror', 'Photons at a half-silvered mirror']] }, { key: 'lg', label: 'Number of measurements: 10 to the power', min: 0, max: 4, step: 0.05, value: 1.5 }, { key: 's', label: 'Run number', min: 1, max: 30, step: 1, value: 1 }], 2, 0, 0);
    const paint = () => {
      const { m, lg, s } = ui.p, N = Math.round(10 ** lg), r = rng(s + 100); let g = '';
      if (m === 'atom') {
        const B = 30, X = 6, h = Array(B).fill(0), P = x => 4 * x * x * Math.exp(-2 * x); let S = 0, last = 0; const pts = []; for (let i = 0; i < N; i++) { const x = -Math.log(Math.max(1e-12, r() * r() * r())) / 2, c = 2 * r() - 1, f = 2 * PI * r(); S += x; last = x; if (x < X) h[Math.floor(x / X * B)]++; if (i < 2500) pts.push([x * Math.sqrt(1 - c * c) * Math.cos(f), x * c]); }
        const G = graph(300, 50, 280, 280, 0, X, 0, Math.max(0.7, ...h.map(c => c / N / (X / B))) * 1.05); h.forEach((c, i) => { const y = c / N / (X / B); g += rect(300 + 280 * i / B + 0.5, G.py(y), 280 / B - 1, G.py(0) - G.py(y), 'rgba(56,189,248,.5)'); });
        g += G.path(P, VIO, 2.6) + G.frame('distance from the nucleus ÷ a₀ →', 'share of the results') + ticks(G, 330, [0, 1, 2, 3, 4, 5, 6]) + pts.map(([x, y]) => Math.hypot(x, y) < 4.4 ? `<circle cx="${(145 + 29 * x).toFixed(1)}" cy="${(195 - 29 * y).toFixed(1)}" r="1.7" fill="#7dd3fc" fill-opacity=".75"/>` : '').join('') + dot(145, 195, C.pos, 4) + txt(145, 40, 'where the electron was found', DIM, 12) + txt(145, 372, 'one dot = one atom', DIM, 12);
        RO(ui, [['Atoms measured', N], ['Last result', f2(last) + ' a₀'], ['Average of all', f2(S / N) + ' a₀'], ['Predicted average', '1.50 a₀'], ['Next single result', 'cannot be predicted']]);
      } else {
        let H = 0; const G = graph(50, 60, 520, 270, 0, 4, 0, 1), p = []; for (let i = 1; i <= N; i++) { if (r() < 0.5) H++; if (i < 60 || i % Math.ceil(i / 60) === 0 || i === N) p.push(G.px(Math.log10(i)).toFixed(1) + ',' + G.py(H / i).toFixed(1)); }
        g += G.fill(x => 0.5 + 0.5 / Math.sqrt(10 ** x), 'rgba(167,139,250,.14)', 0, 4, 0) + G.fill(x => Math.max(0, 0.5 - 0.5 / Math.sqrt(10 ** x)), '#0b1022', 0, 4, 0) + ln(50, G.py(0.5), 570, G.py(0.5), GOLD, 1.4, DASH) + `<polyline points="${p.join(' ')}" fill="none" stroke="${SKY}" stroke-width="2.4"/>` + G.frame('number of photons →', 'share that goes through') + ticks(G, 330, [0, 1, 2, 3, 4], v => String(10 ** v)) + [0, 0.5, 1].map(v => txt(44, G.py(v) + 4, v, DIM, 11, 'end')).join('') + dot(G.px(Math.log10(N)), G.py(H / N), GOLD, 7) + txt(560, 84, 'band: 0.5 ± 0.5/√N', VIO, 12, 'end');
        RO(ui, [['Photons sent N', N], ['Went through', H], ['Share that went through', f2(H / N, 3)], ['Usual spread 0.5/√N', f2(0.5 / Math.sqrt(N), 3)], ['Next photon', 'cannot be predicted']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 11. Add amplitudes, then square ---------- */
  window.mountPsiAmp = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: add the amplitudes, then square',
      'A particle can reach a point of the screen by slit 1 or by slit 2. Each way has an amplitude, drawn as an arrow. The angle between the arrows depends on the path difference. Quantum rule: join the arrows, then square the length of the sum (gold). Classical rule: square each and add (dashed). Only the first gives fringes.',
      [{ type: 'select', key: 'm', label: 'Slits open', value: preset.m || 'both', options: [['both', 'Both slits'], ['one', 'Only slit 1'], ['two', 'Only slit 2']] }, { key: 'a', label: 'Amplitude A₁', min: 0, max: 1, step: 0.05, value: 1 }, { key: 'b', label: 'Amplitude A₂', min: 0, max: 1, step: 0.05, value: 1 }, { key: 'd', label: 'Path difference ÷ λ', min: 0, max: 2, step: 0.01, value: preset.d ?? 0.2 }], 3, 0, 0);
    const paint = () => {
      const { m, d } = ui.p, a = m === 'two' ? 0 : ui.p.a, b = m === 'one' ? 0 : ui.p.b, f = 2 * PI * d, S = 62, o = [85, 215], p1 = [o[0] + S * a, o[1]], p2 = [p1[0] + S * b * Math.cos(f), p1[1] - S * b * Math.sin(f)], I = u => a * a + b * b + 2 * a * b * Math.cos(2 * PI * u), G = graph(300, 60, 275, 270, 0, 2, 0, 4.2), v = I(d); let g = '';
      g += `<circle cx="${p1[0]}" cy="${p1[1]}" r="${(S * b).toFixed(1)}" fill="none" stroke="${FAINT}" stroke-dasharray="4 4"/>` + (a > 0.02 ? arrow(o[0], o[1], p1[0], p1[1], SKY, 1, 3.4) + txt((o[0] + p1[0]) / 2, o[1] + 20, 'A₁', SKY, 14) : '') + (b > 0.02 ? arrow(p1[0], p1[1], p2[0], p2[1], GREEN, 1, 3.4) + txt(p2[0] + 14, p2[1] + (Math.sin(f) >= 0 ? -8 : 16), 'A₂', GREEN, 14) : '') + (v > 0.004 ? arrow(o[0], o[1], p2[0], p2[1], GOLD, 1, 4) : dot(o[0], o[1], GOLD, 6)) + txt(140, 50, 'arrows joined tip to tail', DIM, 12) + txt(140, 360, 'gold arrow: A₁ + A₂', GOLD, 13);
      g += G.path(I, VIO, 2.8) + ln(300, G.py(a * a + b * b), 575, G.py(a * a + b * b), ROSE, 1.8, DASH) + G.frame('path difference ÷ λ →', 'probability') + ticks(G, 330, [0, 0.5, 1, 1.5, 2]) + [0, 1, 2, 3, 4].map(q => txt(294, G.py(q) + 4, q, DIM, 11, 'end')).join('') + dot(G.px(d), G.py(v), GOLD, 7) + txt(570, G.py(a * a + b * b) - 6, 'classical: A₁² + A₂²', ROSE, 12, 'end'); ui.svg.innerHTML = SB(g);
      RO(ui, [['Phase angle', f2(360 * d, 0) + '°'], ['Quantum |A₁ + A₂|²', f2(v)], ['Classical A₁² + A₂²', f2(a * a + b * b)], ['Here', v > a * a + b * b + 0.005 ? 'more than the sum' : v < a * a + b * b - 0.005 ? 'less than the sum' : 'equal'], ['One slit alone', f2(a * a) + ' or ' + f2(b * b)]]);
    };
    ui.onChange(paint); paint();
  };

  window.ModernKit = { rng, gauss, sinc, ticks, mn, eU, FAINT, HBAR, HP, QE, ME };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { ringdiff: window.mountRingDiff, eslit: window.mountESlit, wavemeasure: window.mountWaveMeasure, slitunc: window.mountSlitUnc, energytime: window.mountEnergyTime, pstat: window.mountPStat, packbuild: window.mountPackBuild, groupmove: window.mountGroupMove, spread: window.mountSpread, chance: window.mountChance, psiamp: window.mountPsiAmp });
}
