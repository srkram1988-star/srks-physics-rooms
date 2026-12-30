// The simple pendulum (Hamill 11.1) on the LabKit engine: θ̈ = −(g/l) sin θ − 2γθ̇, solved with RK4 and a fixed step of 2 ms.
{
  const { f2 } = window.SimKit, { PI, K, D, BLUE, AMB, GRN, RED, L, T, dotL, G, KEY, osc, SCREEN, mn } = window.OscKit, RAD = PI / 180, H = 0.002;
  const VIO = '#7c3aed', TEAL = '#0e7490', DOT = '#6366f1', TOP = 1.5, Z = 0.14, RB = 0.055;          // height of the support, plane of the swing, radius of the bob (m)
  const agm = (a, b) => { for (let i = 0; i < 30; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; };
  const w2 = p => p.g / p.L, small = p => 2 * PI / Math.sqrt(w2(p)), real = (p, A) => small(p) / agm(1, Math.cos(A / 2));   // exact period of the swing with amplitude A
  const top = (y, p) => 2 * Math.asin(Math.min(1, Math.sqrt(Math.sin(y[0] / 2) ** 2 + y[1] ** 2 / (4 * w2(p)))));               // amplitude that belongs to this energy
  const unit = { 9.8: [10, 2], 1.62: [2, 1], 3.71: [5, 1], 24.8: [25, 4] }, BAR = 0.2;                 // what 0.2 m of an arrow means: N/kg (or m/s²) and m/s

  const rig = ({ T3, sc, add, bx, cy, sp, tex, contact, arrow, trail, mats, M }) => {
    const g = new T3.Group(), X = -0.62, B = -0.16; sc.add(g);
    // stand: iron foot on rubber pads, steel rod, clamp, boom
    contact(g, 0.72, 0.52, X + 0.1, B); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) add(g, cy(0.022, 0.024, 0.012), 'rubber', X + 0.1 + a * 0.23, 0.006, B + b * 0.13);
    add(g, bx(0.56, 0.032, 0.36), 'iron', X + 0.1, 0.028, B); add(g, cy(0.032, 0.036, 0.03), 'iron', X, 0.058, B); add(g, cy(0.0135, 0.0135, 1.6), 'steel', X, 0.84, B); add(g, sp(0.0135), 'steel', X, 1.64, B);
    add(g, bx(0.07, 0.07, 0.06), 'iron', X, TOP + 0.035, B); add(g, cy(0.008, 0.008, 0.06, 16), 'steel', X - 0.055, TOP + 0.035, B, [0, 0, PI / 2]); add(g, cy(0.018, 0.018, 0.012, 24), 'steel', X - 0.09, TOP + 0.035, B, [0, 0, PI / 2]);
    add(g, cy(0.011, 0.011, 0.68), 'steel', X + 0.32, TOP + 0.035, B, [0, 0, PI / 2]); add(g, bx(0.05, 0.05, 0.05), 'iron', 0, TOP + 0.035, B); add(g, cy(0.01, 0.01, Z - B - 0.01), 'steel', 0, TOP + 0.035, (Z + B) / 2 - 0.005, [PI / 2, 0, 0]);
    // the string is held between two brass jaws, its lower edge is the point of support
    add(g, bx(0.02, 0.045, 0.03), 'brass', -0.0125, TOP + 0.0225, Z); add(g, bx(0.02, 0.045, 0.03), 'brass', 0.0125, TOP + 0.0225, Z); add(g, cy(0.007, 0.007, 0.022, 20), 'steel', 0.03, TOP + 0.028, Z, [0, 0, PI / 2]);
    // protractor behind the string
    const face = tex(1024, 512, q => { q.clearRect(0, 0, 1024, 512); q.beginPath(); q.arc(512, 0, 508, 0, PI); q.closePath(); q.fillStyle = '#fbf8ec'; q.fill(); q.fillStyle = '#1e293b'; q.strokeStyle = '#1e293b'; q.textAlign = 'center'; q.font = '600 46px sans-serif'; for (let d = -90; d <= 90; d += 5) { const a = d * RAD, r = d % 30 === 0 ? 448 : d % 10 ? 482 : 468; q.lineWidth = d % 30 === 0 ? 5 : 3; q.beginPath(); q.moveTo(512 + 506 * Math.sin(a), 506 * Math.cos(a)); q.lineTo(512 + r * Math.sin(a), r * Math.cos(a)); q.stroke(); if (d % 30 === 0 && Math.abs(d) < 90) q.fillText(Math.abs(d) + '°', 512 + 400 * Math.sin(a), 16 + 400 * Math.cos(a)); } });
    const pl = add(g, new T3.PlaneGeometry(0.5, 0.25), new T3.MeshStandardMaterial({ map: face, transparent: true, alphaTest: 0.5, roughness: 0.6, side: T3.DoubleSide }), 0, TOP - 0.125, 0.045); pl.castShadow = true;
    // string and bob turn together about the support, so the string can not come off or stretch
    const h = new T3.Group(); h.position.set(0, TOP, Z); g.add(h); const str = add(h, cy(0.0032, 0.0032, 1, 10), 'cotton'), bob = new T3.Group(); h.add(bob); add(bob, sp(RB), 'brass'); add(bob, cy(0.011, 0.015, 0.018, 24), 'brass', 0, RB + 0.005, 0); add(bob, new T3.TorusGeometry(0.0085, 0.003, 10, 24), 'steel', 0, RB + 0.02, 0);
    const A = { mg: arrow(g, RED, 12), part: arrow(g, '#ea580c', 13), ten: arrow(g, TEAL, 9), v: arrow(g, GRN, 10), a: arrow(g, VIO, 11) }, tr = trail(g, 64, DOT, 0.0085); void mats; void M;
    const at = (p, th) => [p.L * Math.sin(th), TOP - p.L * Math.cos(th)];
    return { look: [0, 0.87, 0], dist: 3.72, yaw: 0.1, pitch: 0.07, z: Z, bar: BAR,
      tags: (p, used) => [['pivot', -0.04, TOP + 0.14, Z], ...(used ? [] : [['Drag the bob (mass m)', 0.95, TOP + 0.2, Z]])],
      body: (p, y) => [...at(p, y[0]), RB],
      grab: (q, p, y) => { const ang = r => Math.atan2(r[0], TOP - r[1]); let raw = ang(q); const off = y[0] - raw; return r => { let a = ang(r); a += 2 * PI * Math.round((raw - a) / (2 * PI)); raw = a; return [Math.max(-85, Math.min(85, Math.round((a + off) / RAD * 2) / 2)) * RAD, 0]; }; },
      set(p, y, on, past) {
        const [th, u] = y, l = p.L, s = l - RB - 0.026, [x, z] = at(p, th), [fu, vu] = unit[p.g], kf = BAR / fu, kv = BAR / vu, S = Math.sin(th), C = Math.cos(th), at1 = -p.g * S - 2 * p.y * l * u, ac = l * u * u, tn = p.g * C + ac;
        h.rotation.z = th; str.scale.y = s; str.position.y = -s / 2; bob.position.y = -l;
        const put = (k, vx, vy) => { if (on[k]) { A[k].k.position.set(x, z, Z); A[k].set(vx, vy); } else A[k].k.visible = false; };
        put('mg', 0, -p.g * kf); put('part', -p.g * S * C * kf, -p.g * S * S * kf); put('ten', -tn * S * kf, tn * C * kf); put('v', l * u * C * kv, l * u * S * kv); put('a', (at1 * C - ac * S) * kf, (at1 * S + ac * C) * kf);
        tr.set(past, Z - 0.03);
      } };
  };

  const pend = (el, pr = {}) => window.LabKit.panel(el, pr, { title: 'Try it: a simple pendulum', rig, h: H, rec: 10, click: 0.02, startKey: 'a',
    note: 'Take the bob with the mouse or a finger, pull it to the side and let go. The red arrow is the weight mg. The orange arrow is its part along the path, mg sin θ, which pulls the bob back. All arrows are drawn to the scale written in the picture, for each kilogram of the bob. The dots of the trail are left every 0.04 s, so they lie far apart where the bob is fast. On the screen the blue line is the real motion, calculated with sin θ. The pale part has not happened yet. The dashed line uses the small-angle formula, with θ in place of sin θ. The mass of the bob is not a control, because it does not change anything. The damping is zero until you add it.',
    ctrls: [{ type: 'select', key: 'g', label: 'Place', value: '9.8', options: [['9.8', 'Earth, g = 9.8 m/s²'], ['1.62', 'Moon, g = 1.62 m/s²'], ['3.71', 'Mars, g = 3.71 m/s²'], ['24.8', 'Jupiter, g = 24.8 m/s²']] }, { key: 'L', label: 'Length l (m)', min: 0.3, max: 1.2, step: 0.05, value: 1 }, { key: 'a', label: 'Start angle θ₀ (°)', min: 0, max: 85, step: 0.5, value: 15 }, { key: 'y', label: 'Damping γ (1/s)', min: 0, max: 0.5, step: 0.02, value: 0 }],
    steps: [['1. Small swing', { L: 1, a: 15, g: '9.8', y: 0 }], ['2. Big swing', { L: 1, a: 80, g: '9.8', y: 0 }], ['3. Short string', { L: 0.3, a: 15, g: '9.8', y: 0 }], ['4. On the Moon', { L: 1, a: 15, g: '1.62', y: 0 }]],
    shows: [{ key: 'mg', label: 'Weight mg', color: '#ef4444', on: true }, { key: 'part', label: 'Part along the path', color: '#fb923c', on: true }, { key: 'ten', label: 'Tension', color: '#22b8cf', on: false }, { key: 'v', label: 'Velocity', color: '#22c55e', on: false }, { key: 'a', label: 'Acceleration', color: '#a78bfa', on: false }, { key: 'trail', label: 'Trail', color: '#818cf8', on: true }],
    scales: (p, on) => { const [f, v] = unit[p.g], q = []; if (on.mg || on.part || on.ten) q.push([`${f} N per kg (force)`, RED]); if (on.v) q.push([`${v} m/s (velocity)`, GRN]); if (on.a) q.push([`${f} m/s² (acceleration)`, VIO]); return q; },
    start: p => [p.a * RAD, 0], rest: y => [Math.round(y[0] / RAD * 2) / 2 * RAD, 0], told: y => ({ a: Math.abs(Math.round(y[0] / RAD * 2) / 2) }),
    f: (y, p) => [y[1], -w2(p) * Math.sin(y[0]) - 2 * p.y * y[1]], glide: (y, d, p) => [y[0] + d * y[1], y[1] - d * (w2(p) * Math.sin(y[0]) + 2 * p.y * y[1])],
    // the bob never jumps: a new length or place keeps the angle and the amplitude, a new start angle gives the swing that amplitude
    change: (k, y, p, q) => { if (k === 'y') return y; const sg = y[1] < 0 ? -1 : 1; if (k === 'a') { const A = p.a * RAD; return Math.abs(y[0]) > A + 1e-9 && A > 0 ? null : A === 0 && Math.abs(y[0]) > 0.004 ? null : [A ? y[0] : 0, sg * 2 * Math.sqrt(w2(p) * Math.max(0, Math.sin(A / 2) ** 2 - Math.sin(y[0] / 2) ** 2))]; } return [y[0], y[1] * Math.sqrt(w2(p) / w2(q))]; },
    sync: (y, p, t) => { const A = top(y, p), o = osc(Math.sqrt(w2(p)), p.y, y[0], (y[1] < 0 ? -1 : 1) * Math.sqrt(w2(p) * Math.max(0, A * A - y[0] * y[0]))); return u => o.x(u - t); },
    sample: (y, p, s, t) => ({ real: y[0] / RAD, small: s(t) / RAD, at: [p.L * Math.sin(y[0]), TOP - p.L * Math.cos(y[0])] }),
    span: p => Math.max(6, 3 * small(p)), tail: p => Math.min(2.5, 0.45 * small(p)), every: 2,
    meter: () => { const z = []; return { P: 0, see(a, b, n, h) { if (a[0] && a[0] * b[0] <= 0) { z.push((n - 1 + a[0] / (a[0] - b[0])) * h); if (z.length > 2) this.P = z[z.length - 1] - z[z.length - 3]; } } }; },
    screen: SCREEN, graph: { x: 70, y: 50, w: 490, h: 135, ylabel: 'Angle θ (degrees)', tops: [10, 20, 30, 45, 60, 90], ticks: m => m <= 10 ? 5 : m <= 20 ? 10 : m <= 30 ? 15 : m <= 60 ? 20 : 45, curves: [{ key: 'small', color: AMB, dash: true }, { key: 'real', color: BLUE }] },
    monitor: (p, fs) => { const q = 1 / RAD, A = p.a * RAD, b = G(70, 256, 215, 116, 0, 90, 0, 1.6), T0 = small(p), T1 = real(p, A);
      return { base: KEY([[BLUE, 'real'], [AMB, 'small-angle formula', 1]], 300, 38, fs) + b.frame('θ (degrees)', 'sin θ and θ (rad)', fs, { nx: 3 }) + b.path(x => x / q, AMB, 2, '6 5') + b.path(x => Math.sin(x / q), BLUE) + L(b.px(p.a), b.y, b.px(p.a), b.y + b.h, RED, 1.4, 'stroke-dasharray="4 4"') + T(318, 268, 'Period from P = 2π√(l/g):', D, fs * 0.95, 'start') + T(318, 292, f2(T0, 3) + ' s', AMB, fs * 1.15, 'start', 1) + T(318, 322, 'Real period:', D, fs * 0.95, 'start') + T(318, 346, f2(T1, 3) + ' s', BLUE, fs * 1.15, 'start', 1) + T(318, 374, `The formula is ${f2(100 * (1 - T0 / T1), 1)} % too small`, K, fs * 0.95, 'start'),
        live: y => { const a = Math.abs(y[0]); return dotL(b.px(a * q), b.py(a), AMB, 4.5) + dotL(b.px(a * q), b.py(Math.sin(a)), BLUE, 5.5); } }; },
    live: ['Time', 'Angle θ', 'Speed', 'Acceleration', 'Energy per kg', 'Period, measured'],
    tell: (y, p, t, m) => { const v = p.L * y[1], at = p.g * Math.sin(y[0]) + 2 * p.y * v, T1 = real(p, top(y, p)); return [f2(t, 2) + ' s', mn(y[0] / RAD, 1) + '°', f2(Math.abs(v), 2) + ' m/s', f2(Math.hypot(at, v * v / p.L), 2) + ' m/s²', f2(p.g * p.L * (1 - Math.cos(y[0])) + v * v / 2, 3) + ' J', !m.P ? (y[0] || y[1] ? '<small>after one swing</small>' : '<small>no swing</small>') : f2(m.P, 3) + ' s' + (p.y ? '' : ` <small>(error ${f2(100 * Math.abs(m.P / T1 - 1), 3)} %)</small>`)]; },
    say: p => { const T1 = real(p, p.a * RAD), s = !p.a ? 'The bob hangs straight down. The weight has no part along the path, so nothing moves.' : p.g === '1.62' ? `On the Moon the weight is six times smaller, so the bob comes back slowly: P = ${f2(T1)} s.` : p.a > 45 ? `At ${p.a}° the two lines drift apart. sin θ is clearly smaller than θ, so the pull is weaker than the formula thinks and the real swing takes longer.` : p.a > 20 ? 'Above about 20° look closely: the dashed line slowly runs ahead of the real motion.' : p.L <= 0.35 ? `A short pendulum is quick: P = ${f2(T1)} s.` : 'For a small swing the two lines lie on each other. The pendulum is then a simple harmonic oscillator.'; return p.y && p.a ? s + ' The damping takes energy away, so every swing is smaller than the one before.' : s; },
    ro: p => { const A = p.a * RAD; return [['ω₀ = √(g/l)', f2(Math.sqrt(w2(p))) + ' rad/s'], ['Period, small angle', f2(small(p), 3) + ' s'], ['Period, real', f2(real(p, A), 3) + ' s'], ['θ₀ in radians', f2(A, 3)], ['sin θ₀', f2(Math.sin(A), 3)], ['Speed at the bottom', f2(Math.sqrt(2 * p.g * p.L * (1 - Math.cos(A)))) + ' m/s']]; } });
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { hmpend: pend });
}
