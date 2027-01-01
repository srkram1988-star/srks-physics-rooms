// Mechanics II simulators: one for every syllabus unit.
{
  const { C, W, H, S, X, Y, f2, shell, readouts, loop, arrow } = window.SimKit;
  const line = (x1, y1, x2, y2, c, w = 1.5, extra = '') => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const text = (x, y, t, c = C.ink, size = 13, anchor = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const poly = (pts, c, w = 2, extra = '') => `<polyline points="${pts.filter(p => isFinite(p[0]) && isFinite(p[1])).map(p => `${(+p[0]).toFixed(1)},${(+p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  function plot(box, series, xr, yr, labels = {}) {
    const px = x => box.x + (x - xr[0]) / (xr[1] - xr[0]) * box.w, py = y => box.y + box.h - (y - yr[0]) / (yr[1] - yr[0]) * box.h;
    const cl = v => Math.max(box.y - 1, Math.min(box.y + box.h + 1, v));
    let g = `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="rgba(255,255,255,.03)" rx="6"/>`;
    if (yr[0] < 0 && yr[1] > 0) g += line(box.x, py(0), box.x + box.w, py(0), C.dim);
    for (const s of series) {
      if (s.pts) g += poly(s.pts.map(p => [px(p[0]), cl(py(p[1]))]), s.color, s.w || 2, s.dash ? 'stroke-dasharray="5 4"' : '');
      if (s.hline !== undefined) g += line(box.x, cl(py(s.hline)), box.x + box.w, cl(py(s.hline)), s.color, 1.5, 'stroke-dasharray="5 4"');
      if (s.vline !== undefined) g += line(px(s.vline), box.y, px(s.vline), box.y + box.h, s.color, 1, 'stroke-dasharray="4 4"');
      if (s.dot) g += `<circle cx="${px(s.dot[0]).toFixed(1)}" cy="${cl(py(s.dot[1])).toFixed(1)}" r="5" fill="${s.color}"/>`;
    }
    if (labels.x) g += text(box.x + box.w - 4, box.y + box.h - 6, labels.x, 'rgba(232,236,255,.6)', 11, 'end');
    if (labels.y) g += text(box.x + 6, box.y + 14, labels.y, 'rgba(232,236,255,.6)', 11, 'start');
    return g;
  }
  const rad = d => d * Math.PI / 180;

  /* Unit 2: central forces conserve angular momentum */
  window.mountCentral = function (el, preset = {}) {
    const LAWS = { inv2: ['Inverse square, F ∝ −1/r²', r => -1 / (r * r)], lin: ['Spring, F ∝ −r', r => -r], inv3: ['Inverse cube, F ∝ −1/r³', r => -0.6 / r ** 3], const: ['Constant, F = −const', () => -0.5] };
    const ui = shell(el, 'Try it: motion under a central force', 'The force always points at the centre, so it exerts no torque: angular momentum L = m r × v stays constant, and the radius sweeps equal areas in equal times, for any central force.',
      [{ type: 'select', key: 'law', label: 'Force law', value: preset.law || 'lin', options: Object.entries(LAWS).map(([k, v]) => [k, v[0]]) }, { key: 'v', label: 'Launch speed', min: 0.3, max: 1.6, step: 0.05, value: 0.8 }, { type: 'button', key: 'go', label: 'Restart' }]);
    let s, tr, t, Lhist;
    const reset = () => { s = { x: 1.5, y: 0, vx: 0, vy: ui.p.v }; tr = []; t = 0; Lhist = []; };
    reset();
    const paint = () => {
      let g = `<circle cx="${X(0)}" cy="${Y(0)}" r="7" fill="${C.gold}"/>` + poly(tr.map(p => [X(p[0]), Y(p[1])]), C.sky);
      g += line(X(0), Y(0), X(s.x), Y(s.y), 'rgba(167,139,250,.5)');
      g += `<circle cx="${X(s.x)}" cy="${Y(s.y)}" r="7" fill="${C.violet}"/>`;
      const L = s.x * s.vy - s.y * s.vx;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Angular momentum L', f2(L, 3)], ['Distance r', f2(Math.hypot(s.x, s.y))], ['Areal velocity L/2m', f2(L / 2, 3)]]);
    };
    ui.onChange(() => { reset(); paint(); }); ui.onButton('go', () => { reset(); paint(); });
    paint();
    loop(el, dt => {
      const F = LAWS[ui.p.law][1], n = 20, h = dt * 1.5 / n;
      for (let i = 0; i < n; i++) { const r = Math.hypot(s.x, s.y), f = F(Math.max(r, 0.05)); s.vx += f * s.x / r * h; s.vy += f * s.y / r * h; s.x += s.vx * h; s.y += s.vy * h; }
      tr.push([s.x, s.y]); if (tr.length > 1500) tr.shift();
      if (Math.hypot(s.x, s.y) > 6) reset();
      paint();
    });
  };

  /* Unit 3: two bodies and the reduced mass */
  window.mountTwoBody = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the two-body problem', 'Two bodies attract each other. Both circle their centre of mass (+). Their separation r traces the same orbit as one body of reduced mass μ = m₁m₂/(m₁ + m₂) around a fixed centre (right).',
      [{ key: 'm2', label: 'Mass ratio m₂/m₁', min: 0.1, max: 1, step: 0.05, value: preset.m2 ?? 0.4 }, { key: 'e', label: 'Launch speed factor', min: 0.7, max: 1.25, step: 0.05, value: 1.1 }]);
    let s, tr1, tr2, trr;
    const reset = () => { const m1 = 1, m2 = ui.p.m2, M = m1 + m2, r = 1.4, v = Math.sqrt(M / r) * ui.p.e; s = { x: r, y: 0, vx: 0, vy: v }; tr1 = []; tr2 = []; trr = []; };
    reset();
    loop(el, dt => {
      const m1 = 1, m2 = ui.p.m2, M = m1 + m2, n = 20, h = dt * 1.3 / n;
      for (let i = 0; i < n; i++) { const r = Math.hypot(s.x, s.y), a = -M / r ** 3; s.vx += a * s.x * h; s.vy += a * s.y * h; s.x += s.vx * h; s.y += s.vy * h; }
      const p1 = [-m2 / M * s.x, -m2 / M * s.y], p2 = [m1 / M * s.x, m1 / M * s.y];
      tr1.push(p1); tr2.push(p2); trr.push([s.x, s.y]); [tr1, tr2, trr].forEach(a => { if (a.length > 700) a.shift(); });
      const cx = -1.9, rx = 2.2, sc = 0.55;
      let g = text(X(cx), 20, 'Both bodies (lab view)', '#9aa4c7', 12) + text(X(rx), 20, 'Relative motion: μ around a fixed centre', '#9aa4c7', 12);
      g += poly(tr1.map(p => [X(cx + p[0] * sc), Y(p[1] * sc)]), 'rgba(56,189,248,.6)') + poly(tr2.map(p => [X(cx + p[0] * sc), Y(p[1] * sc)]), 'rgba(167,139,250,.6)');
      g += `<circle cx="${X(cx + p1[0] * sc)}" cy="${Y(p1[1] * sc)}" r="${9}" fill="${C.sky}"/><circle cx="${X(cx + p2[0] * sc)}" cy="${Y(p2[1] * sc)}" r="${4 + 5 * Math.sqrt(m2)}" fill="${C.violet}"/>` + text(X(cx), Y(0) + 5, '+', C.gold, 16);
      g += poly(trr.map(p => [X(rx + p[0] * sc), Y(p[1] * sc)]), C.good) + `<circle cx="${X(rx)}" cy="${Y(0)}" r="5" fill="${C.gold}"/><circle cx="${X(rx + s.x * sc)}" cy="${Y(s.y * sc)}" r="6" fill="${C.good}"/>`;
      g += line(X(0.1), 30, X(0.1), H - 10, C.dim);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Reduced mass μ', `${f2(m2 / (1 + m2), 3)} m₁`], ['CM position', 'Fixed (no external force)'], ['If m₂ ≪ m₁', 'μ → m₂, the heavy body barely moves']]);
    });
    ui.onChange(reset);
  };

  /* Unit 4: energy and the effective potential */
  window.mountEffPot = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the effective potential', 'V_eff(r) = l²/2mr² − GMm/r, in units with m = 1 and GM = 1. The particle can only be where E ≥ V_eff. Lower E to the minimum for a circle; raise it above zero and the orbit is unbound.',
      [{ key: 'L', label: 'Angular momentum l', min: 0.6, max: 1.6, step: 0.05, value: preset.L ?? 1 }, { key: 'E', label: 'Energy E', min: -0.6, max: 0.3, step: 0.01, value: preset.E ?? -0.3 }]);
    const draw = () => {
      const { L, E } = ui.p, U = r => L * L / (2 * r * r) - 1 / r, r0 = L * L, Umin = -1 / (2 * L * L);
      const Ee = Math.max(E, Umin + 1e-4);
      // turning points: E r² + r − L²/2 = 0
      const disc = 1 + 2 * Ee * L * L, rmin = Ee !== 0 ? (-1 + Math.sqrt(disc)) / (2 * Ee) : L * L / 2, rmax = Ee < 0 ? (-1 - Math.sqrt(disc)) / (2 * Ee) : Infinity;
      const pts = []; for (let r = 0.2; r <= 6; r += 0.02) pts.push([r, U(r)]);
      let g = plot({ x: 20, y: 16, w: 330, h: H - 32 }, [{ pts, color: C.violet }, { hline: Ee, color: C.gold }, { vline: rmin, color: C.good }, ...(isFinite(rmax) ? [{ vline: rmax, color: C.good }] : []), { dot: [r0, Umin], color: C.sky }], [0, 6], [-0.9, 0.5], { x: 'r', y: 'V_eff(r)' });
      // orbit
      const eps = Math.sqrt(Math.max(0, 1 + 2 * Ee * L * L)), p = L * L, cx = 475, cy = H / 2, sc = 22, opts = [];
      for (let th = -Math.PI; th <= Math.PI; th += 0.01) { const den = 1 + eps * Math.cos(th); if (den <= 0.02) continue; const r = p / den; if (r > 8) continue; opts.push([cx + sc * r * Math.cos(th), cy - sc * r * Math.sin(th)]); }
      g += `<rect x="365" y="16" width="${W - 380}" height="${H - 32}" rx="6" fill="rgba(255,255,255,.03)"/>` + poly(opts, C.sky) + `<circle cx="${cx}" cy="${cy}" r="5" fill="${C.gold}"/>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Orbit', E <= Umin + 1e-3 ? 'Circle' : E < 0 ? 'Ellipse (bound)' : Math.abs(E) < 1e-3 ? 'Parabola' : 'Hyperbola (unbound)'], ['Eccentricity e', f2(eps)], ['r_min', f2(rmin)], ['r_max', isFinite(rmax) ? f2(rmax) : '∞']]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 5 to 6: the orbit equation, conic sections */
  window.mountConic = function (el, preset = {}) {
    const ui = shell(el, 'Try it: solving for the orbit', 'The orbit equation gives r(θ) = p / (1 + e cos θ), with the force centre at a focus. One number, the eccentricity e, picks the shape.',
      [{ key: 'e', label: 'Eccentricity e', min: 0, max: 1.8, step: 0.05, value: preset.e ?? 0.5 }, { key: 'p', label: 'Semi-latus rectum p', min: 0.5, max: 1.5, step: 0.05, value: 1 }]);
    const draw = () => {
      const { e, p } = ui.p, pts = [];
      for (let th = -Math.PI; th <= Math.PI + 1e-9; th += 0.005) { const den = 1 + e * Math.cos(th); if (den <= 0.01) { pts.push([NaN, NaN]); continue; } const r = p / den; pts.push([X(r * Math.cos(th) - 0.6), Y(r * Math.sin(th))]); }
      const segs = []; let cur = []; for (const q of pts) { if (!isFinite(q[0]) || Math.abs(q[0]) > 2000 || Math.abs(q[1]) > 2000) { if (cur.length) segs.push(cur); cur = []; } else cur.push(q); } if (cur.length) segs.push(cur);
      let g = line(0, Y(0), W, Y(0), 'rgba(255,255,255,.06)') + segs.map(sg => poly(sg, C.sky, 2.5)).join('');
      g += `<circle cx="${X(-0.6)}" cy="${Y(0)}" r="6" fill="${C.gold}"/>` + line(X(-0.6), Y(0), X(-0.6), Y(p), C.good, 1.5, 'stroke-dasharray="4 4"') + text(X(-0.6) + 8, Y(p / 2), 'p', C.good, 13, 'start');
      g += text(X(-0.6), Y(0) + 22, 'focus', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      const a = e < 1 ? p / (1 - e * e) : Infinity;
      readouts(ui.ro, [['Shape', e < 0.02 ? 'Circle' : e < 1 ? 'Ellipse' : Math.abs(e - 1) < 0.03 ? 'Parabola' : 'Hyperbola'], ['Energy', e < 1 ? 'Negative (bound)' : Math.abs(e - 1) < 0.03 ? 'Zero' : 'Positive'], ['Semi-major axis a = p/(1−e²)', isFinite(a) ? f2(a) : '—'], ['Closest approach p/(1+e)', f2(p / (1 + e))]]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 7 to 8: Kepler's third law */
  window.mountKepler3 = function (el, preset = {}) {
    const ui = shell(el, "Try it: Kepler's third law", 'Several planets on ellipses with the same focus. The period depends only on the semi-major axis: T² ∝ a³, whatever the eccentricity.',
      [{ key: 'a', label: 'Semi-major axis of the green orbit', min: 0.5, max: 1.8, step: 0.05, value: preset.a ?? 1.2 }, { key: 'e', label: 'Its eccentricity', min: 0, max: 0.8, step: 0.05, value: 0.5 }]);
    let t = 0;
    const solveE = (M, e) => { let E = M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
    loop(el, dt => {
      t += dt;
      const orbs = [{ a: 0.6, e: 0.1, c: 'rgba(167,139,250,.8)' }, { a: 1.2, e: 0, c: 'rgba(56,189,248,.8)' }, { a: ui.p.a, e: ui.p.e, c: C.good }, { a: 1.9, e: 0.2, c: 'rgba(232,236,255,.6)' }];
      const fx = -1.2, sc = 1;
      let g = `<circle cx="${X(fx)}" cy="${Y(0)}" r="8" fill="${C.gold}"/>`;
      for (const o of orbs) {
        const b = o.a * Math.sqrt(1 - o.e * o.e), T = 2 * Math.PI * o.a ** 1.5 / 1.2, pts = [];
        for (let E = 0; E <= 2 * Math.PI + 0.01; E += 0.05) pts.push([X(fx + sc * (o.a * (Math.cos(E) - o.e))), Y(sc * b * Math.sin(E))]);
        g += poly(pts, o.c, o.c === C.good ? 2.5 : 1.5);
        const E = solveE((2 * Math.PI * t / T) % (2 * Math.PI), o.e);
        g += `<circle cx="${X(fx + sc * o.a * (Math.cos(E) - o.e))}" cy="${Y(sc * b * Math.sin(E))}" r="6" fill="${o.c}"/>`;
      }
      const pts = []; for (let a = 0.3; a <= 2; a += 0.05) pts.push([a ** 3, a ** 3]);
      g += plot({ x: 430, y: 16, w: 155, h: H - 32 }, [{ pts, color: C.violet }, ...orbs.map(o => ({ dot: [o.a ** 3, o.a ** 3], color: o.c }))], [0, 7], [0, 7], { x: 'a³', y: 'T²' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Green orbit a', f2(ui.p.a)], ['Its period (blue circle = 1)', f2((ui.p.a / 1.2) ** 1.5)], ['T²/a³', 'Same for every planet']]);
    });
  };

  /* Unit 14: series LCR resonance */
  window.mountLCR = function (el, preset = {}) {
    const ui = shell(el, 'Try it: resonance in a series LCR circuit', 'Current amplitude against driving frequency. The peak is at ω₀ = 1/√(LC); a smaller resistance gives a sharper peak (higher Q). This is the electrical twin of the forced oscillator.',
      [{ key: 'L', label: 'Inductance L (mH)', min: 10, max: 200, step: 5, value: 100 }, { key: 'C', label: 'Capacitance C (μF)', min: 1, max: 50, step: 1, value: 10 }, { key: 'R', label: 'Resistance R (Ω)', min: 2, max: 100, step: 1, value: 20 }, { key: 'w', label: 'Drive frequency ω (rad/s)', min: 200, max: 2000, step: 10, value: 800 }]);
    const draw = () => {
      const L = ui.p.L / 1e3, Cc = ui.p.C / 1e6, R = ui.p.R, V = 10, w0 = 1 / Math.sqrt(L * Cc), Z = w => Math.hypot(R, w * L - 1 / (w * Cc)), I = w => V / Z(w);
      const pts = []; for (let w = 200; w <= 2000; w += 5) pts.push([w, I(w)]);
      const ph = Math.atan2(ui.p.w * L - 1 / (ui.p.w * Cc), R) * 180 / Math.PI;
      let g = plot({ x: 20, y: 16, w: W - 40, h: H - 32 }, [{ pts, color: C.sky }, { vline: w0, color: C.good }, { dot: [ui.p.w, I(ui.p.w)], color: C.gold }], [200, 2000], [0, V / R * 1.1], { x: 'ω (rad/s)', y: 'current amplitude I₀ (A)' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['ω₀ = 1/√(LC)', `${f2(w0, 0)} rad/s`], ['Q = ω₀L/R', f2(w0 * L / R, 1)], ['I₀ now', `${f2(I(ui.p.w), 3)} A`], ['Phase of V ahead of I', `${f2(ph, 0)}° (${ph > 1 ? 'inductive' : ph < -1 ? 'capacitive' : 'resistive'})`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 16: d'Alembert's solution, two pulses */
  window.mountPulses = function (el, preset = {}) {
    const ui = shell(el, 'Try it: solving the wave equation directly', 'Any y = f(x − vt) + g(x + vt) solves the wave equation. Here f is a pulse moving right and g a pulse moving left; where they meet, they simply add.',
      [{ key: 'a1', label: 'Right-moving pulse height', min: -1, max: 1, step: 0.1, value: 1 }, { key: 'a2', label: 'Left-moving pulse height', min: -1, max: 1, step: 0.1, value: preset.a2 ?? 0.7 }, { key: 'v', label: 'Wave speed v', min: 0.5, max: 2, step: 0.1, value: 1 }]);
    let t = 0;
    loop(el, dt => {
      t += dt; const v = ui.p.v, per = 9 / v, tt = (t % per) * v - 4.5;
      const f = x => ui.p.a1 * Math.exp(-((x - tt) ** 2) / 0.15), gg = x => ui.p.a2 * Math.exp(-((x + tt) ** 2) / 0.3);
      const pf = [], pg = [], ps = [];
      for (let x = -4; x <= 4; x += 0.02) { pf.push([X(x), Y(f(x) * 1.3)]); pg.push([X(x), Y(gg(x) * 1.3)]); ps.push([X(x), Y((f(x) + gg(x)) * 1.3)]); }
      ui.svg.innerHTML = line(0, Y(0), W, Y(0), C.dim) + poly(pf, 'rgba(56,189,248,.5)', 1.5, 'stroke-dasharray="5 4"') + poly(pg, 'rgba(167,139,250,.6)', 1.5, 'stroke-dasharray="5 4"') + poly(ps, C.gold, 3);
      readouts(ui.ro, [['Blue dashed', 'f(x − vt)'], ['Violet dashed', 'g(x + vt)'], ['Yellow', 'The string: f + g']]);
    });
  };

  /* Unit 17: Fourier series */
  window.mountFourier = function (el, preset = {}) {
    const WAVES = { square: ['Square wave', (n, x) => n % 2 ? 4 / (Math.PI * n) * Math.sin(n * x) : 0, x => Math.sign(Math.sin(x))], saw: ['Sawtooth', (n, x) => 2 * (n % 2 ? 1 : -1) / (Math.PI * n) * Math.sin(n * x), x => ((x / Math.PI + 1) % 2 + 2) % 2 - 1], tri: ['Triangle', (n, x) => n % 2 ? 8 / (Math.PI * Math.PI * n * n) * ((n - 1) / 2 % 2 ? -1 : 1) * Math.sin(n * x) : 0, x => 2 / Math.PI * Math.asin(Math.sin(x))] };
    const ui = shell(el, 'Try it: building a wave from sines', 'Add up the first N terms of the Fourier series. Watch the sum close in on the target shape. Sharp corners need many terms, and the square wave keeps a small overshoot at each jump (Gibbs).',
      [{ type: 'select', key: 'w', label: 'Target', value: preset.w || 'square', options: Object.entries(WAVES).map(([k, v]) => [k, v[0]]) }, { key: 'N', label: 'Number of harmonics N', min: 1, max: 41, step: 1, value: 5 }]);
    const draw = () => {
      const [, term, target] = WAVES[ui.p.w], N = ui.p.N, xs = []; for (let x = -2 * Math.PI; x <= 2 * Math.PI; x += 0.01) xs.push(x);
      const sx = x => W / 2 + x * (W / 2 - 15) / (2 * Math.PI), sy = y => H / 2 - y * 95;
      let g = line(0, sy(0), W, sy(0), C.dim) + poly(xs.map(x => [sx(x), sy(target(x))]), 'rgba(232,236,255,.35)', 1.5, 'stroke-dasharray="4 4"');
      if (N <= 7) for (let n = 1; n <= N; n++) { if (!term(n, 1) && !term(n, 0.5)) continue; g += poly(xs.map(x => [sx(x), sy(term(n, x))]), 'rgba(167,139,250,.35)', 1); }
      g += poly(xs.map(x => { let s = 0; for (let n = 1; n <= N; n++) s += term(n, x); return [sx(x), sy(s)]; }), C.sky, 2.5);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Terms used', String(N)], ['Coefficients bₙ', ui.p.w === 'square' ? '4/(nπ), odd n' : ui.p.w === 'saw' ? '±2/(nπ)' : '±8/(n²π²), odd n'], ['Converges', ui.p.w === 'tri' ? 'Fast (1/n²)' : 'Slowly (1/n)']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 20: energy carried by a travelling wave */
  window.mountWaveEnergy = function (el, preset = {}) {
    const ui = shell(el, 'Try it: energy in a travelling wave', 'A sine wave on a string. Shading shows the energy per unit length: kinetic plus potential, both largest where the string passes through zero (fastest, most stretched). Energy flows along at speed v.',
      [{ key: 'A', label: 'Amplitude A', min: 0.2, max: 1.2, step: 0.05, value: 0.8 }, { key: 'w', label: 'Angular frequency ω', min: 1, max: 4, step: 0.1, value: 2 }]);
    let t = 0;
    loop(el, dt => {
      t += dt; const { A, w } = ui.p, v = 1, k = w / v; let g = '';
      for (let x = -4; x < 4; x += 0.1) { const e = (A * w * Math.cos(k * x - w * t)) ** 2, op = Math.min(0.85, e / (A * A * w * w) * 0.85); g += `<rect x="${X(x)}" y="20" width="${0.1 * S + 0.5}" height="${H - 40}" fill="rgba(253,230,138,${op.toFixed(2)})"/>`; }
      const pts = []; for (let x = -4; x <= 4; x += 0.02) pts.push([X(x), Y(A * Math.sin(k * x - w * t))]);
      g += line(0, Y(0), W, Y(0), C.dim) + poly(pts, C.sky, 3);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Average power P = ½μω²A²v', `${f2(0.5 * w * w * A * A, 2)} (μ = v = 1)`], ['Double A', 'Power ×4'], ['Double ω', 'Power ×4']]);
    });
  };

  /* Unit 21: linearly accelerating frame */
  window.mountAccFrame = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a linearly accelerating frame', 'Inside a van accelerating at a, a hanging bob leans back at tan θ = a/g. To someone inside, it looks like gravity tilted: g_eff = g − a, with a fictitious force −ma.',
      [{ key: 'a', label: 'Acceleration a (m/s²)', min: -6, max: 6, step: 0.2, value: preset.a ?? 3 }]);
    let x = 0, v = 0, th = 0, om = 0;
    loop(el, dt => {
      const a = ui.p.a, g = 9.8, target = Math.atan2(a, g);
      v += a * dt * 0.08; x += v * dt * 30; if (x > 220 || x < -220) { x = -Math.sign(x) * 220; }
      const alpha = -10 * Math.sin(th - target) - 1.2 * om; om += alpha * dt; th += om * dt;
      const cx = W / 2 + x * 0.6, top = 70;
      let gg = line(0, 250, W, 250, C.dim) + `<rect x="${cx - 110}" y="${top}" width="220" height="150" rx="14" fill="rgba(56,189,248,.08)" stroke="${C.sky}"/><circle cx="${cx - 70}" cy="234" r="16" fill="#0b1124" stroke="${C.ink}"/><circle cx="${cx + 70}" cy="234" r="16" fill="#0b1124" stroke="${C.ink}"/>`;
      const px = cx, py = top + 10, L = 100, bx = px - L * Math.sin(th), by = py + L * Math.cos(th);
      gg += line(px, py, bx, by, C.ink, 1.5) + `<circle cx="${bx}" cy="${by}" r="11" fill="${C.gold}"/>` + line(px, py, px, py + L + 14, C.dim, 1, 'stroke-dasharray="4 4"');
      if (Math.abs(a) > 0.1) gg += arrow(cx + 130 * Math.sign(a) - 30 * Math.sign(a), 40, cx + 130 * Math.sign(a) + 20 * Math.sign(a), 40, C.good, 1, 3) + text(cx + 130 * Math.sign(a), 30, 'a', C.good);
      ui.svg.innerHTML = gg;
      readouts(ui.ro, [['Tilt tan⁻¹(a/g)', `${f2(target * 180 / Math.PI, 1)}°`], ['g_eff = √(g² + a²)', `${f2(Math.hypot(9.8, a), 2)} m/s²`], ['Fictitious force', `−ma (${a > 0 ? 'backwards' : a < 0 ? 'forwards' : 'none'})`]]);
    });
  };

  /* Unit 24: centrifugal force and the plumb bob */
  window.mountPlumb = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the plumb bob on a spinning Earth', 'Earth’s rotation adds a centrifugal term −Ω × (Ω × r), so a plumb line does not point exactly at the centre. The real tilt is tiny (at most about 0.1°); use the slider to exaggerate the spin.',
      [{ key: 'lat', label: 'Latitude (°)', min: 0, max: 90, step: 1, value: preset.lat ?? 45 }, { key: 'x', label: 'Exaggerate the spin (×)', min: 1, max: 17, step: 1, value: 12 }]);
    const draw = () => {
      const lam = rad(ui.p.lat), w2R = 0.00346 * ui.p.x ** 2, cx = 190, cy = H / 2, R = 115;
      const px = cx + R * Math.cos(lam), py = cy - R * Math.sin(lam);
      const gx = -Math.cos(lam), gy = Math.sin(lam), cfx = w2R * Math.cos(lam), ex = gx + cfx, ey = gy, m = Math.hypot(ex, ey);
      let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(56,189,248,.08)" stroke="${C.sky}"/>` + line(cx, cy - R - 25, cx, cy + R + 25, C.dim, 1, 'stroke-dasharray="4 4"') + text(cx, cy - R - 30, 'Ω', C.gold) + line(cx - R, cy, cx + R, cy, 'rgba(255,255,255,.08)');
      g += line(px, py, cx, cy, 'rgba(232,236,255,.3)', 1, 'stroke-dasharray="3 3"') + `<circle cx="${px}" cy="${py}" r="5" fill="${C.ink}"/>`;
      g += arrow(px, py, px + gx * 60, py + gy * 60, C.violet, 1, 2.5) + arrow(px, py, px + cfx * 60, py, C.good, 1, 2.5) + arrow(px, py, px + ex / m * 60, py + ey / m * 60, C.gold, 1, 3);
      const zx = 470, zy = 60, L = 170, dev = Math.atan2(cfx * Math.sin(lam), 1 - cfx * Math.cos(lam));
      g += `<rect x="370" y="20" width="210" height="${H - 40}" rx="8" fill="rgba(255,255,255,.03)"/>` + text(475, 40, 'Close-up: the plumb line', '#9aa4c7', 12) + line(zx, zy, zx, zy + L, 'rgba(167,139,250,.6)', 1.5, 'stroke-dasharray="4 4"');
      g += line(zx, zy, zx + L * Math.sin(dev), zy + L * Math.cos(dev), C.gold, 2) + `<circle cx="${zx + L * Math.sin(dev)}" cy="${zy + L * Math.cos(dev)}" r="9" fill="${C.gold}"/>` + text(zx, zy + L + 22, 'violet: towards centre', '#9aa4c7', 11);
      ui.svg.innerHTML = g;
      const real = Math.atan2(0.00346 * Math.sin(lam) * Math.cos(lam), 1 - 0.00346 * Math.cos(lam) ** 2) * 180 / Math.PI;
      readouts(ui.ro, [['Real tilt at this latitude', `${f2(real, 3)}°`], ['Largest at', 'latitude 45°'], ['Ω²R / g', '0.0034'], ['Arrows', 'violet g, green centrifugal, yellow g_eff']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 25: Coriolis deflection of a falling body */
  window.mountCoriolisFall = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Coriolis force on a falling body', 'A stone dropped from a tower lands slightly east of the foot of the tower (in both hemispheres). Deflection d = (1/3) ω g t³ cos λ.',
      [{ key: 'h', label: 'Height of the tower (m)', min: 10, max: 500, step: 10, value: preset.h ?? 100 }, { key: 'lat', label: 'Latitude λ (°)', min: 0, max: 90, step: 1, value: 10 }, { type: 'button', key: 'drop', label: 'Drop the stone' }]);
    let t = 0;
    const paint = () => {
      const { h, lat } = ui.p, g = 9.8, w = 7.29e-5, T = Math.sqrt(2 * h / g), d = w * g * T ** 3 * Math.cos(rad(lat)) / 3;
      const tt = Math.min(t, T), y = 0.5 * g * tt * tt, dd = w * g * tt ** 3 * Math.cos(rad(lat)) / 3, top = 30, bot = 260, sc = (bot - top) / h, ex = Math.min(1500, 300 / Math.max(d, 1e-6));
      let gg = `<rect x="140" y="${top}" width="34" height="${bot - top}" fill="rgba(232,236,255,.1)" stroke="${C.dim}"/>` + line(40, bot, W - 20, bot, C.ink);
      gg += `<circle cx="${178 + dd * ex}" cy="${top + y * sc}" r="7" fill="${C.gold}"/>` + text(W - 30, bot + 22, 'east →', '#9aa4c7', 12, 'end');
      const pts = []; for (let s = 0; s <= tt; s += T / 60) pts.push([178 + w * g * s ** 3 * Math.cos(rad(lat)) / 3 * ex, top + 0.5 * g * s * s * sc]);
      gg += poly(pts, 'rgba(253,230,138,.5)', 1.5, 'stroke-dasharray="3 3"') + text(330, 60, `sideways scale exaggerated ${Math.round(ex)}×`, '#9aa4c7', 11);
      ui.svg.innerHTML = gg;
      readouts(ui.ro, [['Fall time', `${f2(T)} s`], ['Eastward deflection', `${f2(d * 100, 2)} cm`], ['At the poles', '0 (cos 90° = 0)']]);
    };
    ui.onChange(() => { t = 0; paint(); }); ui.onButton('drop', () => { t = 0; });
    paint();
    loop(el, dt => { t += dt * Math.sqrt(2 * ui.p.h / 9.8) / 2.5; paint(); });
  };

  /* Unit 26: the Foucault pendulum */
  window.mountFoucault = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Foucault pendulum', 'Top view. The plane of swing turns at Ω sin λ relative to the floor: once a day at the poles, never at the equator. The time is sped up enormously here.',
      [{ key: 'lat', label: 'Latitude λ (°)', min: 0, max: 90, step: 1, value: preset.lat ?? 11 }, { key: 'sp', label: 'Speed-up', min: 1, max: 10, step: 1, value: 6 }]);
    let t = 0, ang = 0;
    const tr = [];
    loop(el, dt => {
      t += dt; const lam = rad(ui.p.lat); ang -= Math.sin(lam) * dt * 0.06 * ui.p.sp;
      const cx = 180, cy = H / 2, A = 110, sw = A * Math.sin(t * 3);
      const bx = cx + sw * Math.cos(ang), by = cy - sw * Math.sin(ang);
      tr.push([bx, by]); if (tr.length > 600) tr.shift();
      let g = `<circle cx="${cx}" cy="${cy}" r="${A + 15}" fill="rgba(255,255,255,.03)" stroke="${C.dim}"/>`;
      for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI; g += line(cx + (A + 8) * Math.cos(a), cy + (A + 8) * Math.sin(a), cx + (A + 15) * Math.cos(a), cy + (A + 15) * Math.sin(a), C.dim); }
      g += poly(tr, 'rgba(56,189,248,.35)', 1) + line(cx, cy, bx, by, 'rgba(232,236,255,.4)') + `<circle cx="${bx}" cy="${by}" r="9" fill="${C.gold}"/>`;
      const days = ui.p.lat ? 1 / Math.sin(lam) : Infinity;
      g += `<rect x="350" y="30" width="230" height="${H - 60}" rx="8" fill="rgba(255,255,255,.03)"/>` + text(465, 60, `Latitude ${ui.p.lat}°`, C.ink, 14) + text(465, 100, 'One full turn of the swing plane takes', '#9aa4c7', 12) + text(465, 135, isFinite(days) ? `${f2(days * 24, 1)} hours` : 'forever', C.gold, 22) + text(465, 175, 'Ω sin λ', C.violet, 16) + text(465, 205, `${f2(15 * Math.sin(lam), 2)}° per hour`, C.violet, 14);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Precession rate', `${f2(15 * Math.sin(lam), 2)}°/hour`], ['Period of precession', isFinite(days) ? `${f2(days * 24, 1)} h` : '∞'], ['Direction (north)', 'Clockwise seen from above']]);
    });
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { central: window.mountCentral, twobody: window.mountTwoBody, effpot: window.mountEffPot, conic: window.mountConic, kepler3: window.mountKepler3, lcr: window.mountLCR, pulses: window.mountPulses, fourier: window.mountFourier, waveenergy: window.mountWaveEnergy, accframe: window.mountAccFrame, plumb: window.mountPlumb, coriolisfall: window.mountCoriolisFall, foucault: window.mountFoucault });
}
