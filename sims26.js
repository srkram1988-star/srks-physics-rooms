// The 3D microscope of the STM panel (sims25.js), drawn with three.js (vendor/three, loaded only when the panel is opened).
// Two scenes, one renderer: the whole instrument, and the atoms at the end of the tip. One fills the panel, the other sits in a window.
{
  let lib = null;
  const load = () => lib || (lib = import('./vendor/three/three.min.js').catch(e => { lib = null; throw e; }));
  window.loadThree = load;                                                     // also used by sims27.js
  const V = 600, H = 440, WIN = { x: 372, y: 10, w: 218, h: 176 };          // panel and window, in drawing units
  const PARTS = {
    tube: ['Piezoelectric tube', 'A ceramic tube with four metal electrodes outside. Opposite voltages on two facing electrodes make one side longer and the other shorter, so the tube bends and carries the tip along x and y. The same voltage on all four changes its length and moves the tip along z.'],
    tip: ['Tip', 'A sharp metal needle. The last atom carries almost all of the current.'],
    sample: ['Sample', 'The conducting surface under study. The coloured square is the part scanned so far. In a real microscope it is only 3 nm wide, far too small to see.'],
    amp: ['Current amplifier', 'Makes the very small tunnelling current large enough to measure.'],
    ctrl: ['Distance control and scanning unit', 'Sends the voltages to the tube. It moves the tip line by line, and at constant current it corrects the height.'],
    mon: ['Data processing and display', 'Joins the lines into a picture. The newest lines are drawn below it.'],
    bat: ['Tunnelling voltage', 'Makes the electrons cross the gap. Its sign decides their direction.'],
    frame: ['Frame and rubber feet', 'Hold the tube steady. The feet keep vibrations of the building away from the tip.'],
    knob: ['Approach screw', 'Brings the tip near the sample before the scan starts.'],
    atom: ['Atoms of the sample', 'The clear skin above them is the electron cloud that the tip follows. It takes colour where the tip has scanned.'],
    tatom: ['Atoms of the tip', 'Electrons tunnel between the lowest atom and the surface.'],
  };

  // o: { S:{SIZE,NX,NY,XS}, rgb(t) → [r,g,b], height(S,x,y), rowH, vacAt }
  window.StmScope = async function (canvas, o) {
    const T = await load(), { SIZE, NX, NY, XS } = o, v3 = (x, y, z) => new T.Vector3(x, y, z);
    const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.autoClear = false;
    // soft light panels for the metal to reflect
    const room = new T.Scene(), pan = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
    room.add(new T.Mesh(new T.SphereGeometry(20, 16, 12), new T.MeshBasicMaterial({ color: '#2a3350', side: T.BackSide })));
    pan(0, 9, 2, 9, 6, '#ffffff', 5); pan(-9, 3, 4, 4, 8, '#bfe3ff', 3); pan(9, 2, 3, 3, 8, '#d9ccff', 2.4); pan(0, 2, 10, 8, 2, '#ffffff', 1.4);
    const gen = new T.PMREMGenerator(R), env = gen.fromScene(room, 0.03).texture; gen.dispose();
    const stage = (fov, dist, sh) => {
      const sc = new T.Scene(), cam = new T.PerspectiveCamera(fov, V / H, 0.1, 100), g = new T.Group(); sc.environment = env; sc.environmentIntensity = 0.75; sc.add(g);
      const key = new T.DirectionalLight('#ffffff', 2.1); key.position.set(-4, 9, 6); sc.add(key, new T.HemisphereLight('#dbeafe', '#1e293b', 0.6));
      if (sh) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 24 }); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.02; }
      cam.position.set(0, 0, dist); return { sc, cam, g, dist, zoom: 1 };
    };
    const mat = (color, metalness = 0, roughness = 0.5, x = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...x });
    const home = { main: [0.36, -0.42], atoms: [0.34, -0.5] }, turn = ([ax, ay]) => new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), ax).multiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), ay));

    /* ---------- the whole instrument ---------- */
    const A = stage(27, 18.3, true), W0 = new T.Group(); W0.position.set(-0.15, -2.3, 0); A.g.add(W0);
    const add = (part, geo, m, x = 0, y = 0, z = 0, p = W0) => { const k = new T.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; k.userData.part = part; p.add(k); return k; };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 48) => new T.CylinderGeometry(a, b, h, n);
    const steel = mat('#c3ccd8', 0.95, 0.28), dark = mat('#39445c', 0.75, 0.42), black = mat('#10141f', 0.2, 0.6), brass = mat('#d9a441', 0.95, 0.3), shell = mat('#46536e', 0.45, 0.5);
    add('frame', box(8.6, 0.3, 4.4), dark, 0, 0, 0); add('frame', box(8.4, 0.04, 4.2), mat('#55627d', 0.8, 0.35), 0, 0.17, 0);
    for (const x of [-3.9, 3.9]) for (const z of [-1.8, 1.8]) add('frame', cyl(0.24, 0.3, 0.3, 24), black, x, -0.3, z);
    const MX = -2.05, TOP = 5.05, SAM = 1.02;                                     // axis of the microscope, underside of the top plate, sample surface
    for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + Math.PI + i * 2 * Math.PI / 3, x = MX + 1.3 * Math.cos(a), z = 1.3 * Math.sin(a); add('frame', cyl(0.1, 0.1, TOP - 0.15, 24), steel, x, 0.15 + (TOP - 0.15) / 2, z); add('frame', cyl(0.18, 0.18, 0.12, 6), brass, x, TOP + 0.34, z); }
    add('frame', cyl(1.62, 1.62, 0.28, 64), steel, MX, TOP + 0.14, 0); add('frame', cyl(1.75, 1.75, 0.16, 64), dark, MX, 0.27, 0);
    add('knob', cyl(0.13, 0.13, 0.5, 24), steel, MX, TOP + 0.5, 0); add('knob', cyl(0.42, 0.42, 0.26, 20), brass, MX, TOP + 0.8, 0); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; add('knob', cyl(0.03, 0.03, 0.26, 6), brass, MX + 0.42 * Math.cos(a), TOP + 0.8, 0.42 * Math.sin(a)); }
    // sample on its stage
    add('sample', cyl(0.95, 1.05, 0.4, 64), steel, MX, 0.55, 0); add('sample', cyl(0.86, 0.86, 0.07, 64), mat('#e8edf5', 0, 0.6), MX, 0.785, 0);
    const slab = add('sample', box(1.36, 0.2, 1.36), mat('#3a4152', 0.55, 0.38), MX, SAM - 0.1, 0);
    for (const s of [-1, 1]) add('sample', box(0.2, 0.05, 0.42), brass, MX + s * 0.68, SAM + 0.02, 0);
    const PW = 0.98, map = document.createElement('canvas'); map.width = NX; map.height = NY; const mg = map.getContext('2d'), mi = mg.createImageData(NX, NY), mt = new T.CanvasTexture(map); mt.colorSpace = T.SRGBColorSpace;
    const patch = add('sample', new T.PlaneGeometry(PW, PW), new T.MeshBasicMaterial({ map: mt, transparent: true, toneMapped: false }), MX, SAM + 0.004, 0); patch.rotation.x = -Math.PI / 2; patch.castShadow = false;
    // tube: a bent cylinder wall and four strips on it, rebuilt for every position
    const TL = 2.35, TR = 0.36, HL = 0.2, NL = 0.62, RS = 22;
    const strip = (r, a0, a1, n, m) => { const g = new T.BufferGeometry(), N = (RS + 1) * (n + 1), idx = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N * 3), 3)); for (let i = 0; i < RS; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); } g.setIndex(idx); const k = add('tube', g, m); k.frustumCulled = false; k.userData.s = [r, a0, a1, n]; return k; };
    const ceramic = mat('#c0392b', 0.05, 0.42, { side: T.DoubleSide }), tube = [strip(TR, 0, 2 * Math.PI, 48, ceramic)], el4 = [0, 1, 2, 3].map(i => { const c = i * Math.PI / 2, k = strip(TR + 0.018, c - 0.6, c + 0.6, 12, mat('#d5dbe6', 0.9, 0.3, { side: T.DoubleSide, emissive: '#000000' })); tube.push(k); return k; });
    add('tube', cyl(0.5, 0.5, 0.16, 40), mat('#e8edf5', 0, 0.55), MX, TOP - 0.08, 0);
    const bend = (bx, bz, len) => tube.forEach(k => { const [r, a0, a1, n] = k.userData.s, P = k.geometry.attributes.position, N = k.geometry.attributes.normal; let q = 0; for (let i = 0; i <= RS; i++) { const s = i / RS, cx = MX + bx * s * s, cz = bz * s * s, y = TOP - 0.16 - len * s, tx = 2 * bx * s / len, tz = 2 * bz * s / len; for (let j = 0; j <= n; j++, q++) { const a = a0 + (a1 - a0) * j / n, c = Math.cos(a), d = Math.sin(a); P.setXYZ(q, cx + r * c, y + r * (c * tx + d * tz), cz + r * d); N.setXYZ(q, c, c * tx + d * tz, d); } } P.needsUpdate = N.needsUpdate = true; k.geometry.computeBoundingSphere(); });
    const head = new T.Group(); W0.add(head);                                     // origin at the end of the tube
    add('tip', cyl(0.38, 0.38, 0.08, 40), mat('#e8edf5', 0, 0.5), 0, -0.04, 0, head); add('tip', cyl(0.13, 0.1, HL - 0.08, 24), brass, 0, -0.08 - (HL - 0.08) / 2, 0, head);
    add('tip', new T.LatheGeometry([[0, -NL], [0.006, -NL + 0.01], [0.02, -NL + 0.09], [0.045, -NL + 0.2], [0.06, -NL + 0.32], [0.06, 0]].map(p => new T.Vector2(...p)), 28), mat('#eef2f8', 1, 0.2), 0, -HL, 0, head);
    // boxes with live screens
    const screen = (part, w, h, px, py, x, y, z, p = W0) => { const c = document.createElement('canvas'); c.width = px; c.height = py; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const k = add(part, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false }), x, y, z, p); k.castShadow = false; return { g: c.getContext('2d'), t, w: px, h: py, k }; };
    add('amp', box(1.15, 0.72, 0.8), shell, 0.55, 0.55, 1.35); const sAmp = screen('amp', 0.95, 0.4, 240, 100, 0.55, 0.6, 1.756);
    add('ctrl', box(1.95, 0.95, 1.0), shell, 2.95, 0.665, 1.2); const sCtl = screen('ctrl', 1.3, 0.72, 270, 150, 2.72, 0.68, 1.706);
    [0.9, 0.665, 0.43].forEach((y, i) => { const k = add('ctrl', cyl(0.075, 0.085, 0.1, 20), mat(['#38bdf8', '#fbbf24', '#a78bfa'][i], 0.2, 0.4), 3.65, y, 1.75); k.rotation.x = Math.PI / 2; });
    add('bat', box(0.95, 0.6, 0.62), shell, -3.55, 0.49, 1.55); const sBat = screen('bat', 0.78, 0.34, 210, 92, -3.55, 0.52, 1.866);
    add('mon', box(2.75, 1.85, 0.14), black, 2.35, 1.72, -1.15); add('mon', box(0.3, 0.7, 0.12), dark, 2.35, 0.55, -1.2); add('mon', cyl(0.6, 0.65, 0.07, 40), dark, 2.35, 0.225, -1.15); const sMon = screen('mon', 2.58, 1.68, 516, 336, 2.35, 1.72, -1.075);
    // wires, and the electrons that run in two of them
    const wire = (pts, c, r = 0.026) => { const k = new T.CatmullRomCurve3(pts.map(p => v3(...p))); add('wire', new T.TubeGeometry(k, 60, r, 8), mat(c, 0.05, 0.5)); return k; };
    ['#38bdf8', '#fbbf24', '#a78bfa'].forEach((c, i) => wire([[MX + 0.5, TOP + 0.34 + 0.02 * i, 0.15 * i - 0.5], [MX + 1.5, TOP + 0.5, 0.15 * i - 0.6], [MX + 2.25 + 0.09 * i, TOP - 0.9, -0.4 + 0.1 * i], [MX + 2.6 + 0.09 * i, 1.6, 0.0 + 0.1 * i], [1.35, 0.32, 0.35 + 0.12 * i], [2.0, 0.5, 0.45 + 0.1 * i], [2.35 + 0.25 * i, 0.6, 0.71]], c, 0.022));
    const wA = wire([[0.35, 0.55, 0.96], [0.2, 0.75, 0.6], [-0.25, 2.2, 0.75], [-0.5, 4.3, 0.75], [MX + 1.0, TOP + 0.52, 0.5], [MX + 0.45, TOP + 0.36, 0.35], [MX + 0.3, TOP + 0.2, 0.3]], '#34d399');
    const wB = wire([[MX - 0.66, SAM + 0.03, 0], [MX - 1.0, SAM + 0.1, 0.25], [MX - 1.35, 0.6, 0.8], [-3.5, 0.6, 1.24]], '#f87171');
    wire([[1.1, 0.5, 1.2], [1.5, 0.35, 1.0], [1.98, 0.5, 1.1]], '#e2e8f0'); wire([[3.2, 0.7, 0.7], [3.3, 0.5, 0.1], [2.9, 0.6, -0.7], [2.6, 1.0, -1.09]], '#e2e8f0');
    const dotG = new T.SphereGeometry(0.055, 12, 8), dotM = new T.MeshBasicMaterial({ color: '#a7f3d0', toneMapped: false }), dots = [];
    [[wA, 9], [wB, 4]].forEach(([c, n]) => { for (let i = 0; i < n; i++) { const k = new T.Mesh(dotG, dotM); W0.add(k); dots.push([k, c, i / n]); } });
    const glow = new T.Mesh(new T.SphereGeometry(0.035, 12, 8), dotM); W0.add(glow);

    /* ---------- the atoms at the tip ---------- */
    const B = stage(30, 4.1, false), AW = new T.Group(); B.g.add(AW);              // 1 unit = 1 nm; x = scan, −z = far lines first
    const hold = new T.Group(); AW.add(hold); const tipG = new T.Group(); AW.add(tipG);
    const ballG = new T.SphereGeometry(1, 22, 14), M4 = new T.Matrix4(), QI = new T.Quaternion();
    const balls = (list, r, m, part, p) => { if (!list.length) return; const k = new T.InstancedMesh(ballG, m, list.length); list.forEach((q, i) => k.setMatrixAt(i, M4.compose(v3(...q), QI, v3(r, r, r)))); k.userData.part = part; p.add(k); };
    const red = mat('#e23b3b', 0.35, 0.32), gold = mat('#e8b23a', 0.75, 0.3), gold2 = mat('#a87a22', 0.7, 0.4), cHi = mat('#7dd3fc', 0.15, 0.3), cLo = mat('#475a86', 0.15, 0.4), cUn = mat('#313c5c', 0.1, 0.5), bondM = mat('#64748b', 0.1, 0.5), TRR = 0.137;
    const pz = y => y - SIZE / 2, px = x => x - SIZE / 2;
    let cloud = null, cloudKey = '', CX = 76, CY = 63, tipKey = '';
    const free = g => { [...g.children].forEach(k => { if (k.geometry !== ballG) k.geometry.dispose(); if (k.isInstancedMesh) k.dispose(); g.remove(k); }); };
    const surface = (id, S) => {
      if (id === cloudKey) return; cloudKey = id; free(hold);
      const a = S.a, rh = o.rowH(a), dy = a / Math.sqrt(3), lo = -0.12, hi = SIZE + 0.12, site = (n, z, ok = () => true) => { const l = []; for (let j = -3; j < SIZE / rh + 3; j++) for (let i = -3; i < SIZE / a + 3; i++) { const x = i * a + (((j % 2) + 2) % 2) * a / 2, y = j * rh + n * dy; if (x > lo && x < hi && y > lo && y < hi && ok(x, y)) l.push([px(x), z, pz(y)]); } return l; };
      if (S.a < 0.26) {                                                           // graphite: honeycomb sheets, stacked so that half of the atoms have a neighbour below
        const sheet = (b, h, z, ok, m1, m2) => { const p = site(b, z, ok), q = site(h, z, ok), bonds = []; balls(p, 0.05, m1, 'atom', hold); balls(q, 0.042, m2, 'atom', hold);
          for (const u of p) for (const w of q) { const d = Math.hypot(u[0] - w[0], u[2] - w[2]); if (d < dy * 1.08) bonds.push([u, w, d]); }
          const k = new T.InstancedMesh(new T.CylinderGeometry(0.014, 0.014, 1, 8), bondM, bonds.length), up = v3(0, 1, 0); bonds.forEach(([u, w, d], i) => { const e = v3(w[0] - u[0], 0, w[2] - u[2]).normalize(); k.setMatrixAt(i, M4.compose(v3((u[0] + w[0]) / 2, z, (u[2] + w[2]) / 2), new T.Quaternion().setFromUnitVectors(up, e), v3(1, d, 1))); }); k.userData.part = 'atom'; hold.add(k); };
        const z0 = -0.13, st = S.step || 0, on = x => x > XS;
        if (st) { sheet(0, 1, z0, x => !on(x), cHi, cLo); sheet(0, 1, z0, on, cUn, cUn); sheet(2, 0, z0 + st, on, cHi, cLo); } else sheet(0, 1, z0, undefined, cHi, cLo);
        sheet(1, 2, z0 - 0.335, undefined, cUn, cUn);
      } else { const [vx, vy] = o.vacAt(a), z = -a / 2; balls(site(0, z, S.vac ? (x, y) => Math.hypot(x - vx, y - vy) > 0.05 : undefined), a / 2, gold, 'atom', hold); balls(site(1, z - a * 0.8165), a / 2, gold2, 'atom', hold); balls(site(2, z - 2 * a * 0.8165), a / 2, gold2, 'atom', hold); }
      const g = new T.PlaneGeometry(SIZE, SIZE, CX - 1, CY - 1), p = g.attributes.position; g.rotateX(-Math.PI / 2); for (let j = 0, n = 0; j < CY; j++) for (let i = 0; i < CX; i++, n++) p.setY(n, o.height(S, SIZE * i / (CX - 1), SIZE * j / (CY - 1))); g.computeVertexNormals(); g.setAttribute('color', new T.BufferAttribute(new Float32Array(CX * CY * 4), 4));
      cloud = new T.Mesh(g, mat('#ffffff', 0, 0.45, { vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide })); cloud.userData.part = 'atom'; cloud.renderOrder = 2; hold.add(cloud);
    };
    const tipAtoms = blunt => { const k = blunt ? 'b' : 's'; if (k === tipKey) return; tipKey = k; free(tipG); const l = [], D = 2 * TRR, h = D * 0.8165; for (let n = 0; n < 5; n++) { const m = blunt ? n + 3.2 : n + 1; if (blunt) { for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) { const x = (i + j / 2) * D + (n % 2 ? D / 2 : 0), z = j * D * 0.866 + (n % 2 ? D * 0.2887 : 0); if (Math.hypot(x, z) < D * (1.05 + n * 0.45)) l.push([x, TRR + n * h, z]); } } else for (let j = 0; j < m; j++) for (let i = 0; i <= j; i++) l.push([(i - j / 2) * D, TRR + n * h, (j - (m - 1) * 2 / 3) * D * 0.866]); } balls(l, TRR, red, 'tatom', tipG); };
    const eN = 27, eDots = new T.InstancedMesh(new T.SphereGeometry(0.02, 10, 8), new T.MeshBasicMaterial({ color: '#4ade80', toneMapped: false }), eN); eDots.frustumCulled = false; eDots.renderOrder = 3; AW.add(eDots);
    const trailG = new T.BufferGeometry(); trailG.setAttribute('position', new T.BufferAttribute(new Float32Array(NX * 3), 3)); const trail = new T.Line(trailG, new T.LineBasicMaterial({ color: '#fde68a' })); trail.frustumCulled = false; trail.renderOrder = 4; AW.add(trail);

    A.g.quaternion.copy(turn(home.main)); B.g.quaternion.copy(turn(home.atoms));
    let big = A, look = [SIZE / 2, SIZE / 2], seen = '', pick = null, lost = false;
    const LUT = [...Array(256)].map((_, i) => o.rgb(0.12 + 0.72 * i / 255)), LIN = LUT.map(c => { const k = new T.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, T.SRGBColorSpace); return [k.r, k.g, k.b]; }), lut = (t, L) => L[Math.max(0, Math.min(255, Math.round(t * 255)))];
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); canvas.addEventListener('webglcontextrestored', () => { lost = false; seen = ''; });
    const lcd = (s, f) => { const { g, w, h } = s; g.fillStyle = '#04140f'; g.fillRect(0, 0, w, h); f(g, w, h); s.t.needsUpdate = true; }, word = (g, t, x, y, size, c, a = 'left') => { g.font = `600 ${size}px Sora, sans-serif`; g.fillStyle = c; g.textAlign = a; g.fillText(t, x, y); };

    const update = s => {
      const { M, W, now, img, phase, text } = s, S = M.S, u = W.u, vv = W.j / (NY - 1), x = SIZE * u, y = SIZE * vv, on = M.I0 > 0, plus = M.p.V >= 0;
      const have = (i, j) => W.done || j < W.j || (j === W.j && i < W.col);
      // pictures of what has been scanned: on the sample, and on the display
      const sig = [s.key, W.j, W.col, W.done].join('|'); if (sig !== seen) {
        seen = sig; for (let j = 0, n = 0; j < NY; j++) for (let i = 0; i < NX; i++, n += 4) { const h = have(i, j), c = h ? lut(img[j][i], LUT) : [90, 104, 138]; mi.data[n] = c[0]; mi.data[n + 1] = c[1]; mi.data[n + 2] = c[2]; mi.data[n + 3] = h ? 255 : 70; } mg.putImageData(mi, 0, 0); mt.needsUpdate = true;
        lcd(sMon, (g, w, h) => { g.fillStyle = '#050a1c'; g.fillRect(0, 0, w, h); g.imageSmoothingEnabled = true; g.drawImage(map, 18, 40, 200, 200); g.strokeStyle = '#64748b'; g.strokeRect(18, 40, 200, 200); word(g, 'Picture', 18, 28, 17, '#cbd5e1'); word(g, 'Newest lines', 246, 28, 17, '#cbd5e1');
          for (let n = 5; n >= 0; n--) { const j = W.j - n; if (j < 0) continue; const col = n ? NX : W.col, b = 226 - n * 31; g.beginPath(); for (let i = 0; i < col; i++) { const X = 246 + 252 * i / (NX - 1), Y = b - img[j][i] * (S.step && M.cc ? 40 : 24); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.strokeStyle = n ? `rgba(56,189,248,${0.4 + 0.1 * (5 - n)})` : '#4ade80'; g.lineWidth = n ? 2 : 3.4; g.stroke(); }
          g.fillStyle = '#1e293b'; g.fillRect(18, 296, 480, 12); g.fillStyle = '#38bdf8'; g.fillRect(18, 296, 480 * M.p.s / 100, 12); word(g, `Line ${W.j + 1} of ${NY}`, 18, 280, 18, '#e2e8f0'); word(g, `${Math.floor(M.p.s)} %`, 498, 280, 18, '#e2e8f0', 'right'); });
        if (cloud || S) { surface(M.p.m, S); const c = cloud.geometry.attributes.color; for (let j = 0, n = 0; j < CY; j++) for (let i = 0; i < CX; i++, n++) { const I = Math.round(i / (CX - 1) * (NX - 1)), J = Math.round(j / (CY - 1) * (NY - 1)), h = have(I, J), k = h ? lut(img[J][I], LIN) : [0.25, 0.45, 0.8]; c.setXYZW(n, k[0], k[1], k[2], h ? 0.72 : 0.2); } c.needsUpdate = true; }
        const P = trailG.attributes.position; let n = 0; for (let i = 0; i < W.col; i++) { const q = M.at(SIZE * i / (NX - 1), y, i, W.j); P.setXYZ(n++, px(SIZE * i / (NX - 1)), q.z, pz(y)); } P.needsUpdate = true; trailG.setDrawRange(0, W.done ? 0 : n);
      }
      lcd(sAmp, (g, w) => { word(g, 'CURRENT', 14, 30, 19, '#86efac'); word(g, text.I, w - 14, 80, 40, now.over || now.crash ? '#fb7185' : '#4ade80', 'right'); });
      lcd(sBat, (g, w) => { word(g, 'VOLTAGE', 12, 28, 17, '#fcd34d'); word(g, text.V, w - 12, 74, 36, '#fde68a', 'right'); });
      lcd(sCtl, (g, w) => [['x', x, 2, '#38bdf8'], ['y', y, 2, '#fbbf24'], ['z', now.z, 3, '#c4b5fd']].forEach(([n, v, d, c], i) => { word(g, n, 16, 42 + i * 44, 32, c); word(g, v.toFixed(d) + ' nm', w - 14, 42 + i * 44, 32, '#e2e8f0', 'right'); }));
      // the tube bends so that the tip stands over the right point (movements drawn very much enlarged)
      const tx = (u - 0.5) * PW, tz = (vv - 0.5) * PW, ty = SAM + Math.max(0.012, 0.06 + (now.z - 0.45) * 0.55), ln = HL + NL, b = t => t / (1 + 2 * ln / TL), bx = b(tx), bz = b(tz), ax = 2 * bx / TL, az = 2 * bz / TL, nn = Math.hypot(1, ax, az), ey = ty + ln / nn, len = TOP - 0.16 - ey;
      bend(bx, bz, len); head.position.set(MX + bx, ey, bz); head.quaternion.setFromUnitVectors(v3(0, -1, 0), v3(ax, -1, az).normalize());
      const e = [tx, tz, -tx, -tz]; el4.forEach((k, i) => { const q = e[i] / (PW / 2); k.material.emissive.setRGB(q > 0 ? 0.4 * q : 0, q > 0 ? 0.04 * q : -0.14 * q, q > 0 ? 0 : -0.45 * q); });
      dots.forEach(([k, c, f]) => { k.visible = on; if (on) { let t = (f + phase * (c === wA ? 0.35 : 0.8)) % 1; if (!plus) t = 1 - t; c.getPoint(t, k.position); k.scale.setScalar(1); } });
      const f = plus ? 1 - phase : phase; glow.visible = on; glow.position.set(MX + tx, SAM + 0.01 + (ty - SAM) * f, tz);
      // atoms
      tipAtoms(M.p.tip === 'blunt'); tipG.position.set(px(x), now.z, pz(y));
      const I = Math.max(Math.abs(now.I), 1e-3), n = on ? Math.max(1, Math.min(9, Math.round(3 + 2 * Math.log10(I / 0.1)))) : 0, ends = M.p.tip === 'blunt' ? [[0, 0], [2 * TRR, 0], [-2 * TRR, 0]] : [[0, 0]]; let c = 0;
      for (const [ex, ez] of ends) for (let i = 0; i < n; i++) { let t = (i / n + phase) % 1; if (!plus) t = 1 - t; eDots.setMatrixAt(c++, M4.makeTranslation(px(x) + ex + 0.03 * Math.sin(i * 2.4), now.z + (now.h - now.z) * t, pz(y) + ez + 0.03 * Math.cos(i * 2.4))); } eDots.count = c; eDots.instanceMatrix.needsUpdate = true;
      const lag = s.dt == null ? 1 : 1 - Math.exp(-s.dt / 0.35); look[0] += (x - look[0]) * lag; look[1] += (y - look[1]) * lag; AW.position.set(-px(look[0]), -0.42, -pz(look[1]));
    };
    const size = () => { const w = canvas.clientWidth, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return 0; const h = Math.round(w * H / V); R.setPixelRatio(r); const q = R.getSize(new T.Vector2()); if (q.x !== w || q.y !== h) R.setSize(w, h, false); return w; };
    const shot = (st, x, y, w, h, k) => { st.cam.aspect = w / h; st.cam.position.z = st.dist / st.zoom; st.cam.updateProjectionMatrix(); const Y = H - y - h; R.setViewport(x * k, Y * k, w * k, h * k); R.setScissor(x * k, Y * k, w * k, h * k); R.setScissorTest(true); R.clearDepth(); R.render(st.sc, st.cam); };
    const render = () => { const w = size(); if (!w || lost) return; const k = w / V, small = big === A ? B : A; R.setScissorTest(false); R.setClearColor('#000000', 0); R.clear(); shot(big, 0, 0, V, H, k); R.setViewport(WIN.x * k, (H - WIN.y - WIN.h) * k, WIN.w * k, WIN.h * k); R.setScissor(WIN.x * k, (H - WIN.y - WIN.h) * k, WIN.w * k, WIN.h * k); R.setClearColor('#0b1022', 1); R.clear(); R.setClearColor('#000000', 0); shot(small, WIN.x, WIN.y, WIN.w, WIN.h, k); };
    const place = (st, q, box) => { st.g.updateMatrixWorld(true); const p = q.project(st.cam); return [box.x + (p.x + 1) / 2 * box.w, box.y + (1 - p.y) / 2 * box.h, p.z]; }, FULL = { x: 0, y: 0, w: V, h: H };
    const LAB = [['Piezo tube', MX - 0.42, 3.4, 0, -1], ['Tip', MX + 0.05, 1.75, 0.1, -1], ['Sample', MX + 0.75, 0.95, 0.6, 1], ['Amplifier', 0.55, 0.1, 2.0, 2], ['Control unit', 2.95, 0.1, 2.0, 2], ['Display', 2.35, 2.72, -1.15, 0], ['Voltage', -3.55, 0.85, 1.6, 0]];
    const labels = () => big === A ? LAB.map(([t, x, y, z, side]) => { const p = place(A, W0.localToWorld(v3(x, y, z)), FULL); return { t, x: p[0], y: p[1], side }; }) : [];
    const tipAt = () => { head.updateWorldMatrix(true, false); return place(A, head.localToWorld(v3(0, -HL - NL, 0)), FULL); };
    const inWin = (x, y) => x > WIN.x && x < WIN.x + WIN.w && y > WIN.y && y < WIN.y + WIN.h;
    const at = (x, y) => { const w = inWin(x, y), st = w ? (big === A ? B : A) : big, b = w ? WIN : FULL; return { st, w, b }; };
    const ray = new T.Raycaster();
    return {
      WIN, update, render, labels, tipAt, inWin, full: () => big === A,
      rotate(x0, y0, dx, dy) { const { st } = at(x0, y0); st.g.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), dx * 0.0095)).premultiply(new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), dy * 0.0095)).normalize(); },
      zoom(f) { big.zoom = Math.max(0.6, Math.min(3.5, big.zoom * f)); },
      swap() { big = big === A ? B : A; },
      reset() { A.g.quaternion.copy(turn(home.main)); B.g.quaternion.copy(turn(home.atoms)); A.zoom = B.zoom = 1; },
      part(x, y) { const { st, b } = at(x, y); st.cam.aspect = b.w / b.h; st.cam.updateProjectionMatrix(); st.cam.updateMatrixWorld(); st.g.updateMatrixWorld(true); ray.setFromCamera(new T.Vector2((x - b.x) / b.w * 2 - 1, 1 - (y - b.y) / b.h * 2), st.cam); const h = ray.intersectObjects(st.g.children, true).find(k => PARTS[k.object.userData.part]); return h ? PARTS[h.object.userData.part] : null; },
      dispose() { A.sc.traverse(k => k.geometry && k.geometry.dispose()); B.sc.traverse(k => k.geometry && k.geometry.dispose()); env.dispose(); R.dispose(); R.forceContextLoss(); },
    };
  };
}
