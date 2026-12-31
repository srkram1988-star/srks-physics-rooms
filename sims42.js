// "Flux, the surface integral ∫ v · da" in 3D: electrons driven through a copper bar by a battery, and water through a tilted frame.
// The bench is drawn in centimetres, all parts to true size. Circuit: I = V / R (bar and leads have almost no resistance); drift speed v = I / (n e A).
// Every ball moves at the exact drift velocity times one fixed factor (SPEED), plus an optional random zigzag whose average is zero.
{
  const { f2, shell, readouts, loop } = window.SimKit, { layout } = window.Sims9Kit, { stage, lay, mat, arrow, arrows, join, tile } = window.FieldView, { PI, sin, cos, hypot, min, max, abs, sqrt, floor, round, random } = Math;
  const clamp = (v, a, b) => max(a, min(b, v)), TAU = 2 * PI;
  const sup = n => String(n).replace(/./g, c => ({ '-': '⁻' }[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])), sci = (v, d = 2) => { if (!v) return '0'; let e = floor(Math.log10(abs(v))), m = (v / 10 ** e).toFixed(d); if (abs(m) >= 10) { e++; m = (v / 10 ** e).toFixed(d); } return `${m.replace('-', '−')} × 10${sup(e)}`; };

  /* ---------- the numbers ---------- */
  const NE = 8.49e28, QE = 1.602176634e-19, RES = 10, CELL = 1.5, SPEED = 3e5, DENS = 1.35, LW = 5.6, ZIG = 1.3, TFREE = 0.35, BALL = 0.12, NMAX = 250;
  const WATER = {
    uni: { label: 'Water, steady stream: v = v₀ x̂', F: () => [1, 0, 0], go: (q, t) => { q[0] += t; } },
    shear: { label: 'Water, faster higher up: v = (0.6 + 0.45 z) x̂', F: (x, y, z) => [max(0, 0.6 + 0.45 * z), 0, 0], go: (q, t) => { q[0] += max(0, 0.6 + 0.45 * q[2]) * t; } },
    hose: { label: 'Water from a garden hose nozzle (spreading)' },
  };
  /* The garden hose, in metres. The nozzle sprays QH litres a second at speed VH, evenly over a cone; every drop then falls freely (exact parabola, no air resistance).
     It is aimed so that the middle drop reaches its highest point at the centre of the frame, where it moves horizontally. */
  const GR = 9.81, VH = 8, QH = 0.25, DX = 2.6, AL = Math.asin(2 * GR * DX / VH ** 2) / 2, NOZ = [-DX, 0, -DX * Math.tan(AL) / 2], CONE = 13 * PI / 180, GND = -1.6, RATE = 2000, ND = 3000, NS = 420;
  const aimed = (c, f) => { const q = sqrt(max(0, 1 - c * c)), a = [c, q * cos(f), q * sin(f)]; return [VH * (a[0] * cos(AL) - a[2] * sin(AL)), VH * a[1], VH * (a[0] * sin(AL) + a[2] * cos(AL))]; };
  const flyTo = (v, t) => [NOZ[0] + v[0] * t, NOZ[1] + v[1] * t, NOZ[2] + v[2] * t - GR * t * t / 2], land = v => (v[2] + sqrt(v[2] ** 2 + 2 * GR * (NOZ[2] - GND))) / GR;
  // litres per second through the frame: follow 20 000 directions, evenly spread over the cone, to the plane of the frame
  const spray = (n, u, s) => { let k = 0; const N = 100, M = 200, c0 = cos(CONE); for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const v = aimed(1 - (1 - c0) * (i + 0.5) / N, TAU * (j + 0.5 * (i % 2)) / M), T = land(v), a = -GR / 2 * n[2], b = v[0] * n[0] + v[2] * n[2], c = NOZ[0] * n[0] + NOZ[2] * n[2], R = abs(a) < 1e-9 ? [-c / b] : (d => d < 0 ? [] : [(-b + sqrt(d)) / (2 * a), (-b - sqrt(d)) / (2 * a)])(b * b - 4 * a * c); for (const t of R) { if (!(t > 0 && t < T)) continue; const q = flyTo(v, t); if (abs(q[0] * u[0] + q[2] * u[2]) <= s / 2 && abs(q[1]) <= s / 2) k += Math.sign(b + 2 * a * t); } } return QH * k / (N * M); };
  // the cross-section, from −1 to 1 in both directions, in 10 × 10 equal rectangles dy dz, counted row by row from the bottom
  const PATCH = Array.from({ length: 100 }, (_, i) => ({ y0: -1 + 0.2 * (i % 10), z0: -1 + 0.2 * floor(i / 10) }));
  const mid = q => [q.y0 + 0.1, q.z0 + 0.1];

  const flat = window.mountFluxFrame, Y0 = -2.6, Z0 = 2.7, XE = 6.6, NB = 230;
  window.mountFluxFrame = function (el, preset = {}) {
    const ui = shell(el, 'Try it: flux, the surface integral ∫ v · da (3D)', '',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'metal', options: [['metal', 'Electrons in a copper bar, driven by a battery'], ...Object.entries(WATER).map(([k, v]) => [k, v.label])] },
       { key: 'n', label: 'Battery: number of 1.5 V cells', min: 1, max: 4, step: 1, value: 2 },
       { key: 'wy', label: 'Width of the bar, along y (cm)', min: 2, max: 4, step: 0.1, value: 3.5 },
       { key: 'hz', label: 'Height of the bar, along z (cm)', min: 2, max: 4, step: 0.1, value: 2.5 },
       { key: 'x', label: 'Position of the surface (cm)', min: -4, max: 4, step: 0.1, value: 0.5 },
       { key: 'm', label: 'Elements da added up (of 100)', min: 1, max: 100, step: 1, value: 42 },
       { key: 'th', label: 'Tilt of the frame θ (°)', min: 0, max: 180, step: 5, value: 30 },
       { key: 's', label: 'Side of the frame (m)', min: 0.6, max: 2.4, step: 0.1, value: 1.6 }]);
    layout(el, ui, 4);
    const p = ui.p, metal = () => p.f === 'metal', hose = () => p.f === 'hose', ctr = el.querySelector('.controls'), row = k => el.querySelector(`[data-k="${k}"]`).closest('label'), say = [...el.querySelectorAll('p')].find(q => !q.textContent.trim()) || null;
    let was0 = '', on = true, dir = 1, P = [], W = [], key = '', info = {}, net = 0, clock = 0, told = 0, sig = '', built = '', H = [], X = [], owed = 0, litres = 0;

    const compute = () => {
      if (metal()) {
        const A = p.wy * p.hz * 1e-4, V = p.n * CELL, I = on ? V / RES : 0, v = dir * I / (NE * QE * A), da = PATCH.map(() => (p.wy / 10) * (p.hz / 10) * 1e-4);
        let sum = 0, all = 0; da.forEach((d, i) => { all += v * d; if (i < p.m) sum += v * d; });
        info = { A, V, I, v, da: da[p.m - 1], sum, all, show: v * 100 * SPEED };
      } else {
        const F = WATER[p.f].F, th = p.th * PI / 180, n = [cos(th), 0, sin(th)], u = [-sin(th), 0, cos(th)]; if (hose()) { info = { fl: spray(n, u, p.s), n, u, v0: VH * cos(AL) }; return; }
        const N = 40, h = p.s / N; let fl = 0;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = (i + 0.5) * h - p.s / 2, b = (j + 0.5) * h - p.s / 2, v = F(u[0] * a, b, u[2] * a); fl += (v[0] * n[0] + v[1] * n[1] + v[2] * n[2]) * h * h; }
        info = { fl, n, u, v0: hypot(...F(0, 0, 0)) };
      }
    };
    const tell = () => {
      if (hose()) { const { fl, v0 } = info, z = q => (abs(q) < 0.005 ? '0.00' : f2(q)).replace('-', '−'); readouts(ui.ro, [['Area of the frame', f2(p.s * p.s) + ' m²'], ['Angle between v and da at the centre', p.th + '°'], ['Speed of the drops at the centre', f2(v0) + ' m/s'], ['Water leaving the nozzle', `${f2(QH * 60, 0)} litres/min`], ['Flux ∫ v · da through the frame', `${z(fl * 60)} litres/min = ${abs(fl) < 5e-6 ? '0' : sci(fl / 1000)} m³/s`], ['Share of the spray', `${f2(100 * fl / QH, 0).replace('-', '−')} %`], ['Water through the frame so far', `${z(litres)} litres, theory ${z(fl * clock)}`]]); return; }
      if (!metal()) { readouts(ui.ro, [['Area of the frame', f2(p.s * p.s) + ' m²'], ['Angle between v and da', p.th + '°'], ['v at the centre', f2(info.v0) + ' m/s'], ['Flux ∫ v · da', (abs(info.fl) < 0.005 ? '0.00' : f2(info.fl)) + ' m³/s'], ['Uniform-flow check: v A cos θ', p.f === 'uni' ? f2(info.v0 * p.s * p.s * cos(p.th * PI / 180) + 0) + ' m³/s' : '(v changes across the frame)']]); return; }
      const { A, I, v, da, sum, all } = info, exp = P.length / (2 * LW) * info.show * clock;
      readouts(ui.ro, [['Total area A = width × height', `${f2(p.wy)} × ${f2(p.hz)} = ${f2(A * 1e4)} cm²`], ['One element da = dy dz', `${(p.wy / 10).toFixed(2)} × ${(p.hz / 10).toFixed(2)} = ${(da * 1e4).toFixed(4)} cm²`], ['Drift velocity v', I ? `${sci(v)} m/s` : '0 (switch open)'], ['v · da through the gold element', `${sci(v * da)} m³/s`], [`Sum over ${p.m} element${p.m > 1 ? 's' : ''}`, `${sci(sum)} m³/s (${p.m} %)`], ['Flux ∫ v · da = v A', `${sci(all)} m³/s`], ['Electrons per second, n ∫ v · da', I ? sci(NE * all) : '0'], ['Current I = n e v A', `${f2(NE * QE * abs(all))} A${on ? ` = ${f2(info.V)} V / ${RES} Ω` : ' (switch open)'}`], ['Balls through A so far (net)', `${net}, theory ${exp.toFixed(1).replace('-', '−')}`]]);
    };

    /* ---------- the scenes ---------- */
    const view = { metal: { look: [0.9, -0.5, 1.4], dist: 27, yaw: 0.78, pitch: 0.6 }, water: { look: [0, 0, 0], dist: 13, yaw: 0.6, pitch: 0.36 }, hose: { look: [0.75, 0, -0.5], dist: 11, yaw: 0.45, pitch: 0.2 } }, scene = () => metal() ? 'metal' : hose() ? 'hose' : 'water', BACK = { metal: 'linear-gradient(#c3ccd6,#8f9aa6)', water: 'linear-gradient(#c3ccd6,#8f9aa6)', hose: 'linear-gradient(#5f9fdc,#a9cdea 45%,#d9e6ea 62%)' };
    const o = { ...view.metal, pmin: 0.05, pmax: 1.45, fov: 30, back: 'linear-gradient(#c3ccd6,#8f9aa6)', flat: () => flat(el, preset),
      build(S) {
        const { T3, sc, R } = S, sun = new T3.DirectionalLight('#fff3e0', 2.5); sun.position.set(-7, 15, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 45 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
        sc.environment = window.PsiCloud.ambience(T3, R); sc.environmentIntensity = 0.75; sc.add(sun, sun.target, new T3.HemisphereLight('#eef5ff', '#8a7a66', 0.6)); R.toneMappingExposure = 0.95;
        const root = S.G, group = f => { const g = new T3.Group(); root.add(g); S.G = g; f(g); S.G = root; return g; }; S.group = group;
        S.metal = group(() => bench(S)); S.water = group(() => flume(S)); S.yard = group(() => garden(S)); S.frame = group(() => hoopOf(S));
      },
      frame: () => { S.metal.visible = metal(); S.water.visible = scene() === 'water'; S.yard.visible = hose(); S.frame.visible = !metal(); },
      legend: () => metal() ? [['#2f7bff', 'dot', `Free electrons. They drift ${SPEED.toLocaleString('en-US')} times faster here than in the real bar (real speed: ${f2(abs(info.v) * 3.6e6)} mm in an hour); 1 ball stands for ${sci(NE * 1e-6 / DENS, 0)} electrons`], ['rgba(255,255,255,.75)', 'box', 'Total area A: the full cross-section, perpendicular to the flow'], ['#ffb300', 'arrow', 'Element da: one small patch of A. The vector da is perpendicular to the patch (drawn long so that you can see it)'], ['#2fcf7f', 'box', 'Elements already added to the sum'], ['#7c4dff', 'arrow', 'Drift velocity v of the electrons (longer = faster)'], ['#ff5a36', 'arrow', 'Current I: opposite to the electrons, because their charge is negative']]
        : hose() ? [['#ffb300', 'arrow', 'da: perpendicular to the frame; length = area (0.5 m for 1 m²)'], ['#7c4dff', 'arrow', 'Velocity v of the water: 1 m/s is drawn 0.07 m long'], ['#e6f6ff', 'dot', `Water drops in real time, falling freely (1 drawn drop = ${f2(1000 * QH / RATE)} mL)`], ['#ffb52e', 'dot', 'Drops that have just passed through the frame'], ['rgba(47,207,127,.8)', 'box', 'Frame: flow along da (flux positive)'], ['rgba(255,74,74,.8)', 'box', 'Frame: flow against da (flux negative)']]
        : [['#ffb300', 'arrow', 'da: perpendicular to the frame; length = area (0.5 m for 1 m²)'], ['#7c4dff', 'arrow', 'Velocity v (longer = faster): 1 m/s is drawn 0.5 m long'], ['#ffe08a', 'dot', 'Beads carried by the water, in real time; gold just after passing through the frame'], ['rgba(47,207,127,.8)', 'box', 'Frame: flow along da (flux positive)'], ['rgba(255,74,74,.8)', 'box', 'Frame: flow against da (flux negative)']],
      tags: () => {
        if (!metal()) { const t = tip(); return [['da', t[0] * 1.12, 0.15, t[2] * 1.12 + 0.2, '#ffd257']]; }
        const q = mid(PATCH[p.m - 1]), T = [['da', p.x + 2.5, Y0 + q[0] * p.wy / 2, Z0 + q[1] * p.hz / 2 + 0.45, '#ffd257'], ['total area A', p.x - 0.8, Y0 - p.wy / 2, Z0 + p.hz / 2 + 0.5]], w = p.n * 1.6, tz = 1.7;
        T.push([dir > 0 ? '−' : '+', XB - w / 2 + 0.8, YB - 3, tz, dir > 0 ? '#9ecbff' : '#ff9d8a'], [dir > 0 ? '+' : '−', XB + w / 2 - 0.8, p.n % 2 ? YB + 3 : YB - 3, tz, dir > 0 ? '#ff9d8a' : '#9ecbff'], [`battery ${f2(p.n * CELL)} V`, XB, YB + 1.5, 2.6]);
        if (on) T.push(['current I', -1.6, Y0 - p.wy / 2 - 0.8, Z0 - p.hz / 2 - 0.7, '#ffb09c']); return T; },
      grab(q, r) {
        const hit = R => { const k = (p.x - R.o[0]) / R.d[0]; return [(R.o[1] + k * R.d[1] - Y0) / (p.wy / 2), (R.o[2] + k * R.d[2] - Z0) / (p.hz / 2)]; };
        if (!metal()) { const t = tip(), a = S.spot(...t); if (hypot(q[0] - a[0], q[1] - a[1]) > max(20, r)) return null; return R => { const k = -R.o[1] / R.d[1], x = R.o[0] + k * R.d[0], z = R.o[2] + k * R.d[2]; if (k > 0) S.put({ th: clamp(Math.atan2(z, x) * 180 / PI, z < 0 && x < 0 ? 180 : 0, 180) }); }; }
        // on the area: choose the element; on its edge: slide the surface along the bar
        const near = (y, z) => { const a = S.spot(p.x, Y0 + y * p.wy / 2, Z0 + z * p.hz / 2); return hypot(q[0] - a[0], q[1] - a[1]); }; let edge = 1e9, inn = false; const poly = []; for (let i = 0; i < 36; i++) { const t = (i % 9) / 4.5 - 1, [y, z] = [[t, -1], [1, t], [-t, 1], [-1, -t]][floor(i / 9)]; edge = min(edge, near(y, z)); poly.push(S.spot(p.x, Y0 + y * p.wy / 2, Z0 + z * p.hz / 2)); }
        for (let i = 0, j = 35; i < 36; j = i++) if ((poly[i][1] > q[1]) !== (poly[j][1] > q[1]) && q[0] < (poly[j][0] - poly[i][0]) * (q[1] - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) inn = !inn;
        if (inn && edge > 5) { const f = R => { const [y, z] = hit(R), c = v => clamp(floor((v + 1) * 5), 0, 9); if (isFinite(y + z)) S.put({ m: 10 * c(z) + c(y) + 1 }); }; return f; }
        if (edge > r) return null; let d = null; return R => { const n = [sin(S.view.yaw), -cos(S.view.yaw)], k = (n[0] * (p.x - R.o[0]) + n[1] * (Y0 - R.o[1])) / (n[0] * R.d[0] + n[1] * R.d[1]); const s = S.view.yaw, x = abs(cos(s)) > 0.25 ? R.o[0] + (Y0 - R.o[1]) / R.d[1] * R.d[0] : R.o[0] + k * R.d[0]; if (d === null) { d = p.x - x; return; } S.put({ x: x + d }); }; } };
    const S = stage(el, ui, o), tip = () => { const l = 0.5 * p.s * p.s; return [cos(p.th * PI / 180) * max(l, 0.3), 0, sin(p.th * PI / 180) * max(l, 0.3)]; }, XB = 1.4, YB = 4.4, XR = 8.6;

    const paper = (S, w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new S.T3.CanvasTexture(c); t.colorSpace = S.T3.SRGBColorSpace; t.anisotropy = 8; return t; };
    const box = (S, w, d, h, m, x, y, z, r) => lay(S, new S.T3.BoxGeometry(w, d, h), m, x, y, z, r), cyl = (S, r, l, m, x, y, z, rot, r2 = r, open) => lay(S, new S.T3.CylinderGeometry(r2, r, l, 48, 1, !!open), m, x, y, z, rot), AX = [0, 0, PI / 2], UPZ = [PI / 2, 0, 0];
    const bench = S => {
      const { T3 } = S; S.brass = mat(S, '#d9a441', 0.95, 0.28); S.steel = mat(S, '#c9d0d8', 0.95, 0.25); S.black = mat(S, '#1c1f24', 0, 0.55); S.cop = mat(S, '#c8693a', 1, 0.3);
      const grain = paper(S, 1024, 640, (c, w, h) => { const rnd = window.FieldView.rand(7); c.fillStyle = '#b98a58'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(${i % 2 ? '90,55,25' : '225,180,125'},.10)`; c.fillRect(0, i * h / 5, w, h / 5); } for (let i = 0; i < 520; i++) { const y = rnd() * h, a = 1 + 3 * rnd(), f = rnd() * 6; c.strokeStyle = `rgba(${rnd() < 0.6 ? '84,50,22' : '236,196,146'},${0.05 + 0.13 * rnd()})`; c.lineWidth = 0.6 + 1.6 * rnd(); c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + a * sin(x / 170 + f)); c.stroke(); } c.fillStyle = 'rgba(50,28,12,.45)'; for (let i = 1; i < 5; i++) c.fillRect(0, i * h / 5 - 1, w, 2); });
      const top = box(S, 27, 15.4, 0.7, mat(S, '#ffffff', 0, 0.6, { map: grain }), 0.2, 0.8, -0.35); top.castShadow = false;
      // the bar: solid copper at both ends, cut open (drawn see-through) between them
      S.ends = [-1, 1].map(s => box(S, XE - LW, 1, 1, S.cop, s * (XE + LW) / 2, Y0, Z0)); S.caps = [-1, 1].map(s => box(S, 0.5, 1, 1, S.brass, s * 6.15, Y0, Z0)); S.long = [0, 1, 2, 3].map(() => { const k = cyl(S, 0.035, 2 * LW, S.cop, 0, Y0, Z0, AX); k.castShadow = false; return k; }); S.blocks = [-1, 1].map(s => box(S, 1, 2, 1, S.black, s * 6.15, Y0, 0.5)); [-1, 1].forEach(s => { box(S, 1.5, 3.4, 0.3, S.black, s * 6.15, Y0, 0.15); cyl(S, 0.2, 0.9, S.steel, s * (XE + 0.4), Y0, Z0, AX); });
      S.shell = [T3.BackSide, 0].map((side, i) => { const m = mat(S, '#e08a52', 0.55, 0.22, { transparent: true, depthWrite: false, side }); m.envMapIntensity = 1; m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', `float rim = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition))); diffuseColor.a = ${i ? '0.12 + 0.4 * rim * rim * rim' : '0.34 + 0.25 * rim * rim'};\n#include <opaque_fragment>`); }; const k = box(S, 2 * LW - 0.02, 1, 1, m, 0, Y0, Z0); k.renderOrder = i ? 8 : 1; k.receiveShadow = false; k.castShadow = !!i; return k; });
      // electrons
      S.el = new T3.InstancedMesh(new T3.SphereGeometry(BALL, 18, 14), mat(S, '#ffffff', 0, 0.25), NMAX); S.el.frustumCulled = false; S.el.castShadow = false; S.el.setColorAt(0, new T3.Color('#fff')); S.G.add(S.el);
      // the copper ions between which they move
      const gap = 1.12, I = []; for (let i = -5; i <= 5; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) I.push([i * gap * 0.98, (j + (i & 1) / 2) * 0.8, (k + (i & 1) / 2) * 0.8]); S.ionAt = I; S.ion = new T3.InstancedMesh(new T3.SphereGeometry(0.15, 16, 12), mat(S, '#f0a273', 0.4, 0.35, { transparent: true, opacity: 0.55, depthWrite: false }), I.length); S.ion.renderOrder = 2; S.ion.frustumCulled = false; S.ion.visible = false; S.G.add(S.ion);
      // the surface: 100 patches, each with its own colour
      const V = [], C = [], J = [], own = []; PATCH.forEach((q, i) => { const g = 0.008, b = V.length / 3; for (const [y, z] of [[g, g], [0.2 - g, g], [0.2 - g, 0.2 - g], [g, 0.2 - g]]) { V.push(0, q.y0 + y, q.z0 + z); C.push(1, 1, 1, 1); own.push(i); } J.push(b, b + 1, b + 2, b, b + 2, b + 3); });
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array(V), 3)); g.setAttribute('color', new T3.BufferAttribute(new Float32Array(C), 4)); g.setIndex(J); S.area = lay(S, g, new T3.MeshBasicMaterial({ vertexColors: true, transparent: true, side: 2, depthWrite: false, toneMapped: false }), 0, Y0, Z0); S.area.renderOrder = 5; S.area.castShadow = S.area.receiveShadow = false; S.own = own;
      { const m = new T3.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }); S.rim = [0, 1, 2, 3].map(i => { const k = cyl(S, 0.035, 1, m, 0, Y0, Z0, i < 2 ? undefined : UPZ); k.castShadow = false; return k; }); }
      S.da = arrow(S, '#ffb300', 0.07); S.cur = arrow(S, '#ff5a36', 0.09, false); S.va = arrows(S, 24, '#7c4dff', 0.035);
      // resistor and switch
      const lab = paper(S, 512, 128, (c, w, h) => { c.fillStyle = '#efece4'; c.fillRect(0, 0, w, h); c.fillStyle = '#23262b'; c.font = '700 84px Sora,Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10 Ω', w / 2, h / 2 + 4); }), cer = mat(S, '#efece4', 0, 0.7);
      box(S, 4.4, 1.2, 1, cer, XR, 2.6, 0.62); const l1 = lay(S, new T3.PlaneGeometry(4, 1), mat(S, '#ffffff', 0, 0.7, { map: lab }), XR, 2.6, 1.125); l1.castShadow = false; const l2 = lay(S, new T3.PlaneGeometry(3.8, 0.9), mat(S, '#ffffff', 0, 0.7, { map: lab }), XR, 1.995, 0.62, [PI / 2, 0, 0]); l2.castShadow = false; [-1, 1].forEach(s => cyl(S, 0.06, 0.8, S.steel, XR + s * 2.5, 2.6, 0.62, AX));
      box(S, 1.5, 4, 0.35, mat(S, '#7a2f24', 0, 0.45), -9.2, 1.5, 0.18); [[-1.3], [1.3]].forEach(([y]) => { box(S, 0.5, 0.5, 0.55, S.brass, -9.2, 1.5 + y, 0.6); cyl(S, 0.17, 0.25, S.steel, -9.2, 1.5 + y * 1.32, 0.45, UPZ); });
      S.blade = new T3.Group(); S.blade.position.set(-9.2, 0.2, 0.85); S.G.add(S.blade); const hold = S.G; S.G = S.blade; box(S, 0.14, 2.9, 0.34, S.cop, 0, 1.35, 0); cyl(S, 0.2, 0.9, S.black, 0, 3.2, 0); S.G = hold;
    };
    // battery and leads, rebuilt when a cell is added or the battery is turned round
    const drop = g => { if (!g) return; g.traverse(k => { if (k.geometry) k.geometry.dispose(); if (k.userData.own) { k.material.map?.dispose(); k.material.dispose(); } }); g.removeFromParent(); };
    const wire = S => {
      drop(S.bat); const { T3 } = S, n = p.n, w = n * 1.6, hold = S.G; S.G = S.metal; const g = S.bat = new T3.Group(); S.metal.add(g); S.G = g; const mine = k => { k.userData.own = true; return k; };
      box(S, w + 0.3, 6.1, 0.3, S.black, XB, YB, 0.15); [-1, 1].forEach(s => { box(S, 0.12, 6.1, 0.9, S.black, XB + s * (w / 2 + 0.1), YB, 0.6); box(S, w + 0.3, 0.14, 1.05, S.black, XB, YB + s * 3, 0.65); });
      const skin = paper(S, 1024, 512, (c, w, h) => { c.fillStyle = '#17191d'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9793f'; c.fillRect(0, 0, w, h * 0.27); c.fillStyle = '#f2d9b8'; c.fillRect(0, h * 0.27, w, 6); c.font = '700 74px Sora,Arial,sans-serif'; c.textAlign = 'center'; for (let i = 0; i < 4; i++) { const x = (i + 0.5) * w / 4; c.fillStyle = '#17191d'; c.fillText('+', x, h * 0.2); c.fillStyle = '#ffffff'; c.font = '700 62px Sora,Arial,sans-serif'; c.fillText('1.5 V', x, h * 0.55); c.font = '700 74px Sora,Arial,sans-serif'; c.fillText('−', x, h * 0.93); } }), sm = mat(S, '#ffffff', 0.35, 0.35, { map: skin });
      const at = i => XB - w / 2 + 0.8 + 1.6 * i; for (let i = 0; i < n; i++) { const s = (i % 2 ? -1 : 1) * dir, x = at(i); // s = +1: the plus end is at the back
        const k = mine(lay(S, new T3.CylinderGeometry(0.72, 0.72, 4.9, 48, 1, true), sm, x, YB, 1.02, s > 0 ? [0, PI, 0] : [0, 0, PI])); k.receiveShadow = true; cyl(S, 0.7, 0.04, S.steel, x, YB + 2.45, 1.02); cyl(S, 0.7, 0.04, S.steel, x, YB - 2.45, 1.02); cyl(S, 0.27, 0.2, S.steel, x, YB + s * 2.56, 1.02);
        if (i < n - 1) box(S, 2.5, 0.06, 0.7, S.steel, x + 0.8, YB + (i % 2 ? -1 : 1) * 2.75, 1.02); }
      const run = (P, c) => mine(lay(S, new T3.TubeGeometry(new T3.CatmullRomCurve3(P.map(q => new T3.Vector3(...q)), false, 'centripetal'), 120, 0.13, 12), mat(S, c, 0, 0.4))), neg = '#22262d', pos = '#c9281f', L = dir > 0 ? neg : pos, Q = dir > 0 ? pos : neg, x0 = at(0), x1 = at(n - 1), ye = n % 2 ? YB + 2.8 : YB - 2.8, e = n % 2 ? 1 : -1;
      run([[x0, YB - 2.75, 1.02], [x0, YB - 3.3, 1], [x0 - 0.7, YB - 3.9, 0.4], [min(x0 - 2, -4.5), YB - 3.4, 0.14], [-6.6, 2.4, 0.14], [-7.6, 4, 0.14], [-8.6, 4.4, 0.25], [-9.2, 3.8, 0.55], [-9.2, 3.25, 0.5]], L);
      run([[-9.2, -0.25, 0.5], [-9.25, -0.9, 0.5], [-9.4, -1.8, 0.4], [-9.1, -2.5, 1.2], [-8.2, Y0, Z0 - 0.05], [-7.3, Y0, Z0]], L);
      run([[x1, ye, 1.02], [x1, ye + e * 0.55, 1], [x1 + 0.6, ye + e * 1, 0.3], ...(n % 2 ? [[x1 + 1.7, YB + 2.6, 0.14]] : [[x1 + 1, ye - 0.4, 0.14], [max(4.4, x1 + 0.9), ye + 0.5, 0.14]]), [XR - 3.2, 2.6, 0.4], [XR - 2.55, 2.6, 0.62]], Q);
      run([[XR + 2.55, 2.6, 0.62], [XR + 3.1, 2.4, 0.5], [XR + 3.1, 0.8, 0.16], [XR + 1.4, -1.6, 0.5], [8.4, Y0, Z0 - 0.15], [7.3, Y0, Z0]], Q); S.G = hold;
    };
    const flume = S => {
      const { T3 } = S, steel = mat(S, '#c4ccd6', 0.9, 0.3), hx = 3, hy = 1.8, hz = 1.6; S.body = [T3.BackSide, 0].map((side, i) => { const k = lay(S, new T3.BoxGeometry(2 * hx, 2 * hy, 2 * hz), mat(S, '#2f9fd0', 0, 0.08, { transparent: true, opacity: i ? 0.13 : 0.3, depthWrite: false, side })); k.renderOrder = i ? 9 : 0; k.castShadow = k.receiveShadow = false; return k; });
      for (const a of [-hy, hy]) for (const b of [-hz, hz]) cyl(S, 0.035, 2 * hx, steel, 0, a, b, AX); for (const s of [-hx, hx]) { for (const a of [-hy, hy]) cyl(S, 0.035, 2 * hz, steel, s, a, 0, UPZ); for (const b of [-hz, hz]) cyl(S, 0.035, 2 * hy, steel, s, 0, b); } box(S, 7, 4.6, 0.2, mat(S, '#8d97a3', 0, 0.7), 0, 0, -hz - 0.16).castShadow = false;
      S.bead = new T3.InstancedMesh(new T3.SphereGeometry(0.05, 14, 10), mat(S, '#ffffff', 0, 0.25), NB); S.bead.frustumCulled = false; S.bead.setColorAt(0, new T3.Color('#fff')); S.G.add(S.bead);
    };
    const hoopOf = S => {
      const { T3 } = S, steel = mat(S, '#c4ccd6', 0.9, 0.3), h = S.G; S.dw = arrow(S, '#ffb300', 0.05); S.vw = arrows(S, 80, '#7c4dff', 0.022);
      S.hoop = new T3.Group(); S.G.add(S.hoop); S.G = S.hoop; S.film = lay(S, new T3.PlaneGeometry(1, 1), new T3.MeshBasicMaterial({ transparent: true, side: 2, depthWrite: false, toneMapped: false }), 0, 0, 0, [0, PI / 2, 0]); S.film.castShadow = S.film.receiveShadow = false; S.film.renderOrder = 5; S.bars = [0, 1, 2, 3].map(i => cyl(S, 0.035, 1, steel, 0, 0, 0, i % 2 ? UPZ : undefined)); S.G = h;
      S.posts = [-1, 1].map(() => { const g = new T3.Group(); h.add(g); S.G = g; cyl(S, 0.03, -GND, steel, 0, 0, GND / 2, UPZ); cyl(S, 0.055, 0.07, S.black, 0, 0, 0); cyl(S, 0.16, 0.03, S.black, 0, 0, GND + 0.02, UPZ); S.G = h; return g; });
    };
    /* the garden: lawn, fence, shrubs, hose on a stake, and the spray */
    const garden = S => {
      const { T3 } = S, rnd = window.FieldView.rand(31), hold = S.G, uN = { value: tile(T3) }, wet = [NOZ[0] + VH * cos(AL) * land(aimed(1, 0)), 0];
      const gm = mat(S, '#ffffff', 0, 0.95, { transparent: true }); gm.envMapIntensity = 0.5; gm.onBeforeCompile = q => { q.uniforms.uN = uN; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xy;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uN; varying vec2 vP;').replace('#include <color_fragment>', `float n1 = texture2D(uN, vP * 0.09).r, n2 = texture2D(uN, vP.yx * 0.6).r, n3 = texture2D(uN, vP * 3.3).r; float wt = 1.0 - smoothstep(0.45, 1.15, length((vP - vec2(${wet[0].toFixed(2)}, 0.0)) / vec2(1.9, 1.15)) + (n2 - 0.5) * 0.7); vec3 gr = mix(vec3(0.05, 0.14, 0.02), vec3(0.17, 0.30, 0.05), n1 * 0.55 + n2 * 0.45) * (0.3 + 0.95 * n3); vec3 mud = vec3(0.10, 0.075, 0.045) * (0.6 + 0.8 * n3); diffuseColor.rgb = mix(gr, mix(gr * 0.55, mud, 0.5), wt * 0.85); diffuseColor.a = 1.0 - smoothstep(16.0, 30.0, length(vP));`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.22, wt * smoothstep(0.35, 0.6, n2 + 0.1));').replace('#include <normal_fragment_maps>', 'vec2 g2 = (texture2D(uN, vP * 3.3).gb - 0.5) * 0.7 * (1.0 - 0.7 * wt); normal = normalize(normal - (viewMatrix * vec4(g2.x, 0.0, -g2.y, 0.0)).xyz);'); };
      const lawn = lay(S, new T3.PlaneGeometry(60, 60), gm, 0, 0, GND); lawn.castShadow = false; lawn.renderOrder = -2;
      const M = new T3.Matrix4(), q = new T3.Quaternion(), tm = new T3.Group(), v = new T3.Vector3(), k = new T3.Vector3(), c = new T3.Color(), n = 9000, bl = new T3.InstancedMesh(new T3.CylinderGeometry(0, 0.011, 1, 3, 1, true), mat(S, '#ffffff', 0, 0.8, { side: 2 }), n); bl.receiveShadow = true; bl.frustumCulled = false; for (let i = 0; i < n; i++) { const x = -5.5 + 13 * rnd(), y = -4.6 + 9.2 * rnd(), l = 0.07 + 0.11 * rnd(); bl.setMatrixAt(i, M.compose(v.set(x, y, GND + l * 0.45), (tm.rotation.set(PI / 2 + (rnd() - 0.5) * 0.9, 0, (rnd() - 0.5) * 0.9), tm.quaternion), k.set(1, l, 1))); const g = 0.55 + 0.6 * rnd(); bl.setColorAt(i, c.setRGB(0.15 * g, 0.33 * g, 0.06 * g)); } S.G.add(bl);
      // a wooden fence with shrubs in front of it
      const wood = ['#a87a4e', '#9b6d43', '#b58658', '#8f653e'].map(w => mat(S, w, 0, 0.85)); for (let i = 0; i < 54; i++) { const x = -11 + i * 0.44, h = 1.75 + 0.06 * rnd(); box(S, 0.4, 0.05, h, wood[floor(rnd() * 4)], x, 5.2, GND + h / 2); } [0.45, 1.35].forEach(z => box(S, 23.8, 0.07, 0.12, wood[3], 0.7, 5.14, GND + z));
      const leaf = mat(S, '#ffffff', 0, 0.9, { vertexColors: true }), sh = y => 0.55 + 0.45 * clamp(y / 0.8 + 0.5, 0, 1), ballG = a => new T3.SphereGeometry(a, 12, 9), bush = join(S, [[ballG(0.55), '#3b6a27', 0, 0.42, 0, 0.35, sh], [ballG(0.42), '#4a7d30', 0.46, 0.34, 0.1, 0.35, sh], [ballG(0.44), '#335d22', -0.45, 0.33, 0.06, 0.35, sh], ...Array.from({ length: 16 }, (_, i) => [new T3.SphereGeometry(0.045, 7, 5), i % 3 ? '#f4b8cf' : '#ffffff', 0.55 * cos(i * 2.4) * (0.5 + 0.5 * rnd()), 0.55 + 0.35 * rnd(), 0.35 + 0.22 * sin(i * 2.4)])]);
      for (let i = 0; i < 9; i++) { const b = lay(S, bush, leaf, -8.5 + i * 2.05 + 0.5 * rnd(), 4.55 + 0.25 * rnd(), GND, [PI / 2, 0, 0]); b.scale.setScalar(0.75 + 0.5 * rnd()); }
      // the stake, the nozzle and the hose
      const green = mat(S, '#1f7a3f', 0, 0.42), brass = S.brass; cyl(S, 0.022, NOZ[2] - GND, S.steel, NOZ[0] - 0.3, 0, (NOZ[2] + GND) / 2 - 0.13, UPZ);
      const gun = new T3.Group(); gun.position.set(...NOZ); gun.rotation.y = -AL; S.G.add(gun); S.G = gun; const pr = [[0.018, 0], [0.034, 0], [0.038, -0.03], [0.036, -0.1], [0.05, -0.12], [0.05, -0.2], [0.042, -0.22], [0.042, -0.3], [0.056, -0.31], [0.056, -0.38], [0.036, -0.39]].map(a => new T3.Vector2(...a)); const lt = lay(S, new T3.LatheGeometry(pr, 40), brass, 0, 0, 0, [0, 0, -PI / 2]); lt.material.side = 2; for (let i = 0; i < 14; i++) cyl(S, 0.006, 0.07, brass, -0.345, 0.056 * cos(i * TAU / 14), 0.056 * sin(i * TAU / 14), AX); cyl(S, 0.018, 0.02, S.black, -0.012, 0, 0, AX); cyl(S, 0.048, 0.05, S.black, -0.26, 0, 0, AX);
      // the unbroken water just after the nozzle
      const jm = new T3.MeshBasicMaterial({ color: '#eaf7ff', transparent: true, depthWrite: false, side: 2 }); jm.onBeforeCompile = f => { f.vertexShader = f.vertexShader.replace('#include <common>', '#include <common>\nvarying float vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position.y + 0.5;'); f.fragmentShader = f.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vL;').replace('#include <opaque_fragment>', 'diffuseColor.a = 0.5 * (1.0 - vL) * (1.0 - vL);\n#include <opaque_fragment>'); }; const jl = 0.7; const jet = lay(S, new T3.CylinderGeometry(0.018 + jl * Math.tan(CONE) * 0.9, 0.016, 1, 28, 6, true), jm, jl / 2, 0, 0, [0, 0, -PI / 2]); jet.scale.y = jl; jet.castShadow = jet.receiveShadow = false; jet.renderOrder = 6; S.G = hold;
      const b0 = [NOZ[0] - 0.38 * cos(AL), 0, NOZ[2] - 0.38 * sin(AL)], f = GND + 0.045, path = [b0, [b0[0] - 0.22, 0, b0[2] - 0.14], [b0[0] - 0.42, 0.02, b0[2] - 0.45], [b0[0] - 0.4, 0.05, f + 0.12], [-2.9, 0.35, f], [-2.2, 1.1, f], [-2.6, 1.9, f], [-3.6, 2, f], [-4.1, 1.3, f], [-3.6, 0.75, f + 0.03], [-2.75, 1.2, f + 0.05], [-2.8, 2.3, f], [-3.9, 3.2, f], [-4.6, 4.3, f], [-4.7, 4.95, f + 0.2], [-4.7, 5.0, GND + 0.75]];
      lay(S, new T3.TubeGeometry(new T3.CatmullRomCurve3(path.map(a => new T3.Vector3(...a)), false, 'centripetal'), 320, 0.036, 12), green); cyl(S, 0.035, 0.24, brass, -4.7, 5.03, GND + 0.88, UPZ); cyl(S, 0.03, 0.2, brass, -4.7, 5.1, GND + 0.95); box(S, 0.2, 0.03, 0.05, mat(S, '#c22d24', 0, 0.4), -4.7, 5.0, GND + 1.05);
      // drops and splashes: each drop is stretched along its path by the distance it covers in 1/100 s, as the eye sees it
      const wm = mat(S, '#ffffff', 0, 0.08, { transparent: true, opacity: 0.85, emissive: '#cfe9ff', emissiveIntensity: 0.4 }); wm.envMapIntensity = 1.6; S.drops = new T3.InstancedMesh(new T3.SphereGeometry(1, 8, 6), wm, ND + NS); S.drops.frustumCulled = false; S.drops.setColorAt(0, c); S.drops.renderOrder = 4; S.G.add(S.drops);
    };

    const show3 = () => {
      const { T3 } = S;
      if (!metal()) {
        const zero = hose() ? QH * 0.01 : 0.02, { fl } = info, s = p.s, D = WATER[p.f]; S.posts.forEach((g, i) => { g.visible = hose(); g.position.y = (i ? 1 : -1) * (s / 2 + 0.09); }); S.hoop.rotation.y = -p.th * PI / 180; S.film.scale.set(s, s, 1); S.film.material.color.set(abs(fl) < zero ? '#ffffff' : fl > 0 ? '#2fcf7f' : '#ff4a4a'); S.film.material.opacity = abs(fl) < zero ? 0.2 : hose() ? 0.32 : 0.45; S.bars.forEach((k, i) => { const g = i < 2 ? -1 : 1; k.scale.set(1, s + 0.07, 1); k.position.set(0, i % 2 ? g * s / 2 : 0, i % 2 ? 0 : g * s / 2); }); const t = tip(); S.dw.set([0, 0, 0], t);
        const L = []; if (hose()) { for (const [c, m] of [[0, 1], [0.75, 4]]) for (let j = 0; j < m; j++) { const v = aimed(cos(CONE * c), TAU * j / m + 0.8); for (const t of [0.2, 0.45, 0.66]) { const q = flyTo(v, t), w = [v[0], v[1], v[2] - GR * t]; if (q[2] > GND + 0.3 && (c || t > 0.2)) L.push([q.map((a, i) => a - w[i] * 0.035), w.map(a => a * 0.07)]); } } } else for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) { const q = [-2.5 + i, -1.2 + 1.2 * j, -1.1 + 1.1 * k], v = D.F(...q), m = hypot(...v); if (m > 1e-6) { const l = 0.5 * min(1, 2 / m); L.push([q.map((c, a) => c - v[a] * l / 2), v.map(c => c * l)]); } } S.vw.set(L);
      } else {
        const a = p.wy / 2, b = p.hz / 2, now = `${p.n}|${dir}`; if (built !== now) { built = now; wire(S); } [...S.ends, ...S.shell].forEach(k => k.scale.set(1, p.wy, p.hz)); S.caps.forEach(k => k.scale.set(1, p.wy + 0.2, p.hz + 0.2)); S.long.forEach((k, i) => k.position.set(0, Y0 + (i & 1 ? a : -a), Z0 + (i & 2 ? b : -b))); S.blocks.forEach(k => { const h = Z0 - b; k.scale.set(1, 1, h); k.position.z = h / 2; });
        S.area.position.x = p.x; S.area.scale.set(1, a, b); S.rim.forEach((k, i) => { const g = i % 2 ? 1 : -1; k.position.set(p.x, Y0 + (i < 2 ? 0 : g * a), Z0 + (i < 2 ? g * b : 0)); k.scale.set(1, (i < 2 ? p.wy : p.hz) + 0.07, 1); }); const c = S.area.geometry.attributes.color; S.own.forEach((i, v) => c.setXYZW(v, ...(i === p.m - 1 ? [1, 0.62, 0, 1] : i < p.m ? [0.10, 0.66, 0.34, 0.72] : [1, 1, 1, 0.42]))); c.needsUpdate = true;
        const q = mid(PATCH[p.m - 1]); S.da.set([p.x, Y0 + q[0] * a, Z0 + q[1] * b], [2.2, 0, 0]); S.cur.set([-1.6 + dir * info.I * 3, Y0 - a - 0.8, Z0 - b * 0.7], [-dir * info.I * 6, 0, 0]);
        const L = [], l = info.show * 0.8; for (const x of [-4.2, -1.9, 2.9]) for (let i = 0; i < 4; i++) { const y = (i & 1 ? 0.55 : -0.55) * a, z = (i & 2 ? 0.55 : -0.55) * b; if (abs(x - p.x) < 0.5) continue; L.push([[x - l / 2, Y0 + y, Z0 + z], [l, 0, 0]]); } S.va.set(L);
        const M = new T3.Matrix4(); S.ionAt.forEach(([x, y, z], i) => { const f = abs(y) < a - 0.18 && abs(z) < b - 0.18 ? 1 : 0; S.ion.setMatrixAt(i, M.makeScale(f, f, f).setPosition(x, Y0 + y, Z0 + z)); }); S.ion.instanceMatrix.needsUpdate = true;
        S.blade.rotation.x = on ? 0 : 0.85;
      }
      put();
    };
    const c0 = [0.05, 0.22, 1], c1 = [1, 0.95, 0.75], w0 = [0.9, 0.97, 1], w1 = [1, 0.62, 0.02];
    const put = () => {
      if (hose()) {
        const { T3 } = S, M = put.M || (put.M = new T3.Matrix4()), C = put.C || (put.C = new T3.Color()), Q = put.Q || (put.Q = new T3.Quaternion()), a = put.a || (put.a = new T3.Vector3()), b = put.b || (put.b = new T3.Vector3()), u = put.u || (put.u = new T3.Vector3(0, 1, 0)); let i = 0;
        for (const L of [H, X]) for (const d of L) { const m = hypot(...d.v), h = clamp(d.hit / 0.1, 0, 1), r = d.r; Q.setFromUnitVectors(u, a.set(d.v[0] / m, d.v[1] / m, d.v[2] / m)); S.drops.setMatrixAt(i, M.compose(a.set(...d.q), Q, b.set(r, r + m * 0.005, r))); C.setRGB(0.92 + 0.08 * h, 0.97 - 0.45 * h, 1 - 0.95 * h); S.drops.setColorAt(i++, C); }
        S.drops.count = i; S.drops.instanceMatrix.needsUpdate = true; if (S.drops.instanceColor) S.drops.instanceColor.needsUpdate = true; return;
      }
      const { T3 } = S, M = put.M || (put.M = new T3.Matrix4()), C = put.C || (put.C = new T3.Color()), k = metal() ? S.el : S.bead, L = metal() ? P : W, A = metal() ? c0 : w0, B = metal() ? c1 : w1; k.count = L.length;
      L.forEach((b, i) => { const h = clamp(b.hit / 0.35, 0, 1); k.setMatrixAt(i, metal() ? M.makeTranslation(b.q[0], Y0 + b.q[1] * (p.wy / 2 - BALL), Z0 + b.q[2] * (p.hz / 2 - BALL)) : M.makeTranslation(...b.q)); C.setRGB(A[0] + (B[0] - A[0]) * h, A[1] + (B[1] - A[1]) * h, A[2] + (B[2] - A[2]) * h); k.setColorAt(i, C); }); k.instanceMatrix.needsUpdate = true; if (k.instanceColor) k.instanceColor.needsUpdate = true;
    };

    /* ---------- motion ---------- */
    const kick = b => { const u = 2 * random() - 1, t = TAU * random(), s = sqrt(1 - u * u); b.u = [ZIG * u, ZIG * s * cos(t), ZIG * s * sin(t)]; return b; };
    const born = () => { const u = () => 2 * random() - 1; return kick({ q: [u() * LW, u(), u()], hit: 0 }); };
    const people = () => { const n = min(NMAX, round(DENS * p.wy * p.hz * 2 * LW)); while (P.length < n) P.push(born()); P.length = n; };
    let zig = true; const bead = () => ({ q: [-3 + 6 * random(), -1.75 + 3.5 * random(), -1.55 + 3.1 * random()], hit: 0 });
    // a new drop: a random direction inside the cone, every direction equally likely; t: how long it has been flying
    const drop1 = t => { const v = aimed(1 - (1 - cos(CONE)) * random(), TAU * random()), q = flyTo(v, t); v[2] -= GR * t; return { q, v, hit: 0, r: 0.006 + 0.008 * random() ** 2 }; };
    const spring = dt => {
      const { n, u } = info; clock += dt; owed += RATE * dt; while (owed >= 1) { owed--; if (H.length < ND) H.push(drop1(random() * dt)); }
      for (let i = H.length - 1; i >= 0; i--) {
        const d = H[i], q = d.q, a = q.slice(); q[0] += d.v[0] * dt; q[1] += d.v[1] * dt; q[2] += d.v[2] * dt - GR * dt * dt / 2; d.v[2] -= GR * dt; d.hit -= dt;
        const d1 = a[0] * n[0] + a[2] * n[2], d2 = q[0] * n[0] + q[2] * n[2]; if ((d1 < 0) !== (d2 < 0)) { const t = d1 / (d1 - d2), m = a.map((c, k) => c + (q[k] - c) * t); if (abs(m[0] * u[0] + m[2] * u[2]) <= p.s / 2 && abs(m[1]) <= p.s / 2) { d.hit = 0.2; litres += (d1 < 0 ? 1 : -1) * QH / RATE; } }
        if (q[2] < GND) { if (X.length < NS - 2) for (let k = 0; k < 2; k++) { const f = TAU * random(), w = 0.3 + 0.7 * random(); X.push({ q: [q[0], q[1], GND + 0.01], v: [0.5 + w * cos(f), w * sin(f), 0.7 + 1.3 * random()], hit: 0, r: 0.004 + 0.004 * random() }); } H[i] = H[H.length - 1]; H.pop(); }
      }
      for (let i = X.length - 1; i >= 0; i--) { const d = X[i]; d.q[0] += d.v[0] * dt; d.q[1] += d.v[1] * dt; d.q[2] += d.v[2] * dt - GR * dt * dt / 2; d.v[2] -= GR * dt; if (d.q[2] < GND) { X[i] = X[X.length - 1]; X.pop(); } }
      if (dt && clock - told > 0.25) { told = clock; tell(); }
    };
    const step = dt => {
      if (metal()) {
        const v = info.show, R = [0, p.wy / 2 - BALL, p.hz / 2 - BALL]; clock += dt;
        for (const b of P) {
          const q = b.q, x = q[0]; if (zig) { if (random() < dt / TFREE) kick(b); for (const k of [1, 2]) { q[k] += b.u[k] * dt / R[k]; if (abs(q[k]) > 1) { q[k] = Math.sign(q[k]) * 2 - q[k]; if (b.u[k] * q[k] > 0) b.u[k] = -b.u[k]; } } }
          q[0] += (v + (zig ? b.u[0] : 0)) * dt; if (x < p.x && q[0] >= p.x) { net++; b.hit = 0.6; } else if (x >= p.x && q[0] < p.x) { net--; b.hit = 0.6; } b.hit -= dt;
          if (q[0] > LW) q[0] -= 2 * LW; else if (q[0] < -LW) q[0] += 2 * LW;
        }
        if (dt && clock - told > 0.25) { told = clock; tell(); }
      } else if (hose()) spring(dt); else {
        const D = WATER[p.f], { n, u } = info;
        W.forEach(b => { const a = b.q.slice(); D.go(b.q, dt); const q = b.q, d1 = a[0] * n[0] + a[2] * n[2], d2 = q[0] * n[0] + q[2] * n[2]; if (d1 * d2 <= 0 && d1 !== d2) { const t = d1 / (d1 - d2), m = a.map((c, k) => c + (q[k] - c) * t); if (abs(m[0] * u[0] + m[2] * u[2]) <= p.s / 2 && abs(m[1]) <= p.s / 2) b.hit = 0.8; } b.hit -= dt; if (q[0] > 3) { q[0] -= 6; b.hit = 0; } });
      }
      S.ready(put); S.dirty();
    };
    const TEXT = {
      metal: 'The battery pushes free electrons through a copper bar. The white rectangle is a surface across the bar: its total area A = width × height is perpendicular to the flow, and it is divided into 100 small rectangles da = dy dz. Each element has a vector da (gold) perpendicular to it, along the flow, so v · da = v da. Move the last slider to add the elements one by one: when all 100 are green, the sum is the surface integral ∫ v · da = v A. Multiply it by n, the number of free electrons per m³ (8.49 × 10²⁸ for copper), to get the electrons crossing A every second. Drag on the rectangle to choose an element, drag its edge to move the surface, and drag the picture to turn it.',
      hose: 'A garden hose sprays water into the air. The drops leave the nozzle at 8 m/s, spread out in a cone and fall under gravity, so v is different at every point of the frame, and the flux really has to be added up patch by patch: ∫ v · da is the volume of water passing through the frame per second. (Here v is the average over drops and air, so that it counts only the water.) A large frame held face-on (θ = 0°) catches the whole spray, and then a larger frame does not catch more. A small frame, or a tilted one, lets part of the spray miss it. Turned round (θ > 90°), the flux counts as negative. Drag the tip of da to tilt the frame; drag the picture to turn it.',
      water: 'Water flows with velocity v (arrows and beads). A square wire frame sits in the stream. The vector da (gold) is perpendicular to the frame, and its length is the area. The flux ∫ v · da is the volume of water passing through the frame per second. Tilt the frame: face-on (θ = 0°) the flux is largest; edge-on (θ = 90°) the water slides past and the flux is zero; turned round (θ > 90°) it counts as negative. Drag the tip of da to tilt the frame; drag the picture to turn it.' };
    const words = say || (() => { const q = document.createElement('p'); q.className = 'meta'; el.append(q); return q; })();
    const draw = () => {
      const m = metal(); if (key !== p.f) { key = p.f; ['n', 'wy', 'hz', 'x', 'm'].forEach(k => { row(k).style.display = m ? '' : 'none'; }); ['th', 's'].forEach(k => { row(k).style.display = m ? 'none' : ''; }); ctr.style.setProperty('--cols', m ? 3 : 2); words.textContent = TEXT[scene()]; S.gl.style.background = BACK[scene()]; chips(m); const sc = scene(); if (was0 !== sc) { was0 = sc; const v = view[sc]; Object.assign(o, v); S.home({ yaw: v.yaw, pitch: v.pitch, z: 1 }); } if (sc === 'water') W = Array.from({ length: NB }, bead); if (sc === 'hose') { X = []; owed = 0; H = []; const T = 1.25; for (let i = 0; i < RATE * T; i++) { const d = drop1(T * random()); if (d.q[2] > GND) H.push(d); } } }
      compute(); if (m) people(); if (m || hose()) { const s = m ? [p.n, p.wy, p.hz, p.x, on, dir].join() : [p.th, p.s].join('h'); if (s !== sig) { sig = s; net = litres = 0; clock = told = 0; } } tell(); S.legend(); S.ready(show3); S.dirty();
    };
    const extra = [], chips = m => extra.forEach(b => { b.style.display = m ? '' : 'none'; });
    const chip = (...a) => { S.chip(...a); extra.push(el.querySelector('.fs-bar').lastElementChild); }, S0 = f => v => { f(v); draw(); };
    // these change the physics, so they must work before the 3D picture is ready as well
    chip('sw', 'Switch closed', '#2fcf7f', true, S0(v => { on = v; })); chip('rev', 'Turn the battery round', '#ff5a36', false, S0(v => { dir = v ? -1 : 1; })); chip('zig', 'Zigzag of the electrons', '#2f7bff', true, v => { zig = v; }); chip('ion', 'Copper ions', '#f0a273', false, v => { S.ion.visible = v; });
    S.chip('vel', 'Velocity arrows', '#7c4dff', true, v => { S.va.show(v); S.vw.show(v); }); S.tools(); ui.onChange(draw); draw(); loop(el, step); el.fs = { S, p, step, get info() { return info; }, get P() { return P; }, get W() { return W; }, get net() { return net; }, get H() { return H; }, get litres() { return litres; }, get clock() { return clock; }, PATCH, WATER, SPEED, LW, set zig(v) { zig = v; } };
  };
  window.EXTRA_SIMS.fluxframe = window.mountFluxFrame;
}
