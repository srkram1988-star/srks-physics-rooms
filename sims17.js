// Magnetostatics, Griffiths 5.1 (magnetic fields, Lorentz force, currents) and 5.2 (steady currents, Biot–Savart law).
{
  const { C, f2, loop } = window.SimKit;
  const { txt, ln, DASH, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, poly, add, mul, dotp, crv, seg, vec, lab, away, axes, ROSE, GREEN } = window.Sims11Kit;
  const { sub, norm, sn, SCS, RO, HINT, plane, setup } = window.Sims12Kit;
  const MU0 = 4e-7 * Math.PI, QP = 1.602e-19, MP = 1.673e-27, VIO = '#a78bfa';
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const m = norm(a) || 1; return a.map(v => v / m); };
  // a current-carrying straight wire along z through (x, y), with an arrow showing the current
  const wire = (Pj, x, y, I, L = 1.8) => {
    const c = I >= 0 ? C.gold : '#fb923c';
    return seg(Pj, [x, y, -L], [x, y, L], 'rgba(203,213,225,.75)', 5) + seg(Pj, [x, y, -L], [x, y, L], c, 2) + (I ? vec(Pj, [x, y, I > 0 ? 0.6 : 1.4], [0, 0, I > 0 ? 0.8 : -0.8], c, '', 3) : '');
  };
  // a ring of B round a wire at (x, y), radius r, height z, with arrowheads in the right-hand sense
  const ring = (Pj, x, y, r, z, I, col) => {
    let g = crv(Pj, u => [x + r * Math.cos(u * 2 * Math.PI), y + r * Math.sin(u * 2 * Math.PI), z], 48, col, 1.4);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.3, p = [x + r * Math.cos(a), y + r * Math.sin(a), z], t = mul([-Math.sin(a), Math.cos(a), 0], Math.sign(I) * 0.18); g += vec(Pj, sub(p, mul(t, 0.5)), t, col, '', 1.6); }
    return g;
  };

  /* ---------- 5.1.1 Magnetic fields: compass round a wire, and two wires ---------- */
  const WP = { one: 'One wire: the field circles round it', pair: 'Two parallel wires: they attract or repel' };
  window.mountWirePair = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the magnetic field of a current',
      'A current flows up the wire (gold arrow). Small compass needles in the plane round it point along B: not towards or away from the wire, but round it, the way your fingers curl when your right thumb points along the current. With two wires, currents in the same direction attract and opposite currents repel, although the wires carry no net charge. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'one', options: Object.entries(WP) },
       { key: 'I1', label: 'Current I₁ (A)', min: -20, max: 20, step: 1, value: 10 },
       { key: 'I2', label: 'Current I₂ (A)', min: -20, max: 20, step: 1, value: 10 },
       { key: 'd', label: 'Separation d (cm)', min: 2, max: 20, step: 1, value: 10 }], 4, -25, 25);
    const paint = () => {
      const m = ui.p.m, I1 = ui.p.I1, I2 = m === 'one' ? 0 : ui.p.I2, d = ui.p.d / 100, Pj = makeProj(V, 80), h = m === 'one' ? 0 : 0.7;
      const W = [[-h, 0, I1], ...(m === 'one' ? [] : [[h, 0, I2]])], sc = 0.7 / d;   // world units per metre (so the wires sit at ±0.7)
      const Bat = p => { let b = [0, 0, 0]; W.forEach(([x, y, I]) => { const r = [p[0] - x, p[1] - y, 0], s2 = r[0] ** 2 + r[1] ** 2; if (s2 > 1e-4) b = add(b, mul(cross([0, 0, 1], r), MU0 * I * sc / (2 * Math.PI * s2))); }); return b; };
      let g = plane(Pj, 2.2);
      W.forEach(([x, y, I]) => { if (I) [-1, 0.9].forEach(z => { g += ring(Pj, x, y, 0.38, z, I, 'rgba(56,189,248,.55)'); }); });
      for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) {
        const p = [i * 0.42, j * 0.42, 0]; if (W.some(([x, y]) => Math.hypot(p[0] - x, p[1] - y) < 0.2)) continue;
        const b = Bat(p), bm = norm(b); if (!(bm > 0)) continue; const u = mul(b, 0.13 / bm);
        g += seg(Pj, sub(p, u), p, 'rgba(232,236,255,.55)', 2.4) + seg(Pj, p, add(p, u), '#f87171', 2.4);
      }
      W.forEach(([x, y, I]) => { g += wire(Pj, x, y, I); });
      let F = 0;
      if (m === 'pair' && I1 && I2) { F = MU0 * I1 * I2 / (2 * Math.PI * d); const s = F > 0 ? 1 : -1; g += vec(Pj, [-h, 0, 0.2], [s * 0.45, 0, 0], ROSE, 'F', 3.4) + vec(Pj, [h, 0, 0.2], [-s * 0.45, 0, 0], ROSE, 'F', 3.4); }
      g += legend([[C.gold, 'Current', 'arrow'], ['#f87171', 'Compass needle (north end red)', 'line'], ['rgba(56,189,248,.8)', 'Field lines of B', 'line']].concat(m === 'pair' ? [[ROSE, 'Force on each wire', 'arrow']] : []), 8, 8, 230);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const B1 = MU0 * Math.abs(I1) / (2 * Math.PI * d);
      RO(ui, m === 'one'
        ? [['B at distance d', sn(B1 * 1e6) + ' μT'], ['Direction of B', 'round the wire (right-hand rule)'], ['B points towards the wire?', 'no, never'], ['Force on a test charge at rest', '0 (the wire is neutral)'], ['Earth’s field, for comparison', 'about 50 μT']]
        : [['B at wire 2 due to wire 1', sn(B1 * 1e6) + ' μT'], ['Force per metre f = μ₀I₁I₂/(2πd)', sn(Math.abs(F)) + ' N/m'], ['Attract or repel?', !I1 || !I2 ? 'no force' : F > 0 ? 'attract (same direction)' : 'repel (opposite directions)'], ['Electric force between them', '0 (both wires are neutral)'], ['Force on 1 m of each wire', sn(Math.abs(F)) + ' N']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.1.2 Lorentz force: cyclotron, helix, cycloid, velocity selector ---------- */
  const lerp3 = (a, b, u) => a.map((c, i) => c + (b[i] - c) * u);
  const LZ = { circle: 'Circle: v perpendicular to B (Ex. 5.1)', helix: 'Helix: v at an angle to B', cycloid: 'Cycloid: released at rest in crossed E and B (Ex. 5.2)', select: 'Velocity selector: E and B crossed (Prob. 5.3)' };
  window.mountLorentz3D = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: a proton in a magnetic field',
      'F = Q(E + v × B). The magnetic force is always perpendicular to the velocity, so it bends the path but never changes the speed: magnetic forces do no work. With v perpendicular to B the proton goes round a circle; with a part along B it spirals in a helix. Add an electric field at right angles to B and the proton rolls along a cycloid, drifting perpendicular to E at speed E/B. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Motion', value: preset.m || 'circle', options: Object.entries(LZ) },
       { key: 'B', label: 'B (T)', min: 0.02, max: 0.2, step: 0.01, value: 0.1 },
       { key: 'v', label: 'Speed v (10⁵ m/s)', min: 1, max: 10, step: 0.5, value: 5 },
       { key: 'a', label: 'Angle of v to B, helix (°)', min: 5, max: 90, step: 5, value: 60 },
       { key: 'E', label: 'E (kV/m), cycloid and selector', min: 5, max: 100, step: 5, value: 50 }], 5, -35, 25);
    let f = 0, key = '', path = [], vels = [], bx = 1; const RATE = 2.5e-7; // one second on the screen is 250 ns
    const build = () => {
      const m = ui.p.m, B = ui.p.B, v0 = ui.p.v * 1e5, E = ui.p.E * 1e3, w = QP * B / MP, T = 2 * Math.PI / w, n = 1600;
      let Bv, Ev, x = [0, 0, 0], v;
      if (m === 'circle') { Bv = [0, 0, B]; Ev = [0, 0, 0]; v = [v0, 0, 0]; }
      else if (m === 'helix') { const a = ui.p.a * RAD; Bv = [0, 0, B]; Ev = [0, 0, 0]; v = [v0 * Math.sin(a), 0, v0 * Math.cos(a)]; }
      else if (m === 'cycloid') { Bv = [B, 0, 0]; Ev = [0, 0, E]; v = [0, 0, 0]; }
      else { Bv = [B, 0, 0]; Ev = [0, 0, E]; v = [0, v0, 0]; }
      const tot = m === 'circle' ? T : m === 'helix' ? 3 * T : m === 'cycloid' ? 3 * T : 1.2 * T, dt = tot / n;
      const P = [x.slice()], acc = u => mul(add(Ev, cross(u, Bv)), QP / MP); vels = [v.slice()];
      for (let i = 0; i < n; i++) {   // fourth-order Runge-Kutta method
        const a1 = acc(v), v2 = add(v, mul(a1, dt / 2)), a2 = acc(v2), v3 = add(v, mul(a2, dt / 2)), a3 = acc(v3), v4 = add(v, mul(a3, dt)), a4 = acc(v4);
        x = add(x, mul(add(add(v, v4), mul(add(v2, v3), 2)), dt / 6)); v = add(v, mul(add(add(a1, a4), mul(add(a2, a3), 2)), dt / 6)); P.push(x.slice()); vels.push(v.slice());
      }
      let mx = 1e-9; P.forEach(p => { mx = Math.max(mx, ...p.map(Math.abs)); });
      const c = P.reduce((a, p) => add(a, p), [0, 0, 0]).map(q => q / P.length);
      bx = 1.6 / mx; path = P.map(p => mul(m === 'circle' || m === 'helix' ? sub(p, [c[0], c[1], 0]) : sub(p, c), bx));
      return { w, T, tot, px: 85 * bx / 100, vm: Math.max(...vels.map(norm)), Bv, Ev, v0, E, B, R: MP * (m === 'helix' ? v0 * Math.sin(ui.p.a * RAD) : v0) / (QP * B) };
    };
    let info = build();
    const paint = () => {
      const k = JSON.stringify(ui.p); if (k !== key) { key = k; info = build(); }
      const m = ui.p.m, Pj = makeProj(V, 85), n = path.length - 1, at = f * n, i = Math.min(n - 1, Math.floor(at));
      let g = axes(Pj, 2.1);
      const bd = unit(info.Bv); for (const o of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) { const base = m === 'cycloid' || m === 'select' ? [0, o[0], o[1]] : [o[0], o[1], 0]; g += vec(Pj, sub(base, mul(bd, 0.5)), mul(bd, 1), 'rgba(56,189,248,.5)', '', 1.6); }
      g += lab(Pj, m === 'cycloid' || m === 'select' ? [1.2, 1.6, 1.6] : [1.6, 1.6, 0.9], 'B', C.sky, 14);
      if (m === 'cycloid' || m === 'select') { g += vec(Pj, [0, -1.8, -0.6], [0, 0, 1.2], C.gold, 'E', 2.4) + vec(Pj, [0, 1.8, -0.6], [0, 0, 1.2], C.gold, '', 2.4); }
      g += `<polyline points="${path.map(p => Pj(...p)).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="rgba(167,139,250,.35)" stroke-width="1.4"/>`;
      g += `<polyline points="${path.slice(0, i + 1).concat([lerp3(path[i], path[i + 1], at - i)]).map(p => Pj(...p)).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${VIO}" stroke-width="2.4"/>`;
      const p = lerp3(path[i], path[i + 1], at - i), vn = lerp3(vels[i], vels[i + 1], at - i), kF = 0.55 / (info.vm * info.B);
      if (norm(vn) > 0.02 * info.vm) g += vec(Pj, p, mul(vn, 0.7 / info.vm), GREEN, 'v', 2.6);
      if (norm(vn) > 0.02 * info.vm) g += vec(Pj, p, mul(cross(vn, info.Bv), kF), ROSE, 'qv × B', 2.6);
      if (norm(info.Ev)) g += vec(Pj, p, mul(info.Ev, kF), C.gold, 'qE', 2.6);
      const s = Pj(...p); g += `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="8" fill="#f87171" stroke="#070b1a" stroke-width="1.5"/>` + txt(s[0], s[1] + 4, '+', '#070b1a', 12);
      g += legend([[VIO, 'Path of the proton', 'line'], [GREEN, 'Velocity v', 'arrow'], [ROSE, 'Magnetic force (⊥ v)', 'arrow'], [C.sky, 'B', 'arrow']], 8, 8, 200);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end') + txt(12, VH - 12, `1 cm = ${sn(info.px)} px. One second on the screen is 250 ns. Forces share one scale.`, '#9aa4c7', 12, 'start');
      ui.svg.innerHTML = SCS(g);
      const ke = 0.5 * MP * info.v0 ** 2;
      RO(ui, m === 'circle' || m === 'helix'
        ? [['Radius R = mv⊥/(qB)', sn(info.R * 100) + ' cm'], ['Cyclotron frequency ω = qB/m', sn(info.w) + ' rad/s'], ['Period 2πm/(qB)', sn(2 * Math.PI / info.w * 1e9) + ' ns'], [m === 'helix' ? 'Pitch (advance per turn)' : 'Momentum p = qBR', m === 'helix' ? sn(info.v0 * Math.cos(ui.p.a * RAD) * 2 * Math.PI / info.w * 100) + ' cm' : sn(MP * info.v0) + ' kg m/s'], ['Kinetic energy (never changes)', sn(ke / QP) + ' eV']]
        : m === 'cycloid'
          ? [['Drift speed u = E/B', sn(info.E / info.B) + ' m/s'], ['Wheel radius R = E/(ωB)', sn(info.E / (info.w * info.B) * 100) + ' cm'], ['Drift direction', 'along y: perpendicular to E!'], ['Highest point 2R', sn(2 * info.E / (info.w * info.B) * 100) + ' cm'], ['Comes to rest at', 'the cusps, every 2πR']]
          : [['Speed that goes straight, E/B', sn(info.E / info.B) + ' m/s'], ['This proton’s speed', sn(info.v0) + ' m/s'], ['Result', Math.abs(info.v0 - info.E / info.B) < 0.02 * info.v0 ? 'goes straight: forces balance' : info.v0 > info.E / info.B ? 'too fast: magnetic force wins' : 'too slow: electric force wins'], ['Electric force qE', sn(QP * info.E) + ' N'], ['Magnetic force qvB', sn(QP * info.v0 * info.B) + ' N']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    loop(el, dt => { f += dt * RATE / info.tot; if (f >= 1) f = ui.p.m === 'circle' ? f % 1 : 0; paint(); });
  };

  /* ---------- 5.1.3 Line, surface and volume currents ---------- */
  const CU = { line: 'Line current: I = λv', surface: 'Surface current: K = σv', volume: 'Volume current: J = ρv (uniform, Ex. 5.4a)', ks: 'Volume current J = ks (Ex. 5.4b)' };
  window.mountCurrents = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: line, surface and volume currents',
      'Moving charge is current. Along a wire, the current is the charge per second passing a point: I = λv. Spread over a surface it is described by K, the current per unit width; through a volume by J, the current per unit area. The dots are the moving charges; the bright ring or line marks where we count them. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Current', value: preset.m || 'line', options: Object.entries(CU) },
       { key: 'n', label: 'Charge density λ (μC/m), σ (μC/m²), ρ (C/m³) or k', min: 1, max: 10, step: 0.5, value: 4 },
       { key: 'v', label: 'Drift speed v (mm/s)', min: 1, max: 10, step: 0.5, value: 3 },
       { key: 'a', label: 'Width or radius a (mm)', min: 1, max: 5, step: 0.5, value: 2 }], 4, -30, 22);
    let way = 0; // distance gone, as a part of the length shown, for a speed of 1
    const seeds = Array.from({ length: 90 }, (_, i) => [((i * 0.6180339) % 1), ((i * 0.7548776) % 1), ((i * 0.5698403) % 1)]);
    const paint = () => {
      const m = ui.p.m, n = ui.p.n, v = ui.p.v, a = ui.p.a, Pj = makeProj(V, 80), L = 1.8, ra = 0.25 + a * 0.12;
      let g = '';
      const flow = (pos, speed) => { const z = ((pos + way * speed) % 1) * 2 * L - L; return z; };
      if (m === 'line') {
        g += seg(Pj, [0, 0, -L], [0, 0, L], 'rgba(203,213,225,.5)', 6);
        seeds.slice(0, 30).forEach(s => { const z = flow(s[0], 1); g += dot(...Pj(0, 0, z).slice(0, 2), '#f87171', 4); });
        g += crv(Pj, u => [0.2 * Math.cos(u * 2 * Math.PI), 0.2 * Math.sin(u * 2 * Math.PI), 0], 30, C.gold, 2.4) + lab(Pj, [0.35, 0, 0], 'P', C.gold, 13);
      } else if (m === 'surface') {
        g += poly([[-1.2, 0, -L], [1.2, 0, -L], [1.2, 0, L], [-1.2, 0, L]].map(p => Pj(...p)), 'rgba(148,163,184,.15)', 'rgba(203,213,225,.4)');
        seeds.forEach(s => { const z = flow(s[0], 1); g += dot(...Pj(-1.15 + 2.3 * s[1], 0, z).slice(0, 2), '#f87171', 3); });
        g += seg(Pj, [-ra, 0, 0], [ra, 0, 0], C.gold, 4) + lab(Pj, [0, 0, -0.18], 'dl⊥', C.gold, 13);
      } else {
        for (let k = 0; k < 12; k++) { const ph = k * 30 * RAD; g += seg(Pj, [ra * Math.cos(ph), ra * Math.sin(ph), -L], [ra * Math.cos(ph), ra * Math.sin(ph), L], 'rgba(203,213,225,.18)', 1); }
        [-L, L].forEach(z => { g += crv(Pj, u => [ra * Math.cos(u * 2 * Math.PI), ra * Math.sin(u * 2 * Math.PI), z], 40, 'rgba(203,213,225,.45)', 1.4); });
        if (m === 'ks') for (let r = 1; r <= 5; r++) { const s = ra * r / 5; g += crv(Pj, u => [s * Math.cos(u * 2 * Math.PI), s * Math.sin(u * 2 * Math.PI), 0], 40, `rgba(253,230,138,${0.15 + 0.15 * r})`, 1 + r * 0.5); }
        else g += poly(Array.from({ length: 40 }, (_, i) => Pj(ra * Math.cos(i * 9 * RAD), ra * Math.sin(i * 9 * RAD), 0)), 'rgba(253,230,138,.25)', C.gold, 2);
        seeds.forEach(s => { const r = ra * Math.sqrt(s[1]), ph = s[2] * 2 * Math.PI, sp = m === 'ks' ? 2 * r / ra : 1, z = flow(s[0], sp); g += dot(...Pj(r * Math.cos(ph), r * Math.sin(ph), z).slice(0, 2), '#f87171', 3); });
        g += lab(Pj, [ra + 0.2, 0, 0], 'da⊥', C.gold, 13);
      }
      g += vec(Pj, [m === 'line' ? 0.5 : 1.5, 0, -0.6], [0, 0, 1.2], C.gold, m === 'line' ? 'I' : m === 'surface' ? 'K' : 'J', 3) + txt(12, VH - 12, 'Along the flow, 1 mm = 29 px; the dots move at the true speed.', '#9aa4c7', 12, 'start');
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const vv = v * 1e-3, aa = a * 1e-3;
      if (m === 'line') { const lam = n * 1e-6; RO(ui, [['λ (moving charge per metre)', sn(lam) + ' C/m'], ['v', sn(vv) + ' m/s'], ['I = λv', sn(lam * vv) + ' A'], ['Charge passing P in 1 s', sn(lam * vv) + ' C'], ['Unit', '1 A = 1 C/s']]); }
      else if (m === 'surface') { const s = n * 1e-6, K = s * vv; RO(ui, [['σ (moving charge per m²)', sn(s) + ' C/m²'], ['K = σv (current per unit width)', sn(K) + ' A/m'], ['Current through width a', sn(K * aa) + ' A'], ['Units of K', 'A/m'], ['Force on it', '∫(K × B) da, with the average B']]); }
      else if (m === 'volume') { const J = n * vv; RO(ui, [['ρ (moving charge per m³)', sn(n) + ' C/m³'], ['J = ρv (current per unit area)', sn(J) + ' A/m²'], ['Area πa²', sn(Math.PI * aa * aa) + ' m²'], ['I = J πa²', sn(J * Math.PI * aa * aa) + ' A'], ['Units of J', 'A/m²']]); }
      else { const k = n * 1e6; RO(ui, [['J = ks, with k', sn(k) + ' A/m³'], ['J at the surface, ka', sn(k * aa) + ' A/m²'], ['I = ∫J da = 2πka³/3', sn(2 * Math.PI * k * aa ** 3 / 3) + ' A'], ['Uniform J with the same I', sn(2 * k * aa / 3) + ' A/m²'], ['Where is J largest?', 'at the surface, s = a']]); }
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    loop(el, dt => { way += dt * ui.p.v * 0.1; paint(); });
  };

  /* ---------- 5.2.1 Steady currents and charge conservation ---------- */
  const ST = { node: 'One wire in, one wire out', split: 'One wire splits into two' };
  window.mountSteady = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: what makes a current steady?',
      'A steady current flows on and on without change, and without charge piling up anywhere. Make the current going in differ from the current coming out: charge collects at the junction (the glow) and the situation changes with time, so it is not magnetostatics. Make them equal and nothing piles up: ∇ · J = 0. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Junction', value: preset.m || 'node', options: Object.entries(ST) },
       { key: 'I', label: 'Current in, I (A)', min: 0, max: 10, step: 0.5, value: 5 },
       { key: 'I1', label: 'Current out, branch 1 (A)', min: 0, max: 10, step: 0.5, value: 5 },
       { key: 'I2', label: 'Current out, branch 2 (A)', min: 0, max: 10, step: 0.5, value: 0 }], 4, -30, 20);
    let Q = 0, key = ''; const way = [0, 0, 0];
    const seeds = Array.from({ length: 14 }, (_, i) => i / 14);
    const paint = () => {
      const k = JSON.stringify(ui.p); if (k !== key) { key = k; Q = 0; }
      const m = ui.p.m, Iin = ui.p.I, I1 = ui.p.I1, I2 = m === 'split' ? ui.p.I2 : 0, net = Iin - I1 - I2, Pj = makeProj(V, 80);
      const legs = [[[-2, 0, 0], [0, 0, 0], Iin], [[0, 0, 0], m === 'split' ? [1.6, 1, 0] : [2, 0, 0], I1], ...(m === 'split' ? [[[0, 0, 0], [1.6, -1, 0], I2]] : [])];
      let g = plane(Pj);
      legs.forEach(([a, b, I], j) => { g += seg(Pj, a, b, 'rgba(203,213,225,.45)', 6); seeds.forEach(s => { const u = (s + way[j]) % 1, p = add(a, mul(sub(b, a), u)); if (I > 0) g += dot(...Pj(...p).slice(0, 2), '#f87171', 3.5); }); g += vec(Pj, add(a, mul(sub(b, a), 0.4)), mul(unit(sub(b, a)), 0.4), C.gold, sn(I) + ' A', 2.4); });
      const glow = Math.min(60, 10 + Math.abs(Q) * 4), s = Pj(0, 0, 0), col = Q >= 0 ? '248,113,113' : '56,189,248';
      g += `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${glow.toFixed(1)}" fill="rgba(${col},${Math.min(0.6, 0.1 + Math.abs(Q) * 0.05)})"/>` + dot(s[0], s[1], '#e8ecff', 6);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['Current in', sn(Iin) + ' A'], ['Current out', sn(I1 + I2) + ' A'], ['dQ/dt at the junction', sn(net) + ' C/s'], ['Charge piled up so far', sn(Q) + ' C'], ['Steady?', Math.abs(net) < 1e-9 ? 'yes: ∇ · J = 0, ∂ρ/∂t = 0' : 'no: charge is piling up']]);
      return net;
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    loop(el, dt => { [ui.p.I, ui.p.I1, ui.p.I2].forEach((I, j) => { way[j] += dt * 0.08 * I; }); Q += dt * (ui.p.I - ui.p.I1 - (ui.p.m === 'split' ? ui.p.I2 : 0)); paint(); });
  };

  /* ---------- 5.2.2 The Biot–Savart law ---------- */
  const BS = { segment: 'Straight segment (Eq. 5.37)', infinite: 'Long straight wire (Ex. 5.5)', loop: 'Circular loop, point on the axis (Ex. 5.6)', polygon: 'Regular polygon, field at the centre (Prob. 5.8)' };
  window.mountBiotSavart = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: building B from current elements',
      'The Biot–Savart law adds up the field of every small piece dl′ of the wire: dB = (μ₀I/4π)(dl′ × 𝓇̂)/𝓇². Each thin pink arrow at P is one piece’s dB (enlarged); the gold arrow is their sum. For the loop the pieces’ fields sweep out a cone and only the part along the axis survives. Compare the sum with the exact result as you add more pieces. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Current', value: preset.m || 'segment', options: Object.entries(BS) },
       { key: 'I', label: 'Current I (A)', min: 1, max: 20, step: 1, value: 10 },
       { key: 's', label: 'Distance s, or height z (cm)', min: 0, max: 20, step: 0.5, value: 5 },
       { key: 'R', label: 'Half-length L, or radius R (cm)', min: 2, max: 20, step: 0.5, value: 8 },
       { key: 'N', label: 'Pieces (or polygon sides)', min: 3, max: 40, step: 1, value: 12 }], 5, -55, 18);
    const paint = () => {
      const m = ui.p.m, I = ui.p.I, s = ui.p.s / 100, R = ui.p.R / 100, N = ui.p.N, Pj = makeProj(V, 80), sc = 1.5 / Math.max(R, 0.06);
      const pieces = [];
      let P, exact, note;
      if (m === 'segment' || m === 'infinite') {
        const L = m === 'infinite' ? 30 * R : R, ss = Math.max(s, 0.002); P = [ss, 0, 0];
        const n = m === 'infinite' ? Math.max(N, 40) : N, tm = Math.atan(L / ss); for (let i = 0; i < n; i++) { const z0 = ss * Math.tan(-tm + 2 * tm * i / n), z1 = ss * Math.tan(-tm + 2 * tm * (i + 1) / n); pieces.push({ a: [0, 0, z0], b: [0, 0, z1] }); }   // equal angles, not equal lengths
        const th = Math.atan(L / ss); exact = MU0 * I / (4 * Math.PI * ss) * 2 * Math.sin(th); note = m === 'infinite' ? 'μ₀I/(2πs)' : '(μ₀I/4πs)(sin θ₂ − sin θ₁)';
      } else if (m === 'loop') {
        P = [0, 0, s]; for (let i = 0; i < N; i++) { const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N; pieces.push({ a: [R * Math.cos(a), R * Math.sin(a), 0], b: [R * Math.cos(b), R * Math.sin(b), 0] }); }
        exact = MU0 * I * R * R / (2 * (R * R + s * s) ** 1.5); note = 'μ₀IR²/[2(R² + z²)^{3/2}]';
      } else {
        P = [0, 0, 0]; const n = Math.max(3, N), Rv = R / Math.cos(Math.PI / n);
        for (let k = 0; k < n; k++) { const a = (k + 0.5) * 2 * Math.PI / n, b = (k + 1.5) * 2 * Math.PI / n, A = [Rv * Math.cos(a), Rv * Math.sin(a), 0], Bq = [Rv * Math.cos(b), Rv * Math.sin(b), 0]; for (let j = 0; j < 6; j++) pieces.push({ a: add(A, mul(sub(Bq, A), j / 6)), b: add(A, mul(sub(Bq, A), (j + 1) / 6)), side: k }); }
        exact = MU0 * I * n * Math.sin(Math.PI / n) / (2 * Math.PI * R); note = `nμ₀I sin(π/n)/(2πR), n = ${n}`;
      }
      let Bsum = [0, 0, 0]; const dBs = pieces.map(p => { const mid = mul(add(p.a, p.b), 0.5), dl = sub(p.b, p.a), r = sub(P, mid), rm = norm(r); const dB = mul(cross(dl, r), MU0 * I / (4 * Math.PI * rm ** 3)); Bsum = add(Bsum, dB); return { mid, dl, dB }; });
      const W = p => mul(p, sc);   // metres to picture units
      let g = axes(Pj, 2.2);
      pieces.forEach(p => { const cl = q => q.map(c => Math.max(-2.2 / sc, Math.min(2.2 / sc, c))); g += seg(Pj, W(cl(p.a)), W(cl(p.b)), 'rgba(253,230,138,.85)', 3); });
      const show = m === 'infinite' ? dBs.filter(q => Math.abs(q.mid[2]) < 2 * R) : dBs.filter((_, i) => m !== 'polygon' || i % 3 === 1);
      const big = Math.max(...dBs.map(d => norm(d.dB))) || 1;
      show.forEach((d, i) => { if (i % Math.max(1, Math.round(show.length / 14)) === 0) { g += seg(Pj, W(d.mid), W(P), 'rgba(167,139,250,.25)', 1, DASH); g += vec(Pj, W(P), mul(d.dB, 0.45 / big), 'rgba(244,114,182,.75)', '', 1.4); } });
      const bm = norm(Bsum) || 1; g += vec(Pj, W(P), mul(Bsum, 0.95 / bm), C.gold, 'B', 3.4);
      g += dot(...Pj(...W(P)).slice(0, 2), C.ink, 5) + lab(Pj, W(P), 'P', C.ink, 14, -12, -8);
      g += legend([['rgba(253,230,138,.9)', 'Current elements dl′', 'line'], ['rgba(244,114,182,.8)', 'dB from single pieces', 'arrow'], [C.gold, 'Total B at P', 'arrow']], 8, 8, 210);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['Pieces added', String(pieces.length)], ['Sum of dB', sn(norm(Bsum) * 1e6) + ' μT'], ['Exact: ' + note, sn(exact * 1e6) + ' μT'], ['Difference', f2(Math.abs(norm(Bsum) - exact) / exact * 100, 2) + ' %'], ['Direction at P', m === 'segment' || m === 'infinite' ? 'round the wire (ŷ here)' : 'along the axis (ẑ)']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  window.Sims17Kit = { MU0, cross, unit, wire, ring };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { wirepair: window.mountWirePair, lorentz3d: window.mountLorentz3D, currents: window.mountCurrents, steady: window.mountSteady, biotsavart: window.mountBiotSavart });
}
