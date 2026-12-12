// Modern Physics simulators: one for every syllabus unit.
{
  const { C, W, H, S, X, Y, f2, shell, readouts, loop, arrow } = window.SimKit;
  const line = (x1, y1, x2, y2, c, w = 1.5, extra = '') => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const text = (x, y, t, c = C.ink, size = 13, anchor = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const poly = (pts, c, w = 2, extra = '') => `<polyline points="${pts.filter(p => isFinite(p[0]) && isFinite(p[1])).map(p => `${(+p[0]).toFixed(1)},${(+p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  function plot(box, series, xr, yr, labels = {}) {
    const px = x => box.x + (x - xr[0]) / (xr[1] - xr[0]) * box.w, py = y => box.y + box.h - (y - yr[0]) / (yr[1] - yr[0]) * box.h;
    const cl = v => Math.max(box.y - 1, Math.min(box.y + box.h + 1, v));
    let g = `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="rgba(255,255,255,.03)" rx="6"/>`;
    for (const s of series) {
      if (s.pts) g += poly(s.pts.map(p => [px(p[0]), cl(py(p[1]))]), s.color, s.w || 2, s.dash ? 'stroke-dasharray="5 4"' : '');
      if (s.vline !== undefined) g += line(px(s.vline), box.y, px(s.vline), box.y + box.h, s.color, 1, 'stroke-dasharray="4 4"');
      if (s.hline !== undefined) g += line(box.x, cl(py(s.hline)), box.x + box.w, cl(py(s.hline)), s.color, 1, 'stroke-dasharray="4 4"');
      if (s.dot) g += `<circle cx="${px(s.dot[0]).toFixed(1)}" cy="${cl(py(s.dot[1])).toFixed(1)}" r="5" fill="${s.color}"/>`;
      if (s.bars) for (const [x, y, w] of s.bars) g += `<rect x="${px(x - w / 2).toFixed(1)}" y="${cl(py(y)).toFixed(1)}" width="${Math.max(1, px(x + w / 2) - px(x - w / 2)).toFixed(1)}" height="${(box.y + box.h - cl(py(y))).toFixed(1)}" fill="${s.color}"/>`;
    }
    if (labels.x) g += text(box.x + box.w - 4, box.y + box.h - 6, labels.x, 'rgba(232,236,255,.6)', 11, 'end');
    if (labels.y) g += text(box.x + 6, box.y + 14, labels.y, 'rgba(232,236,255,.6)', 11, 'start');
    return g;
  }
  const rad = d => d * Math.PI / 180;
  const wlHue = l => l < 440 ? 270 - (l - 380) / 60 * 30 : l < 490 ? 240 - (l - 440) / 50 * 50 : l < 570 ? 190 - (l - 490) / 80 * 110 : l < 590 ? 80 - (l - 570) / 20 * 25 : l < 620 ? 55 - (l - 590) / 30 * 30 : Math.max(0, 25 - (l - 620) / 30 * 25);
  const wlColor = (l, a = 1) => l < 380 || l > 750 ? `rgba(154,164,199,${a * 0.5})` : `hsla(${wlHue(l)},95%,60%,${a})`;
  const fringes = (x0, y0, w, h, shift, c = C.sky) => { let g = ''; for (let i = 0; i < w; i += 2) { const I = (1 + Math.cos(2 * Math.PI * ((i - w / 2) / 24 + shift))) / 2; g += `<rect x="${x0 + i}" y="${y0}" width="2.2" height="${h}" fill="${c}" fill-opacity="${(I * 0.9).toFixed(2)}"/>`; } return g; };

  /* Units 1 to 2: Michelson–Morley */
  window.mountMichelson = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Michelson–Morley experiment', 'If light moved through an "ether" and Earth moved through the ether at 30 km/s, turning the interferometer by 90° should shift the fringes by about 0.4 of a fringe. The experiment saw no shift.',
      [{ key: 'rot', label: 'Rotate the apparatus (°)', min: 0, max: 90, step: 1, value: 0 }, { type: 'select', key: 'm', label: 'Assume', value: 'ether', options: [['ether', 'Ether theory (prediction)'], ['real', 'What was observed']] }, { key: 'L', label: 'Arm length (m)', min: 1, max: 11, step: 0.5, value: 11 }]);
    const draw = () => {
      const { rot, m, L } = ui.p, lam = 5.9e-7, beta2 = 1e-8, Nfull = 2 * L * beta2 / lam, shift = m === 'ether' ? Nfull * (1 - Math.cos(2 * rad(rot))) / 2 : 0;
      const cx = 170, cy = 150, a = rad(rot), R = (x, y) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
      let g = `<rect x="20" y="20" width="300" height="260" rx="10" fill="rgba(255,255,255,.03)"/>` + arrow(40, 40, 110, 40, 'rgba(167,139,250,.6)', 1, 2) + text(75, 32, 'ether wind?', '#9aa4c7', 11);
      const s = R(-110, 0), bs = R(0, 0), m1 = R(100, 0), m2 = R(0, -100), d = R(0, 100);
      g += line(...s, ...bs, C.gold, 2) + line(...bs, ...m1, C.gold, 2) + line(...bs, ...m2, C.gold, 2) + line(...bs, ...d, C.gold, 2, 'stroke-opacity=".6"');
      const mir = (p, ang) => line(p[0] - 14 * Math.cos(ang), p[1] - 14 * Math.sin(ang), p[0] + 14 * Math.cos(ang), p[1] + 14 * Math.sin(ang), C.ink, 4);
      g += mir(m1, a + Math.PI / 2) + mir(m2, a) + line(bs[0] - 12 * Math.cos(a + Math.PI / 4), bs[1] - 12 * Math.sin(a + Math.PI / 4), bs[0] + 12 * Math.cos(a + Math.PI / 4), bs[1] + 12 * Math.sin(a + Math.PI / 4), C.sky, 3) + `<circle cx="${s[0]}" cy="${s[1]}" r="7" fill="${C.gold}"/>` + `<rect x="${d[0] - 10}" y="${d[1] - 5}" width="20" height="10" fill="${C.violet}"/>`;
      g += text(460, 50, 'Fringes at the detector', '#9aa4c7', 12) + `<rect x="350" y="60" width="220" height="80" fill="#000"/>` + fringes(350, 60, 220, 80, shift, '#fde68a') + line(460, 54, 460, 146, C.pos, 1.5);
      g += text(460, 175, `Fringe shift: ${f2(shift, 2)}`, m === 'ether' ? C.gold : C.good, 16) + text(460, 205, m === 'ether' ? `Predicted for a 90° turn: ${f2(Nfull, 2)}` : 'Observed: less than 0.01', '#9aa4c7', 12) + text(460, 235, m === 'ether' ? 'ΔN = 2Lv²/(λc²)' : 'No ether wind: c is the same in every direction', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['v/c of Earth', '10⁻⁴'], ['Expected shift (90°)', f2(Nfull, 2)], ['Seen', '≈ 0'], ['Conclusion', 'Leads to Einstein’s postulates']]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 6 to 7: relativistic momentum and energy */
  window.mountRelMom = function (el, preset = {}) {
    const ui = shell(el, 'Try it: relativistic momentum and energy', 'Momentum (left) and kinetic energy (right) against speed. The classical formulas (dashed) work at low speed but fail near c, where p and K grow without limit.',
      [{ key: 'b', label: 'Speed v/c', min: 0, max: 0.99, step: 0.01, value: preset.b ?? 0.6 }]);
    const draw = () => {
      const b = ui.p.b, g = 1 / Math.sqrt(1 - b * b), bs = []; for (let x = 0; x <= 0.995; x += 0.005) bs.push(x);
      let gg = plot({ x: 20, y: 16, w: 270, h: H - 32 }, [{ pts: bs.map(x => [x, x / Math.sqrt(1 - x * x)]), color: C.sky }, { pts: bs.map(x => [x, x]), color: C.dim.replace('.22', '.6'), dash: 1 }, { dot: [b, b * g], color: C.gold }], [0, 1], [0, 4], { x: 'v/c', y: 'p / mc' });
      gg += plot({ x: 310, y: 16, w: 275, h: H - 32 }, [{ pts: bs.map(x => [x, 1 / Math.sqrt(1 - x * x) - 1]), color: C.violet }, { pts: bs.map(x => [x, x * x / 2]), color: C.dim.replace('.22', '.6'), dash: 1 }, { dot: [b, g - 1], color: C.gold }], [0, 1], [0, 3], { x: 'v/c', y: 'K / mc²' });
      ui.svg.innerHTML = gg;
      readouts(ui.ro, [['γ', f2(g, 3)], ['p = γmv', `${f2(b * g, 3)} mc`], ['K = (γ − 1)mc²', `${f2(g - 1, 3)} mc²`], ['E² = (pc)² + (mc²)²', `E = ${f2(g, 3)} mc²`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 8 to 9: experimental test, muons reaching the ground */
  window.mountMuon = function (el, preset = {}) {
    const ui = shell(el, 'Try it: muons, a test of time dilation', 'Muons made high in the atmosphere live 2.2 μs on average in their own frame. Without time dilation almost none would reach the ground. With it, many do, as measured.',
      [{ key: 'b', label: 'Muon speed v/c', min: 0.9, max: 0.999, step: 0.001, value: preset.b ?? 0.995 }, { key: 'h', label: 'Height of production (km)', min: 1, max: 15, step: 0.5, value: 10 }, { type: 'select', key: 'td', label: 'Physics', value: 'rel', options: [['rel', 'With time dilation (relativity)'], ['cl', 'Without (classical)']] }]);
    let parts = [], tacc = 0;
    loop(el, dt => {
      const { b, h, td } = ui.p, g = 1 / Math.sqrt(1 - b * b), tau = 2.2e-6 * (td === 'rel' ? g : 1), travel = h * 1e3 / (b * 3e8), surv = Math.exp(-travel / tau);
      tacc += dt; if (tacc > 0.05) { tacc = 0; parts.push({ y: 0, x: 40 + Math.random() * 300, alive: true, life: -Math.log(Math.random()) * tau / travel }); }
      parts.forEach(p => { p.y += dt / 2.5; if (p.y > p.life) p.alive = false; }); parts = parts.filter(p => p.y < 1.05 && (p.alive || p.y - p.life < 0.04));
      let gg = `<rect x="20" y="20" width="340" height="230" rx="8" fill="rgba(56,189,248,.05)"/>` + line(20, 250, 360, 250, C.good, 3) + text(190, 272, 'ground', '#9aa4c7', 11) + text(190, 15, `${h} km`, '#9aa4c7', 11);
      for (const p of parts) gg += p.alive ? `<circle cx="${p.x}" cy="${20 + p.y * 230}" r="3.5" fill="${C.sky}"/>` : `<circle cx="${p.x}" cy="${20 + p.life * 230}" r="6" fill="none" stroke="${C.pos}" stroke-opacity=".6"/>`;
      gg += text(480, 70, 'Fraction reaching the ground', '#9aa4c7', 12) + text(480, 115, `${f2(surv * 100, surv < 0.01 ? 4 : 1)} %`, td === 'rel' ? C.good : C.pos, 30) + text(480, 160, `γ = ${f2(g, 1)}`, C.gold, 15) + text(480, 190, `travel time ${f2(travel * 1e6, 1)} μs (Earth frame)`, '#9aa4c7', 12) + text(480, 215, `mean life ${f2(tau * 1e6, 1)} μs (Earth frame)`, '#9aa4c7', 12);
      ui.svg.innerHTML = gg;
      readouts(ui.ro, [['Survive (relativity)', `${f2(Math.exp(-travel / (2.2e-6 * g)) * 100, 1)} %`], ['Survive (no dilation)', `${(Math.exp(-travel / 2.2e-6) * 100).toExponential(1)} %`], ['In the muon frame', `the ${h} km shrinks to ${f2(h / g, 2)} km`]]);
    });
  };

  /* Unit 10: X-ray diffraction, Bragg's law */
  window.mountBragg = function (el, preset = {}) {
    const ui = shell(el, "Try it: X-ray diffraction and Bragg's law", 'X-rays reflect from planes of atoms a distance d apart. The two rays shown differ in path by 2d sin θ; when that is a whole number of wavelengths, they add up (bright).',
      [{ key: 'th', label: 'Glancing angle θ (°)', min: 3, max: 80, step: 0.5, value: preset.th ?? 16 }, { key: 'lam', label: 'Wavelength λ (pm)', min: 50, max: 200, step: 1, value: 154 }, { key: 'd', label: 'Plane spacing d (pm)', min: 150, max: 400, step: 5, value: 282 }]);
    const draw = () => {
      const { th, lam, d } = ui.p, dp = 2 * d * Math.sin(rad(th)), order = dp / lam, near = Math.abs(order - Math.round(order)), I = Math.pow(Math.cos(Math.PI * order), 40);
      let g = '';
      const y0 = 150, sp = 42;
      for (let r = 0; r < 3; r++) for (let x = 40; x < 330; x += 32) g += `<circle cx="${x}" cy="${y0 + r * sp}" r="5" fill="${C.violet}"/>`;
      const t = rad(th), hit = (r, x) => [x, y0 + r * sp];
      for (const [r, x] of [[0, 160], [1, 160 + sp / Math.tan(t)]]) { const p = hit(r, x); g += line(p[0] - 160 * Math.cos(t), p[1] - 160 * Math.sin(t), p[0], p[1], C.gold, 2) + line(p[0], p[1], p[0] + 160 * Math.cos(t), p[1] - 160 * Math.sin(t), C.gold, 2, `stroke-opacity="${(0.3 + 0.7 * I).toFixed(2)}"`); }
      g += text(185, y0 - 8, 'θ', C.gold, 13);
      const pts = []; for (let a = 3; a <= 80; a += 0.25) pts.push([a, Math.pow(Math.cos(Math.PI * 2 * d * Math.sin(rad(a)) / lam), 40)]);
      g += plot({ x: 360, y: 20, w: 225, h: H - 40 }, [{ pts, color: C.sky }, { vline: th, color: C.gold }], [0, 80], [0, 1.1], { x: 'θ (°)', y: 'intensity' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Path difference 2d sin θ', `${f2(dp, 0)} pm`], ['In wavelengths', f2(order, 2)], ['Result', near < 0.05 ? `Bright: order n = ${Math.round(order)}` : 'Dark'], ['NaCl', 'd = 282 pm']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 12: thermal (blackbody) radiation */
  window.mountBlackbody = function (el, preset = {}) {
    const ui = shell(el, 'Try it: blackbody radiation', 'Planck’s law (solid) against the classical Rayleigh–Jeans law (dashed), which runs off to infinity at short wavelengths: the "ultraviolet catastrophe". Hotter bodies peak at shorter wavelengths (Wien) and radiate far more (Stefan–Boltzmann).',
      [{ key: 'T', label: 'Temperature T (K)', min: 1000, max: 10000, step: 100, value: preset.T ?? 5800 }]);
    const h = 6.626e-34, c = 3e8, k = 1.381e-23;
    const B = (l, T) => 2 * h * c * c / l ** 5 / (Math.exp(h * c / (l * k * T)) - 1), RJ = (l, T) => 2 * c * k * T / l ** 4;
    const draw = () => {
      const T = ui.p.T, ls = []; for (let n = 100; n <= 3000; n += 10) ls.push(n);
      const peak = 2.898e-3 / T, ymax = B(peak, T) * 1.25;
      let g = '';
      for (let n = 380; n < 750; n += 5) g += `<rect x="${(30 + (n - 100) / 2900 * 545).toFixed(1)}" y="20" width="1.3" height="${H - 40}" fill="${wlColor(n, 0.15)}"/>`;
      g += plot({ x: 30, y: 20, w: 545, h: H - 40 }, [{ pts: ls.map(n => [n, B(n * 1e-9, T)]), color: C.gold, w: 2.5 }, { pts: ls.map(n => [n, RJ(n * 1e-9, T)]), color: C.violet, dash: 1 }, { vline: peak * 1e9, color: C.good }], [100, 3000], [0, ymax], { x: 'wavelength (nm)', y: 'spectral radiance' });
      const col = T < 2000 ? '#ff5a1f' : T < 3500 ? '#ff9a3c' : T < 5000 ? '#ffd08a' : T < 6500 ? '#fff4e0' : '#cfe0ff';
      g += `<circle cx="540" cy="60" r="${10 + 14 * Math.min(1, (T / 10000) ** 2)}" fill="${col}"/>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Peak λ = b/T (Wien)', `${f2(peak * 1e9, 0)} nm`], ['Power per m², σT⁴', `${(5.67e-8 * T ** 4 / 1e6).toFixed(2)} MW/m²`], ['The Sun', '≈ 5800 K, peak ≈ 500 nm']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 13: Compton effect */
  window.mountCompton = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Compton effect', 'An X-ray photon bounces off a free electron like a billiard ball. It loses energy, so its wavelength grows by Δλ = (h/mc)(1 − cos φ), depending only on the scattering angle.',
      [{ key: 'phi', label: 'Photon scattering angle φ (°)', min: 0, max: 180, step: 1, value: preset.phi ?? 90 }, { key: 'lam', label: 'Incoming wavelength λ (pm)', min: 2, max: 100, step: 1, value: 71 }]);
    const draw = () => {
      const { phi, lam } = ui.p, lc = 2.426, dl = lc * (1 - Math.cos(rad(phi))), l2 = lam + dl;
      // electron recoil angle: tan θ = sin φ / (λ'/λ − cos φ)... use momentum conservation
      const p1 = 1 / lam, p2 = 1 / l2, ex = p1 - p2 * Math.cos(rad(phi)), ey = -p2 * Math.sin(rad(phi)), th = Math.atan2(ey, ex);
      const cx = 260, cy = 150;
      const wavy = (x1, y1, ang, len, wl, c) => { const pts = []; for (let s = 0; s <= len; s += 2) { const o = 7 * Math.sin(2 * Math.PI * s / wl); pts.push([x1 + s * Math.cos(ang) - o * Math.sin(ang), y1 + s * Math.sin(ang) + o * Math.cos(ang)]); } return poly(pts, c, 2); };
      let g = wavy(30, cy, 0, cx - 40, 8 + lam / 6, C.gold) + `<circle cx="${cx}" cy="${cy}" r="8" fill="${C.sky}"/>`;
      g += wavy(cx + 10 * Math.cos(-rad(phi)), cy + 10 * Math.sin(-rad(phi)), -rad(phi), 180, 8 + l2 / 6, '#ff9a3c');
      g += arrow(cx, cy, cx + 120 * Math.cos(th), cy - 120 * Math.sin(th), C.sky, 1, 2.5) + text(cx + 140 * Math.cos(th), cy - 140 * Math.sin(th) + 4, 'e⁻', C.sky, 14);
      g += text(120, cy - 18, `λ = ${lam} pm`, C.gold, 12) + text(cx + 150 * Math.cos(rad(phi)), cy - 150 * Math.sin(rad(phi)) - 10, `λ′ = ${f2(l2, 2)} pm`, '#ff9a3c', 12);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Shift Δλ', `${f2(dl, 3)} pm`], ['h/mc (Compton wavelength)', '2.426 pm'], ['Photon energy', `${f2(1240 / lam, 1)} → ${f2(1240 / l2, 1)} keV`], ['Largest shift (φ = 180°)', '4.85 pm']]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 14 to 15: particles or waves? photons one at a time */
  window.mountDoubleSlit = function (el, preset = {}) {
    const ui = shell(el, 'Try it: photons one at a time', 'Light so faint that one photon at a time passes the double slit. Each lands as a single dot (a particle), yet the dots build up an interference pattern (a wave). Close a slit and the fringes vanish.',
      [{ type: 'select', key: 'sl', label: 'Slits', value: 'both', options: [['both', 'Both open'], ['one', 'One closed']] }, { key: 'rate', label: 'Photons per second', min: 5, max: 400, step: 5, value: 120 }, { type: 'button', key: 'clr', label: 'Clear the screen' }]);
    let dots = [];
    const P = (x, both) => { const env = Math.pow(Math.sin(5 * x + 1e-9) / (5 * x + 1e-9), 2); return both ? env * Math.cos(18 * x) ** 2 : env; };
    const sample = both => { for (;;) { const x = (Math.random() - 0.5) * 1.6, y = Math.random(); if (y < P(x, both)) return x; } };
    ui.onButton('clr', () => { dots = []; }); ui.onChange(k => { if (k === 'sl') dots = []; });
    loop(el, dt => {
      const both = ui.p.sl === 'both', n = Math.round(ui.p.rate * dt * (Math.random() + 0.5));
      for (let i = 0; i < n; i++) dots.push([sample(both), Math.random()]); if (dots.length > 6000) dots.splice(0, dots.length - 6000);
      let g = `<rect x="40" y="40" width="10" height="220" fill="${C.dim}"/><rect x="40" y="${both ? 135 : 120}" width="10" height="${both ? 8 : 0}" fill="#070b1a"/><rect x="40" y="157" width="10" height="8" fill="#070b1a"/>`;
      g += `<rect x="150" y="30" width="250" height="240" fill="#02040b"/>`;
      g += dots.map(d => `<circle cx="${(150 + d[1] * 250).toFixed(1)}" cy="${(150 + d[0] * 140).toFixed(1)}" r="1.3" fill="#fde68a"/>`).join('');
      const bins = new Array(60).fill(0); dots.forEach(d => { const b = Math.floor((d[0] + 0.8) / 1.6 * 60); if (b >= 0 && b < 60) bins[b]++; });
      const mx = Math.max(1, ...bins);
      g += bins.map((c, i) => `<rect x="420" y="${(150 + (-0.8 + i * 1.6 / 60) * 140).toFixed(1)}" width="${(c / mx * 160).toFixed(1)}" height="${(1.6 / 60 * 140).toFixed(1)}" fill="rgba(56,189,248,.7)"/>`).join('');
      g += text(275, 22, 'detector screen', '#9aa4c7', 11) + text(500, 22, 'count', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Photons detected', String(dots.length)], ['Each photon', 'Lands at one point'], ['The pattern', both ? 'Interference fringes' : 'One broad hump']]);
    });
  };

  /* Units 16 to 17: de Broglie waves, Davisson–Germer */
  window.mountDavisson = function (el, preset = {}) {
    const ui = shell(el, 'Try it: electron diffraction (Davisson–Germer)', 'Electrons accelerated through V volts have λ = h/p = 1.226/√V nm. Scattered from a nickel crystal (row spacing d = 0.215 nm) they show a peak where d sin φ = λ. At 54 V the peak is at 50°, exactly as measured.',
      [{ key: 'V', label: 'Accelerating voltage V', min: 20, max: 100, step: 1, value: preset.V ?? 54 }]);
    const draw = () => {
      const V = ui.p.V, lam = 1.226 / Math.sqrt(V), d = 0.215, s = lam / d, phi = s <= 1 ? Math.asin(s) * 180 / Math.PI : NaN;
      const cx = 170, cy = 230, I = a => Math.exp(-((a - (isFinite(phi) ? phi : 999)) ** 2) / 60) * 1 + 0.25 * Math.cos(rad(a)) + 0.05;
      let g = '';
      for (let x = 60; x <= 280; x += 22) g += `<circle cx="${x}" cy="${cy + 15}" r="5" fill="${C.violet}"/>`;
      g += arrow(cx, 30, cx, cy - 8, C.sky, 1, 2.5) + text(cx + 10, 40, 'electron beam', C.sky, 11, 'start');
      const pts = []; for (let a = -90; a <= 90; a += 2) { const r = 40 + 130 * I(Math.abs(a)); pts.push([cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))]); }
      g += poly(pts, C.gold, 2.5);
      if (isFinite(phi)) g += line(cx, cy, cx + 190 * Math.sin(rad(phi)), cy - 190 * Math.cos(rad(phi)), C.good, 1.5, 'stroke-dasharray="4 4"') + text(cx + 200 * Math.sin(rad(phi)), cy - 200 * Math.cos(rad(phi)), `${f2(phi, 0)}°`, C.good, 13);
      g += `<rect x="360" y="30" width="220" height="230" rx="8" fill="rgba(255,255,255,.03)"/>` + text(470, 70, 'de Broglie wavelength', '#9aa4c7', 12) + text(470, 105, `λ = ${f2(lam, 3)} nm`, C.gold, 20) + text(470, 145, 'peak angle', '#9aa4c7', 12) + text(470, 180, isFinite(phi) ? `φ = ${f2(phi, 1)}°` : 'λ > d: no peak', C.good, 20) + text(470, 225, 'polar plot: scattered intensity', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['λ = h/√(2meV)', `${f2(lam, 3)} nm`], ['sin φ = λ/d', f2(s, 3)], ['Peak at', isFinite(phi) ? `${f2(phi, 1)}°` : 'none']]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 18 to 19: uncertainty, Δx Δk */
  window.mountUncert = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the uncertainty principle', 'A wave packet (left) and the spread of wavenumbers it is built from (right). Squeeze the packet in space and its spread in k (and so in momentum p = ħk) must grow: Δx Δp ≥ ħ/2.',
      [{ key: 'dx', label: 'Packet width Δx', min: 0.15, max: 1.5, step: 0.01, value: preset.dx ?? 0.5 }]);
    const draw = () => {
      const dx = ui.p.dx, dk = 1 / (2 * dx), k0 = 12, xs = [], ks = [];
      for (let x = -3; x <= 3; x += 0.01) xs.push([x, Math.exp(-x * x / (4 * dx * dx)) * Math.cos(k0 * x)]);
      for (let k = 0; k <= 24; k += 0.05) ks.push([k, Math.exp(-((k - k0) ** 2) / (4 * dk * dk))]);
      let g = plot({ x: 20, y: 20, w: 320, h: H - 40 }, [{ pts: xs, color: C.sky }, { pts: xs.map(([x]) => [x, Math.exp(-x * x / (4 * dx * dx))]), color: 'rgba(232,236,255,.35)', dash: 1 }], [-3, 3], [-1.1, 1.2], { x: 'x', y: 'ψ(x)' });
      g += plot({ x: 360, y: 20, w: 225, h: H - 40 }, [{ pts: ks, color: C.violet }], [0, 24], [0, 1.15], { x: 'k', y: 'amplitude of each k' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Δx', f2(dx)], ['Δk', f2(dk)], ['Δx Δk', `${f2(dx * dk)} (the minimum, ½)`], ['So', 'Δx Δp ≥ ħ/2']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 20: wave packets, phase and group velocity */
  window.mountPacket = function (el, preset = {}) {
    const ui = shell(el, 'Try it: phase and group velocity', 'Two waves of slightly different k and ω add to make groups (beats). The crests (red dot) move at the phase velocity ω/k; the groups (green dot) move at the group velocity dω/dk. For a de Broglie wave the group moves with the particle.',
      [{ key: 'r', label: 'Group velocity / phase velocity', min: 0, max: 2, step: 0.1, value: preset.r ?? 0.5 }]);
    let t = 0;
    loop(el, dt => {
      t += dt * 0.6; const k = 6, dk = 0.6, vp = 1, vg = ui.p.r * vp, w = k * vp, dw = dk * vg;
      const y = x => Math.cos(k * x - w * t) * Math.cos(dk * x - dw * t);
      const pts = []; for (let x = -4; x <= 4; x += 0.01) pts.push([X(x), Y(y(x) * 1.5)]);
      const env = []; for (let x = -4; x <= 4; x += 0.02) env.push([X(x), Y(Math.cos(dk * x - dw * t) * 1.5)]);
      const xp = ((vp * t + 4) % 8) - 4, xg = (((dw * t / dk) + 4) % 8 + 8) % 8 - 4;
      ui.svg.innerHTML = line(0, Y(0), W, Y(0), C.dim) + poly(env, 'rgba(52,211,153,.4)', 1.5, 'stroke-dasharray="5 4"') + poly(pts, C.sky, 2) + `<circle cx="${X(xp)}" cy="${Y(Math.cos(dk * xp - dw * t) * 1.5)}" r="6" fill="${C.pos}"/><circle cx="${X(xg)}" cy="${Y(1.5)}" r="6" fill="${C.good}"/>`;
      readouts(ui.ro, [['v_phase = ω/k', f2(vp)], ['v_group = dω/dk', f2(vg)], ['Matter waves', 'v_group = particle speed; v_phase = c²/v']]);
    });
  };

  /* Unit 21: probability amplitude, particle in a box */
  window.mountProbability = function (el, preset = {}) {
    const ui = shell(el, 'Try it: probability and the wave function', 'A particle in a box in state n. The wave function ψ (blue) is not observed directly; |ψ|² (violet) gives the probability density. Each measurement finds the particle at one spot; many measurements fill in |ψ|².',
      [{ key: 'n', label: 'Quantum number n', min: 1, max: 6, step: 1, value: preset.n ?? 2 }, { type: 'button', key: 'clr', label: 'Clear detections' }]);
    let hits = [];
    ui.onButton('clr', () => { hits = []; }); ui.onChange(() => { hits = []; });
    loop(el, dt => {
      const n = ui.p.n, psi = x => Math.sqrt(2) * Math.sin(n * Math.PI * x);
      for (let i = 0; i < 6; i++) { for (;;) { const x = Math.random(), y = Math.random() * 2; if (y < psi(x) ** 2) { hits.push([x, Math.random()]); break; } } }
      if (hits.length > 3000) hits.splice(0, hits.length - 3000);
      const bx = x => 60 + x * 480;
      let g = line(60, 30, 60, 270, C.ink, 3) + line(540, 30, 540, 270, C.ink, 3) + line(60, 150, 540, 150, C.dim);
      g += hits.map(h => `<circle cx="${bx(h[0]).toFixed(1)}" cy="${(205 + h[1] * 60).toFixed(1)}" r="1.4" fill="#fde68a" fill-opacity=".8"/>`).join('');
      const pp = [], pd = []; for (let x = 0; x <= 1; x += 0.005) { pp.push([bx(x), 110 - psi(x) * 50]); pd.push([bx(x), 190 - psi(x) ** 2 * 35]); }
      g += line(60, 110, 540, 110, 'rgba(255,255,255,.06)') + poly(pp, C.sky, 2) + poly(pd, C.violet, 2) + text(66, 50, 'ψ', C.sky, 14, 'start') + text(66, 135, '|ψ|²', C.violet, 13, 'start') + text(66, 222, 'detections', '#9aa4c7', 11, 'start');
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Detections', String(hits.length)], ['Nodes inside the box', String(n - 1)], ['Total probability ∫|ψ|² dx', '1']]);
    });
  };

  /* Unit 22: Rutherford scattering */
  window.mountRutherford = function (el, preset = {}) {
    const ui = shell(el, 'Try it: Rutherford scattering', 'Alpha particles fired at a gold nucleus follow hyperbolas. Most pass far away and barely bend; the rare head-on ones bounce back. Only a tiny, massive, charged nucleus can do this.',
      [{ key: 'b', label: 'Impact parameter b (highlighted)', min: 0, max: 1.5, step: 0.02, value: preset.b ?? 0.3 }, { key: 'E', label: 'Alpha energy (relative)', min: 0.5, max: 2, step: 0.1, value: 1 }]);
    const path = (b, E) => { let x = -4, y = b, vx = 1, vy = 0; const k = 0.08 / E, pts = [[x, y]]; for (let i = 0; i < 4000; i++) { const r2 = x * x + y * y, r = Math.sqrt(r2), a = k / r2; vx += a * x / r * 0.004 / 1; vy += a * y / r * 0.004; x += vx * 0.004; y += vy * 0.004; if (i % 8 === 0) pts.push([x, y]); if (Math.abs(x) > 4.3 || Math.abs(y) > 2.3) break; } return [pts, Math.atan2(vy, vx)]; };
    const draw = () => {
      let g = `<circle cx="${X(0)}" cy="${Y(0)}" r="6" fill="${C.gold}"/>`;
      for (let b = -1.6; b <= 1.6; b += 0.2) { if (Math.abs(b) < 1e-6) continue; const [pts] = path(b, ui.p.E); g += poly(pts.map(p => [X(p[0]), Y(p[1])]), 'rgba(167,139,250,.35)', 1); }
      const [pts, ang] = path(ui.p.b, ui.p.E); g += poly(pts.map(p => [X(p[0]), Y(p[1])]), C.sky, 2.5);
      ui.svg.innerHTML = g;
      const theta = Math.abs(ang * 180 / Math.PI), d0 = 0.08 / ui.p.E * 2, pred = ui.p.b ? 2 * Math.atan(d0 / (2 * ui.p.b)) * 180 / Math.PI : 180;
      readouts(ui.ro, [['Scattering angle', `${f2(theta, 1)}°`], ['Formula: cot(θ/2) = 2b/d', `${f2(pred, 1)}°`], ['Head-on (b = 0)', 'Bounces straight back']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 23: line spectra */
  window.mountSpectra = function (el, preset = {}) {
    const LINES = { H: [[656.3, 1], [486.1, 0.6], [434.0, 0.4], [410.2, 0.3]], He: [[706.5, 0.4], [667.8, 0.6], [587.6, 1], [501.6, 0.5], [492.2, 0.3], [471.3, 0.3], [447.1, 0.7]], Na: [[589.0, 1], [589.6, 0.9], [568.8, 0.2], [498.3, 0.15]], Hg: [[579.1, 0.6], [577.0, 0.6], [546.1, 1], [435.8, 0.9], [404.7, 0.6]], Ne: [[703.2, 0.5], [692.9, 0.6], [671.7, 0.4], [659.9, 0.5], [640.2, 1], [633.4, 0.7], [614.3, 0.7], [585.2, 0.8]] };
    const ui = shell(el, 'Try it: line spectra', 'Each element gives out (emission) or absorbs (absorption) light only at its own set of wavelengths: a fingerprint. Astronomers use these to find what stars are made of.',
      [{ type: 'select', key: 'el', label: 'Element', value: preset.el || 'H', options: [['H', 'Hydrogen'], ['He', 'Helium'], ['Na', 'Sodium'], ['Hg', 'Mercury'], ['Ne', 'Neon']] }, { type: 'select', key: 'mode', label: 'Spectrum', value: 'em', options: [['em', 'Emission (hot gas)'], ['ab', 'Absorption (cool gas in front of a hot source)']] }]);
    const draw = () => {
      const L = LINES[ui.p.el], sx = l => 30 + (l - 380) / 370 * 540;
      let g = '';
      if (ui.p.mode === 'ab') for (let l = 380; l < 750; l += 1) g += `<rect x="${sx(l).toFixed(1)}" y="70" width="1.7" height="120" fill="${wlColor(l, 0.9)}"/>`;
      else g += `<rect x="30" y="70" width="540" height="120" fill="#000"/>`;
      for (const [l, a] of L) g += `<rect x="${(sx(l) - 1.5).toFixed(1)}" y="70" width="3" height="120" fill="${ui.p.mode === 'ab' ? '#000' : wlColor(l, Math.max(0.35, a))}"/>`;
      for (let l = 400; l <= 750; l += 50) g += line(sx(l), 195, sx(l), 202, C.dim) + text(sx(l), 218, l, '#9aa4c7', 11);
      g += text(300, 245, 'wavelength (nm)', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Visible lines', String(L.length)], ['Brightest', `${L.slice().sort((a, b) => b[1] - a[1])[0][0]} nm`], ['Hydrogen formula', '1/λ = R(1/2² − 1/n²) for the Balmer series']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 25: Franck–Hertz experiment */
  window.mountFranckHertz = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Franck–Hertz experiment', 'Electrons are accelerated through mercury vapour. The collector current drops every 4.9 V: an electron with 4.9 eV can lift a mercury atom to its first excited state and lose that energy. Atomic energy levels are discrete.',
      [{ key: 'V', label: 'Accelerating voltage (V)', min: 0, max: 30, step: 0.1, value: preset.V ?? 10 }, { key: 'E', label: 'First excitation energy (eV)', min: 3, max: 8, step: 0.1, value: 4.9 }]);
    const I = (V, E) => { const n = Math.floor(V / E), r = V - n * E; return (0.25 + 0.04 * V) * (1 - Math.exp(-Math.max(0, r - 0.3) / 1.2)) * (1 + 0.15 * n) + 0.02 * V; };
    const draw = () => {
      const { V, E } = ui.p, pts = []; for (let v = 0; v <= 30; v += 0.05) pts.push([v, I(v, E)]);
      const n = Math.floor(V / E);
      let g = plot({ x: 20, y: 20, w: 360, h: H - 40 }, [{ pts, color: C.sky }, { dot: [V, I(V, E)], color: C.gold }, ...[1, 2, 3, 4, 5].filter(k => k * E <= 30).map(k => ({ vline: k * E + 0.4, color: 'rgba(248,113,113,.5)' }))], [0, 30], [0, 2.4], { x: 'accelerating voltage (V)', y: 'collector current' });
      g += `<rect x="400" y="20" width="185" height="${H - 40}" rx="8" fill="rgba(255,255,255,.03)"/>` + text(492, 50, 'Each electron', '#9aa4c7', 12) + text(492, 85, `${n} collision${n === 1 ? '' : 's'}`, C.gold, 20) + text(492, 115, 'that excite an atom', '#9aa4c7', 12);
      g += text(492, 160, `Light given out: λ = hc/E`, '#9aa4c7', 11) + text(492, 190, `${f2(1240 / E, 0)} nm`, C.violet, 20) + text(492, 215, E === 4.9 ? '(253.7 nm, ultraviolet)' : '', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Dips every', `${E} V`], ['Inelastic collisions now', String(n)], ['Emitted photon', `${f2(1240 / E, 0)} nm`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 26 to 27: correspondence principle */
  window.mountCorrespondence = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the correspondence principle', 'Compare the frequency of the photon emitted in the jump n → n − 1 with the frequency at which the electron circles in orbit n. Classically they should be equal. For small n they differ; for large n they agree.',
      [{ key: 'n', label: 'Orbit n', min: 2, max: 60, step: 1, value: preset.n ?? 3 }]);
    const draw = () => {
      const n = ui.p.n, fo = k => 2 / k ** 3, fp = k => (1 / (k - 1) ** 2 - 1 / k ** 2);
      const pts = []; for (let k = 2; k <= 60; k++) pts.push([k, fp(k) / fo(k)]);
      let g = plot({ x: 20, y: 20, w: 360, h: H - 40 }, [{ pts, color: C.sky }, { hline: 1, color: C.good }, { dot: [n, fp(n) / fo(n)], color: C.gold }], [0, 60], [0.9, 2.5], { x: 'n', y: 'f_photon / f_orbit' });
      g += `<rect x="400" y="20" width="185" height="${H - 40}" rx="8" fill="rgba(255,255,255,.03)"/>` + text(492, 60, `n = ${n}`, C.gold, 20) + text(492, 100, 'photon / orbit frequency', '#9aa4c7', 12) + text(492, 135, f2(fp(n) / fo(n), 3), C.sky, 24);
      g += text(492, 185, 'The Bohr model also fails for', '#9aa4c7', 11) + text(492, 203, 'atoms with more than one electron,', '#9aa4c7', 11) + text(492, 221, 'line intensities and fine structure.', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Ratio', f2(fp(n) / fo(n), 3)], ['Large-n limit', '1: quantum agrees with classical'], ['Bohr’s rule', 'New theory must match the old one where the old one works']]);
    };
    ui.onChange(draw); draw();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { michelson: window.mountMichelson, relmom: window.mountRelMom, muon: window.mountMuon, bragg: window.mountBragg, blackbody: window.mountBlackbody, compton: window.mountCompton, doubleslit: window.mountDoubleSlit, davisson: window.mountDavisson, uncert: window.mountUncert, packet: window.mountPacket, probability: window.mountProbability, rutherford: window.mountRutherford, spectra: window.mountSpectra, franckhertz: window.mountFranckHertz, correspondence: window.mountCorrespondence });
}
