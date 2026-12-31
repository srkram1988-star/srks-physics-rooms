// Integral calculus (Griffiths 1.3): line/surface integrals, fundamental theorems, Stokes.
{
  const { C, W, H, S, X, Y, f2, shell, readouts, loop, arrow, arrowGrid, contours } = window.SimKit;
  const { txt, ln, DASH, layout, setSlider, dX, dY, heat, axes2, still } = window.Sims9Kit;
  const pl = (pts, c, w = 2.5, extra = '') => `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const dot = (x, y, c, r = 5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#070b1a" stroke-width="1.5"/>`;
  const legend = (items, x = 8, y = 8, w = 230) => {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${items.length * 19 + 10}" rx="8" fill="rgba(7,11,26,.78)" stroke="rgba(232,236,255,.15)"/>`;
    items.forEach(([c, t, kind], i) => { const yy = y + 16 + i * 19; g += (kind === 'dot' ? dot(x + 20, yy, c, 4.5) : kind === 'arrow' ? arrow(x + 8, yy, x + 32, yy, c, 1, 2.4) : ln(x + 8, yy, x + 32, yy, c, 3)) + txt(x + 40, yy + 4, t, '#e2e8f0', 11.5, 'start'); });
    return g;
  };
  const drag3D = (ui, get, set, paint) => {
    let d = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab'; ui.svg.style.userSelect = 'none';
    ui.svg.addEventListener('pointerdown', e => { e.preventDefault(); d = { x: e.clientX, y: e.clientY, v: get() }; ui.svg.setPointerCapture(e.pointerId); });
    ui.svg.addEventListener('pointermove', e => { if (!d) return; set(d.v[0] - (e.clientX - d.x) * 0.5, Math.max(-5, Math.min(80, d.v[1] + (e.clientY - d.y) * 0.3))); paint(); });
    const up = () => { d = null; }; ui.svg.addEventListener('pointerup', up); ui.svg.addEventListener('pointercancel', up);
  };
  const projector = (yaw, elev, VW, VH, SC, zc = 0) => {
    const ph = yaw * Math.PI / 180, e = elev * Math.PI / 180, cp = Math.cos(ph), sp = Math.sin(ph), ce = Math.cos(e), se = Math.sin(e);
    return (x, y, z) => { const xr = x * cp - y * sp, yr = x * sp + y * cp; return [VW / 2 + SC * xr, VH / 2 - SC * (yr * se + (z - zc) * ce), yr * ce - z * se]; };
  };

  /* ---------- 1.3.1 (a) Line integral: work done by a force along a path ---------- */
  const WF = {
    grav: { label: 'Gravity: F = −m g ŷ (uniform)', F: () => [0, -1], cons: true },
    spring: { label: 'Spring to the origin: F = −k r', F: (x, y) => [-0.45 * x, -0.45 * y], cons: true },
    swirl: { label: 'Whirlpool push: F = k(−y x̂ + x ŷ)', F: (x, y) => [-0.45 * y, 0.45 * x], cons: false },
    wind: { label: 'Wind stronger higher up: F = k y x̂', F: (x, y) => [0.5 * (y + 2), 0], cons: false },
  };
  const A0 = [-2.8, -1.3], B0 = [2.6, 1.2];
  const PATHS = {
    line: { label: 'Straight line', P: t => [A0[0] + (B0[0] - A0[0]) * t, A0[1] + (B0[1] - A0[1]) * t] },
    xy: { label: 'Along x, then along y', P: t => t < 0.5 ? [A0[0] + (B0[0] - A0[0]) * 2 * t, A0[1]] : [B0[0], A0[1] + (B0[1] - A0[1]) * (2 * t - 1)] },
    yx: { label: 'Along y, then along x', P: t => t < 0.5 ? [A0[0], A0[1] + (B0[1] - A0[1]) * 2 * t] : [A0[0] + (B0[0] - A0[0]) * (2 * t - 1), B0[1]] },
    arc: { label: 'Curved path (high arc)', P: t => { const x = A0[0] + (B0[0] - A0[0]) * t; return [x, A0[1] + (B0[1] - A0[1]) * t + 2.2 * Math.sin(Math.PI * t) * 0.8]; } },
    dip: { label: 'Curved path (low dip)', P: t => { const x = A0[0] + (B0[0] - A0[0]) * t; return [x, Math.max(-1.95, A0[1] + (B0[1] - A0[1]) * t - 1.6 * Math.sin(Math.PI * t) * 0.5)]; } },
  };
  const work = (F, P, t1 = 1, n = 400) => { let w = 0, p = P(0); for (let i = 1; i <= n; i++) { const q = P(t1 * i / n), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = F(...m); w += f[0] * (q[0] - p[0]) + f[1] * (q[1] - p[1]); p = q; } return w; };
  window.mountWorkPath = function (el, preset = {}) {
    const ui = shell(el, 'Try it: work is a line integral, W = ∫ F · dl',
      'The arrows are a force field F. The bead travels from a to b along the path you choose. At every small step dl, the force does work F · dl (only the part of F along the path counts). The line integral adds up all these bits. Compare the two paths: for gravity and the spring the work is the same on both paths (conservative forces), but for the whirlpool and the wind it depends on the path.',
      [{ type: 'select', key: 'f', label: 'Force field', value: preset.f || 'grav', options: Object.entries(WF).map(([k, v]) => [k, v.label]) },
       { type: 'select', key: 'pa', label: 'Path 1 (sky)', value: 'line', options: Object.entries(PATHS).map(([k, v]) => [k, v.label]) },
       { type: 'select', key: 'pb', label: 'Path 2 (violet)', value: 'xy', options: Object.entries(PATHS).map(([k, v]) => [k, v.label]) },
       { key: 'u', label: 'Bead position along path 1 (%)', min: 0, max: 100, step: 1, value: 55 }]);
    layout(el, ui, 1, 3);
    const draw = () => {
      const D = WF[ui.p.f], F = D.F, Pa = PATHS[ui.p.pa].P, Pb = PATHS[ui.p.pb].P, u = ui.p.u / 100;
      const sp = P => Array.from({ length: 121 }, (_, i) => { const q = P(i / 120); return [X(q[0]), Y(q[1])]; });
      let g = arrowGrid(F, 'rgba(167,139,250,.55)', 0.5) + axes2();
      g += pl(sp(Pb), C.violet, 3, 'stroke-dasharray="7 5"') + pl(sp(Pa), C.sky, 3);
      // shade the part of path 1 already travelled, coloured by the sign of F · dl
      for (let i = 0; i < 60 * u; i++) {
        const t0 = i / 60, t1 = Math.min(u, (i + 1) / 60), p = Pa(t0), q = Pa(t1), f = F((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), dw = f[0] * (q[0] - p[0]) + f[1] * (q[1] - p[1]);
        g += ln(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), Math.abs(dw) < 1e-4 ? C.ink : dw > 0 ? C.good : C.pos, 6, 'stroke-opacity=".75"');
      }
      g += dot(X(A0[0]), Y(A0[1]), C.ink) + txt(X(A0[0]) - 10, Y(A0[1]) + 18, 'a', C.ink, 14) + dot(X(B0[0]), Y(B0[1]), C.ink) + txt(X(B0[0]) + 12, Y(B0[1]) - 8, 'b', C.ink, 14);
      const p = Pa(u), q = Pa(Math.min(1, u + 0.02)), p0 = Pa(Math.max(0, u - 0.02)), dl = [q[0] - p0[0], q[1] - p0[1]], dm = Math.hypot(...dl) || 1, f = F(...p);
      g += arrow(X(p[0]), Y(p[1]), X(p[0] + f[0] * 0.9), Y(p[1] + f[1] * 0.9), C.gold, 1, 3) + txt(X(p[0] + f[0] * 0.9) + 6, Y(p[1] + f[1] * 0.9) - 4, 'F', C.gold, 13, 'start');
      g += arrow(X(p[0]), Y(p[1]), X(p[0] + dl[0] / dm * 0.7), Y(p[1] + dl[1] / dm * 0.7), C.ink, 1, 2.2) + txt(X(p[0] + dl[0] / dm * 0.7) + 6, Y(p[1] + dl[1] / dm * 0.7) + 12, 'dl', C.ink, 12, 'start');
      g += dot(X(p[0]), Y(p[1]), '#f8fafc', 6.5);
      g += legend([[C.sky, 'Path 1'], [C.violet, 'Path 2 (dashed)'], [C.good, 'F · dl > 0: force helps'], [C.pos, 'F · dl < 0: force opposes']], 8, 8, 200);
      ui.svg.innerHTML = g;
      const w1 = work(F, Pa), w2 = work(F, Pb), wu = work(F, Pa, u);
      readouts(ui.ro, [['Work so far on path 1', f2(wu)], ['W along path 1', f2(w1)], ['W along path 2', f2(w2)], ['Round trip ∮ F · dl (out 1, back 2)', f2(w1 - w2)], ['This force is', D.cons ? 'conservative' : 'not conservative']]);
    };
    ui.onChange(draw); draw();
  };

  /* ---------- 1.3.1 (b) Surface integral: flux of water through a tilted frame ---------- */
  const FLF = {
    uni: { label: 'Steady stream: v = v₀ x̂', F: () => [1, 0, 0] },
    shear: { label: 'Faster higher up: v = (0.5 + 0.5 z) x̂', F: (x, y, z) => [Math.max(0, 0.6 + 0.45 * z), 0, 0] },
    hose: { label: 'Water from a hose nozzle (spreading)', F: (x, y, z) => { const dx = x + 2.6, r = Math.hypot(dx, y, z) || 1e-6; return [1.6 * dx / r ** 2, 1.6 * y / r ** 2, 1.6 * z / r ** 2]; } },
  };
  window.mountFluxFrame = function (el, preset = {}) {
    const ui = shell(el, 'Try it: flux, the surface integral ∫ v · da (3D)',
      'Water flows with velocity v (arrows and dots). A square wire frame sits in the stream. The vector da (gold) is perpendicular to the frame, and its length is the area. The flux ∫ v · da is the volume of water passing through the frame per second. Tilt the frame: face-on (θ = 0°) the flux is largest; edge-on (θ = 90°) the water slides past and the flux is zero; turned round (θ > 90°) it counts as negative. Drag to turn the view.',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'uni', options: Object.entries(FLF).map(([k, v]) => [k, v.label]) },
       { key: 'th', label: 'Tilt of the frame θ (°)', min: 0, max: 180, step: 5, value: 30 },
       { key: 's', label: 'Side of the frame', min: 0.6, max: 2.4, step: 0.1, value: 1.6 }]);
    layout(el, ui, 2);
    const VW = 600, VH = 380; ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 380';
    let yaw = 35, elev = 22, P = [], info = null;
    const spawn = (D, any) => D === FLF.hose ? (() => { const a = Math.random() * 2 * Math.PI, r = 0.2 * Math.random(); return [-2.4, r * Math.cos(a), r * Math.sin(a)]; })() : [any ? -3 + 6 * Math.random() : -3, -1.8 + 3.6 * Math.random(), -1.6 + 3.2 * Math.random()];
    const frame = () => { const th = ui.p.th * Math.PI / 180, n = [Math.cos(th), 0, Math.sin(th)], u = [-Math.sin(th), 0, Math.cos(th)], w = [0, 1, 0]; return { n, u, w }; };
    const compute = () => {
      const F = FLF[ui.p.f].F, { n, u, w } = frame(), s = ui.p.s, N = 16, h = s / N; let fl = 0;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = -s / 2 + (i + 0.5) * h, b = -s / 2 + (j + 0.5) * h, q = [0, 1, 2].map(k => u[k] * a + w[k] * b), v = F(...q); fl += (v[0] * n[0] + v[1] * n[1] + v[2] * n[2]) * h * h; }
      const v0 = F(0, 0, 0), vm = Math.hypot(...v0), cosA = (v0[0] * n[0] + v0[1] * n[1] + v0[2] * n[2]) / (vm || 1);
      info = { fl };
      readouts(ui.ro, [['Area of the frame', f2(s * s) + ' m²'], ['Angle between v and da', f2(Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI, 0) + '°'], ['v at the centre', f2(vm) + ' m/s'], ['Flux ∫ v · da', f2(fl) + ' m³/s'], ['Uniform-flow check: v A cos θ', FLF[ui.p.f] === FLF.uni ? f2(vm * s * s * cosA) : '(v changes across the frame)']]);
    };
    const paint = () => {
      const D = FLF[ui.p.f], F = D.F, Pj = projector(yaw, elev, VW, VH, 62), { n, u, w } = frame(), s = ui.p.s, items = [];
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) {
        const q = [-2.75 + 1.1 * i, -1.65 + 1.1 * j, -1.1 + 1.1 * k], v = F(...q), m = Math.hypot(...v); if (!(m > 1e-6)) continue;
        const L = Math.min(0.75, 0.55 * m) / m, a = Pj(q[0] - v[0] * L / 2, q[1] - v[1] * L / 2, q[2] - v[2] * L / 2), b = Pj(q[0] + v[0] * L / 2, q[1] + v[1] * L / 2, q[2] + v[2] * L / 2);
        items.push([(a[2] + b[2]) / 2, arrow(a[0], a[1], b[0], b[1], C.violet, 0.7, 1.5)]);
      }
      P.forEach(p => { const s2 = Pj(...p.q); items.push([s2[2], `<circle cx="${s2[0].toFixed(1)}" cy="${s2[1].toFixed(1)}" r="2.3" fill="${p.hit > 0 ? '#f8fafc' : C.sky}" fill-opacity="${p.hit > 0 ? 1 : 0.75}"/>`]); });
      const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => Pj(...[0, 1, 2].map(k => (u[k] * a + w[k] * b) * s / 2)));
      const col = Math.abs(info.fl) < 0.02 ? 'rgba(232,236,255,.08)' : info.fl > 0 ? 'rgba(52,211,153,.28)' : 'rgba(248,113,113,.28)';
      items.push([cs.reduce((t, q) => t + q[2], 0) / 4, `<polygon points="${cs.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${col}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`]);
      items.sort((a, b) => b[0] - a[0]);
      let g = items.map(t => t[1]).join('');
      const o = Pj(0, 0, 0), tip = Pj(n[0] * (0.5 + s * 0.35), 0, n[2] * (0.5 + s * 0.35));
      g += arrow(o[0], o[1], tip[0], tip[1], C.gold, 1, 3.4) + txt(tip[0] + 8, tip[1] - 6, 'da', C.gold, 14, 'start');
      g += legend([[C.gold, 'da: perpendicular to the frame', 'arrow'], [C.violet, 'Water velocity v', 'arrow'], ['#f8fafc', 'Water just through the frame', 'dot'], ['rgba(52,211,153,.8)', 'Frame: net flow along da']], 8, 8, 240);
      g += txt(VW - 12, 20, 'Drag to turn and tilt', '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = g;
    };
    const reset = () => { P = Array.from({ length: 170 }, () => ({ q: spawn(FLF[ui.p.f], true), hit: 0 })); };
    let key = '';
    const draw = () => { if (key !== ui.p.f) { key = ui.p.f; reset(); } compute(); paint(); };
    drag3D(ui, () => [yaw, elev], (a, b) => { yaw = a; elev = b; }, paint);
    ui.onChange(draw); draw();
    loop(el, dt => {
      const D = FLF[ui.p.f], { n, u, w } = frame(), s = ui.p.s;
      for (const p of P) {
        const v = D.F(...p.q), q2 = p.q.map((c, k) => c + v[k] * dt * 0.8);
        const d1 = p.q[0] * n[0] + p.q[1] * n[1] + p.q[2] * n[2], d2 = q2[0] * n[0] + q2[1] * n[1] + q2[2] * n[2];
        if (d1 * d2 <= 0 && d1 !== d2) { const t = d1 / (d1 - d2), m = p.q.map((c, k) => c + (q2[k] - c) * t), a = m[0] * u[0] + m[1] * u[1] + m[2] * u[2], b = m[1]; if (Math.abs(a) <= s / 2 && Math.abs(b) <= s / 2) p.hit = 0.8; }
        p.q = q2; p.hit -= dt;
        if (Math.abs(p.q[0]) > 3.2 || Math.abs(p.q[1]) > 2.2 || Math.abs(p.q[2]) > 2) { p.q = spawn(D, false); p.hit = 0; }
      }
      paint();
    });
  };

  /* ---------- 1.3.2 Fundamental theorem of calculus: adding up small steps ---------- */
  const MOT = {
    car: { label: 'Car speeding up: v = 0.6 t', v: t => 0.6 * t, x: t => 0.3 * t * t },
    brake: { label: 'Car braking: v = 4 − 0.5 t', v: t => 4 - 0.5 * t, x: t => 4 * t - 0.25 * t * t },
    swing: { label: 'Mass on a spring: v = 2 cos t', v: t => 2 * Math.cos(t), x: t => 2 * Math.sin(t) },
  };
  window.mountFTC = function (el, preset = {}) {
    const ui = shell(el, 'Try it: add up the small steps, get the total change',
      'Top: the velocity v = dx/dt. Each bar has width dt and the height of v at the start of that step, so its area v dt is (nearly) the small distance moved in that time. Bottom: the position x(t). Each gold step is one of those small distances, stacked one after another. Adding all the steps (the integral of dx/dt) gives the total change x(b) − x(a). More, thinner bars make the sum exact.',
      [{ type: 'select', key: 'm', label: 'Motion', value: preset.m || 'car', options: Object.entries(MOT).map(([k, v]) => [k, v.label]) },
       { key: 'a', label: 'Start time a (s)', min: 0, max: 4, step: 0.1, value: 1 },
       { key: 'b', label: 'End time b (s)', min: 1, max: 8, step: 0.1, value: 6 },
       { key: 'n', label: 'Number of small steps', min: 2, max: 60, step: 1, value: 8 }]);
    layout(el, ui, 3);
    const draw = () => {
      const M = MOT[ui.p.m], a = Math.min(ui.p.a, ui.p.b - 0.2), b = ui.p.b, n = ui.p.n, dt = (b - a) / n;
      const L = 56, R = W - 16, T1 = 14, B1 = 130, T2 = 160, B2 = H - 22, t0 = 0, t1 = 8;
      const tx = t => L + (t - t0) / (t1 - t0) * (R - L);
      const vs = Array.from({ length: 161 }, (_, i) => M.v(t0 + (t1 - t0) * i / 160)), xs = Array.from({ length: 161 }, (_, i) => M.x(t0 + (t1 - t0) * i / 160));
      const vlo = Math.min(0, ...vs), vhi = Math.max(...vs), xlo = Math.min(...xs), xhi = Math.max(...xs);
      const vy = v => B1 - (v - vlo) / (vhi - vlo || 1) * (B1 - T1), xy = x => B2 - (x - xlo) / (xhi - xlo || 1) * (B2 - T2);
      let g = ln(L, vy(0), R, vy(0), 'rgba(232,236,255,.3)', 1) + ln(L, T1, L, B1, 'rgba(232,236,255,.3)', 1) + ln(L, B2, R, B2, 'rgba(232,236,255,.3)', 1) + ln(L, T2, L, B2, 'rgba(232,236,255,.3)', 1);
      g += txt(L - 8, T1 + 8, 'v', '#9aa4c7', 12, 'end') + txt(L - 8, T2 + 8, 'x', '#9aa4c7', 12, 'end') + txt(R, B2 + 16, 't (s)', '#9aa4c7', 11, 'end');
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const ta = a + i * dt, vm = M.v(ta), y0 = vy(0), y1 = vy(vm);
        g += `<rect x="${tx(ta).toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="${Math.max(0.5, tx(ta + dt) - tx(ta) - 0.6).toFixed(1)}" height="${Math.abs(y1 - y0).toFixed(1)}" fill="${vm >= 0 ? 'rgba(56,189,248,.35)' : 'rgba(248,113,113,.35)'}" stroke="${C.sky}" stroke-width=".8"/>`;
        const xa = M.x(a) + sum; sum += vm * dt;
        g += ln(tx(ta), xy(xa), tx(ta + dt), xy(xa), C.gold, 2) + ln(tx(ta + dt), xy(xa), tx(ta + dt), xy(M.x(a) + sum), C.gold, 2.6);
      }
      g += pl(vs.map((v, i) => [tx(t0 + (t1 - t0) * i / 160), vy(v)]), C.ink, 2) + pl(xs.map((x, i) => [tx(t0 + (t1 - t0) * i / 160), xy(x)]), C.violet, 2.4);
      g += ln(tx(a), T1, tx(a), B2, 'rgba(232,236,255,.3)', 1, DASH) + ln(tx(b), T1, tx(b), B2, 'rgba(232,236,255,.3)', 1, DASH) + txt(tx(a), B2 + 16, 'a', C.ink, 12) + txt(tx(b), B2 + 16, 'b', C.ink, 12);
      g += dot(tx(a), xy(M.x(a)), C.ink, 4) + dot(tx(b), xy(M.x(b)), C.ink, 4);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Steps used', String(n)], ['Sum of steps Σ v dt', f2(sum) + ' m'], ['x(b) − x(a)', f2(M.x(b) - M.x(a)) + ' m'], ['Difference', f2(sum - (M.x(b) - M.x(a)), 3) + ' m']]);
    };
    ui.onChange(draw); draw();
  };

  /* ---------- 1.3.3 Fundamental theorem for gradients: the climb depends only on the end points ---------- */
  const HILLS = {
    hill: { label: 'A hill: height h(x, y)', f: (x, y) => 5 - 0.55 * (x - 0.6) ** 2 - 1.3 * (y - 0.2) ** 2 + 0.35 * (x - 0.6) * (y - 0.2) },
    two: { label: 'Two peaks with a valley between', f: (x, y) => 4 * Math.exp(-((x + 1.4) ** 2 + (y - 0.4) ** 2) / 1.2) + 3 * Math.exp(-((x - 1.6) ** 2 + (y + 0.3) ** 2) / 1.0) },
  };
  const RT = {
    straight: { label: 'Straight line from a to b' },
    via: { label: 'Through the waypoint w' },
    zig: { label: 'Zig-zag through w' },
    loop: { label: 'Closed loop: a → w → b → a' },
  };
  window.mountGradPath = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the climb depends only on where you start and finish (3D)',
      'A hiker walks over the hill from a to b along the route you choose. At each small step dl, the height changes by dh = ∇h · dl. Adding up all the small rises and falls along the route (the line integral of ∇h) always gives the same answer, h(b) − h(a), however winding the route. Around a closed loop it gives zero. Move the waypoint w to change the route; drag the picture to turn it.',
      [{ type: 'select', key: 'ls', label: 'Landscape', value: preset.ls || 'hill', options: Object.entries(HILLS).map(([k, v]) => [k, v.label]) },
       { type: 'select', key: 'rt', label: 'Route', value: 'via', options: Object.entries(RT).map(([k, v]) => [k, v.label]) },
       { key: 'wx', label: 'Waypoint x', min: -3.2, max: 3.2, step: 0.1, value: -0.4 },
       { key: 'wy', label: 'Waypoint y', min: -2.1, max: 2.1, step: 0.1, value: 1.7 }]);
    layout(el, ui, 2, 2);
    const VW = 600, VH = 400, XL = 3.6, YL = 2.4, NX = 36, NY = 24, ZH = 2.2, SC = 54;
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '3 / 2';
    let yaw = 28, elev = 40, grid = null, gk = '';
    const a = [-2.8, -1.6], b = [2.4, 1.0];
    const STOPS = [[22, 60, 110], [30, 120, 170], [56, 189, 248], [167, 139, 250], [253, 230, 138]];
    const rampA = t => { t = Math.max(0, Math.min(1, t)); const u = t * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(u)), f = u - i; return STOPS[i].map((v, k) => v + (STOPS[i + 1][k] - v) * f); };
    const route = () => {
      const w = [ui.p.wx, ui.p.wy], seg = (p, q, n = 60) => Array.from({ length: n }, (_, i) => [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]);
      if (ui.p.rt === 'straight') return [...seg(a, b), b];
      if (ui.p.rt === 'via') return [...seg(a, w), ...seg(w, b), b];
      if (ui.p.rt === 'loop') return [...seg(a, w), ...seg(w, b), ...seg(b, a), a];
      const pts = [a, [a[0] + 0.8, a[1] + 1.2], [w[0] - 0.6, w[1] - 1.1], w, [w[0] + 0.7, w[1] - 1.6], [b[0] - 0.7, b[1] + 0.9], b].map(p => [Math.max(-XL, Math.min(XL, p[0])), Math.max(-YL, Math.min(YL, p[1]))]);
      let out = []; for (let i = 0; i < pts.length - 1; i++) out = out.concat(seg(pts[i], pts[i + 1], 30)); return [...out, b];
    };
    const paint = () => {
      const f = HILLS[ui.p.ls].f;
      if (gk !== ui.p.ls) { const v = []; let lo = Infinity, hi = -Infinity; for (let j = 0; j <= NY; j++) { v.push([]); for (let i = 0; i <= NX; i++) { const z = f(-XL + 2 * XL * i / NX, -YL + 2 * YL * j / NY); v[j].push(z); lo = Math.min(lo, z); hi = Math.max(hi, z); } } grid = { v, lo, hi, k: ZH / (hi - lo) }; gk = ui.p.ls; }
      const { v, lo, hi, k } = grid, zd = h => (h - lo) * k, Pj = projector(yaw, elev, VW, VH + 30, SC, ZH * 0.45);
      const L = (() => { const l = [-0.45, -0.55, 0.75], m = Math.hypot(...l); return l.map(c => c / m); })(), items = [];
      const gx = i => -XL + 2 * XL * i / NX, gy = j => -YL + 2 * YL * j / NY;
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], hv = c.map(([p, q]) => v[q][p]), pts = c.map(([p, q], m) => Pj(gx(p), gy(q), zd(hv[m])));
        const dzx = (zd(hv[1]) - zd(hv[0]) + zd(hv[2]) - zd(hv[3])) / 2 / (2 * XL / NX), dzy = (zd(hv[3]) - zd(hv[0]) + zd(hv[2]) - zd(hv[1])) / 2 / (2 * YL / NY), n = [-dzx, -dzy, 1], nm = Math.hypot(...n);
        const sh = 0.38 + 0.62 * Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / nm), col = rampA((hv.reduce((s, z) => s + z, 0) / 4 - lo) / (hi - lo)).map(t => Math.round(t * sh));
        items.push([pts.reduce((s, p) => s + p[2], 0) / 4, `<polygon points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="rgb(${col})" stroke="rgb(${col})" stroke-width="0.6"/>`]);
      }
      items.sort((p, q) => q[0] - p[0]);
      let g = items.map(t => t[1]).join('');
      const R = route(), RP = R.map(p => Pj(p[0], p[1], zd(f(...p)) + 0.03));
      // colour each step by rise (gold) or fall (sky)
      for (let i = 0; i < R.length - 1; i++) { const dh = f(...R[i + 1]) - f(...R[i]); g += ln(RP[i][0], RP[i][1], RP[i + 1][0], RP[i + 1][1], dh >= 0 ? C.gold : C.sky, 3.4); }
      const lab = (p, t, c) => { const q = Pj(p[0], p[1], zd(f(...p)) + 0.03); return dot(q[0], q[1], c, 6) + txt(q[0] + 9, q[1] - 8, t, '#f8fafc', 14, 'start', 'font-weight="700"'); };
      g += lab(a, 'a', '#f8fafc') + lab(b, 'b', '#f8fafc');
      if (ui.p.rt !== 'straight') g += lab([ui.p.wx, ui.p.wy], 'w', C.violet);
      g += legend([[C.gold, 'Step uphill: dh > 0'], [C.sky, 'Step downhill: dh < 0']], 8, 8, 180) + txt(VW - 12, 20, 'Drag to turn and tilt', '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = g;
      let sum = 0, up = 0, down = 0, len = 0;
      for (let i = 0; i < R.length - 1; i++) { const m = [(R[i][0] + R[i + 1][0]) / 2, (R[i][1] + R[i + 1][1]) / 2], dl = [R[i + 1][0] - R[i][0], R[i + 1][1] - R[i][1]], dh = dX(f, ...m) * dl[0] + dY(f, ...m) * dl[1]; sum += dh; if (dh > 0) up += dh; else down -= dh; len += Math.hypot(...dl); }
      const end = ui.p.rt === 'loop' ? a : b;
      readouts(ui.ro, [['Route length', f2(len)], ['Total climbed', f2(up) + ' units'], ['Total descended', f2(down) + ' units'], ['∫ ∇h · dl (climbed − descended)', f2(sum)], [ui.p.rt === 'loop' ? 'h(a) − h(a)' : 'h(b) − h(a)', f2(f(...end) - f(...a))]]);
    };
    drag3D(ui, () => [yaw, elev], (p, q) => { yaw = p; elev = q; }, paint);
    ui.onChange(paint); paint();
  };

  /* ---------- 1.3.5 Stokes' theorem: circulation around a loop = total spin inside ---------- */
  const SF = {
    rot: { label: 'Turntable: v = ω(−y x̂ + x ŷ)', F: (x, y) => [-0.5 * y, 0.5 * x] },
    shear: { label: 'River shear: v = 0.4 y x̂', F: (x, y) => [0.4 * (y + 2), 0] },
    vortex: { label: 'Bathtub vortex with a turning core', F: (x, y) => { const r2 = x * x + y * y, a = 0.6; const k = r2 < a * a ? 1 / (a * a) : 1 / r2; return [-0.6 * y * k, 0.6 * x * k]; } },
    uni: { label: 'Uniform stream: v = x̂ (no curl)', F: () => [0.8, 0] },
  };
  window.STOKES_FLOWS = [['pot', 'Water turning in a pot (start here)'], ['film', 'Soap film on a wire loop (Griffiths)'], ...Object.entries(SF).map(([k, v]) => [k, v.label])]; // the first two are in sims48.js
  window.mountStokes = function (el, preset = {}) {
    const ui = shell(el, "Try it: Stokes' theorem, circulation = total spin inside",
      'Water flows with velocity v. The loop is the boundary of a flat surface. Going round the loop counter-clockwise, the circulation ∮ v · dl adds up how much the flow follows the loop (green where it goes with you, red where it goes against). Inside, each small paddle wheel spins at ½(∇ × v): the surface integral of the curl adds up all that spin. The two numbers always agree. Move the loop over the vortex core and away from it.',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'rot', options: window.STOKES_FLOWS },
       { type: 'select', key: 'sh', label: 'Loop shape', value: 'circle', options: [['circle', 'Circle'], ['square', 'Square']] },
       { key: 'cx', label: 'Loop centre x', min: -2.8, max: 2.8, step: 0.1, value: preset.cx ?? 0.8 },
       { key: 'cy', label: 'Loop centre y', min: -1.2, max: 1.2, step: 0.1, value: 0.2 },
       { key: 'r', label: 'Loop size', min: 0.4, max: 1.6, step: 0.05, value: 1 }]);
    layout(el, ui, 3, 2);
    let ang = 0, wheels = [], key0 = '', eq = null;
    const curl = (F, x, y) => dX((p, q) => F(p, q)[1], x, y) - dY((p, q) => F(p, q)[0], x, y);
    const loopPts = () => { const { cx, cy, r, sh } = ui.p, n = 240; return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; if (sh === 'circle') return [cx + r * Math.cos(2 * Math.PI * t), cy + r * Math.sin(2 * Math.PI * t)]; const s = 4 * t, side = Math.min(3, Math.floor(s)), u = s - side, c = [[1, -1], [1, 1], [-1, 1], [-1, -1]], p = c[side], q = c[(side + 1) % 4]; return [cx + r * (p[0] + (q[0] - p[0]) * u), cy + r * (p[1] + (q[1] - p[1]) * u)]; }); };
    const inside = (x, y) => { const { cx, cy, r, sh } = ui.p; return sh === 'circle' ? (x - cx) ** 2 + (y - cy) ** 2 < r * r : Math.abs(x - cx) < r && Math.abs(y - cy) < r; };
    let base = '', ro = null;
    const draw = () => {
      if (!SF[ui.p.f]) { window.StokesSwap(el, ui.p.f, preset); return; }
      const F = SF[ui.p.f].F, P = loopPts();
      let g = arrowGrid(F, 'rgba(167,139,250,.6)', 0.5) + axes2(), circ = 0;
      for (let i = 0; i < P.length - 1; i++) { const p = P[i], q = P[i + 1], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], v = F(...m), d = v[0] * (q[0] - p[0]) + v[1] * (q[1] - p[1]); circ += d; g += ln(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), Math.abs(d) < 1e-5 ? C.ink : d > 0 ? C.good : C.pos, 4); }
      for (let k = 0; k < 4; k++) { const i = Math.floor(P.length * (k + 0.5) / 4), p = P[i], q = P[i + 2]; g += arrow(X(p[0]), Y(p[1]), X(p[0]) + (X(q[0]) - X(p[0])) * 6, Y(p[1]) + (Y(q[1]) - Y(p[1])) * 6, C.ink, 1, 2); }
      let surf = 0; const n = 60, { cx, cy, r } = ui.p, h = 2 * r / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = cx - r + (i + 0.5) * h, y = cy - r + (j + 0.5) * h; if (inside(x, y)) surf += curl(F, x, y) * h * h; }
      wheels = []; for (let x = -3.75; x < 4; x += 0.5) for (let y = -1.75; y < 2; y += 0.5) if (inside(x, y)) wheels.push([x, y, curl(F, x, y) / 2]);
      base = g;
      if (window.DivEq && window.STOKES_EQ) { eq = eq || window.DivEq(el, null, window.STOKES_EQ, ui.svg); eq.set(f2(surf), f2(circ)); }
      readouts(ui.ro, [['RHS: circulation ∮ v · dl', f2(circ)], ['LHS: total spin ∫ (∇ × v) · da', f2(surf)], ['Area of the surface', f2(ui.p.sh === 'circle' ? Math.PI * r * r : 4 * r * r)], ['Wheels inside', wheels.length + (wheels.some(w => Math.abs(w[2]) > 0.01) ? ' (spinning)' : ' (none spin)')]]);
      paint();
    };
    const paint = () => {
      let g = base;
      for (const [x, y, w] of wheels) { const a = ang * w, rr = 0.17 * S; let s = `<g transform="translate(${X(x).toFixed(1)} ${Y(y).toFixed(1)}) rotate(${(-a * 180 / Math.PI).toFixed(1)})">`; for (let k = 0; k < 4; k++) s += `<line x1="0" y1="0" x2="${(rr * Math.cos(k * Math.PI / 2)).toFixed(1)}" y2="${(rr * Math.sin(k * Math.PI / 2)).toFixed(1)}" stroke="${C.gold}" stroke-width="2.4" stroke-linecap="round"/>`; g += s + '</g>'; }
      g += legend([[C.good, 'v · dl > 0: flow goes with you'], [C.pos, 'v · dl < 0: flow goes against you'], [C.gold, 'Paddle wheels: spin ½(∇ × v)']], 8, 8, 230);
      ui.svg.innerHTML = g;
    };
    ui.onChange(draw); draw();
    loop(el, dt => { ang += dt; paint(); });
  };

  /* ---------- 1.3.4 Divergence theorem reuses the 3D divergence panel with a volume-integral readout ---------- */
  window.mountDivThm = (el, preset = {}) => window.mountDivFlow(el, Object.assign({ thm: true }, preset));

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { workpath: window.mountWorkPath, fluxframe: window.mountFluxFrame, ftc: window.mountFTC, gradpath: window.mountGradPath, stokes: window.mountStokes, divthm: window.mountDivThm });
}
