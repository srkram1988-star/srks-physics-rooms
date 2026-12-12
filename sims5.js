// More Electrodynamics I simulators: one for every syllabus unit.
{
  const { C, W, H, S, X, Y, f2, shell, readouts, loop, arrow, arrowGrid, contours, charge } = window.SimKit;
  const sci = v => { if (!isFinite(v)) return '—'; if (v === 0) return '0'; const a = Math.abs(v); if (a >= 0.01 && a < 1e4) return String(+v.toPrecision(3)); const e = Math.floor(Math.log10(a)); return `${+(v / 10 ** e).toPrecision(3)}×10^${e}`; };
  const line = (x1, y1, x2, y2, c, w = 1.5, extra = '') => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const text = (x, y, t, c = C.ink, size = 13, anchor = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  // Small plot inside the SVG: box {x,y,w,h}, data [[x,y]...], ranges
  function plot(box, series, xr, yr, labels = {}) {
    const px = x => box.x + (x - xr[0]) / (xr[1] - xr[0]) * box.w, py = y => box.y + box.h - (y - yr[0]) / (yr[1] - yr[0]) * box.h;
    let g = `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="rgba(255,255,255,.03)" rx="6"/>`;
    if (yr[0] < 0 && yr[1] > 0) g += line(box.x, py(0), box.x + box.w, py(0), C.dim);
    for (const s of series) {
      if (s.pts) g += `<polyline points="${s.pts.filter(p => isFinite(p[1])).map(p => `${px(p[0]).toFixed(1)},${Math.max(box.y - 2, Math.min(box.y + box.h + 2, py(p[1]))).toFixed(1)}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="${s.w || 2}" ${s.dash ? 'stroke-dasharray="5 4"' : ''}/>`;
      if (s.dot) g += `<circle cx="${px(s.dot[0]).toFixed(1)}" cy="${Math.max(box.y, Math.min(box.y + box.h, py(s.dot[1]))).toFixed(1)}" r="5" fill="${s.color}"/>`;
      if (s.vline !== undefined) g += line(px(s.vline), box.y, px(s.vline), box.y + box.h, s.color, 1, 'stroke-dasharray="4 4"');
    }
    if (labels.x) g += text(box.x + box.w - 2, box.y + box.h - 5, labels.x, C.dim.replace('.22', '.7'), 11, 'end');
    if (labels.y) g += text(box.x + 6, box.y + 13, labels.y, 'rgba(232,236,255,.7)', 11, 'start');
    return g;
  }
  const rad = d => d * Math.PI / 180;

  /* Unit 1: vector algebra */
  window.mountVecAlg = function (el, preset = {}) {
    const ui = shell(el, 'Try it: adding and multiplying vectors', 'A (blue) and B (violet) lie in the screen. The cross product A × B points out of the screen when positive.',
      [{ type: 'select', key: 'mode', label: 'Show', value: preset.mode || 'sum', options: [['sum', 'A + B (parallelogram)'], ['dot', 'A · B (projection)'], ['cross', 'A × B (area)']] },
       { key: 'a', label: '|A|', min: 0.5, max: 3, step: 0.1, value: 2.2 }, { key: 'ta', label: 'Angle of A (°)', min: 0, max: 360, step: 5, value: 20 },
       { key: 'b', label: '|B|', min: 0.5, max: 3, step: 0.1, value: 1.6 }, { key: 'tb', label: 'Angle of B (°)', min: 0, max: 360, step: 5, value: 80 }]);
    const draw = () => {
      const { a, ta, b, tb, mode } = ui.p, A = [a * Math.cos(rad(ta)), a * Math.sin(rad(ta))], B = [b * Math.cos(rad(tb)), b * Math.sin(rad(tb))];
      const ox = -0.5, oy = -0.3, dot = A[0] * B[0] + A[1] * B[1], cr = A[0] * B[1] - A[1] * B[0], th = Math.acos(Math.max(-1, Math.min(1, dot / (a * b)))) * 180 / Math.PI;
      let g = '';
      for (let x = -4; x <= 4; x++) g += line(X(x), 0, X(x), H, 'rgba(255,255,255,.04)');
      for (let y = -2; y <= 2; y++) g += line(0, Y(y), W, Y(y), 'rgba(255,255,255,.04)');
      const P = (v, dx = 0, dy = 0) => [X(ox + v[0] + dx), Y(oy + v[1] + dy)];
      if (mode === 'sum') {
        g += `<polygon points="${[P([0, 0]), P(A), P([A[0] + B[0], A[1] + B[1]]), P(B)].map(p => p.join(',')).join(' ')}" fill="rgba(253,230,138,.06)" stroke="rgba(253,230,138,.35)" stroke-dasharray="4 4"/>`;
        g += arrow(...P([0, 0]), ...P([A[0] + B[0], A[1] + B[1]]), C.gold, 1, 3) + text(...P([A[0] + B[0], A[1] + B[1]], 0.15, 0.15), 'A + B', C.gold);
      } else if (mode === 'dot') {
        const u = [B[0] / b, B[1] / b], pr = dot / b;
        g += line(...P([-u[0] * 3, -u[1] * 3]), ...P([u[0] * 3.5, u[1] * 3.5]), 'rgba(167,139,250,.25)');
        g += line(...P(A), ...P([u[0] * pr, u[1] * pr]), C.dim, 1.5, 'stroke-dasharray="4 4"');
        g += line(...P([0, 0]), ...P([u[0] * pr, u[1] * pr]), C.gold, 6, 'stroke-opacity=".7" stroke-linecap="round"');
        g += text(...P([u[0] * pr / 2, u[1] * pr / 2], 0.25, -0.25), `A cos θ = ${f2(pr)}`, C.gold, 12);
      } else {
        g += `<polygon points="${[P([0, 0]), P(A), P([A[0] + B[0], A[1] + B[1]]), P(B)].map(p => p.join(',')).join(' ')}" fill="${cr >= 0 ? 'rgba(248,113,113,.25)' : 'rgba(56,189,248,.25)'}"/>`;
        const c = P([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]);
        g += `<circle cx="${c[0]}" cy="${c[1]}" r="12" fill="#070b1a" stroke="${C.gold}" stroke-width="2"/>` + (cr >= 0 ? `<circle cx="${c[0]}" cy="${c[1]}" r="3.5" fill="${C.gold}"/>` : line(c[0] - 6, c[1] - 6, c[0] + 6, c[1] + 6, C.gold, 2.5) + line(c[0] + 6, c[1] - 6, c[0] - 6, c[1] + 6, C.gold, 2.5));
      }
      g += arrow(...P([0, 0]), ...P(A), C.sky, 1, 3) + text(...P(A, 0.18 * Math.sign(A[0] || 1), 0.15), 'A', C.sky, 15);
      g += arrow(...P([0, 0]), ...P(B), C.violet, 1, 3) + text(...P(B, 0.18 * Math.sign(B[0] || 1), 0.15), 'B', C.violet, 15);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Angle θ between', `${f2(th, 0)}°`], ['A · B = AB cos θ', f2(dot)], ['A × B = AB sin θ', `${f2(Math.abs(cr))} ${cr >= 0 ? 'out of screen' : 'into screen'}`], ['|A + B|', f2(Math.hypot(A[0] + B[0], A[1] + B[1]))]]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 3: line integrals and path independence */
  window.mountLineInt = function (el, preset = {}) {
    const FS = { grad: { l: 'F = ∇(xy) = y x̂ + x ŷ (a gradient)', F: (x, y) => [y, x] }, swirl: { l: 'F = −y x̂ + x ŷ (has curl)', F: (x, y) => [-y, x] }, mixed: { l: 'F = x x̂ + y ŷ (a gradient)', F: (x, y) => [x, y] } };
    const ui = shell(el, 'Try it: line integrals', 'Three paths from a to b. The bead runs along the chosen path, adding up F · dl as it goes.',
      [{ type: 'select', key: 'f', label: 'Field', value: preset.f || 'grad', options: Object.entries(FS).map(([k, v]) => [k, v.l]) },
       { type: 'select', key: 'path', label: 'Path for the bead', value: 'arcU', options: [['line', 'Straight line'], ['arcU', 'Bulging up'], ['arcD', 'Bulging down']] }]);
    const a = [-2.5, -0.5], b = [2.5, 1];
    const path = (k, t) => { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, bump = k === 'line' ? 0 : (k === 'arcU' ? 1.3 : -1.3) * Math.sin(Math.PI * t); return [x - bump * 0.35, y + bump]; };
    const integ = (k, upto = 1) => { const F = FS[ui.p.f].F; let s = 0; const n = 400; for (let i = 0; i < n * upto; i++) { const t0 = i / n, t1 = (i + 1) / n, p0 = path(k, t0), p1 = path(k, t1), f = F((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); s += f[0] * (p1[0] - p0[0]) + f[1] * (p1[1] - p0[1]); } return s; };
    let t = 0, base = '';
    const draw = () => {
      base = arrowGrid(FS[ui.p.f].F, 'rgba(167,139,250,.55)', 0.5);
      for (const k of ['line', 'arcU', 'arcD']) { const pts = []; for (let i = 0; i <= 60; i++) pts.push(path(k, i / 60)); base += `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${k === ui.p.path ? C.sky : 'rgba(232,236,255,.35)'}" stroke-width="${k === ui.p.path ? 3 : 1.5}"/>`; }
      base += `<circle cx="${X(a[0])}" cy="${Y(a[1])}" r="6" fill="${C.ink}"/>${text(X(a[0]) - 14, Y(a[1]) + 5, 'a')}<circle cx="${X(b[0])}" cy="${Y(b[1])}" r="6" fill="${C.ink}"/>${text(X(b[0]) + 14, Y(b[1]) + 5, 'b')}`;
      const I = ['line', 'arcU', 'arcD'].map(k => integ(k)), same = Math.max(...I) - Math.min(...I) < 1e-3;
      readouts(ui.ro, [['Straight', f2(I[0])], ['Bulging up', f2(I[1])], ['Bulging down', f2(I[2])], ['Verdict', same ? 'Same on every path' : 'Depends on the path']]);
      t = 0; paint();
    };
    const paint = () => { const p = path(ui.p.path, Math.min(1, t)); ui.svg.innerHTML = base + `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="8" fill="${C.gold}"/>` + text(W - 12, 22, `∫ F · dl so far = ${f2(integ(ui.p.path, Math.min(1, t)))}`, C.gold, 14, 'end'); };
    ui.onChange(draw); draw();
    loop(el, dt => { t += dt * 0.25; if (t > 1.4) t = 0; paint(); });
  };

  /* Unit 4: spherical and cylindrical coordinates */
  window.mountCoords3D = function (el, preset = {}) {
    const ui = shell(el, 'Try it: spherical and cylindrical coordinates', 'A point P in 3D, drawn in perspective. Watch how r, θ, φ (or s, φ, z) and the volume element change.',
      [{ type: 'select', key: 'sys', label: 'System', value: preset.sys || 'sph', options: [['sph', 'Spherical (r, θ, φ)'], ['cyl', 'Cylindrical (s, φ, z)']] },
       { key: 'r', label: 'r or s', min: 0.3, max: 2, step: 0.05, value: 1.5 }, { key: 'th', label: 'θ (°) or z', min: 0, max: 180, step: 5, value: 55 }, { key: 'ph', label: 'φ (°)', min: 0, max: 360, step: 5, value: 40 }]);
    const pr = (x, y, z) => [W / 2 + 95 * (x * 0.95 - y * 0.6) - 10, H / 2 + 20 - 95 * (z * 0.9 - x * 0.28 - y * 0.3)];
    const draw = () => {
      const { sys, r, th, ph } = ui.p; let x, y, z, s;
      if (sys === 'sph') { x = r * Math.sin(rad(th)) * Math.cos(rad(ph)); y = r * Math.sin(rad(th)) * Math.sin(rad(ph)); z = r * Math.cos(rad(th)); s = Math.hypot(x, y); }
      else { s = r; z = (th - 90) / 60; x = s * Math.cos(rad(ph)); y = s * Math.sin(rad(ph)); }
      const L = (p, q, c, w = 1.5, d = '') => line(...pr(...p), ...pr(...q), c, w, d);
      let g = L([0, 0, 0], [2.2, 0, 0], C.dim) + L([0, 0, 0], [0, 2.2, 0], C.dim) + L([0, 0, -1.4], [0, 0, 2], C.dim);
      g += text(...pr(2.35, 0, 0), 'x', C.muted || '#9aa4c7') + text(...pr(0, 2.35, 0), 'y', '#9aa4c7') + text(...pr(0, 0, 2.12), 'z', '#9aa4c7');
      const ring = (rr, zz, a0, a1, c, d = '') => { const pts = []; for (let i = 0; i <= 48; i++) { const a = a0 + (a1 - a0) * i / 48; pts.push(pr(rr * Math.cos(a), rr * Math.sin(a), zz)); } return `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" ${d}/>`; };
      if (sys === 'cyl') g += ring(s, z, 0, 2 * Math.PI, 'rgba(56,189,248,.35)') + ring(s, 0, 0, 2 * Math.PI, 'rgba(56,189,248,.2)', 'stroke-dasharray="4 4"') + L([s, 0, z], [s, 0, 0], 'rgba(56,189,248,.2)');
      else g += ring(r, 0, 0, 2 * Math.PI, 'rgba(56,189,248,.18)', 'stroke-dasharray="4 4"');
      g += L([0, 0, 0], [x, y, 0], C.violet, 1.5, 'stroke-dasharray="4 4"') + L([x, y, 0], [x, y, z], C.violet, 1.5, 'stroke-dasharray="4 4"');
      g += ring(Math.min(0.5, s * 0.6 + 0.2), 0, 0, rad(ph), C.gold);
      g += text(...pr(0.75 * Math.cos(rad(ph / 2)), 0.75 * Math.sin(rad(ph / 2)), 0), 'φ', C.gold, 14);
      if (sys === 'sph') { const pts = []; for (let i = 0; i <= 30; i++) { const a = rad(th) * i / 30; pts.push(pr(0.55 * Math.sin(a) * Math.cos(rad(ph)), 0.55 * Math.sin(a) * Math.sin(rad(ph)), 0.55 * Math.cos(a))); } g += `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.good}" stroke-width="2"/>` + text(...pr(0.7 * Math.sin(rad(th / 2)) * Math.cos(rad(ph)), 0.7 * Math.sin(rad(th / 2)) * Math.sin(rad(ph)), 0.7 * Math.cos(rad(th / 2))), 'θ', C.good, 14);
        g += L([0, 0, 0], [x, y, z], C.sky, 3); }
      else g += L([0, 0, z], [x, y, z], C.sky, 3) + L([0, 0, 0], [0, 0, z], C.sky, 2);
      g += `<circle cx="${pr(x, y, z)[0]}" cy="${pr(x, y, z)[1]}" r="6" fill="${C.gold}"/>` + text(pr(x, y, z)[0] + 14, pr(x, y, z)[1] - 8, 'P', C.gold, 15);
      ui.svg.innerHTML = g;
      readouts(ui.ro, sys === 'sph' ? [['(x, y, z)', `(${f2(x)}, ${f2(y)}, ${f2(z)})`], ['r sin θ', f2(r * Math.sin(rad(th)))], ['dτ = r² sin θ dr dθ dφ', `${f2(r * r * Math.sin(rad(th)))} dr dθ dφ`]]
        : [['(x, y, z)', `(${f2(x)}, ${f2(y)}, ${f2(z)})`], ['z', f2(z)], ['dτ = s ds dφ dz', `${f2(s)} ds dφ dz`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 8: electrostatic energy of two charges */
  window.mountEnergy = function (el, preset = {}) {
    const ui = shell(el, 'Try it: energy stored in the field', 'Left: brightness shows the energy density ε₀E²/2 around two charges. Right: the work W = kq₁q₂/d needed to bring them to separation d.',
      [{ key: 'q1', label: 'Charge q₁ (μC)', min: -3, max: 3, step: 1, value: preset.q1 ?? 2 }, { key: 'q2', label: 'Charge q₂ (μC)', min: -3, max: 3, step: 1, value: preset.q2 ?? 1 },
       { key: 'd', label: 'Separation d (cm)', min: 2, max: 20, step: 0.5, value: 8 }]);
    const draw = () => {
      const { q1, q2, d } = ui.p, half = W * 0.55, sc = 6.5;   // px per cm in the left panel
      const c1 = [half / 2 - d * sc / 2, H / 2], c2 = [half / 2 + d * sc / 2, H / 2];
      let g = '';
      const nx = 44, ny = 30;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const px = (i + 0.5) * half / nx, py = (j + 0.5) * H / ny; let ex = 0, ey = 0;
        for (const [c, q] of [[c1, q1], [c2, q2]]) { const dx = px - c[0], dy = py - c[1], r2 = Math.max(60, dx * dx + dy * dy); ex += q * dx / r2 ** 1.5; ey += q * dy / r2 ** 1.5; }
        const u = Math.min(1, Math.log10(1 + 4e5 * (ex * ex + ey * ey)) / 3.2);
        g += `<rect x="${(i * half / nx).toFixed(1)}" y="${(j * H / ny).toFixed(1)}" width="${(half / nx + 0.5).toFixed(1)}" height="${(H / ny + 0.5).toFixed(1)}" fill="rgba(253,230,138,${(u * 0.8).toFixed(2)})"/>`;
      }
      for (const [c, q] of [[c1, q1], [c2, q2]]) g += q ? `<circle cx="${c[0]}" cy="${c[1]}" r="10" fill="${q > 0 ? C.pos : C.neg}"/>${text(c[0], c[1] + 5, q > 0 ? '+' : '−', '#070b1a', 14)}` : `<circle cx="${c[0]}" cy="${c[1]}" r="6" fill="none" stroke="${C.dim}"/>`;
      const k = 8.99e9, Wd = dd => k * q1 * q2 * 1e-12 / (dd / 100), pts = []; for (let x = 2; x <= 20; x += 0.25) pts.push([x, Wd(x)]);
      const lim = Math.max(0.5, Math.abs(Wd(2)));
      g += plot({ x: half + 20, y: 16, w: W - half - 34, h: H - 32 }, [{ pts, color: C.sky }, { dot: [d, Wd(d)], color: C.gold }], [2, 20], [-lim, lim], { x: 'd (cm)', y: 'W (J)' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['W = kq₁q₂/d', `${f2(Wd(d), 3)} J`], ['Meaning', q1 * q2 > 0 ? 'Work needed to push them together' : q1 * q2 < 0 ? 'Energy released as they come together' : 'No interaction'], ['Halve d', 'W doubles']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 9: conducting sphere in a uniform field */
  window.mountConductor = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a conductor in an electric field', 'A neutral conducting sphere in a uniform field. Charges shift until E = 0 inside; field lines meet the surface at right angles. Colour on the sphere shows the induced charge σ = 3ε₀E₀ cos θ.',
      [{ type: 'select', key: 'on', label: 'Sphere', value: 'yes', options: [['yes', 'Conductor in place'], ['no', 'Remove it (uniform field)']] }, { key: 'R', label: 'Radius R', min: 0.4, max: 1.3, step: 0.05, value: 0.9 }]);
    const draw = () => {
      const R = ui.p.on === 'yes' ? ui.p.R : 0;
      const psi = (x, y) => { const r = Math.hypot(x, y); if (R && r < R) return NaN; return y * y * (0.5 + (R ? R ** 3 / r ** 3 : 0)); };
      const V = (x, y) => { const r = Math.hypot(x, y); if (R && r < R) return 0; return -x * (1 - (R ? R ** 3 / r ** 3 : 0)); };
      let g = '';
      const lv = []; for (let k = 1; k <= 9; k++) lv.push((k * 0.22) ** 2 / 2);
      const cs = contours((x, y) => psi(x, y) * Math.sign(y || 1e-9), [...lv, ...lv.map(v => -v)], 160, 80);
      Object.values(cs).forEach(dd => { if (dd) g += `<path d="${dd}" fill="none" stroke="${C.violet}" stroke-width="1.4"/>`; });
      const ev = [-3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3], ce = contours(V, ev, 160, 80);
      Object.values(ce).forEach(dd => { if (dd) g += `<path d="${dd}" fill="none" stroke="rgba(232,236,255,.3)" stroke-dasharray="3 4"/>`; });
      for (let y = -1.75; y < 2; y += 0.7) g += arrow(X(-3.9), Y(y), X(-3.4), Y(y), C.violet, 0.8, 2);
      if (R) {
        for (let k = 0; k < 72; k++) { const a = k / 72 * 2 * Math.PI, c = Math.cos(a); g += `<path d="M${X(R * Math.cos(a)).toFixed(1)} ${Y(R * Math.sin(a)).toFixed(1)}L${X(R * Math.cos(a + 0.09)).toFixed(1)} ${Y(R * Math.sin(a + 0.09)).toFixed(1)}" stroke="${c > 0 ? C.pos : C.neg}" stroke-opacity="${Math.abs(c).toFixed(2)}" stroke-width="7"/>`; }
        g += `<circle cx="${X(0)}" cy="${Y(0)}" r="${R * S - 4}" fill="#0b1124"/>` + text(X(0), Y(0) + 5, 'E = 0 inside', '#9aa4c7', 12);
      }
      ui.svg.innerHTML = g;
      readouts(ui.ro, R ? [['Field at the poles', '3 E₀'], ['Surface charge', 'σ = 3ε₀E₀ cos θ'], ['Inside', 'E = 0, V constant'], ['Net charge', '0 (just separated)']] : [['Field', 'Uniform E₀'], ['Equipotentials', 'Parallel planes']]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 12: Ampère's law */
  window.mountAmpere = function (el, preset = {}) {
    const ui = shell(el, "Try it: Ampère's law", 'Move the Amperian loop (white). Ticks show the part of B along the loop: red with the loop direction (anticlockwise), blue against it. The circulation ∮ B · dl is computed numerically.',
      [{ key: 'cx', label: 'Loop centre x', min: -2.5, max: 2.5, step: 0.1, value: preset.cx ?? 0 }, { key: 'R', label: 'Loop radius', min: 0.3, max: 1.9, step: 0.05, value: preset.R ?? 1.2 },
       { key: 'I1', label: 'Current I₁ at x = −0.8 (A)', min: -5, max: 5, step: 1, value: 3 }, { key: 'I2', label: 'Current I₂ at x = +1.6 (A)', min: -5, max: 5, step: 1, value: -2 }]);
    const draw = () => {
      const { cx, R, I1, I2 } = ui.p, Wr = [{ x: -0.8, y: 0.3, I: I1 }, { x: 1.6, y: -0.4, I: I2 }];
      const B = (x, y) => { let bx = 0, by = 0; for (const w of Wr) { const dx = x - w.x, dy = y - w.y, r2 = dx * dx + dy * dy; if (r2 < 0.01) return [NaN, NaN]; bx += -w.I * dy / r2; by += w.I * dx / r2; } return [bx, by]; };
      let g = arrowGrid(B, 'rgba(167,139,250,.6)', 0.5, (x, y) => Wr.some(w => Math.hypot(x - w.x, y - w.y) < 0.3));
      g += `<circle cx="${X(cx)}" cy="${Y(0)}" r="${R * S}" fill="rgba(56,189,248,.05)" stroke="${C.ink}" stroke-width="2"/>`;
      let circ = 0; const n = 720;
      for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * 2 * Math.PI, tx = -Math.sin(a), ty = Math.cos(a), [bx, by] = B(cx + R * Math.cos(a), R * Math.sin(a)); circ += (bx * tx + by * ty) * R * 2 * Math.PI / n; }
      for (let k = 0; k < 40; k++) { const a = k / 40 * 2 * Math.PI, px = cx + R * Math.cos(a), py = R * Math.sin(a), [bx, by] = B(px, py), bt = bx * -Math.sin(a) + by * Math.cos(a); if (!isFinite(bt)) continue; const L = Math.max(-16, Math.min(16, bt * 8)); g += line(X(px), Y(py), X(px) - Math.sin(a) * L, Y(py) - Math.cos(a) * L, bt > 0 ? C.pos : C.neg, 2.5); }
      for (const w of Wr) if (w.I) g += `<circle cx="${X(w.x)}" cy="${Y(w.y)}" r="11" fill="#070b1a" stroke="${C.gold}" stroke-width="2"/>` + (w.I > 0 ? `<circle cx="${X(w.x)}" cy="${Y(w.y)}" r="3.5" fill="${C.gold}"/>` : line(X(w.x) - 5, Y(w.y) - 5, X(w.x) + 5, Y(w.y) + 5, C.gold, 2.5) + line(X(w.x) + 5, Y(w.y) - 5, X(w.x) - 5, Y(w.y) + 5, C.gold, 2.5));
      ui.svg.innerHTML = g;
      const enc = Wr.filter(w => Math.hypot(w.x - cx, w.y) < R).reduce((s, w) => s + w.I, 0), on = Wr.some(w => Math.abs(Math.hypot(w.x - cx, w.y) - R) < 0.06);
      readouts(ui.ro, [['I enclosed', `${enc} A`], ['∮ B · dl (computed)', on ? 'a wire is on the loop' : `${f2(circ / (2 * Math.PI))} μ₀ A`], ['Ampère says', `μ₀ I_enc = ${enc} μ₀ A`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 13: vector potential of a solenoid */
  window.mountVecPot = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the vector potential of a solenoid', 'Cross-section of a long solenoid (B out of the screen inside). Arrows show A, which circles the axis. Right: B and A against distance s from the axis.',
      [{ key: 'I', label: 'Current (relative)', min: 0.2, max: 2, step: 0.1, value: 1 }, { key: 'R', label: 'Solenoid radius R', min: 0.3, max: 1.2, step: 0.05, value: 0.8 }, { key: 's', label: 'Loop radius s (green)', min: 0.1, max: 1.8, step: 0.05, value: 1.3 }]);
    const draw = () => {
      const { I, R, s } = ui.p, B0 = I, A = r => r <= R ? B0 * r / 2 : B0 * R * R / (2 * r), cx = -1.8;
      const F = (x, y) => { const dx = x - cx, r = Math.hypot(dx, y); if (r < 0.05) return [0, 0]; const a = A(r); return [-a * y / r, a * dx / r]; };
      let g = `<circle cx="${X(cx)}" cy="${Y(0)}" r="${R * S}" fill="rgba(56,189,248,.12)" stroke="${C.gold}" stroke-width="3" stroke-dasharray="2 5"/>`;
      for (let x = -3.6; x < 0.1; x += 0.45) for (let y = -1.8; y < 2; y += 0.45) { if (Math.hypot(x - cx, y) < R) g += `<circle cx="${X(x)}" cy="${Y(y)}" r="2" fill="${C.sky}"/>`; }
      for (let x = -3.75; x < 0.2; x += 0.5) for (let y = -1.75; y < 2; y += 0.5) { const [ax, ay] = F(x, y), m = Math.hypot(ax, ay); if (m < 1e-3) continue; const L = 9 + 30 * m / (B0 * R / 2 + 1e-9) * 0.6; g += arrow(X(x) - ax / m * L / 2, Y(y) + ay / m * L / 2, X(x) + ax / m * L / 2, Y(y) - ay / m * L / 2, C.violet, 0.9); }
      g += `<circle cx="${X(cx)}" cy="${Y(0)}" r="${s * S}" fill="none" stroke="${C.good}" stroke-width="2"/>`;
      const pb = [], pa = []; for (let r = 0; r <= 2; r += 0.02) { pb.push([r, r < R ? B0 : 0]); pa.push([r, A(r)]); }
      g += plot({ x: X(0.4), y: 16, w: W - X(0.4) - 12, h: H - 32 }, [{ pts: pb, color: C.sky }, { pts: pa, color: C.violet }, { vline: R, color: C.gold }, { vline: s, color: C.good }], [0, 2], [0, 2.1], { x: 's', y: 'B (blue), A (violet)' });
      ui.svg.innerHTML = g;
      const flux = B0 * Math.PI * Math.min(s, R) ** 2;
      readouts(ui.ro, [['B on the loop', s < R ? f2(B0) : '0'], ['A on the loop', f2(A(s))], ['∮ A · dl = 2πsA', f2(2 * Math.PI * s * A(s))], ['Flux through loop', f2(flux)]]);
    };
    ui.onChange(draw); draw();
  };

  /* Unit 16: potentiometer */
  window.mountPotentiometer = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the potentiometer', 'A driver cell sends a steady current through the 100 cm wire AB. Slide the jockey J until the galvanometer reads zero: then the test cell’s emf equals the drop across AJ.',
      [{ key: 'J', label: 'Jockey position AJ (cm)', min: 0, max: 100, step: 0.5, value: 40 }, { key: 'E', label: 'Test cell emf (V)', min: 0.2, max: 1.8, step: 0.01, value: 1.08 },
       { key: 'V', label: 'Drop across the whole wire (V)', min: 1, max: 2.5, step: 0.05, value: 2 }]);
    const draw = () => {
      const { J, E, V } = ui.p, x0 = 70, x1 = 530, y = 190, xj = x0 + (x1 - x0) * J / 100, Vaj = V * J / 100, diff = Vaj - E, defl = Math.max(-1, Math.min(1, diff * 2));
      let g = line(x0, y, x1, y, '#c08457', 5) + text(x0, y + 26, 'A') + text(x1, y + 26, 'B');
      for (let k = 0; k <= 10; k++) g += line(x0 + (x1 - x0) * k / 10, y + 6, x0 + (x1 - x0) * k / 10, y + 12, C.dim) + text(x0 + (x1 - x0) * k / 10, y + 44, k * 10, '#9aa4c7', 10);
      g += `<path d="M${x0} ${y}V60H260" fill="none" stroke="${C.ink}" stroke-width="1.5"/><path d="M${x1} ${y}V60H300" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` + line(270, 48, 270, 72, C.ink, 2) + line(286, 54, 286, 66, C.ink, 4) + text(278, 38, 'driver cell', '#9aa4c7', 11);
      g += `<path d="M${x0} ${y}V120H200" fill="none" stroke="${C.sky}" stroke-width="1.5"/>` + line(208, 108, 208, 132, C.sky, 2) + line(220, 113, 220, 127, C.sky, 4) + text(214, 100, `test cell ${E.toFixed(2)} V`, C.sky, 11);
      g += `<path d="M220 120H330" fill="none" stroke="${C.sky}" stroke-width="1.5"/><circle cx="350" cy="120" r="20" fill="#070b1a" stroke="${C.sky}" stroke-width="2"/>${text(350, 107, 'G', C.sky, 11)}` + line(350, 128, 350 + 15 * Math.sin(defl * 1.2), 128 - 15 * Math.cos(defl * 1.2), Math.abs(diff) < 0.01 ? C.good : C.pos, 2.5);
      g += `<path d="M370 120H${Math.max(390, xj + 0)}" fill="none" stroke="${C.sky}" stroke-width="1.5"/>` + `<path d="M${xj} 120V${y - 8}" stroke="${C.gold}" stroke-width="2"/><path d="M${xj - 7} ${y - 16}L${xj} ${y - 4}L${xj + 7} ${y - 16}Z" fill="${C.gold}"/>${text(xj, y - 22 - 0, 'J', C.gold)}`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Drop across AJ', `${Vaj.toFixed(3)} V`], ['Galvanometer', Math.abs(diff) < 0.01 ? 'Zero: balanced' : diff > 0 ? 'Deflects right: move J towards A' : 'Deflects left: move J towards B'], ['Balance length', `${(E / V * 100).toFixed(1)} cm`], ['emf = (V/L) × balance length', `${E.toFixed(2)} V`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 17 to 20: Thevenin equivalent and maximum power transfer */
  window.mountThevenin = function (el, preset = {}) {
    const ui = shell(el, 'Try it: Thevenin’s theorem and maximum power', 'Left: a source V with R₁ and R₂ feeding a load R_L. Middle: its Thevenin equivalent. Right: power in the load against R_L. The peak is at R_L = R_Th.',
      [{ key: 'V', label: 'Source V (V)', min: 2, max: 24, step: 1, value: 12 }, { key: 'R1', label: 'R₁ (Ω)', min: 1, max: 20, step: 1, value: 6 }, { key: 'R2', label: 'R₂ (Ω)', min: 1, max: 20, step: 1, value: 12 }, { key: 'RL', label: 'Load R_L (Ω)', min: 0.5, max: 20, step: 0.5, value: 4 }]);
    const res = (x, y, label, c = C.ink) => `<rect x="${x - 18}" y="${y - 7}" width="36" height="14" rx="3" fill="#070b1a" stroke="${c}" stroke-width="1.5"/>${text(x, y - 12, label, c, 11)}`;
    const resV = (x, y, label, c = C.ink) => `<rect x="${x - 7}" y="${y - 18}" width="14" height="36" rx="3" fill="#070b1a" stroke="${c}" stroke-width="1.5"/>${text(x + 12, y + 4, label, c, 11, 'start')}`;
    const cell = (x, y, label) => line(x - 12, y - 4, x + 12, y - 4, C.ink, 2) + line(x - 7, y + 4, x + 7, y + 4, C.ink, 4) + text(x + 14, y - 10, label, C.ink, 11, 'start');
    const draw = () => {
      const { V, R1, R2, RL } = ui.p, Vth = V * R2 / (R1 + R2), Rth = R1 * R2 / (R1 + R2), IL = Vth / (Rth + RL), P = IL * IL * RL;
      let g = `<path d="M30 70H170V230H30Z" fill="none" stroke="${C.ink}" stroke-width="1.3"/>` + line(110, 70, 110, 230, C.ink, 1.3);
      g += `<rect x="20" y="135" width="20" height="30" fill="#0b1124"/>` + cell(30, 150, `${V}V`) + res(70, 70, `R₁ ${R1}Ω`) + resV(110, 150, `R₂`) + resV(170, 150, 'R_L', C.gold);
      g += `<path d="M230 70H330V230H230Z" fill="none" stroke="${C.sky}" stroke-width="1.3"/><rect x="220" y="135" width="20" height="30" fill="#0b1124"/>` + cell(230, 150, '') + text(232, 125, `${f2(Vth)}V`, C.sky, 11) + res(280, 70, `R_Th ${f2(Rth)}Ω`, C.sky) + resV(330, 150, 'R_L', C.gold);
      g += text(100, 258, `I_L = ${f2(IL, 3)} A`, C.gold, 12) + text(280, 258, `I_L = ${f2(IL, 3)} A`, C.gold, 12);
      const pts = []; for (let r = 0.25; r <= 20; r += 0.25) { const i = Vth / (Rth + r); pts.push([r, i * i * r]); }
      const Pm = Vth * Vth / (4 * Rth);
      g += plot({ x: 380, y: 30, w: 205, h: 230 }, [{ pts, color: C.violet }, { vline: Rth, color: C.good }, { dot: [RL, P], color: C.gold }], [0, 20], [0, Pm * 1.15], { x: 'R_L (Ω)', y: 'P (W)' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['V_Th = V R₂/(R₁+R₂)', `${f2(Vth)} V`], ['R_Th = R₁ ∥ R₂', `${f2(Rth)} Ω`], ['Load power', `${f2(P)} W`], ['Max power (R_L = R_Th)', `${f2(Pm)} W`]]);
    };
    ui.onChange(draw); draw();
  };

  /* Units 21 to 22: moving-coil (ballistic) galvanometer */
  window.mountGalvo = function (el, preset = {}) {
    const ui = shell(el, 'Try it: moving-coil and ballistic galvanometer', 'Top view of the coil in a radial field. A steady current gives a steady deflection θ = NAB I/c. A short pulse of charge q gives a "throw" proportional to q.',
      [{ type: 'select', key: 'mode', label: 'Mode', value: preset.mode || 'steady', options: [['steady', 'Steady current'], ['pulse', 'Ballistic: pulse of charge']] },
       { key: 'I', label: 'Current or charge (relative)', min: 0, max: 2, step: 0.05, value: 1 }, { key: 'c', label: 'Suspension stiffness c', min: 0.5, max: 3, step: 0.1, value: 1 }, { key: 'b', label: 'Damping', min: 0, max: 1.5, step: 0.05, value: 0.15 },
       { type: 'button', key: 'kick', label: 'Fire a pulse' }]);
    let th = 0, w = 0, maxThrow = 0, hist = [];
    const paint = () => {
      const cx = 160, cy = 150, R = 95;
      let g = `<circle cx="${cx}" cy="${cy}" r="${R + 22}" fill="none" stroke="rgba(248,113,113,.35)" stroke-width="16"/>` + text(cx - R - 22, cy - R + 4, 'N', C.pos, 14) + text(cx + R + 22, cy - R + 4, 'S', C.sky, 14);
      g += `<circle cx="${cx}" cy="${cy}" r="28" fill="#1e293b"/>`;
      for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI; g += line(cx + 32 * Math.cos(a), cy + 32 * Math.sin(a), cx + (R - 4) * Math.cos(a), cy + (R - 4) * Math.sin(a), 'rgba(167,139,250,.25)'); }
      const a = th, ex = Math.cos(a), ey = Math.sin(a);
      g += line(cx - ex * 70, cy - ey * 70, cx + ex * 70, cy + ey * 70, C.gold, 8, 'stroke-linecap="round"') + line(cx, cy, cx - ey * 85, cy + ex * 85, C.ink, 1.5);
      g += `<path d="M${cx - 120} ${cy + 125} A 140 140 0 0 1 ${cx + 120} ${cy + 125}" fill="none" stroke="${C.dim}"/>`;
      const pts = hist.map((v, i) => [i, v]);
      g += plot({ x: 330, y: 24, w: 255, h: 250 }, [{ pts, color: C.sky }], [0, 400], [-1.6, 1.6], { x: 'time', y: 'deflection θ' });
      ui.svg.innerHTML = g;
      readouts(ui.ro, ui.p.mode === 'steady' ? [['Steady deflection NABI/c', f2(ui.p.I / ui.p.c)], ['Now', f2(th)], ['Why radial field', 'Torque NABI is the same at every angle']] : [['First throw', f2(maxThrow)], ['Throw ∝ charge q', f2(ui.p.I)], ['Damping', ui.p.b < 0.3 ? 'Light: good for ballistic use' : 'Heavy: throw reduced']]);
    };
    ui.onChange(k => { if (k === 'mode') { th = 0; w = 0; hist = []; maxThrow = 0; } paint(); });
    ui.onButton('kick', () => { th = 0; w = ui.p.I * Math.sqrt(ui.p.c); hist = []; maxThrow = 0; if (ui.p.mode !== 'pulse') { ui.p.mode = 'pulse'; el.querySelector('[data-k=mode]').value = 'pulse'; } });
    paint();
    loop(el, dt => {
      const n = 6, h = dt * 3 / n, drive = ui.p.mode === 'steady' ? ui.p.I : 0;
      for (let i = 0; i < n; i++) { const acc = drive - ui.p.c * th - ui.p.b * w; w += acc * h; th += w * h; }
      maxThrow = Math.max(maxThrow, Math.abs(th));
      hist.push(th); if (hist.length > 400) hist.shift();
      paint();
    });
  };
}
