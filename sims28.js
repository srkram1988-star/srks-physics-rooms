// The electron trapped in a nanodot, in 3D (Chattopadhyay & Banerjee 5.3.6d): a glass box with the silicon crystal inside
// and |ψ|² as a glowing cloud. window.PsiCloud holds the parts that sims27.js uses too. Without WebGL the drawing of sims20.js appears.
{
  const { f2 } = window.SimKit, { txt, ln } = window.Sims9Kit, { SB, RO, setup, E0, eV, DIM, INK } = window.NanoKit;
  // strength of the probability: plum, magenta, coral, amber, cream. The crystal stays in cool colours, so the cloud stands out.
  const STOPS = [[0, 66, 20, 110], [0.2, 134, 25, 173], [0.42, 225, 29, 116], [0.63, 251, 96, 82], [0.82, 253, 186, 62], [1, 255, 250, 225]];
  const heat = t => { let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++; const a = STOPS[i], b = STOPS[i + 1], f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * f)); };
  const bar = (x, y, w, fs = 12) => { return `<defs><linearGradient id="psibar">${STOPS.map(q => `<stop offset="${q[0]}" stop-color="rgb(${q.slice(1)})"/>`).join('')}</linearGradient></defs><rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="url(#psibar)"/>` + txt(x, y - 7, 'Probability |ψ|²', INK, fs, 'start') + txt(x, y + 13 + fs * 0.7, 'zero', DIM, fs * 0.9, 'start') + txt(x + w, y + 13 + fs * 0.7, 'largest', DIM, fs * 0.9, 'end'); };
  const GLSL = `uniform sampler2D uDepth; uniform vec2 uRes; uniform vec3 uN; uniform vec3 uH; uniform vec4 uSph; uniform float uMode, uCut, uY, uNear, uFar; varying vec3 vP; varying float vZ; varying vec3 vO;
    vec3 heat(float t){ ${STOPS.slice(1).map((b, i) => { const a = STOPS[i], c = q => `vec3(${q.slice(1).map(v => (v / 255).toFixed(4)).join(',')})`; return `if(t<${b[0].toFixed(3)}) return mix(${c(a)},${c(b)},(t-${a[0].toFixed(3)})/${(b[0] - a[0]).toFixed(3)});`; }).join(' ')} return vec3(1.,.98,.882); }
    float psi2(vec3 p){ if(uMode<.5){ vec3 s=sin(uN*3.14159265*(p+.5)); s*=s; return s.x*s.y*s.z; }
      float r=length(p)*2.; if(r>=1.) return 0.; float q=max(r*uSph.x,.02), c=p.y*2./max(r,.0001), j, a;
      if(uSph.y<.5){ j=sin(q)/q; a=1.; } else if(uSph.y<1.5){ j=sin(q)/(q*q)-cos(q)/q; a=c; } else { j=(3./(q*q)-1.)*sin(q)/q-3.*cos(q)/(q*q); a=(3.*c*c-1.)/2.; } return j*j*a*a*uSph.z; }
    void main(){ vec3 d=vP-vO, a=(vec3(-.5)-vO)/d, b=(vec3(.5)-vO)/d, lo=min(a,b), hi=max(a,b); float t0=max(max(lo.x,lo.y),max(lo.z,0.)), t1=min(min(hi.x,hi.y),hi.z);
      float dz=texture2D(uDepth,gl_FragCoord.xy/uRes).x, z=uNear*uFar/((uFar-uNear)*dz-uFar); t1=min(t1,z/vZ); if(t1<=t0) discard;
      if(uCut>.5){ float t=(uY-vO.z)/d.z; if(t<t0-.0001||t>t1+.0001) discard; float v=psi2(vO+t*d); gl_FragColor=vec4(heat(v)*.94,.94); return; }
      float L=length(d*uH*2.)*(t1-t0), dt=(t1-t0)/70., best=0., sum=0.; for(int i=0;i<70;i++){ float v=psi2(vO+(t0+(float(i)+.5)*dt)*d); best=max(best,v); sum+=v*sqrt(v); }
      sum*=L/70.; float al=.93*(1.-exp(-4.2*sum-1.5*best)); if(al<.004) discard; gl_FragColor=vec4(heat(best)*al,al); }`;

  // fog(T): the cloud. Give it the opaque scene once a frame, so that atoms in front of the cloud hide it and atoms behind shine through it.
  const fog = T => {
    const u = { uDepth: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uN: { value: new T.Vector3(1, 1, 1) }, uH: { value: new T.Vector3(1, 1, 1) }, uSph: { value: { x: Math.PI, y: 0, z: 1, w: 0 } }, uMode: { value: 0 }, uCut: { value: 0 }, uY: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 100 } };
    const m = new T.ShaderMaterial({ uniforms: u, side: T.BackSide, transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: 'varying vec3 vP; varying float vZ; varying vec3 vO; void main(){ vP=position; vO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; vec4 q=modelViewMatrix*vec4(position,1.); vZ=q.z; gl_Position=projectionMatrix*q; }', fragmentShader: GLSL });
    const mesh = new T.Mesh(new T.BoxGeometry(1, 1, 1), m); mesh.renderOrder = 5; mesh.frustumCulled = false; let rt = null;
    return {
      mesh,
      // sides in scene units (x, up, towards the viewer); n in the same order; cut: peak plane nearest to the viewer
      box(sx, sy, sz, n, cut) { mesh.scale.set(sx, sy, sz); u.uH.value.set(sx / 2, sy / 2, sz / 2); u.uN.value.set(...n); u.uMode.value = 0; u.uCut.value = cut ? 1 : 0; u.uY.value = 0.5 - 1 / (2 * n[2]); return u.uY.value * sz; },
      sphere(d, chi, l) { mesh.scale.set(d, d, d); u.uH.value.set(d / 2, d / 2, d / 2); u.uMode.value = 1; u.uCut.value = 0; let m = 0; for (let i = 1; i <= 300; i++) { const q = Math.max(0.02, chi * i / 300), s = Math.sin(q), c = Math.cos(q), j = l === 0 ? s / q : l === 1 ? s / (q * q) - c / q : (3 / (q * q) - 1) * s / q - 3 * c / (q * q); m = Math.max(m, j * j); } if (l === 0) m = 1; u.uSph.value = { x: chi, y: l, z: 1 / m, w: 0 }; },
      render(R, sc, cam) {
        const s = R.getDrawingBufferSize(new T.Vector2()); if (!rt || rt.width !== s.x || rt.height !== s.y) { if (rt) { rt.depthTexture.dispose(); rt.dispose(); } rt = new T.WebGLRenderTarget(s.x, s.y, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); rt.depthTexture = new T.DepthTexture(s.x, s.y, T.UnsignedIntType); }
        const v = mesh.visible; mesh.visible = false; R.setRenderTarget(rt); R.clear(); R.render(sc, cam); R.setRenderTarget(null); mesh.visible = v; u.uDepth.value = rt.depthTexture; u.uRes.value.set(s.x, s.y); u.uNear.value = cam.near; u.uFar.value = cam.far; R.render(sc, cam);
      },
      dispose() { if (rt) { rt.depthTexture.dispose(); rt.dispose(); } m.dispose(); mesh.geometry.dispose(); },
    };
  };
  // glowing edges of the box
  const edges = (T, p) => { const m = new T.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.85, toneMapped: false }), h = new T.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.16, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), g = new T.CylinderGeometry(1, 1, 1, 10), k = [], q = [new T.Quaternion(), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI / 2), new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), Math.PI / 2)];
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) for (const t of [-1, 1]) for (const [mm, r] of [[m, 0.012], [h, 0.04]]) { const e = new T.Mesh(g, mm); e.quaternion.copy(q[a]); p.add(e); k.push([e, a, s, t, r]); }
    return { set(sx, sy, sz) { for (const [e, a, s, t, r] of k) { e.scale.set(r, a === 0 ? sy : a === 1 ? sx : sz, r); e.position.set(a === 1 ? 0 : s * sx / 2, a === 0 ? 0 : a === 1 ? s * sy / 2 : t * sy / 2, a === 2 ? 0 : t * sz / 2); } }, show(v) { k.forEach(([e]) => { e.visible = v; }); } }; };
  const stage = (T, gl) => { const R = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; const sc = new T.Scene(), cam = new T.PerspectiveCamera(28, 600 / 440, 0.5, 60), G = new T.Group(), key = new T.DirectionalLight('#ffffff', 2.4), rim = new T.DirectionalLight('#a78bfa', 1.6); key.position.set(-4, 7, 7); rim.position.set(6, -2, -5); sc.add(G, key, rim, new T.HemisphereLight('#e0f2fe', '#312e81', 1.1)); return { R, sc, cam, G }; };
  window.PsiCloud = { heat, bar, fog, edges, stage };

  const BASIS = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0], [.25, .25, .25], [.25, .75, .75], [.75, .25, .75], [.75, .75, .25]];
  const MAT = { si: { name: 'Silicon (m* = 0.26 m₀)', m: 0.26, a: 0.5431, c: ['#67e8f9', '#67e8f9'] }, gaas: { name: 'GaAs (m* = 0.067 m₀)', m: 0.067, a: 0.5653, c: ['#a5b4fc', '#5eead4'] }, insb: { name: 'InSb (m* = 0.013 m₀)', m: 0.013, a: 0.6479, c: ['#f0abfc', '#7dd3fc'] }, free: { name: 'Empty box, free electron (m₀)', m: 1, a: 0 } };
  const FORM = { cube: ['Cube, L × L × L', [1, 1, 1], [4, 4, 4]], brick: ['Rectangular box, L × 0.8L × 1.2L', [1, 0.8, 1.2], [5, 4, 6]] };
  const SHOW = { both: 'Cloud in the crystal', cloud: 'Cloud only', cut: 'Slice through the box' }, CLS = d => d === 1 ? '#67e8f9' : d <= 3 ? '#c4b5fd' : '#f9a8d4';

  window.mountNanoDot3 = function (el, preset = {}) {
    const flat = () => { el.innerHTML = ''; el.classList.remove('stm', 'ndot'); window.mountNanoDot(el, preset); };
    if (!window.loadThree) return flat();
    const { ui } = setup(el, 'Try it: an electron trapped in a nanodot',
      'The balls are the atoms of the crystal, drawn much larger than they are, so only a few cells fit in the box. The glowing cloud shows where the electron is likely to be: plum is a small probability and cream is the largest. Each quantum number sets the number of clumps along one side. Drag to turn the box. Tap an energy level to see its cloud.',
      [{ type: 'select', key: 'm', label: 'Shape', value: FORM[preset.m] ? preset.m : 'cube', options: Object.entries(FORM).map(([k, f]) => [k, f[0]]) },
       { type: 'select', key: 'ms', label: 'Crystal', value: MAT[preset.ms] ? preset.ms : 'si', options: Object.entries(MAT).map(([k, f]) => [k, f.name]) },
       { type: 'select', key: 'vw', label: 'Show', value: preset.vw || 'both', options: Object.entries(SHOW) },
       { key: 'nx', label: 'n_x', min: 1, max: 4, step: 1, value: 2 }, { key: 'ny', label: 'n_y', min: 1, max: 4, step: 1, value: 1 }, { key: 'nz', label: 'n_z', min: 1, max: 4, step: 1, value: 1 },
       { key: 'L', label: 'Side L (nm)', min: 2, max: 20, step: 0.5, value: 7 }], 4, 0, 0);
    el.classList.add('uv', 'stm', 'ndot'); const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n));
    const mk = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; }, pair = mk('div', 'stm-pair'), box = mk('div', 'stm-3d on'), gl = mk('canvas'), over = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tools = mk('div', 'stm-bar'), svg = ui.svg;
    svg.before(pair); over.setAttribute('viewBox', '0 0 600 440'); svg.setAttribute('viewBox', '0 0 600 440'); svg.style.aspectRatio = '600 / 440'; svg.classList.add('ladder'); box.append(gl, over); pair.append(box, svg); pair.after(tools);
    let S3 = null, spin = false, seen = true, last = 0, due = false;
    const memo = {}, states = () => { if (memo[ui.p.m]) return memo[ui.p.m]; const r = FORM[ui.p.m][1], lv = []; for (let a = 1; a <= 8; a++) for (let b = 1; b <= 8; b++) for (let c = 1; c <= 9; c++) { const e = a * a / r[0] ** 2 + b * b / r[1] ** 2 + c * c / r[2] ** 2, l = lv.find(q => Math.abs(q.e - e) < 1e-6); l ? l.q.push([a, b, c]) : lv.push({ e, q: [[a, b, c]] }); } return (memo[ui.p.m] = lv.sort((a, b) => a.e - b.e)); };
    const pick = q => { ['nx', 'ny', 'nz'].forEach((k, i) => { const n = el.querySelector(`[data-k="${k}"]`); n.value = q[i]; n.dispatchEvent(new Event('input', { bubbles: true })); }); };

    const ladder = () => {
      const p = ui.p, n = [p.nx, p.ny, p.nz], r = FORM[p.m][1], e1 = E0 / MAT[p.ms].m / p.L ** 2, lv = states(), cur = n.reduce((t, v, i) => t + v * v / r[i] ** 2, 0), me = lv.find(l => Math.abs(l.e - cur) < 1e-6), top = Math.max(p.m === 'cube' ? 22.6 : 17, cur * 1.08), Y = e => 372 - 306 * e / top, small = (svg.clientWidth || 520) < 420, fs = small ? 17 : 12.5;
      let g = `<defs><linearGradient id="ndb" x2="0" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#0b1022"/></linearGradient><filter id="ndg" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="600" height="440" rx="12" fill="url(#ndb)"/>` + txt(24, 32, 'Energy levels', INK, fs * 1.15, 'start', 'font-weight="600"') + txt(576, 32, `now: (${n.join(', ')}), ${eV(e1 * cur)}`, '#fde68a', fs * 1.05, 'end', 'font-weight="600"');
      let ly = 1e9; const keep = Y(cur), gap = fs * 1.15; lv.filter(l => l.e <= top).forEach(l => { const y = Y(l.e), on = l === me, d = l.q.length, c = on ? '#fde047' : CLS(d), X = 118, w = 210, s = w / d, ok = l.q[0].every(v => v <= 4) ? l.q[0] : l.q.find(q => q.every(v => v <= 4)); let h = ''; if (on) h += `<rect x="${X}" y="${y - 3}" width="${w}" height="6" fill="#facc15" filter="url(#ndg)"/>`; for (let i = 0; i < d; i++) { const mine = on && l.q[i].join() === n.join(); h += `<rect x="${(X + i * s + 2).toFixed(1)}" y="${(y - (on ? 2.5 : 1.5)).toFixed(1)}" width="${(s - 4).toFixed(1)}" height="${on ? 5 : 3}" rx="1.5" fill="${mine ? '#fff7d6' : c}" fill-opacity="${on ? 1 : 0.85}"/>`; }
        if (on || (ly - y > gap && Math.abs(y - keep) > gap)) { const q = l.q.slice(0, 1).map(v => `(${v.join(',')})`)[0]; h += txt(X - 12, y + fs * 0.35, f2(l.e, p.m === 'cube' ? 0 : 1), on ? '#fde047' : DIM, fs, 'end') + txt(X + w + 14, y + fs * 0.35, on ? `${d} state${d > 1 ? 's' : ''} share it` : d > 1 ? `${q} + ${d - 1} more` : q, on ? '#fde047' : DIM, fs, 'start'); ly = y; }
        g += ok ? `<g data-q="${ok.join()}" style="cursor:pointer">${h}<rect x="60" y="${(y - 7).toFixed(1)}" width="500" height="14" fill="transparent"/></g>` : h; });
      g += txt(24, 60, 'E / E₀', DIM, fs, 'start') + [['1 state', CLS(1)], ['2 or 3 states', CLS(3)], ['4 or more', CLS(6)]].map(([t, c], i) => `<rect x="${24 + i * (small ? 185 : 150)}" y="${414 - 5}" width="22" height="4" rx="2" fill="${c}"/>` + txt(54 + i * (small ? 185 : 150), 415, t, DIM, fs * 0.95, 'start')).join('');
      svg.innerHTML = SB(g); RO(ui, [['Energy E', eV(e1 * cur)], ['E₀ = h²/8m*L²', eV(e1)], ['E / E₀', f2(cur, p.m === 'cube' ? 0 : 2)], ['Degeneracy (spin left out)', me ? me.q.length : 1], ['Ground state E₁₁₁', eV(e1 * lv[0].e)], ['Atoms in a real dot', p.ms === 'free' ? 'none' : (v => v > 1e4 ? 'about ' + Math.round(v / 1000) + ' thousand' : 'about ' + Math.round(v / 10) * 10)(8 * r[0] * r[1] * r[2] * (p.L / MAT[p.ms].a) ** 3)]]);
    };
    svg.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (t) pick(t.dataset.q.split(',').map(Number)); });
    const labels = L => { const fs = 13 * Math.max(1, Math.min(1.7, 520 / (box.clientWidth || 520))); let g = ''; for (const [t, x, y, c] of L) g += txt(x, y + fs * 0.35, t, c, fs.toFixed(1), 'middle', 'font-weight="600" stroke="#0b1022" stroke-width="3" paint-order="stroke"'); over.innerHTML = SB(g + bar(20, 398, 150 * Math.min(1.4, fs / 13), fs * 0.92)); };
    const paint = () => { ladder(); if (S3) S3.draw(); else over.innerHTML = txt(300, 220, 'Loading the 3D view', DIM, 14); }, soon = () => { if (due) return; due = true; requestAnimationFrame(() => { due = false; if (el.isConnected) paint(); }); };

    const build = async () => {
      const T = await window.loadThree(); if (!el.isConnected) return; const { R, sc, cam, G } = stage(T, gl), cloud = fog(T), edge = edges(T, G), v3 = (...a) => new T.Vector3(...a), M4 = new T.Matrix4(), QI = new T.Quaternion(); G.add(cloud.mesh);
      const glass = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.07, side: T.BackSide, depthWrite: false })); glass.renderOrder = 1; G.add(glass);
      const aG = new T.SphereGeometry(1, 20, 14), bG = new T.CylinderGeometry(1, 1, 1, 8), hold = new T.Group(); G.add(hold); let key = '';
      const crystal = (S, cells, mt, zc) => {
        const k = [S, mt, zc].join(); if (k === key) return; key = k; [...hold.children].forEach(c => { hold.remove(c); c.material.dispose(); c.dispose(); }); const s = S[0] / cells[0], at = [], up = v3(0, 1, 0), N = [cells[0], cells[2], cells[1]];
        for (let i = 0; i <= N[0]; i++) for (let j = 0; j <= N[1]; j++) for (let l = 0; l <= N[2]; l++) BASIS.forEach((b, q) => { const c = [i + b[0], j + b[1], l + b[2]]; if (c.every((v, z) => v <= N[z] + 1e-6)) { const P = c.map((v, z) => (v - N[z] / 2) * s); if (P[2] <= zc + 1e-6) at.push([...P, q > 3 ? 1 : 0]); } });
        for (const kind of [0, 1]) { const L = at.filter(a => a[3] === kind), m = new T.InstancedMesh(aG, new T.MeshStandardMaterial({ color: MAT[mt].c[kind], metalness: 0.35, roughness: 0.28 }), L.length); L.forEach((a, i) => m.setMatrixAt(i, M4.compose(v3(a[0], a[1], a[2]), QI, v3(1, 1, 1).multiplyScalar(s * 0.088)))); m.frustumCulled = false; hold.add(m); }
        const B = at.filter(a => a[3]), A = new Map(at.filter(a => !a[3]).map(a => [a.slice(0, 3).map(v => Math.round(v / s * 4 + 200)).join(), a])), bonds = []; for (const b of B) for (const d of [[-1, -1, -1], [-1, 1, 1], [1, -1, 1], [1, 1, -1]]) { const a = A.get(b.slice(0, 3).map((v, i) => Math.round(v / s * 4 + 200) + d[i]).join()); if (a) bonds.push([a, b]); }
        const m = new T.InstancedMesh(bG, new T.MeshStandardMaterial({ color: '#7c8fb8', metalness: 0.2, roughness: 0.45 }), Math.max(1, bonds.length)); bonds.forEach(([a, b], i) => { const d = v3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(); m.setMatrixAt(i, M4.compose(v3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new T.Quaternion().setFromUnitVectors(up, d.normalize()), v3(s * 0.026, l, s * 0.026))); }); m.count = bonds.length; m.frustumCulled = false; hold.add(m);
      };
      const start = () => new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), 0.34).multiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), -0.52)); G.quaternion.copy(start()); let zoom = 1;
      const rot = (ax, a) => G.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(ax, a)).normalize(), proj = (x, y, z) => { const q = G.localToWorld(v3(x, y, z)).project(cam); return [(q.x + 1) * 300, (1 - q.y) * 220]; };
      S3 = {
        draw() {
          const w = gl.clientWidth; if (!w) return; const h = Math.round(w * 440 / 600), q = R.getSize(new T.Vector2()); R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); if (q.x !== w || q.y !== h) R.setSize(w, h, false);
          const p = ui.p, [, r, cells] = FORM[p.m], K = 2.3 / Math.max(...r) * (p.m === 'cube' ? 1 : 1.1), S = [r[0] * K, r[2] * K, r[1] * K], cut = p.vw === 'cut', zc = cloud.box(...S, [p.nx, p.nz, p.ny], cut);
          edge.set(...S); glass.scale.set(...S); hold.visible = p.vw !== 'cloud' && p.ms !== 'free'; if (hold.visible) crystal(S, cells, p.ms, cut ? zc : 9); cam.position.set(0, 0, 8.3 / zoom); cam.updateMatrixWorld(); G.updateMatrixWorld(true); cloud.render(R, sc, cam);
          const [a, b, c] = S.map(v => v / 2), nm = v => f2(v, v % 1 ? 1 : 0) + ' nm'; labels([[`x: ${nm(p.L * r[0])}`, ...proj(0, -b - 0.2, c + 0.12), '#e0f2fe'], [`y: ${nm(p.L * r[1])}`, ...proj(a + 0.22, -b - 0.16, 0), '#e0f2fe'], [`z: ${nm(p.L * r[2])}`, ...proj(-a - 0.28, 0, c), '#e0f2fe']]);
        },
        rot, X: v3(1, 0, 0), Y: v3(0, 1, 0), zoom(f) { zoom = Math.max(0.7, Math.min(3, zoom * f)); }, reset() { G.quaternion.copy(start()); zoom = 1; }, up: () => v3(0, 1, 0).applyQuaternion(G.quaternion),
        dispose() { cloud.dispose(); sc.traverse(k => { if (k.geometry) k.geometry.dispose(); }); R.dispose(); R.forceContextLoss(); },
      };
      gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', 'Three-dimensional box with the crystal and the probability cloud of the electron');
      const button = (t, f, l, c = 'btn ghost') => { const b = mk('button', c); b.type = 'button'; b.textContent = t; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', () => { f(); soon(); }); tools.append(b); return b; };
      const tb = button('▶ Turn', () => { spin = !spin; go(); }, '', 'btn'), go = () => { tb.textContent = spin ? '❚❚ Stop' : '▶ Turn'; if (spin) { last = performance.now(); requestAnimationFrame(tick); } }, tick = t => { if (!spin || !el.isConnected || !S3) return; if (seen) { S3.rot(S3.up(), Math.min(0.08, (t - last) / 1000) * 0.45); S3.draw(); } last = t; requestAnimationFrame(tick); };
      button('+', () => S3.zoom(1.2), 'Move closer'); button('−', () => S3.zoom(1 / 1.2), 'Move away'); button('Reset view', () => S3.reset());
      const down = new Map(); gl.addEventListener('pointerdown', e => { down.set(e.pointerId, [e.clientX, e.clientY]); gl.setPointerCapture(e.pointerId); if (spin) { spin = false; go(); } }); gl.addEventListener('pointermove', e => { const a = down.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (down.size === 2) { const c = [...down].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - c[0], a[1] - c[1]); if (d0 > 5) S3.zoom(Math.hypot(b[0] - c[0], b[1] - c[1]) / d0); } else { const k = 5.7 / (gl.clientWidth || 600); S3.rot(S3.Y, (b[0] - a[0]) * k); S3.rot(S3.X, (b[1] - a[1]) * k); } down.set(e.pointerId, b); soon(); }); ['pointerup', 'pointercancel'].forEach(n => gl.addEventListener(n, e => down.delete(e.pointerId))); gl.addEventListener('dblclick', () => { S3.reset(); soon(); });
      if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(gl);
      S3.draw(); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { spin = true; go(); }
    };
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); spin = false; if (S3) { S3.dispose(); S3 = null; } return; } soon(); }); ro.observe(svg); }
    ui.onChange(soon); paint(); build().catch(e => { console.warn('3D view not available, using the flat drawing.', e); S3 = null; flat(); });
  };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanodot: window.mountNanoDot3 });
}
