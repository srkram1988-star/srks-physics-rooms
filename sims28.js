// The electron trapped in a nanodot, in 3D (Chattopadhyay & Banerjee 5.3.6d): on a laboratory bench stands an enlarged model
// of the dot, a box with the silicon crystal and |ψ|² as a blue cloud. A monitor shows the cloud from above and the energies. window.PsiCloud holds the parts that sims27.js uses too. Without WebGL the drawing of sims20.js appears.
{
  const { f2 } = window.SimKit, { txt, ln } = window.Sims9Kit, { SB, RO, setup, E0, eV, DIM, INK } = window.NanoKit;
  // strength of the probability: one colour, from pale to dark blue. The atoms are golden, so the two are easy to tell apart.
  const STOPS = [[0, 191, 227, 255], [0.25, 116, 186, 250], [0.55, 37, 113, 235], [0.8, 23, 62, 190], [1, 15, 23, 105]];
  const heat = t => { let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++; const a = STOPS[i], b = STOPS[i + 1], f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * f)); };
  const bar = (x, y, w, fs = 12) => `<defs><linearGradient id="psibar">${STOPS.map(q => `<stop offset="${q[0]}" stop-color="rgb(${q.slice(1)})"/>`).join('')}</linearGradient></defs><rect x="${x - 10}" y="${y - fs * 1.9}" width="${w + 20}" height="${fs * 3.6 + 9}" rx="9" fill="#ffffff" fill-opacity=".9"/>` + txt(x + w / 2, y - fs * 0.6, 'Chance to find the electron', '#0f172a', fs * 0.94, 'middle', 'font-weight="600"') + `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="url(#psibar)"/>` + txt(x, y + 11 + fs, 'low', '#334155', fs * 0.94, 'start') + txt(x + w, y + 11 + fs, 'high', '#334155', fs * 0.94, 'end');
  const GLSL = `uniform sampler2D uDepth; uniform vec2 uRes; uniform vec3 uN; uniform vec3 uH; uniform vec4 uSph; uniform vec3 uFr; uniform vec4 uPk; uniform float uMode, uCut, uY, uNear, uFar; varying vec3 vP; varying float vZ; varying vec3 vO;
    vec3 heat(float t){ ${STOPS.slice(1).map((b, i) => { const a = STOPS[i], c = q => `vec3(${q.slice(1).map(v => (v / 255).toFixed(4)).join(',')})`; return `if(t<${b[0].toFixed(3)}) return mix(${c(a)},${c(b)},(t-${a[0].toFixed(3)})/${(b[0] - a[0]).toFixed(3)});`; }).join(' ')} return vec3(${STOPS[STOPS.length - 1].slice(1).map(v => (v / 255).toFixed(4)).join(',')}); }
    float psi2(vec3 p){ if(uMode<.5){ vec3 s=sin(uN*3.14159265*(p+.5)); s*=s; s=mix(s,vec3(1.),uFr); if(uPk.w>0.){ vec3 q=(p-uPk.xyz)*uH*2.*uFr/uPk.w; s*=exp(-dot(q,q)); } return s.x*s.y*s.z; }
      float r=length(p)*2.; if(r>=1.) return 0.; float q=max(r*uSph.x,.02), c=p.y*2./max(r,.0001), j, a;
      if(uSph.y<.5){ j=sin(q)/q; a=1.; } else if(uSph.y<1.5){ j=sin(q)/(q*q)-cos(q)/q; a=c; } else { j=(3./(q*q)-1.)*sin(q)/q-3.*cos(q)/(q*q); a=(3.*c*c-1.)/2.; } return j*j*a*a*uSph.z; }
    void main(){ vec3 d=vP-vO, a=(vec3(-.5)-vO)/d, b=(vec3(.5)-vO)/d, lo=min(a,b), hi=max(a,b); float t0=max(max(lo.x,lo.y),max(lo.z,0.)), t1=min(min(hi.x,hi.y),hi.z);
      float dz=texture2D(uDepth,gl_FragCoord.xy/uRes).x, z=uNear*uFar/((uFar-uNear)*dz-uFar); t1=min(t1,z/vZ); if(t1<=t0) discard;
      if(uCut>.5){ float t=(uY-vO.z)/d.z; if(t<t0-.0001||t>t1+.0001) discard; float v=psi2(vO+t*d); gl_FragColor=vec4(heat(v)*.94,.94); return; }
      if(uFr.x>.5){ float h=length(d*uH*2.)*(t1-t0)/110., A=0.; vec3 c=vec3(0.); for(int i=0;i<110;i++){ float v=psi2(vO+(t0+(float(i)+.5)/110.*(t1-t0))*d), a=(1.-exp(-13.*v*v*h))*(1.-A); c+=a*heat(v); A+=a; } if(A<.004) discard; gl_FragColor=vec4(c,A)*.96; return; }   // layers and strands: what lies in front hides what lies behind
      float L=length(d*uH*2.)*(t1-t0), dt=(t1-t0)/70., best=0., sum=0.; for(int i=0;i<70;i++){ float v=psi2(vO+(t0+(float(i)+.5)*dt)*d); best=max(best,v); sum+=v*sqrt(v); }
      sum*=L/70.; float al=.93*(1.-exp(-4.2*sum-1.5*best)); if(al<.004) discard; gl_FragColor=vec4(heat(best)*al,al); }`;

  // fog(T): the cloud. Give it the opaque scene once a frame, so that atoms in front of the cloud hide it and atoms behind shine through it.
  const fog = T => {
    const u = { uDepth: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uN: { value: new T.Vector3(1, 1, 1) }, uH: { value: new T.Vector3(1, 1, 1) }, uSph: { value: { x: Math.PI, y: 0, z: 1, w: 0 } }, uFr: { value: new T.Vector3(0, 0, 0) }, uPk: { value: { x: 0, y: 0, z: 0, w: 0 } }, uMode: { value: 0 }, uCut: { value: 0 }, uY: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 100 } };
    const m = new T.ShaderMaterial({ uniforms: u, side: T.BackSide, transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: 'varying vec3 vP; varying float vZ; varying vec3 vO; void main(){ vP=position; vO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; vec4 q=modelViewMatrix*vec4(position,1.); vZ=q.z; gl_Position=projectionMatrix*q; }', fragmentShader: GLSL });
    const mesh = new T.Mesh(new T.BoxGeometry(1, 1, 1), m); mesh.renderOrder = 5; mesh.frustumCulled = false; let rt = null;
    return {
      mesh,
      // sides in scene units (x, up, towards the viewer); n in the same order; cut: peak plane nearest to the viewer
      box(sx, sy, sz, n, cut) { mesh.scale.set(sx, sy, sz); u.uH.value.set(sx / 2, sy / 2, sz / 2); u.uN.value.set(...n); u.uMode.value = 0; u.uCut.value = cut ? 1 : 0; u.uY.value = 0.5 - 1 / (2 * n[2]); return u.uY.value * sz; },
      // after box(): fr marks the free directions with 1; at = centre of a moving patch (unit box), w = its width, 0 for no patch
      free(fr, at, w) { u.uFr.value.set(...fr); u.uPk.value = { x: at[0], y: at[1], z: at[2], w }; },
      sphere(d, chi, l) { mesh.scale.set(d, d, d); u.uH.value.set(d / 2, d / 2, d / 2); u.uMode.value = 1; u.uCut.value = 0; let m = 0; for (let i = 1; i <= 300; i++) { const q = Math.max(0.02, chi * i / 300), s = Math.sin(q), c = Math.cos(q), j = l === 0 ? s / q : l === 1 ? s / (q * q) - c / q : (3 / (q * q) - 1) * s / q - 3 * c / (q * q); m = Math.max(m, j * j); } if (l === 0) m = 1; u.uSph.value = { x: chi, y: l, z: 1 / m, w: 0 }; },
      render(R, sc, cam) {
        const s = R.getDrawingBufferSize(new T.Vector2()); if (!rt || rt.width !== s.x || rt.height !== s.y) { if (rt) { rt.depthTexture.dispose(); rt.dispose(); } rt = new T.WebGLRenderTarget(s.x, s.y, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); rt.depthTexture = new T.DepthTexture(s.x, s.y, T.UnsignedIntType); }
        const v = mesh.visible; mesh.visible = false; R.setRenderTarget(rt); R.clear(); R.render(sc, cam); R.setRenderTarget(null); mesh.visible = v; u.uDepth.value = rt.depthTexture; u.uRes.value.set(s.x, s.y); u.uNear.value = cam.near; u.uFar.value = cam.far; R.render(sc, cam);
      },
      dispose() { if (rt) { rt.depthTexture.dispose(); rt.dispose(); } m.dispose(); mesh.geometry.dispose(); },
    };
  };
  // steel edges of the box
  const edges = (T, p) => { const m = new T.MeshStandardMaterial({ color: '#27496d', metalness: 0.6, roughness: 0.3 }), g = new T.CylinderGeometry(1, 1, 1, 10), k = [], q = [new T.Quaternion(), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI / 2), new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), Math.PI / 2)];
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) for (const t of [-1, 1]) { const e = new T.Mesh(g, m); e.quaternion.copy(q[a]); p.add(e); k.push([e, a, s, t]); }
    return { set(sx, sy, sz) { for (const [e, a, s, t] of k) { e.scale.set(0.014, a === 0 ? sy : a === 1 ? sx : sz, 0.014); e.position.set(a === 1 ? 0 : s * sx / 2, a === 0 ? 0 : a === 1 ? s * sy / 2 : t * sy / 2, a === 2 ? 0 : t * sz / 2); } }, show(v) { k.forEach(([e]) => { e.visible = v; }); } }; };
  const aim = cam => { cam.position.set(0, 1.25, 8.3); cam.lookAt(0, -0.05, 0); cam.updateMatrixWorld(); };
  const BENCH = -1.38, CHIP = [-1.95, BENCH, 1.15];
  // environment for reflections: a bright room with ceiling lights
  const ambience = (T, R) => { const sc = new T.Scene(), B = (c, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c, c, c), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); }; sc.add(new T.Mesh(new T.SphereGeometry(20, 16, 12), new T.MeshBasicMaterial({ color: '#aab4c2', side: T.BackSide }))); B(5, 9, 3, -4, 9, 2); B(5, 9, 3, 5, 9, -2); B(3, 5, 6, -11, 3, 0); const pm = new T.PMREMGenerator(R), t = pm.fromScene(sc, 0.03).texture; pm.dispose(); return t; };
  // lab(T, R, env): the laboratory, drawn once as a still picture. sharp: bench in focus; soft: everything out of focus.
  // kind: 'chip' stand and chip; 'stand' stand only; 'bare' an empty bench; or the name of a room in PsiCloud.rooms (sims33.js).
  const still = {};
  const lab = (T, R, env, kind = 'chip') => {
    if (still[kind]) return still[kind]; const W = 1200, H = 880, cam = new T.PerspectiveCamera(28, W / H, 0.1, 60); aim(cam);
    const M = (color, metalness = 0, roughness = 0.6, x = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...x }), steel = M('#c3cbd6', 0.85, 0.28), white = M('#eef2f6', 0.05, 0.45), dark = M('#2b3442', 0.4, 0.45), glass = M('#cfe8f5', 0, 0.05, { transparent: true, opacity: 0.35, depthWrite: false });
    const mk = () => { const sc = new T.Scene(), g = new T.Group(), sun = new T.DirectionalLight('#fff6e6', 2.1); sun.position.set(-5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sc.add(g, sun, new T.HemisphereLight('#f3f8ff', '#9aa3ad', 1.1)); sc.environment = env; sc.environmentIntensity = 0.55; return [sc, g]; };
    const add = (g, geo, m, x, y, z, o = {}) => { const k = new T.Mesh(geo, m); k.position.set(x, y, z); if (o.r) k.rotation.set(...o.r); k.castShadow = !m.transparent; k.receiveShadow = true; g.add(k); return k; }, bx = (...a) => new T.BoxGeometry(...a), cy = (a, b, h, n = 48) => new T.CylinderGeometry(a, b, h, n), turn = (pts) => new T.LatheGeometry(pts.map(q => new T.Vector2(...q)), 40);
    const flask = (g, x, y, z, s, c) => { const k = new T.Group(); k.position.set(x, y, z); k.scale.setScalar(s); g.add(k); add(k, turn([[0, 0], [0.5, 0], [0.52, 0.06], [0.16, 0.75], [0.16, 1.1], [0.2, 1.13]]), glass, 0, 0, 0); add(k, turn([[0, 0.03], [0.46, 0.03], [0.47, 0.08], [0.3, 0.42], [0, 0.42]]), M(c, 0, 0.2, { transparent: true, opacity: 0.8 }), 0, 0, 0); };
    const [far, A] = mk(), [near, N] = mk(), other = window.PsiCloud.rooms[kind];
    if (other) other({ T, far, near, A, N, M, add, bx, cy, turn, flask, steel, white, dark, glass, BENCH }); else {
    // the room
    add(A, bx(26, 12, 0.2), M('#dfe5ea', 0, 0.9), 0, 2, -7); add(A, bx(26, 0.2, 14), M('#aeb6bf', 0, 0.5), 0, -4.2, -1);
    add(A, bx(4.6, 3.1, 0.1), white, -3.9, 2.3, -6.85); for (const d of [-1.08, 1.08]) add(A, bx(2.0, 2.8, 0.05), new T.MeshBasicMaterial({ color: '#cfe9fb' }), -3.9 + d, 2.3, -6.78);
    add(A, bx(8.4, 0.12, 0.9), white, 3.6, 2.25, -6.4); add(A, bx(8.4, 0.12, 0.9), white, 3.6, 0.75, -6.4); [['#f59e0b', 0.6], ['#34a3a0', 1.7], ['#5b8def', 3.0], ['#d9534f', 5.2]].forEach(([c, x]) => flask(A, x, 0.81, -6.3, 0.85, c)); ['#3f6ea5', '#b5533c', '#4d8a68', '#c99a3a', '#3f6ea5', '#6b7280'].forEach((c, i) => add(A, bx(0.24, 0.95 - 0.08 * (i % 3), 0.6), M(c), 0.9 + i * 0.27, 2.8, -6.4)); [3.6, 4.4, 5.2].forEach((x, i) => add(A, cy(0.26, 0.26, 0.7), M(['#f8fafc', '#7c4a21', '#7c4a21'][i], 0, 0.3), x, 2.66, -6.4));
    add(A, bx(26, 0.16, 2.2), white, 0, -1.5, -5.6); for (let i = 0; i < 12; i++) { add(A, bx(1.95, 2.3, 0.1), M('#b9c7d6', 0, 0.5), -11 + i * 2, -2.75, -4.62); add(A, bx(0.5, 0.05, 0.06), steel, -11 + i * 2, -1.9, -4.54); }
    // electron microscope with its table
    const E = new T.Group(); E.position.set(-3.0, -1.42, -3.6); A.add(E); add(E, bx(2.3, 1.0, 1.7), white, 0, 0.5, 0); add(E, bx(1.9, 0.5, 0.06), M('#94a3b8'), 0, 0.5, 0.86); add(E, cy(0.62, 0.72, 0.75), steel, 0, 1.36, 0); add(E, cy(0.4, 0.55, 0.5), dark, 0, 1.95, 0); add(E, cy(0.4, 0.4, 0.75), white, 0, 2.55, 0); add(E, cy(0.47, 0.47, 0.12), steel, 0, 2.98, 0); add(E, cy(0.3, 0.38, 0.7), white, 0, 3.36, 0); add(E, cy(0.2, 0.3, 0.25), dark, 0, 3.82, 0); add(E, cy(0.17, 0.17, 1.0), steel, 0.75, 1.55, 0.1, { r: [0, 0, Math.PI / 2.6] }); add(E, cy(0.13, 0.13, 0.7), steel, -0.75, 1.4, 0.1, { r: [0, 0, Math.PI / 2] }); add(E, cy(0.2, 0.2, 0.08), M('#0c4a6e', 0.3, 0.2), 0, 1.4, 0.7, { r: [Math.PI / 2, 0, 0] });
    add(A, bx(2.0, 1.3, 0.08), dark, 3.9, -0.05, -4.6); add(A, bx(1.84, 1.14, 0.02), new T.MeshBasicMaterial({ color: '#e6f0fb' }), 3.9, -0.05, -4.54); for (let i = 0; i < 9; i++) add(A, bx(0.1, 0.12 + 0.6 * Math.exp(-((i - 4) ** 2) / 5), 0.02), new T.MeshBasicMaterial({ color: '#2571eb' }), 3.3 + i * 0.15, -0.5 + 0.3 * Math.exp(-((i - 4) ** 2) / 5), -4.52); add(A, cy(0.07, 0.07, 0.6), dark, 3.9, -0.95, -4.65); add(A, bx(0.9, 0.05, 0.5), dark, 3.9, -1.38, -4.6);
    // the front bench, with a round base below the model and the chip that carries the real dot
    add(N, bx(16, 0.16, 5.0), M('#f1f4f7', 0, 0.32), 0, BENCH - 0.08, 0.6); add(N, bx(16, 1.6, 0.1), M('#9fb0c2', 0, 0.5), 0, BENCH - 1.0, 3.0);
    if (kind !== 'bare') { add(N, cy(1.12, 1.2, 0.1, 72), dark, 0.55, BENCH + 0.05, 0); add(N, cy(1.0, 1.0, 0.03, 72), steel, 0.55, BENCH + 0.115, 0); }
    if (kind === 'chip') { add(N, cy(0.55, 0.55, 0.03, 56), M('#dbe7f0', 0, 0.1), CHIP[0], BENCH + 0.02, CHIP[2]); const rim = add(N, new T.TorusGeometry(0.55, 0.02, 10, 64), M('#b7cbdc', 0, 0.1), CHIP[0], BENCH + 0.11, CHIP[2], { r: [Math.PI / 2, 0, 0] }); rim.castShadow = false; add(N, bx(0.42, 0.035, 0.42), M('#4b5568', 0.9, 0.16), CHIP[0], BENCH + 0.055, CHIP[2], { r: [0, 0.5, 0] }); }
    }
    const px = R.getPixelRatio(), z = R.getSize(new T.Vector2()), pic = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; }, [raw, g0] = pic(), [sharp, g1] = pic(), [soft, g2] = pic();
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.setPixelRatio(1); R.setSize(W, H, false); R.setRenderTarget(null); R.render(far, cam); g0.drawImage(R.domElement, 0, 0); g1.filter = 'blur(3.5px)'; g1.drawImage(raw, -8, -8, W + 16, H + 16); g1.filter = 'none'; R.render(near, cam); g1.drawImage(R.domElement, 0, 0); g2.filter = 'blur(7px)'; g2.drawImage(raw, -16, -16, W + 32, H + 32); R.shadowMap.enabled = false; R.setPixelRatio(px); R.setSize(z.x, z.y, false);
    for (const q of [far, near]) q.traverse(k => { if (k.geometry) k.geometry.dispose(); if (k.material) k.material.dispose(); if (k.shadow && k.shadow.map) k.shadow.map.dispose(); }); const url = c => `url(${c.toDataURL('image/jpeg', 0.9)}) center/100% 100%`; return (still[kind] = { sharp: url(sharp), soft: url(soft) });
  };
  const stage = (T, gl) => { const R = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; const sc = new T.Scene(), cam = new T.PerspectiveCamera(28, 600 / 440, 0.5, 60), G = new T.Group(), key = new T.DirectionalLight('#fff6e6', 2); key.position.set(-5, 9, 6); sc.environment = ambience(T, R); sc.environmentIntensity = 0.7; sc.add(G, key, new T.HemisphereLight('#f3f8ff', '#9aa3ad', 0.8)); return { R, sc, cam, G }; };
  window.PsiCloud = { rooms: {}, heat, bar, fog, edges, stage, lab, ambience };

  const BASIS = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0], [.25, .25, .25], [.25, .75, .75], [.75, .25, .75], [.75, .75, .25]];
  const MAT = { si: { name: 'Silicon (m* = 0.26 m₀)', m: 0.26, a: 0.5431, c: ['#f0ad2e', '#f0ad2e'] }, gaas: { name: 'GaAs (m* = 0.067 m₀)', m: 0.067, a: 0.5653, c: ['#f0ad2e', '#9aa7b8'] }, insb: { name: 'InSb (m* = 0.013 m₀)', m: 0.013, a: 0.6479, c: ['#d9773f', '#9aa7b8'] }, free: { name: 'Empty box, free electron (m₀)', m: 1, a: 0 } };
  const FORM = { cube: ['Cube, L × L × L', [1, 1, 1], [4, 4, 4]], brick: ['Rectangular box, L × 0.8L × 1.2L', [1, 0.8, 1.2], [5, 4, 6]] };
  const SHOW = { open: 'Crystal cut open, with the cloud', both: 'Whole crystal, with the cloud', cloud: 'Cloud only', cut: 'Slice through the cloud', atoms: 'Crystal only, no electron' };
  const STEPS = [['1. The crystal', 'atoms', [1, 1, 1]], ['2. Add an electron', 'open', [1, 1, 1]], ['3. Give it energy', 'open', [2, 1, 1]], ['4. Slice it', 'cut', [2, 1, 1]]];

  // lattice(T, hold): draws a piece of crystal, cells = numbers of cells along (x, y towards the viewer, z up); keep(c, P) says which atoms stay
  const lattice = (T, hold) => {
    const aG = new T.SphereGeometry(1, 20, 14), bG = new T.CylinderGeometry(1, 1, 1, 8), M4 = new T.Matrix4(), QI = new T.Quaternion(), v3 = (...a) => new T.Vector3(...a); let key = '';
    return (S, cells, mt, name, keep) => {
      const k = [S, cells, mt, name].join(); if (k === key) return; key = k; [...hold.children].forEach(c => { hold.remove(c); c.material.dispose(); c.dispose(); }); const s = S[0] / cells[0], at = [], up = v3(0, 1, 0), N = [cells[0], cells[2], cells[1]];
      for (let i = 0; i <= N[0]; i++) for (let j = 0; j <= N[1]; j++) for (let l = 0; l <= N[2]; l++) BASIS.forEach((b, q) => { const c = [i + b[0], j + b[1], l + b[2]]; if (c.every((v, z) => v <= N[z] + 1e-6)) { const P = c.map((v, z) => (v - N[z] / 2) * s); if (keep(c, P)) at.push([...P, q > 3 ? 1 : 0]); } });
      for (const kind of [0, 1]) { const L = at.filter(a => a[3] === kind), m = new T.InstancedMesh(aG, new T.MeshStandardMaterial({ color: (MAT[mt] || mt).c[kind], metalness: 0.3, roughness: 0.32 }), L.length); L.forEach((a, i) => m.setMatrixAt(i, M4.compose(v3(a[0], a[1], a[2]), QI, v3(1, 1, 1).multiplyScalar(s * 0.088)))); m.frustumCulled = false; hold.add(m); }
      const B = at.filter(a => a[3]), A = new Map(at.filter(a => !a[3]).map(a => [a.slice(0, 3).map(v => Math.round(v / s * 4 + 200)).join(), a])), bonds = []; for (const b of B) for (const d of [[-1, -1, -1], [-1, 1, 1], [1, -1, 1], [1, 1, -1]]) { const a = A.get(b.slice(0, 3).map((v, i) => Math.round(v / s * 4 + 200) + d[i]).join()); if (a) bonds.push([a, b]); }
      const m = new T.InstancedMesh(bG, new T.MeshStandardMaterial({ color: '#8b97a6', metalness: 0.5, roughness: 0.45 }), Math.max(1, bonds.length)); bonds.forEach(([a, b], i) => { const d = v3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(); m.setMatrixAt(i, M4.compose(v3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new T.Quaternion().setFromUnitVectors(up, d.normalize()), v3(s * 0.026, l, s * 0.026))); }); m.count = bonds.length; m.frustumCulled = false; hold.add(m);
    };
  };
  // drag to turn, pinch to zoom, double tap to reset
  const drag = (gl, S3, soon, first) => {
    const down = new Map(); gl.addEventListener('pointerdown', e => { down.set(e.pointerId, [e.clientX, e.clientY]); gl.setPointerCapture(e.pointerId); first(); }); gl.addEventListener('pointermove', e => { const a = down.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (down.size === 2) { const c = [...down].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - c[0], a[1] - c[1]); if (d0 > 5) S3.zoom(Math.hypot(b[0] - c[0], b[1] - c[1]) / d0); } else { const k = 5.7 / (gl.clientWidth || 600); S3.rot(S3.Y, (b[0] - a[0]) * k); S3.rot(S3.X, (b[1] - a[1]) * k); } down.set(e.pointerId, b); soon(); }); ['pointerup', 'pointercancel'].forEach(n => gl.addEventListener(n, e => down.delete(e.pointerId))); gl.addEventListener('dblclick', () => { S3.reset(); soon(); });
  };
  // white and blue name tags over the 3D picture, 600 × 440
  const tagger = box => { const f = Math.max(1, Math.min(1.6, 520 / (box.clientWidth || 520))), fs = 12.5 * f; return { f, fs, tag: (t, x, y, c = '#0f172a', b = '#ffffff') => { const w = t.length * fs * 0.6 + 12; x = Math.max(w / 2 + 4, Math.min(596 - w / 2, x)); y = Math.max(fs, Math.min(434 - fs, y)); return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - fs * 0.85).toFixed(1)}" width="${w.toFixed(1)}" height="${(fs * 1.7).toFixed(1)}" rx="${(fs * 0.85).toFixed(1)}" fill="${b}" fill-opacity=".9"/>` + txt(x, y + fs * 0.35, t, c, fs.toFixed(1), 'middle', 'font-weight="600"'); } }; };
  const leader = (chip, side) => side.map(q => `<path d="M${chip[0].toFixed(1)} ${chip[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="5 5" stroke-opacity=".75"/>`).join('') + `<circle cx="${chip[0].toFixed(1)}" cy="${chip[1].toFixed(1)}" r="3.5" fill="#1d4ed8" stroke="#fff" stroke-width="1.2"/>`;
  // the case and the white screen of the laboratory monitor
  const SCREEN = `<defs><linearGradient id="ndm" x2="0" y2="1"><stop offset="0" stop-color="#475262"/><stop offset="1" stop-color="#1f2733"/></linearGradient></defs><rect x="2" y="2" width="596" height="436" rx="16" fill="url(#ndm)"/><rect x="16" y="16" width="568" height="398" rx="5" fill="#f8fafc"/><circle cx="300" cy="426" r="3.5" fill="#4ade80"/><path d="M322 26V404" stroke="#cbd5e1"/>`;
  // picture of |ψ|² over a rectangle, n clumps across and m up
  const tiles = {}, tile = (n, m) => { const k = n + ',' + m; if (tiles[k]) return tiles[k]; const c = document.createElement('canvas'), N = 90; c.width = c.height = N; const g = c.getContext('2d'), D = g.createImageData(N, N); for (let j = 0, q = 0; j < N; j++) for (let i = 0; i < N; i++, q += 4) { const v = ((n ? Math.sin(n * Math.PI * (i + 0.5) / N) : 1) * Math.sin(m * Math.PI * (N - 0.5 - j) / N)) ** 2, h = heat(v), a = 1 - Math.exp(-6 * v); for (let e = 0; e < 3; e++) D.data[q + e] = 255 + (h[e] - 255) * a; D.data[q + 3] = 255; } g.putImageData(D, 0, 0); return (tiles[k] = c.toDataURL()); };
  Object.assign(window.PsiCloud, { MAT, CHIP, aim, lattice, drag, tagger, leader, SCREEN, tile });

  window.mountNanoDot3 = function (el, preset = {}) {
    const flat = () => { el.innerHTML = ''; el.classList.remove('stm', 'ndot'); window.mountNanoDot(el, preset); };
    if (!window.loadThree) return flat();
    const { ui } = setup(el, 'Try it: an electron trapped in a nanodot',
      'Follow the four steps, then choose your own values. The dot itself is a few nanometres wide, so an enlarged model stands on the bench. Its golden balls are atoms, drawn larger than they are and fewer in number. Blue shows where the electron is likely to be found: the darker the blue, the higher the chance. Drag the model to turn it. Tap an energy level on the monitor to see its cloud. The monitor shows calculated values.',
      [{ type: 'select', key: 'vw', label: 'Show', value: SHOW[preset.vw] ? preset.vw : 'open', options: Object.entries(SHOW) },
       { type: 'select', key: 'm', label: 'Shape', value: FORM[preset.m] ? preset.m : 'cube', options: Object.entries(FORM).map(([k, f]) => [k, f[0]]) },
       { type: 'select', key: 'ms', label: 'Crystal', value: MAT[preset.ms] ? preset.ms : 'si', options: Object.entries(MAT).map(([k, f]) => [k, f.name]) },
       { key: 'nx', label: 'n_x', min: 1, max: 4, step: 1, value: 1 }, { key: 'ny', label: 'n_y', min: 1, max: 4, step: 1, value: 1 }, { key: 'nz', label: 'n_z', min: 1, max: 4, step: 1, value: 1 },
       { key: 'L', label: 'Side L (nm)', min: 2, max: 20, step: 0.5, value: 7 }], 4, 0, 0);
    el.classList.add('uv', 'stm', 'ndot'); const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n));
    const mk = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; }, pair = mk('div', 'stm-pair'), box = mk('div', 'stm-3d on'), gl = mk('canvas'), over = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tools = mk('div', 'stm-bar'), steps = mk('div', 'stm-bar nd-steps'), say = mk('p', 'nd-say'), svg = ui.svg;
    say.setAttribute('aria-live', 'polite'); svg.before(steps, say, pair); over.setAttribute('viewBox', '0 0 600 440'); svg.setAttribute('viewBox', '0 0 600 440'); svg.style.aspectRatio = '600 / 440'; svg.classList.add('ladder'); box.append(gl, over); pair.append(box, svg); pair.after(tools);
    let S3 = null, spin = false, seen = true, last = 0, due = false;
    const set = (k, v) => { const n = el.querySelector(`[data-k="${k}"]`); n.value = v; ['input', 'change'].forEach(e => n.dispatchEvent(new Event(e, { bubbles: true }))); }, pick = q => ['nx', 'ny', 'nz'].forEach((k, i) => set(k, q[i]));
    const sb = STEPS.map(([t, vw, q]) => { const b = mk('button', 'btn ghost'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { set('vw', vw); pick(q); if (S3) S3.reset(); }); steps.append(b); return b; });
    const memo = {}, states = () => { if (memo[ui.p.m]) return memo[ui.p.m]; const r = FORM[ui.p.m][1], lv = []; for (let a = 1; a <= 8; a++) for (let b = 1; b <= 8; b++) for (let c = 1; c <= 9; c++) { const e = a * a / r[0] ** 2 + b * b / r[1] ** 2 + c * c / r[2] ** 2, l = lv.find(q => Math.abs(q.e - e) < 1e-6); l ? l.q.push([a, b, c]) : lv.push({ e, q: [[a, b, c]] }); } return (memo[ui.p.m] = lv.sort((a, b) => a.e - b.e)); };

    // the picture from above: |ψ|² in the plane of x and y
    const monitor = () => {
      const p = ui.p, n = [p.nx, p.ny, p.nz], r = FORM[p.m][1], e1 = E0 / MAT[p.ms].m / p.L ** 2, lv = states(), cur = n.reduce((t, v, i) => t + v * v / r[i] ** 2, 0), at = lv.findIndex(l => Math.abs(l.e - cur) < 1e-6), me = lv[at], off = p.vw === 'atoms', small = (svg.clientWidth || 520) < 420, fs = small ? 16.5 : 13.5, K = '#0f172a', D = '#475569', B = '#1d4ed8';
      let g = SCREEN;
      const W = 172, H = W * r[1], X = 92, Y = 58; g += txt(X + W / 2, 42, 'The cloud from above', K, fs, 'middle', 'font-weight="600"');
      g += off ? `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#fff"/>` + txt(X + W / 2, Y + H / 2, 'no electron yet', D, fs, 'middle') : `<image href="${tile(p.nx, p.ny)}" x="${X}" y="${Y}" width="${W}" height="${H}" preserveAspectRatio="none"/>`;
      g += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="none" stroke="#27496d" stroke-width="2.5"/>` + txt(X - 12, Y + H / 2 + 4, 'y', K, fs * 1.1, 'end', 'font-weight="600"');
      const y0 = 366, h = 84; if (!off) { let d = `M${X} ${y0}`; for (let i = 0; i <= 120; i++) d += `L${(X + W * i / 120).toFixed(1)} ${(y0 - h * Math.sin(p.nx * Math.PI * i / 120) ** 2).toFixed(1)}`; g += `<path d="${d}Z" fill="#2571eb" fill-opacity=".22"/><path d="${d}" fill="none" stroke="${B}" stroke-width="2.6" stroke-linejoin="round"/>`; for (let i = 1; i < p.nx; i++) g += `<path d="M${X + W * i / p.nx} ${Y}V${y0}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 5"/>`; for (let i = 1; i < p.ny; i++) g += `<path d="M${X} ${Y + H * i / p.ny}h${W}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 5"/>`; }
      g += `<path d="M${X} ${y0 - h - 8}V${y0}H${X + W}V${y0 - h - 8}" fill="none" stroke="#27496d" stroke-width="2.5"/>` + txt(X - 8, y0 - h / 2 - 4, 'chance', D, fs * 0.92, 'end') + txt(X + W / 2, y0 + fs * 1.3, 'position along x', K, fs, 'middle') + ((p.nx > 1 || p.ny > 1) && !off ? txt(X + W / 2, y0 + fs * 2.55, 'red: never found here', '#b91c1c', fs * 0.92, 'middle') : '');
      // a short staircase of energies round the present level
      const from = Math.max(0, Math.min(at - 4, lv.length - 6)), L = lv.slice(from, from + 6), top = L[5].e, bot = from ? L[0].e - 0.4 * (top - L[0].e) : 0, yy = e => 372 - 292 * (e - bot) / (top - bot), pos = []; let pv = 1e9; L.forEach(l => { pv = Math.min(yy(l.e), pv - fs * 1.75); pos.push(pv); }); const lift = Math.max(0, 74 - pos[5]); for (let i = 0; i < 6; i++) pos[i] += lift;
      g += txt(452, 42, 'Energy levels', K, fs, 'middle', 'font-weight="600"');
      L.forEach((l, i) => { const y = pos[i], on = l === me && !off, d = l.q.length, ok = l.q.find(q => q.every(v => v <= 4)), s = 92 / d, c = on ? B : '#94a3b8'; let k = on ? `<rect x="332" y="${y - fs * 0.95}" width="244" height="${fs * 1.9}" rx="6" fill="#dbeafe"/>` : ''; for (let q = 0; q < d; q++) k += `<rect x="${(342 + q * s + 1).toFixed(1)}" y="${(y - 2).toFixed(1)}" width="${(s - 2.5).toFixed(1)}" height="4" rx="2" fill="${c}"/>`; if (on) { const q = Math.max(0, l.q.findIndex(v => v.join() === n.join())); k += `<circle cx="${(342 + (q + 0.5) * s).toFixed(1)}" cy="${y - 1}" r="6.5" fill="#0f1769" stroke="#fff" stroke-width="1.5"/>`; }
        k += txt(444, y + fs * 0.36, `${f2(l.e, p.m === 'cube' ? 0 : 1)} E₀`, on ? B : K, fs, 'start', on ? 'font-weight="700"' : '') + txt(570, y + fs * 0.36, d > 1 ? `${d} states` : '1 state', on ? B : D, fs * 0.94, 'end'); g += ok ? `<g data-q="${ok.join()}" style="cursor:pointer">${k}<rect x="330" y="${y - fs * 0.9}" width="248" height="${fs * 1.8}" fill="transparent"/></g>` : k; });
      g += txt(452, 400, off ? 'empty dot' : `now: ${eV(e1 * cur)}`, off ? D : B, fs * 1.05, 'middle', 'font-weight="700"'); svg.innerHTML = SB(g);
      sb.forEach((b, i) => { const on = STEPS[i][1] === p.vw && STEPS[i][2].join() === n.join(); b.classList.toggle('ghost', !on); b.setAttribute('aria-pressed', on); });
      const many = [['x', p.nx], ['y', p.ny], ['z', p.nz]], total = p.nx * p.ny * p.nz, gaps = many.filter(q => q[1] > 1).map(q => q[0]).join(' and ');
      say.textContent = off ? 'The dot is a tiny piece of crystal. Its surface is a wall that an electron cannot cross.' : (n.join() === '1,1,1' ? 'The electron is trapped in the box in its lowest state, (1,1,1). It is most likely to be near the middle, and it is never found at the walls.' : `State (${n.join(', ')}): the cloud has ${total} parts, ${many.map(q => `${q[1]} along ${q[0]}`).join(', ')}. Between two parts along ${gaps} the electron is never found.`) + (me && me.q.length > 1 ? ` ${me.q.length} states share this energy.` : '') + (p.vw === 'cut' && !off ? ' The slice goes through the darkest part of the cloud.' : '');
      RO(ui, [['Energy E', off ? 'no electron' : eV(e1 * cur)], ['E₀ = h²/8m*L²', eV(e1)], ['E / E₀', off ? '–' : f2(cur, p.m === 'cube' ? 0 : 2)], ['States with this energy', off ? '–' : me ? me.q.length : 1], ['Lowest energy E₁₁₁', eV(e1 * lv[0].e)], ['Atoms in the real dot', p.ms === 'free' ? 'none' : (v => v > 1e4 ? 'about ' + Math.round(v / 1000) + ' thousand' : 'about ' + Math.round(v / 10) * 10)(8 * r[0] * r[1] * r[2] * (p.L / MAT[p.ms].a) ** 3)]]);
    };
    svg.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (!t) return; if (ui.p.vw === 'atoms') set('vw', 'open'); pick(t.dataset.q.split(',').map(Number)); });
    const labels = (L, chip, side, hi) => { const { f, fs, tag } = tagger(box);
      let g = leader(chip, side) + tag('The real dot is on this chip', chip[0], chip[1] + 30 + fs * 0.6) + tag('Enlarged model', hi[0], hi[1] - fs * 1.3); for (const [t, x, y] of L) g += tag(t, x, y, '#ffffff', '#27496d'); const w = 158 * Math.min(1.35, f); over.innerHTML = SB(g + (ui.p.vw === 'atoms' ? '' : bar(584 - w, 402, w, Math.min(fs, 17)))); };
    const paint = () => { monitor(); if (S3) S3.draw(); else over.innerHTML = txt(300, 220, 'Loading the lab', DIM, 14); }, soon = () => { if (due) return; due = true; requestAnimationFrame(() => { due = false; if (el.isConnected) paint(); }); };

    const build = async () => {
      const T = await window.loadThree(); if (!el.isConnected) return; const { R, sc, cam, G } = stage(T, gl); gl.style.background = lab(T, R, sc.environment).sharp; const cloud = fog(T), edge = edges(T, G), v3 = (...a) => new T.Vector3(...a); G.add(cloud.mesh);
      const glass = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#7fb2d9', transparent: true, opacity: 0.1, side: T.BackSide, depthWrite: false })); glass.renderOrder = 1; G.add(glass);
      const hold = new T.Group(); G.add(hold);
      const crystal = lattice(T, hold);
      const start = () => new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), 0.12).multiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), -0.52)); G.quaternion.copy(start()); let zoom = 1;
      const rot = (ax, a) => G.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(ax, a)).normalize(), proj = (x, y, z) => { const q = G.localToWorld(v3(x, y, z)).project(cam); return [(q.x + 1) * 300, (1 - q.y) * 220]; };
      S3 = {
        draw() {
          const w = gl.clientWidth; if (!w) return; const h = Math.round(w * 440 / 600), q = R.getSize(new T.Vector2()); R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); if (q.x !== w || q.y !== h) R.setSize(w, h, false);
          const p = ui.p, [, r, cells] = FORM[p.m], K = 2.0 / Math.max(...r) * (p.m === 'cube' ? 1 : 1.1), S = [r[0] * K, r[2] * K, r[1] * K], cut = p.vw === 'cut', zc = cloud.box(...S, [p.nx, p.nz, p.ny], cut);
          edge.set(...S); glass.scale.set(...S); hold.visible = p.vw !== 'cloud' && p.ms !== 'free'; if (hold.visible) crystal(S, cells, p.ms, [p.vw, cut && zc].join(), (c, P) => !(cut && P[2] > zc + 1e-6) && !(p.vw === 'open' && c[1] > 1 + 1e-6 && c[2] > 1 + 1e-6)); cloud.mesh.visible = p.vw !== 'atoms'; aim(cam); G.position.set(0.55, 0.28, 0); G.scale.setScalar(zoom); G.updateMatrixWorld(true); cloud.render(R, sc, cam);
          const [a, b, c] = S.map(v => v / 2), nm = v => f2(v, v % 1 ? 1 : 0) + ' nm', all = []; for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) all.push(proj(i * a, j * b, k * c)); all.sort((u, v) => u[0] - v[0]); const lf = all.slice(0, 4).sort((u, v) => u[1] - v[1]), hi = [...all].sort((u, v) => u[1] - v[1])[0], cp = v3(CHIP[0], CHIP[1] + 0.08, CHIP[2]).project(cam);
          labels([[`x: ${nm(p.L * r[0])}`, ...proj(0, -b - 0.16, c + 0.1)], [`y: ${nm(p.L * r[1])}`, ...proj(a + 0.2, -b - 0.12, 0)], [`z: ${nm(p.L * r[2])}`, ...proj(a + 0.3, 0.1, -c)]], [(cp.x + 1) * 300, (1 - cp.y) * 220], [lf[0], lf[3]], hi);
        },
        rot, X: v3(1, 0, 0), Y: v3(0, 1, 0), zoom(f) { zoom = Math.max(0.6, Math.min(1.8, zoom * f)); }, reset() { G.quaternion.copy(start()); zoom = 1; }, up: () => v3(0, 1, 0).applyQuaternion(G.quaternion),
        dispose() { cloud.dispose(); sc.environment.dispose(); sc.traverse(k => { if (k.geometry) k.geometry.dispose(); }); R.dispose(); R.forceContextLoss(); },
      };
      gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', 'Laboratory bench with an enlarged model of the nanodot: a box with the crystal and the probability cloud of the electron');
      const button = (t, f, l, c = 'btn ghost') => { const b = mk('button', c); b.type = 'button'; b.textContent = t; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', () => { f(); soon(); }); tools.append(b); return b; };
      const tb = button('▶ Sway', () => { spin = !spin; go(); }, '', 'btn'), go = () => { tb.textContent = spin ? '❚❚ Stop' : '▶ Sway'; if (spin) { last = performance.now(); requestAnimationFrame(tick); } }, tick = t => { if (!spin || !el.isConnected || !S3) return; if (seen) { S3.rot(S3.up(), Math.min(0.08, (t - last) / 1000) * 0.5 * Math.cos(t / 1800)); S3.draw(); } last = t; requestAnimationFrame(tick); };
      button('+', () => S3.zoom(1.2), 'Move closer'); button('−', () => S3.zoom(1 / 1.2), 'Move away'); button('Reset view', () => S3.reset());
      drag(gl, S3, soon, () => { if (spin) { spin = false; go(); } });
      if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(gl);
      paint();
    };
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); spin = false; if (S3) { S3.dispose(); S3 = null; } return; } soon(); }); ro.observe(svg); }
    ui.onChange(soon); paint(); build().catch(e => { console.warn('3D view not available, using the flat drawing.', e); S3 = null; flat(); });
  };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanodot: window.mountNanoDot3 });
}
