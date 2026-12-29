// Nanoscience Module 1, Unit 2: a silicon nanoparticle in a FESEM and in a HRTEM, and the carriers trapped in it
// (Chattopadhyay & Banerjee Fig. 5.23 and section 7.3, 7.4). Left: 3D scene (three.js). Right: the picture that the microscope gives (canvas).
{
  const { C, f2 } = window.SimKit, { txt, ln, DASH } = window.Sims9Kit, { SB, RO, setup, DIM, INK } = window.NanoKit;
  const A0 = 0.5431, MSTAR = 0.26, IW = 360, IH = 264, SCAN = 11, EXPO = 5;      // Si cell (nm), electron mass in m₀, picture size, seconds
  const VIEWS = { sem: 'FESEM, Fig. 5.23(a)', tem: 'HRTEM, Fig. 5.23(b)', box: 'Inside the particle' };
  const DIRS = { one: 'One set of planes along the beam', d110: 'Along [110]', d111: 'Along [111]', d100: 'Along [100]', off: 'No planes along the beam' };
  const STATES = { s1: ['1s', Math.PI, 0], p1: ['1p', 4.4934, 1], d1: ['1d', 5.7635, 2], s2: ['2s', 2 * Math.PI, 0] };
  const hash = (i, j) => { let h = Math.imul(Math.floor(i * 16) + 7919, 374761393) ^ Math.imul(Math.floor(j * 16) + 104729, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 15), 2246822519); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const GS = []; for (let h = -4; h <= 4; h++) for (let k = -4; k <= 4; k++) for (let l = -4; l <= 4; l++) { const t = [h, k, l].map(Math.abs).sort().join(''), w = { '111': 1, '022': 0.55, '113': 0.35, '004': 0.2 }[t]; if (w && (h > 0 || (h === 0 && (k > 0 || (k === 0 && l > 0))))) GS.push({ g: [h, k, l], w, name: { '111': '{111}', '022': '{220}', '113': '{311}', '004': '{400}' }[t] }); }
  // film made of grains, with the particle on it; heights in nm
  const CELL = 120, grain = (i, j) => [(i + 0.15 + 0.7 * hash(i, j)) * CELL, (j + 0.15 + 0.7 * hash(j + 40, i + 7)) * CELL, hash(i + 3, j + 9), hash(i + 21, j - 5) - 0.5, hash(i - 11, j + 31) - 0.5];
  const film = (x, y, tone) => { const X = x + 70, Y = y + 95, ci = Math.floor(X / CELL), cj = Math.floor(Y / CELL); let a = 1e9, b = 1e9, q = null; for (let i = ci - 2; i <= ci + 2; i++) for (let j = cj - 2; j <= cj + 2; j++) { const p = grain(i, j), d = Math.hypot(X - p[0], Y - p[1]); if (d < a) { b = a; a = d; q = p; } else if (d < b) b = d; } const e = Math.min(1, (b - a) / 62), w = Math.sin(e * Math.PI / 2); if (tone) return q[2]; return 30 * w + w * (q[2] * 24 + ((X - q[0]) * q[3] + (Y - q[1]) * q[4]) * 0.4); };
  let uid = 0;

  window.mountNanoMicro = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: one silicon nanoparticle, two electron microscopes',
      'Choose a microscope. The left side shows how the electrons meet the particle and the right side shows the picture that comes out. Drag the 3D view to turn it. In the HRTEM, tilt the crystal and see the stripes come and go. The pictures are calculated from a simple model.',
      [{ type: 'select', key: 'm', label: 'View', value: preset.m || 'sem', options: Object.entries(VIEWS) },
       { type: 'select', key: 'dir', label: 'Crystal direction', value: preset.dir || 'one', options: Object.entries(DIRS) },
       { type: 'select', key: 'st', label: 'State of the electron', value: preset.st || 's1', options: Object.entries(STATES).map(([k, s]) => [k, s[0]]) },
       { key: 'D', label: 'Diameter D (nm)', min: 3, max: 20, step: 0.5, value: 15 },
       { key: 'z', label: 'Zoom (%)', min: 0, max: 100, step: 1, value: preset.z || 0 },
       { key: 'ta', label: 'Tilt forwards (°)', min: -20, max: 20, step: 0.5, value: 0 },
       { key: 'tb', label: 'Tilt sideways (°)', min: -20, max: 20, step: 0.5, value: 0 }], 4, 0, 0);
    el.classList.add('uv', 'stm', 'nmic');
    const drops = el.querySelector('.dp-drops'), lab = {}; el.querySelectorAll('[data-k]').forEach(n => { lab[n.dataset.k] = n.closest('label'); }); ['m', 'dir', 'st'].forEach(k => lab[k] && drops && drops.append(lab[k]));
    const mk = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; }, pair = mk('div', 'stm-pair'), box = mk('div', 'stm-3d'), gl = mk('canvas'), cv = mk('canvas', 'still'), bar = mk('div', 'stm-bar'), btn = mk('button', 'btn');
    btn.type = 'button'; ui.svg.before(pair); box.append(ui.svg); pair.append(box, cv); bar.append(btn); pair.after(bar); ui.svg.setAttribute('viewBox', '0 0 600 440'); ui.svg.style.aspectRatio = '600 / 440';
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Picture given by the microscope');
    const small = mk('canvas'); small.width = IW; small.height = IH; const sg = small.getContext('2d'), si = sg.createImageData(IW, IH), raw = new Float32Array(IW * IH), hgt = new Float32Array(IW * IH);
    let prog = 1, rawKey = '', S3 = null, on = false, last = 0, phase = 0, frame = 0;

    const field = p => p.m === 'sem' ? 900 * Math.pow(60 / 900, p.z / 100) : 27 * Math.pow(4.5 / 27, p.z / 100);
    // crystal directions: rows of a rotation matrix, crystal → scene (x right, y along the beam, z towards the viewer)
    const norm = a => { const n = Math.hypot(...a); return a.map(v => v / n); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const AX = (() => { const g = norm([1, 1, 1]), u = norm([1, -1, 0]), v = cross(g, u), w = 13 * Math.PI / 180; return { one: [u.map((c, i) => c * Math.cos(w) + v[i] * Math.sin(w)), [1, 1, 1]], d110: [[1, -1, 0], [1, 1, 1]], d111: [[1, 1, 1], [1, -1, 0]], d100: [[0, 1, 0], [1, 0, 1]], off: [[-0.069, 0.906, 0.418], [1, 0, 0]] }; })();
    const orient = p => { const [b, s] = AX[p.dir], y = norm(b), t = norm(s.map((c, i) => c - dot(s, y) * y[i])), z0 = cross(t, y), r = 0.5, x = t.map((c, i) => c * Math.cos(r) + z0[i] * Math.sin(r)), z = cross(x, y); const a = p.ta * Math.PI / 180, c = p.tb * Math.PI / 180, y1 = y.map((q, i) => q * Math.cos(a) - z[i] * Math.sin(a)), z1 = y.map((q, i) => q * Math.sin(a) + z[i] * Math.cos(a)), x2 = x.map((q, i) => q * Math.cos(c) - y1[i] * Math.sin(c)), y2 = x.map((q, i) => q * Math.sin(c) + y1[i] * Math.cos(c)); return [x2, y2, z1]; };
    // planes that are nearly parallel to the beam; thinner particles forgive more tilt
    const planes = p => { const R = orient(p), te = Math.max(1.2, 0.25 * p.D); return GS.map(q => { const G = R.map(r => dot(r, q.g) / A0), w = q.w * Math.exp(-Math.PI * (G[1] * te) ** 2); return { ...q, G, a: w, d: 1 / Math.hypot(...G) }; }).filter(q => q.a > 0.04).sort((a, b) => b.a - a.a); };

    const picture = p => {
      const F = field(p), key = [p.m, p.D, p.z, p.m === 'tem' ? [p.dir, p.ta, p.tb] : ''].join(); if (key === rawKey) return; rawKey = key; const px = F / IW, R = p.D / 2;
      if (p.m === 'sem') {
        const h0 = film(0, 0) + 0.75 * R; for (let j = 0, n = 0; j < IH; j++) for (let i = 0; i < IW; i++, n++) { const x = (i - IW / 2) * px, y = (j - IH / 2) * px, r2 = x * x + y * y; let h = film(x, y); if (r2 < R * R) h = Math.max(h, h0 + Math.sqrt(R * R - r2)); hgt[n] = h; }
        for (let j = 0, n = 0; j < IH; j++) for (let i = 0; i < IW; i++, n++) { const l = i ? n - 1 : n, r = i < IW - 1 ? n + 1 : n, u = j ? n - IW : n, d = j < IH - 1 ? n + IW : n, gx = (hgt[r] - hgt[l]) / ((r - l) * px), gy = (hgt[d] - hgt[u]) / ((d - u) / IW * px), t = Math.sqrt(1 + gx * gx + gy * gy), x = (i - IW / 2) * px, y = (j - IH / 2) * px, onP = x * x + y * y < R * R * 1.02; raw[n] = 40 + 30 * film(x, y, 1) + 40 * Math.min(onP ? 3 : 1.4, t - 1) - 44 * Math.max(-1, Math.min(1, gx / t)) - 16 * gy / t + hgt[n] * 0.75 + (onP ? 50 : 0); }
        const b = Math.max(1, Math.round(0.6 / px)); if (b >= 1) { const t = raw.slice(); for (let j = 0, n = 0; j < IH; j++) for (let i = 0; i < IW; i++, n++) { let s = 0, c = 0; for (let v = -b; v <= b; v++) for (let u = -b; u <= b; u++) { const I = i + u, J = j + v; if (I >= 0 && J >= 0 && I < IW && J < IH) { s += t[J * IW + I]; c++; } } raw[n] = s / c; } }
      } else {
        const P = planes(p), g = 0.19 / px, sp = (i, j, s) => { const x = i / s, y = j / s, a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, U = u * u * (3 - 2 * u), W = v * v * (3 - 2 * v); return (hash(a, b) * (1 - U) + hash(a + 1, b) * U) * (1 - W) + (hash(a, b + 1) * (1 - U) + hash(a + 1, b + 1) * U) * W - 0.5; };
        for (let j = 0, n = 0; j < IH; j++) for (let i = 0; i < IW; i++, n++) { const x = (i - IW / 2) * px, y = (j - IH / 2) * px, r = Math.hypot(x, y), t = r < R ? Math.sqrt(1 - r * r / (R * R)) : 0; let v = 158 + 62 * sp(i, j, Math.max(1, g)) + 40 * sp(i + 500, j, Math.max(1, 2.1 * g)) ; if (t) { let s = 0; for (const q of P) s += q.a * Math.cos(2 * Math.PI * (q.G[0] * x + q.G[2] * y)); v += -66 * Math.min(1, t * 1.5) + 34 * Math.min(1, 1.8 * t) * s; } raw[n] = v; }
      }
    };
    const eV = p => 376 / (MSTAR * p.D * p.D);                                    // h²/8mD² in meV
    const nice = F => { const t = F / 5, e = Math.pow(10, Math.floor(Math.log10(t))), m = t / e; return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e; };
    const drawRight = p => {
      const w = cv.clientWidth || 560, r = Math.min(2, window.devicePixelRatio || 1), h = Math.round(w * 440 / 600); if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      const g = cv.getContext('2d'), k = cv.width / 600, fs = 13 * Math.max(1, Math.min(1.6, 520 / w)); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, 600, 440); const T = (t, x, y, c = INK, a = 'left', s = fs, f = 400) => { g.font = `${f} ${s}px Sora, sans-serif`; g.fillStyle = c; g.textAlign = a; g.fillText(t, x, y); };
      if (p.m === 'box') return levels(p, g, T, fs);
      picture(p); const F = field(p), row = Math.floor(prog * IH), D = si.data; frame++;
      for (let j = 0, n = 0; j < IH; j++) for (let i = 0; i < IW; i++, n++) { let v; if (p.m === 'sem') v = j < row || prog >= 1 ? raw[n] + 13 * (hash(i, j + 0.5) - 0.5) : 8; else v = prog >= 1 ? raw[n] : 25 + (raw[n] - 25) * Math.sqrt(prog) + 190 * (1 - Math.sqrt(prog)) * (hash(i + frame * 3, j) - 0.5) * Math.min(1, prog * 12); const m = n * 4; D[m] = D[m + 1] = D[m + 2] = v; D[m + 3] = 255; }
      sg.putImageData(si, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(small, 0, 0, 600, 440);
      const L = nice(F), LW = L / F * 600; g.fillStyle = 'rgba(2,6,23,.8)'; g.fillRect(0, 402, 600, 38); g.fillStyle = '#fff'; g.fillRect(16, 418, LW, 5); T(`${L >= 1 ? L : f2(L, 1)} nm`, 26 + LW, 427, '#fff', 'left', fs, 600); T(p.m === 'sem' ? 'FESEM, surface electrons, 3 kV' : 'HRTEM, 200 kV', 586, 427, '#cbd5e1', 'right', fs);
      if (p.m === 'sem' && prog > 0.55) { const R = p.D / 2 / F * 600, x = 300 - R * 0.75, y = 220 + R * 0.75; g.strokeStyle = C.gold; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x - 44, y + 44); g.lineTo(x - 6, y + 6); g.moveTo(x - 20, y + 8); g.lineTo(x - 6, y + 6); g.lineTo(x - 8, y + 20); g.stroke(); T('Si nanoparticle', x - 50, y + 60, C.gold, 'center', fs, 600); }
      if (p.m === 'tem' && prog >= 1) {
        const tag = t => { g.font = `600 ${fs}px Sora, sans-serif`; g.fillStyle = 'rgba(2,6,23,.8)'; g.fillRect(8, 10, g.measureText(t).width + 16, fs + 12); T(t, 16, 14 + fs, C.gold, 'left', fs, 600); }, P = planes(p), q = P[0], cx = 534, cy = 66, sc = 9.4; g.fillStyle = 'rgba(2,6,23,.86)'; g.beginPath(); g.arc(cx, cy, 54, 0, 7); g.fill(); g.strokeStyle = 'rgba(232,236,255,.5)'; g.lineWidth = 1; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 4, 0, 7); g.fill(); for (const u of P) for (const s of [1, -1]) { g.globalAlpha = Math.min(1, 0.25 + u.a); g.beginPath(); g.arc(cx + s * u.G[0] * sc, cy + s * u.G[2] * sc, 1.4 + 2.2 * Math.sqrt(u.a), 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = 'rgba(2,6,23,.8)'; g.fillRect(592 - fs * 8.7, 124, fs * 8.7, fs + 8); T('Diffraction spots', 586, 126 + fs, '#fff', 'right', fs * 0.9);
        if (q && q.a > 0.1) { const n = Math.hypot(q.G[0], q.G[2]), nx = q.G[0] / n, ny = q.G[2] / n, s = q.d / F * 600, X = 300, Y = 220, b = Math.min(46, p.D / F * 200); g.strokeStyle = C.gold; g.lineWidth = Math.max(1, Math.min(2.4, s / 5)); for (const e of [-0.5, 0.5]) { g.beginPath(); g.moveTo(X + nx * s * e - ny * b, Y + ny * s * e + nx * b); g.lineTo(X + nx * s * e + ny * b, Y + ny * s * e - nx * b); g.stroke(); } tag(`${q.name} planes, ${f2(q.d, 3)} nm apart`); } else tag('No planes along the beam: no stripes');
      }
    };
    const levels = (p, g, T, fs) => {
      const E = eV(p), top = 17.5 * E, Y = e => 372 - e / top * 316, bar = (x, e, c, t, on) => { g.strokeStyle = c; g.lineWidth = on ? 4 : 2; g.beginPath(); g.moveTo(x, Y(e)); g.lineTo(x + 112, Y(e)); g.stroke(); T(t, x + 118, Y(e) + 4, on ? C.gold : INK, 'left', fs * 0.92); }, F = v => f2(v, v < 10 ? 1 : 0) + ' meV';
      T('Energy levels of an electron in the particle', 300, 26, INK, 'center', fs, 600); g.strokeStyle = 'rgba(232,236,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(40, 372); g.lineTo(560, 372); g.stroke();
      [[3, '(1,1,1)'], [6, '(2,1,1)'], [9, '(2,2,1)'], [12, '(2,2,2)'], [14, '(3,2,1)']].forEach(([n, t]) => bar(48, n * E, C.sky, `${t} ${F(n * E)}`, false));
      Object.entries(STATES).forEach(([k, [t, x]]) => { const e = 4 * (x / Math.PI) ** 2 * E; bar(318, e, p.st === k ? C.gold : '#a78bfa', `${t} ${F(e)}`, p.st === k); });
      T('Cube of side D, Eq. 5.75', 150, 396, C.sky, 'center', fs); T('Sphere of diameter D', 420, 396, '#c4b5fd', 'center', fs); const kT = 25.9, y0 = Y(0), y1 = Math.max(50, Y(kT)); g.strokeStyle = '#fb7185'; g.lineWidth = 3; g.beginPath(); g.moveTo(580, y0); g.lineTo(580, y1); g.stroke(); T(`Red bar: thermal energy at 300 K, 26 meV${Y(kT) < 50 ? ' (runs off the top)' : ''}`, 300, 424, '#fda4af', 'center', fs * 0.92);
    };

    /* ---------- 3D scenes ---------- */
    const build = async () => {
      const T = await window.loadThree(); if (!el.isConnected) return; const v3 = (x, y, z) => new T.Vector3(x, y, z), Rr = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); Rr.toneMapping = T.ACESFilmicToneMapping; Rr.toneMappingExposure = 1.05;
      const sc = new T.Scene(), cam = new T.PerspectiveCamera(28, 600 / 440, 0.1, 100), G = new T.Group(); sc.add(G); const key = new T.DirectionalLight('#fff', 2.3); key.position.set(-4, 8, 6); sc.add(key, new T.HemisphereLight('#dbeafe', '#1e293b', 1.1));
      const room = new T.Scene(); room.add(new T.Mesh(new T.SphereGeometry(20, 16, 12), new T.MeshBasicMaterial({ color: '#56617f', side: T.BackSide }))); const lamp = new T.Mesh(new T.PlaneGeometry(10, 6), new T.MeshBasicMaterial({ color: new T.Color(4, 4, 4), side: T.DoubleSide })); lamp.position.set(-3, 9, 3); lamp.lookAt(0, 0, 0); room.add(lamp); const pm = new T.PMREMGenerator(Rr), env = pm.fromScene(room, 0.04).texture; pm.dispose(); sc.environment = env; sc.environmentIntensity = 0.7;
      const mat = (color, metalness = 0, roughness = 0.5, x = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...x }), beamM = new T.MeshBasicMaterial({ color: '#4ade80', transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, toneMapped: false }), steel = mat('#b8c2d0', 0.9, 0.3), dark = mat('#39445c', 0.7, 0.4);
      const add = (p, g, m, x = 0, y = 0, z = 0) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); p.add(k); return k; }, cyl = (a, b, h, n = 48, open = false) => new T.CylinderGeometry(a, b, h, n, 1, open);
      const M4 = new T.Matrix4(), QI = new T.Quaternion(), dotG = new T.SphereGeometry(1, 10, 8), cloud = (p, n, c) => { const k = new T.InstancedMesh(dotG, new T.MeshBasicMaterial({ color: c, toneMapped: false }), n); k.frustumCulled = false; p.add(k); return k; }, put = (k, i, x, y, z, r) => k.setMatrixAt(i, M4.compose(v3(x, y, z), QI, v3(r, r, r)));
      // FESEM: lens, beam, film with grains, detector
      const A = new T.Group(); G.add(A); const TW = 4.6, TH = TW * IH / IW, NX = 181, NY = 133, tg = new T.PlaneGeometry(TW, TH, NX - 1, NY - 1); tg.rotateX(-Math.PI / 2); tg.setAttribute('color', new T.BufferAttribute(new Float32Array(NX * NY * 3), 3));
      const terr = add(A, tg, mat('#ffffff', 0.15, 0.6, { vertexColors: true }), 0, -1.3, 0); add(A, new T.BoxGeometry(TW, 0.5, TH), dark, 0, -1.55, 0); const part = add(A, new T.SphereGeometry(1, 40, 28), mat('#f5b942', 0.25, 0.35));
      add(A, cyl(1.0, 0.42, 0.9, 56), steel, 0, 2.15, 0); add(A, cyl(1.0, 1.0, 0.5, 56), dark, 0, 2.85, 0); add(A, cyl(0.17, 0.17, 0.02, 32), mat('#020617'), 0, 1.695, 0); const cone = add(A, new T.CylinderGeometry(0.13, 0.012, 1, 24, 1, true), beamM), tip = add(A, dotG, new T.MeshBasicMaterial({ color: '#bbf7d0', toneMapped: false }));
      const DET = v3(2.55, 0.95, 0.1), det = new T.Group(); det.position.copy(DET); det.lookAt(0, -1.2, 0); A.add(det); add(det, cyl(0.42, 0.42, 0.9, 40), dark, 0, 0, -0.4).rotation.x = Math.PI / 2; add(det, cyl(0.38, 0.38, 0.03, 40), mat('#7dd3fc', 0.3, 0.3, { emissive: '#0c4a6e' }), 0, 0, 0.07).rotation.x = Math.PI / 2; add(det, new T.TorusGeometry(0.42, 0.04, 10, 40), steel, 0, 0, 0.08);
      const se = cloud(A, 26, '#fbbf24'), pe = cloud(A, 10, '#bbf7d0');
      // HRTEM: wide beam, crystal of atoms, objective lens, screen
      const B = new T.Group(); G.add(B); add(B, cyl(1.42, 1.42, 1.5, 56, true), beamM, 0, 2.25, 0); add(B, cyl(1.42, 1.42, 1.9, 56, true), beamM, 0, 0.55, 0); add(B, cyl(1.42, 0.5, 0.9, 56, true), beamM, 0, -1.1, 0); add(B, cyl(0.5, 1.5, 0.95, 56, true), beamM, 0, -2.02, 0);
      const ring = add(B, new T.TorusGeometry(1.62, 0.15, 18, 72), steel, 0, -0.62, 0); ring.rotation.x = Math.PI / 2; const scr = document.createElement('canvas'); scr.width = 360; scr.height = 264; const stx = new T.CanvasTexture(scr); stx.colorSpace = T.SRGBColorSpace; const plate = add(B, new T.PlaneGeometry(3.6, 2.64), new T.MeshBasicMaterial({ map: stx, toneMapped: false, side: T.DoubleSide }), 0, -2.5, 0); plate.rotation.x = -Math.PI / 2; add(B, new T.BoxGeometry(3.76, 0.1, 2.8), dark, 0, -2.57, 0);
      const te = cloud(B, 60, '#bbf7d0'), film2 = add(B, cyl(1.42, 1.42, 0.03, 56), mat('#94a3b8', 0, 0.8, { transparent: true, opacity: 0.18, depthWrite: false }), 0, 0.2, 0);
      const X = new T.Group(); G.add(X); let atoms = null, atomKey = '', ps = null, psKey = '';
      const crystal = (D, cut) => {
        const k = D + '|' + cut; if (k === atomKey) return; atomKey = k; if (atoms) { X.remove(atoms); atoms.geometry.dispose(); atoms.material.dispose(); atoms.dispose(); }
        const R = D / 2, n = Math.ceil(R / A0) + 1, L = [], B0 = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0], [.25, .25, .25], [.25, .75, .75], [.75, .25, .75], [.75, .75, .25]], sh = 0.3;
        for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) for (let l = -n; l < n; l++) for (const b of B0) { const x = (i + b[0]) * A0, y = (j + b[1]) * A0, z = (l + b[2]) * A0, r = Math.sqrt(x * x + y * y + z * z); if (r > R) continue; if (cut) { if (x > 0 && y > 0 && z > 0) continue; if (r < R - sh && !(x > -sh && y > -sh && z > -sh)) continue; } else if (r < R - 0.36) continue; L.push([x, y, z]); }
        atoms = new T.InstancedMesh(new T.SphereGeometry(1, D > 9 ? 7 : 12, D > 9 ? 5 : 8), mat('#ffffff', 0.25, 0.4), L.length); atoms.frustumCulled = false; const c1 = new T.Color('#f5b942'), c2 = new T.Color('#c97a1a'), c3 = new T.Color('#64748b'), c4 = new T.Color('#94a3b8'), a = Math.sqrt(3) / A0; L.forEach((q, i) => { put(atoms, i, ...q, 0.135); const face = cut && Math.hypot(...q) < R - sh; atoms.setColorAt(i, ((Math.round((q[0] + q[1] + q[2]) / Math.sqrt(3) * a) % 2) + 2) % 2 ? (face ? c4 : c1) : face ? c3 : c2); }); X.add(atoms);
      };
      // points spread as |ψ|² of the chosen state of a sphere
      const wave = (D, st) => { const k = D + st; if (k === psKey) return; psKey = k; if (!ps) ps = cloud(X, 1500, '#22e3ff'); const [, x, l] = STATES[st], R = D / 2, j = q => l === 0 ? Math.sin(q) / q : l === 1 ? Math.sin(q) / (q * q) - Math.cos(q) / q : (3 / (q * q) - 1) * Math.sin(q) / q - 3 * Math.cos(q) / (q * q), ang = c => l === 0 ? 1 : l === 1 ? c * c : ((3 * c * c - 1) / 2) ** 2; let m = 0; for (let i = 1; i < 200; i++) m = Math.max(m, (j(x * i / 200) * i / 200) ** 2); let n = 0, s = 1; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; while (n < 1500) { const u = rnd() * 0.998 + 0.001, c = 2 * rnd() - 1, f = 2 * Math.PI * rnd(); if (rnd() * m > (j(x * u) * u) ** 2 * ang(c)) continue; const q = Math.sqrt(1 - c * c) * u * R; put(ps, n++, q * Math.cos(f), c * u * R, q * Math.sin(f), D * 0.0065); } ps.instanceMatrix.needsUpdate = true; };
      const home = { sem: [0.42, -0.5], tem: [0.2, -0.5], box: [0.5, -0.72] }, rot = {}, zoom = { v: 1 }, reset = () => { for (const k in home) rot[k] = new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), home[k][0]).multiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), home[k][1])); zoom.v = 1; }; reset(); let mode = 'sem', terrKey = '', low = 0, vs = 1; const top = (H, s) => 0.02 + Math.max(0, (H - low) * Math.min(s * 1.4, vs));
      const proj = (g, x, y, z) => { const q = g.localToWorld(v3(x, y, z)).project(cam); return [(q.x + 1) * 300, (1 - q.y) * 220]; };
      S3 = {
        draw(p) {
          const w = gl.clientWidth; if (!w) return; mode = p.m; const h = Math.round(w * 440 / 600), q = Rr.getSize(new T.Vector2()); Rr.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); if (q.x !== w || q.y !== h) Rr.setSize(w, h, false);
          A.visible = p.m === 'sem'; B.visible = p.m === 'tem'; X.visible = p.m !== 'sem'; G.quaternion.copy(rot[p.m]); cam.position.set(0, 0, (p.m === 'tem' ? 14.2 : p.m === 'sem' ? 12.6 : 8.4) / zoom.v); G.position.set(0, p.m === 'sem' ? -0.55 : p.m === 'tem' ? -0.1 : 0, 0); const L = []; cam.updateMatrixWorld(); G.updateMatrixWorld(true);
          if (p.m === 'sem') {
            picture(p); const F = field(p), s = TW / F, R = p.D / 2, base = film(0, 0); if (terrKey !== rawKey) { terrKey = rawKey; low = 1e9; let hi = -1e9; for (let j = 0; j < IH; j += 3) for (let i = 0; i < IW; i += 3) { const H = film((i - IW / 2) * F / IW, (j - IH / 2) * F / IW); low = Math.min(low, H); hi = Math.max(hi, H); } vs = 0.75 / (hi - low + 1); const P = tg.attributes.position, c = tg.attributes.color; for (let j = 0, n = 0; j < NY; j++) for (let i = 0; i < NX; i++, n++) { const I = Math.min(IW - 1, Math.round(i / (NX - 1) * (IW - 1))), J = Math.min(IH - 1, Math.round(j / (NY - 1) * (IH - 1))), x = (I - IW / 2) * F / IW, y = (J - IH / 2) * F / IW, H = film(x, y), e = 0.1 + 0.0022 * H + 0.07 * film(x, y, 1); P.setY(n, top(H, s)); c.setXYZ(n, e * 0.8, e * 0.9, e * 1.15); } P.needsUpdate = c.needsUpdate = true; tg.computeVertexNormals(); }
            part.scale.setScalar(R * s); const y0 = -1.3 + top(base, s); part.position.set(0, y0 + 0.75 * R * s, 0);
            const L0 = prog * IH, row = Math.min(IH - 1, Math.floor(L0)), u = prog >= 1 ? 0.5 : on ? (performance.now() / 420) % 1 : 0.5, tx = (prog >= 1 ? 0 : u - 0.5) * TW, tz = prog >= 1 ? 0 : (row / IH - 0.5) * TH, x = tx / s, y = tz / s, r2 = x * x + y * y, ty = r2 < R * R ? y0 + (0.75 * R + Math.sqrt(R * R - r2)) * s : -1.3 + top(film(x, y), s);
            const a = v3(0, 1.7, 0), b = v3(tx, ty, tz), d = a.clone().sub(b); cone.position.copy(a).add(b).multiplyScalar(0.5); cone.scale.set(1, d.length(), 1); cone.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); tip.position.copy(b); tip.scale.setScalar(0.045);
            for (let i = 0; i < 26; i++) { const f = (i / 26 + phase) % 1, up = v3(Math.sin(i * 2.4) * 0.5, 0.7 + 0.3 * hash(i, 1), Math.cos(i * 2.4) * 0.5), q = b.clone().addScaledVector(up, f * 1.1 * (1 - f)); q.lerp(DET, f * f); put(se, i, q.x, q.y, q.z, 0.032); } se.instanceMatrix.needsUpdate = true; for (let i = 0; i < 10; i++) { const q = a.clone().lerp(b, (i / 10 + phase) % 1); put(pe, i, q.x, q.y, q.z, 0.024); } pe.instanceMatrix.needsUpdate = true;
            L.push(['Objective lens', proj(A, -1.0, 2.3, 0), -1], ['Beam of electrons', proj(A, -0.12, 0.7, 0), -1], ['Detector', proj(A, 2.6, 1.35, 0), 0], ['Surface electrons', proj(A, 1.5, -0.1, 0.1), 1], ['Film of grains', proj(A, -1.6, -1.75, 1.9), 2]); const pt = proj(A, 0, y0 + R * s, 0); L.push(['Si particle', pt, R * s < 0.12 ? 3 : 1]);
          } else {
            crystal(p.D, p.m === 'box'); const F = field(p), s = p.m === 'tem' ? 2 * 1.36 / F * 1.36 : 3.1 / p.D; X.scale.setScalar(p.m === 'tem' ? Math.min(s, 2.7 / p.D) : s); X.position.set(0, p.m === 'tem' ? 0.62 : 0, 0); X.updateMatrixWorld(true);
            if (p.m === 'tem') { const [x, y, z] = orient(p); X.quaternion.setFromRotationMatrix(M4.set(x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, 0, 0, 0, 1)); if (ps) ps.visible = false; film2.position.y = 0.62 - p.D / 2 * X.scale.x;
              const c = scr.getContext('2d'); c.drawImage(small, 0, 0); stx.needsUpdate = true;
              for (let i = 0; i < 60; i++) { const f = (hash(i, 3) + phase) % 1, y = 2.95 - f * 5.4, r = 1.36 * Math.sqrt(hash(i, 5)), a = i * 2.4, k = y > -0.65 ? 1 : y > -1.55 ? 1 - 0.65 * (-0.65 - y) / 0.9 : 0.35 + 0.72 * (-1.55 - y) / 0.95; put(te, i, r * k * Math.cos(a), y, r * k * Math.sin(a), 0.028); } te.instanceMatrix.needsUpdate = true;
              L.push(['Wide electron beam', proj(B, -1.42, 2.4, 0), -1], ['Si crystal', proj(B, 1.42, 0.7, 0), 1], ['Objective lens', proj(B, -1.75, -0.62, 0), -1], ['Screen or camera', proj(B, 1.88, -2.4, 0), 2]);
            } else { X.quaternion.identity(); wave(p.D, p.st); ps.visible = true; L.push(['Silicon atoms', proj(X, -p.D * 0.36, p.D * 0.36, 0), 0], ['Cloud of one electron', proj(X, p.D * 0.12, p.D * 0.05, p.D * 0.5), 2]); }
          }
          Rr.render(sc, cam); return L;
        },
        rotate(dx, dy) { rot[mode].premultiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), dx * 0.0095)).premultiply(new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), dy * 0.0095)).normalize(); },
        zoom(f) { zoom.v = Math.max(0.6, Math.min(3, zoom.v * f)); }, reset,
        dispose() { sc.traverse(k => { if (k.geometry) k.geometry.dispose(); }); env.dispose(); Rr.dispose(); Rr.forceContextLoss(); },
      };
      box.prepend(gl); box.classList.add('on'); gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', 'Three-dimensional view of the particle in the microscope');
      const button = (t, f, l) => { const b = mk('button', 'btn ghost'); b.type = 'button'; b.textContent = t; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', () => { f(); soon(); }); bar.append(b); }; button('+', () => S3.zoom(1.2), 'Move closer'); button('−', () => S3.zoom(1 / 1.2), 'Move away'); button('Reset view', () => S3.reset());
      const down = new Map(); gl.addEventListener('pointerdown', e => { down.set(e.pointerId, [e.clientX, e.clientY]); gl.setPointerCapture(e.pointerId); }); gl.addEventListener('pointermove', e => { const a = down.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (down.size === 2) { const c = [...down].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - c[0], a[1] - c[1]); if (d0 > 5) S3.zoom(Math.hypot(b[0] - c[0], b[1] - c[1]) / d0); } else { const k = 600 / (gl.clientWidth || 600); S3.rotate((b[0] - a[0]) * k, (b[1] - a[1]) * k); } down.set(e.pointerId, b); soon(); }); ['pointerup', 'pointercancel'].forEach(n => gl.addEventListener(n, e => down.delete(e.pointerId))); gl.addEventListener('dblclick', () => { S3.reset(); soon(); });
      paint();
    };
    const drawLeft = p => {
      let g = ''; if (S3) { const L = S3.draw(p) || [], fs = 12 * Math.max(1, Math.min(1.7, 520 / (box.clientWidth || 520))), used = []; for (const [t, [x0, y0], side] of L) { const b = t.length * fs * 0.6 + 12, h = fs + 8, far = side === 3, x = Math.max(4, Math.min(596 - b, side < 0 ? x0 - b - 8 : side === 1 ? x0 + 10 : far ? x0 + 34 : x0 - b / 2)), y = Math.max(4, Math.min(436 - h, side === 2 ? y0 + 6 : side === 0 ? y0 - h - 4 : far ? y0 + 26 : y0 - h / 2)); if (used.some(u => x < u[2] && x + b > u[0] && y < u[3] && y + h > u[1])) continue; used.push([x, y, x + b, y + h]); if (far) g += `<circle cx="${x0.toFixed(1)}" cy="${y0.toFixed(1)}" r="9" fill="none" stroke="${C.gold}" stroke-width="1.6"/>` + ln(x0 + 7, y0 + 7, x + 6, y + 4, C.gold, 1.3); g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="#0b1022" fill-opacity=".8"/>` + txt(x + b / 2, y + fs * 0.95 + 3, t, INK, fs.toFixed(1)); } }
      else g = `<circle cx="300" cy="200" r="90" fill="${C.gold}" fill-opacity=".8"/>` + txt(300, 330, no3d ? 'This browser cannot show the 3D view' : 'Loading the 3D view', DIM, 14);
      ui.svg.innerHTML = SB(g);
    };
    let no3d = false, due = false;
    const paint = () => {
      const p = ui.p, sem = p.m === 'sem', tem = p.m === 'tem'; const vis = { dir: tem, ta: tem, tb: tem, st: p.m === 'box', z: p.m !== 'box' }; for (const k in vis) if (lab[k]) lab[k].style.display = vis[k] ? '' : 'none'; btn.style.display = p.m === 'box' ? 'none' : ''; btn.textContent = on ? '❚❚ Pause' : sem ? '▶ Scan' : '▶ Switch the beam on';
      drawRight(p); drawLeft(p); const N = 8 / A0 ** 3 * Math.PI / 6 * p.D ** 3, at = N > 1e4 ? Math.round(N / 1000) + ' thousand' : String(Math.round(N / 10) * 10);
      if (sem) RO(ui, [['Electrons used', 'knocked out of the surface'], ['Picture made', 'point by point'], ['Width of the picture', f2(field(p), 0) + ' nm'], ['Particle', f2(p.D, 1) + ' nm across'], ['Shows', 'shape and size'], ['Atomic planes', 'not seen']]);
      else if (tem) { const P = planes(p), q = P[0]; RO(ui, [['Electrons used', 'gone through the crystal'], ['Picture made', 'all points at once'], ['Width of the picture', f2(field(p), 1) + ' nm'], ['Plane sets seen', String(P.filter(u => u.a > 0.1).length)], ['Strongest set', q && q.a > 0.1 ? `${q.name}, ${f2(q.d, 3)} nm` : 'none'], ['{111} planes across D', String(Math.round(p.D / 0.3136))]]); }
      else { const E = eV(p); RO(ui, [['Diameter D', f2(p.D, 1) + ' nm'], ['Atoms inside', 'about ' + at], ['E₀ = h²/8mD²', f2(E, 1) + ' meV'], ['Lowest level, cube', f2(3 * E, 1) + ' meV'], ['Next step, cube', f2(3 * E, 1) + ' meV'], ['Step ÷ thermal energy', f2(3 * E / 25.9, 2)]]); }
    };
    const soon = () => { if (due || on) return; due = true; requestAnimationFrame(() => { due = false; if (!on) paint(); }); };
    const tick = t => { if (!on || !el.isConnected) return; const dt = Math.min(0.08, Math.max(0, t - last) / 1000); last = t; phase = (phase + dt * 0.55) % 1; prog = Math.min(1, prog + dt / (ui.p.m === 'sem' ? SCAN : EXPO)); if (prog >= 1) on = false; paint(); if (on) requestAnimationFrame(tick); };
    btn.addEventListener('click', () => { on = !on; if (on) { if (prog >= 1) prog = 0; last = performance.now(); requestAnimationFrame(tick); } else soon(); });
    let was = ui.p.m; ui.onChange(() => { if (ui.p.m !== was) { was = ui.p.m; on = false; prog = 1; } soon(); });
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); on = false; if (S3) { S3.dispose(); S3 = null; } return; } soon(); }); ro.observe(cv); }
    paint(); (window.loadThree ? build() : Promise.reject(new Error('three.js loader missing'))).catch(e => { no3d = true; console.warn('3D view not available.', e); paint(); });
  };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanomicro: window.mountNanoMicro });
}
