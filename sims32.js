// Quantum confinement effect (Chattopadhyay & Banerjee 5.3.6h and i) in the laboratory of sims28.js:
// an exciton made by light inside a nanoparticle, and bottles of quantum dots whose size sets the colour of their light.
{
  const { f2 } = window.SimKit, { txt } = window.Sims9Kit, { SB, RO, setup, E0, eV, DIM } = window.NanoKit, P = window.PsiCloud, K = '#0f172a', D = '#475569', B = '#1d4ed8', RED = '#e11d48', GOLD = '#b45309', KT = 25.85;
  const SEMI = { CdSe: { me: 0.13, mh: 0.45, ep: 9.5, Eg: 1.74, c: ['#f0ad2e', '#9aa7b8'] }, CdS: { me: 0.19, mh: 0.8, ep: 5.7, Eg: 2.42, c: ['#f0ad2e', '#e8d44d'] }, GaAs: { me: 0.067, mh: 0.45, ep: 12.9, Eg: 1.42, c: ['#d9773f', '#9aa7b8'] }, ZnO: { me: 0.19, mh: 1.21, ep: 8.5, Eg: 3.37, c: ['#8fa3bf', '#e2574c'] } };
  const exc = s => { const mu = s.me * s.mh / (s.me + s.mh); return { mu, a: 0.0529177 * s.ep / mu, Eb: 13.6057 * mu / s.ep ** 2, re: s.mh / (s.me + s.mh), rh: s.me / (s.me + s.mh) }; };
  const nm = v => f2(v, Math.abs(v % 1) > 0.04 && v < 100 ? 1 : 0) + ' nm', clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  // approximate colour of light of wavelength l (nm); outside the visible range a dull violet or brown
  const light = l => { if (l < 380) return '#7c6fb0'; if (l > 780) return '#6b3a3a'; const f = l < 440 ? [(440 - l) / 60, 0, 1] : l < 490 ? [0, (l - 440) / 50, 1] : l < 510 ? [0, 1, (510 - l) / 20] : l < 580 ? [(l - 510) / 70, 1, 0] : l < 645 ? [1, (645 - l) / 65, 0] : [1, 0, 0]; return `rgb(${f.map(v => Math.round(235 * v ** 0.8)).join(',')})`; }, kindOf = l => l < 380 ? 'ultraviolet, invisible' : l > 780 ? 'infrared, invisible' : l < 450 ? 'violet' : l < 490 ? 'blue' : l < 565 ? 'green' : l < 590 ? 'yellow' : l < 625 ? 'orange' : 'red';

  /* ---------- the common frame: steps, sentence, 3D lab, monitor ---------- */
  const panel = (el, o) => {
    let dead = false; const flat = () => { dead = true; el.innerHTML = ''; el.classList.remove('stm', 'ndot'); o.flat(el, {}); }; if (!window.loadThree) return flat();
    const { ui } = setup(el, o.title, o.note, o.ctrls, 4, 0, 0); el.classList.add('uv', 'stm', 'ndot'); const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n));
    const mk = (t, c) => { const n = document.createElement(t); if (c) n.className = c; return n; }, pair = mk('div', 'stm-pair'), box = mk('div', 'stm-3d on'), gl = mk('canvas'), over = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tools = mk('div', 'stm-bar'), steps = mk('div', 'stm-bar nd-steps'), say = mk('p', 'nd-say'), svg = ui.svg;
    say.setAttribute('aria-live', 'polite'); svg.before(steps, say, pair); over.setAttribute('viewBox', '0 0 600 440'); svg.setAttribute('viewBox', '0 0 600 440'); svg.style.aspectRatio = '600 / 440'; svg.classList.add('ladder'); box.append(gl, over); pair.append(box, svg); pair.after(tools);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; let S3 = null, run = !calm, going = false, seen = true, last = 0, due = false, time = calm ? o.rest : 0, playB = null;
    const set = (q, v) => { const n = el.querySelector(`[data-k="${q}"]`); if (String(n.value) === String(v)) return; n.value = v; ['input', 'change'].forEach(e => n.dispatchEvent(new Event(e, { bubbles: true }))); };
    const sb = o.steps.map(([t, v]) => { const b = mk('button', 'btn ghost'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { for (const q in v) set(q, v[q]); time = run ? 0 : o.rest; if (S3) S3.reset(); soon(); }); steps.append(b); return b; });
    const monitor = () => { const p = ui.p, small = (svg.clientWidth || 520) < 420; svg.innerHTML = SB(P.SCREEN + o.monitor(p, small ? 16 : 13.5)); say.textContent = o.say(p); RO(ui, o.read(p)); for (const k in o.hide || {}) { const n = el.querySelector(`[data-k="${k}"]`).closest('label'); n.style.display = o.hide[k](p) ? 'none' : ''; } sb.forEach((b, i) => { const v = o.steps[i][1], on = Object.keys(v).every(x => String(p[x]) === String(v[x])); b.classList.toggle('ghost', !on); b.setAttribute('aria-pressed', on); }); };
    if (o.tap) svg.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (t) o.tap(t.dataset.q, set); });
    const paint = () => { monitor(); if (S3) { S3.draw(); go(); } else over.innerHTML = txt(300, 220, 'Loading the lab', DIM, 14); }, soon = () => { if (due) return; due = true; requestAnimationFrame(() => { due = false; if (el.isConnected && !dead) paint(); }); };
    const go = () => { const m = o.moves(ui.p); if (playB) { playB.style.display = m ? '' : 'none'; playB.textContent = run ? '❚❚ Pause' : '▶ Play'; } if (run && m && !going) { going = true; last = performance.now(); requestAnimationFrame(tick); } };
    const tick = t => { if (!run || !o.moves(ui.p) || !el.isConnected || !S3) { going = false; return; } if (seen) { time += Math.min(0.06, (t - last) / 1000); S3.draw(); } last = t; requestAnimationFrame(tick); };
    const build = async () => {
      const T = await window.loadThree(); if (!el.isConnected) return; const { R, sc, cam, G } = P.stage(T, gl); const W = new T.Group(); sc.add(W); const cloud = P.fog(T), v3 = (...a) => new T.Vector3(...a); G.add(cloud.mesh); cloud.mesh.visible = false; G.position.set(0.55, 0.12, 0);
      const start = () => new T.Quaternion().setFromAxisAngle(v3(1, 0, 0), 0.1).multiply(new T.Quaternion().setFromAxisAngle(v3(0, 1, 0), -0.3)); G.quaternion.copy(start()); let zoom = 1;
      const pr = u => { const q = u.clone().project(cam); return [(q.x + 1) * 300, (1 - q.y) * 220]; }, ctx = { T, sc, G, W, cloud, v3, at: (x, y, z) => pr(G.localToWorld(v3(x, y, z))), on: (x, y, z) => pr(v3(x, y, z)) }, scene = o.scene(ctx);
      const rot = (ax, a) => G.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(ax, a)).normalize();
      S3 = {
        draw() {
          const w = gl.clientWidth; if (!w) return; const h = Math.round(w * 440 / 600), z = R.getSize(new T.Vector2()), p = ui.p; R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); const bk = P.lab(T, R, sc.environment, o.bench(p)).sharp; if (gl._bk !== bk) { gl._bk = bk; gl.style.background = bk; } if (z.x !== w || z.y !== h) R.setSize(w, h, false);
          P.aim(cam); G.scale.setScalar(zoom); G.updateMatrixWorld(true); const tg = P.tagger(box); tg.dark = (t, u, c = '#27496d') => tg.tag(t, u[0], u[1], '#ffffff', c); tg.white = (t, u) => tg.tag(t, u[0], u[1]); const g = scene(p, time, tg); G.updateMatrixWorld(true); W.updateMatrixWorld(true); cloud.render(R, sc, cam); over.innerHTML = SB(g);
        },
        rot, X: v3(1, 0, 0), Y: v3(0, 1, 0), zoom(f) { zoom = clamp(zoom * f, 0.6, 1.7); }, reset() { G.quaternion.copy(start()); zoom = 1; },
        dispose() { cloud.dispose(); sc.environment.dispose(); sc.traverse(m => { if (m.geometry) m.geometry.dispose(); }); R.dispose(); R.forceContextLoss(); },
      };
      gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', o.aria);
      const button = (t, f, l, c = 'btn ghost') => { const b = mk('button', c); b.type = 'button'; b.textContent = t; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', () => { f(); soon(); }); tools.append(b); return b; };
      playB = button('▶ Play', () => { run = !run; }, '', 'btn'); button('+', () => S3.zoom(1.2), 'Move closer'); button('−', () => S3.zoom(1 / 1.2), 'Move away'); button('Reset view', () => S3.reset()); P.drag(gl, S3, soon, () => {});
      if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(gl); paint();
    };
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); run = false; if (S3) { S3.dispose(); S3 = null; } return; } soon(); }); ro.observe(svg); }
    ui.onChange(soon); paint(); build().catch(e => { console.warn('3D view not available, using the flat drawing.', e); S3 = null; flat(); });
  };

  /* ---------- things on the bench ---------- */
  const std = (T, color, metalness = 0, roughness = 0.5, x = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...x });
  // a light wave packet; put(from, to, u, colour, stretch) places it on the way
  const photon = (T, W) => {
    const g = new T.Group(), pts = []; for (let i = 0; i <= 90; i++) { const u = i / 90; pts.push(new T.Vector3((u - 0.5) * 0.9, 0.13 * Math.sin(u * Math.PI * 10) * Math.sin(u * Math.PI), 0)); }
    const m = new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }), t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 180, 0.021, 8, false), m), h = new T.Mesh(new T.CylinderGeometry(0, 0.07, 0.18, 20), m); h.rotation.z = -Math.PI / 2; g.add(t, h); W.add(g);
    return { off() { g.visible = false; }, put(a, b, u, c, k = 1) { g.visible = true; m.color.set(c); t.scale.set(k, 1, 1); h.position.x = 0.45 * k + 0.07; const d = b.clone().sub(a); g.position.copy(a).addScaledVector(d, u); g.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), d.normalize()); } };
  };
  const LAMP = [-1.78, 0.98, 0.7], MODEL = [0.55, 0.12, 0];
  // lamp on a stand, aimed at the model
  const lamp = (T, W, glow) => { const g = new T.Group(), dark = std(T, '#2b3442', 0.5, 0.4), steel = std(T, '#c3cbd6', 0.85, 0.28), add = (geo, m, x, y, z) => { const k = new T.Mesh(geo, m); k.position.set(x, y, z); g.add(k); return k; }; W.add(g); const head = new T.Group(); head.position.set(...LAMP); head.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...MODEL).sub(new T.Vector3(...LAMP)).normalize()); g.add(head); const put = (geo, m, y) => { const k = new T.Mesh(geo, m); k.position.y = y; head.add(k); }; put(new T.CylinderGeometry(0.17, 0.17, 0.62, 36), dark, -0.42); put(new T.CylinderGeometry(0.19, 0.17, 0.12, 36), steel, -0.06); put(new T.CylinderGeometry(0.14, 0.14, 0.02, 36), new T.MeshBasicMaterial({ color: glow, toneMapped: false }), 0.01);
    const x = LAMP[0] - 0.36; add(new T.CylinderGeometry(0.035, 0.035, 2.75, 16), steel, x, -0.02, LAMP[2]); add(new T.CylinderGeometry(0.34, 0.36, 0.06, 40), dark, x, -1.35, LAMP[2]); return g; };
  // half of a round crystal, cut open towards the viewer, in a glass ball
  const ball = (T, G) => {
    const hold = new T.Group(), draw = P.lattice(T, hold), glass = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.MeshBasicMaterial({ color: '#7fb2d9', transparent: true, opacity: 0.13, depthWrite: false })), rim = new T.Mesh(new T.TorusGeometry(1, 0.011, 10, 120), std(T, '#27496d', 0.6, 0.3)); glass.renderOrder = 6; G.add(hold, glass, rim);
    return { hold, set(r, n, s, name) { draw([2 * r, 2 * r, 2 * r], [n, n, n], s, name, (c, q) => Math.hypot(...q) <= r * 1.001 && q[2] <= 0.01); glass.scale.setScalar(r); rim.scale.setScalar(r); }, show(v) { hold.visible = glass.visible = rim.visible = v; } };
  };
  const wave = (x0, x1, y, c, up = true) => { let d = ''; for (let i = 0; i <= 60; i++) { const u = i / 60; d += `${i ? 'L' : 'M'}${(x0 + (x1 - x0) * u).toFixed(1)} ${(y - 8 * Math.sin(u * Math.PI * 8) * Math.sin(u * Math.PI)).toFixed(1)}`; } const s = x1 > x0 ? 1 : -1; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M${x1 + 11 * s} ${y}l${-12 * s} -6v12z" fill="${c}"/>`; };
  const arrowV = (x, y0, y1, c, w = 3) => { const s = y1 < y0 ? -1 : 1; return `<path d="M${x} ${y0}V${y1 - 9 * s}" stroke="${c}" stroke-width="${w}"/><path d="M${x} ${y1}l-7 ${-12 * s}h14z" fill="${c}"/>`; };
  const ball2 = (x, y, r, c, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.6"/><path d="M${x - r * 0.5} ${y}h${r}${t === '+' ? `M${x} ${y - r * 0.5}v${r}` : ''}" stroke="#fff" stroke-width="2"/>`;

  /* ---------- 1. Exciton ---------- */
  const XV = { crystal: 'Crystal only', absorb: 'Light goes in', pair: 'The pair (exciton)', emit: 'Light comes out' };
  window.mountExciton3 = (el, preset = {}) => panel(el, {
    flat: window.mountExciton, title: 'Try it: an exciton inside a nanoparticle', aria: 'Laboratory bench with a lamp and an enlarged nanoparticle, cut open, in which an electron and a hole circle each other', rest: 1.2,
    note: 'Follow the five steps, then choose your own values. The model is a round nanoparticle cut in half, and its atoms are drawn larger than they are and fewer in number. The electron is blue and the hole is red. The circles are a simple picture, like Bohr’s picture of hydrogen: the size of the pair compared with the particle is to scale. Drag the model to turn it.',
    ctrls: [{ type: 'select', key: 'vw', label: 'Show', value: XV[preset.vw] ? preset.vw : 'pair', options: Object.entries(XV) }, { type: 'select', key: 'm', label: 'Material', value: SEMI[preset.m] ? preset.m : 'CdSe', options: Object.entries(SEMI).map(([k, s]) => [k, `${k} (ε = ${s.ep}, mₑ* = ${s.me}, mₕ* = ${s.mh})`]) }, { key: 'R', label: 'Particle radius R (nm)', min: 1, max: 30, step: 0.5, value: 12 }],
    steps: [['1. The crystal', { vw: 'crystal', R: 12 }], ['2. Shine light on it', { vw: 'absorb', R: 12 }], ['3. The pair circles', { vw: 'pair', R: 12 }], ['4. Light comes out', { vw: 'emit', R: 12 }], ['5. Shrink the crystal', { vw: 'pair', R: 3 }]],
    moves: p => p.vw !== 'crystal', bench: () => 'stand',
    say(p) { const x = exc(SEMI[p.m]), k = p.R / x.a; return p.vw === 'crystal' ? `A tiny round crystal of ${p.m}, cut open so that you can look inside. All its electrons are in their places. There is no exciton yet.`
      : p.vw === 'absorb' ? 'A packet of light (a photon) enters the crystal. It lifts one electron out of its place. The empty place left behind acts as a positive charge. It is called a hole.'
      : p.vw === 'emit' ? 'After a short time the electron falls back into the hole. The pair disappears and its energy leaves the crystal as light.'
      : k < 1 ? `The crystal (R = ${nm(p.R)}) is smaller than the exciton would like to be (${nm(x.a)}). There is no room to circle freely. The walls now trap both partners. This is strong confinement.`
      : `The electron and the hole attract and circle each other, like the electron and proton of hydrogen. This pair is an exciton. The lighter electron makes the wider circle. ${k > 4 ? 'The crystal is much larger than the pair, so the walls hardly matter.' : 'The crystal is only a little larger than the pair, so the walls begin to matter.'}`; },
    read(p) { const x = exc(SEMI[p.m]), k = p.R / x.a; return [['Reduced mass μ', f2(x.mu, 3) + ' m₀'], ['Exciton radius a_ex', nm(x.a)], ['Binding energy', f2(x.Eb * 1e3, 1) + ' meV'], ['Particle radius R', nm(p.R)], ['R / a_ex', f2(k, 2)], ['Confinement', k > 4 ? 'weak: nearly bulk' : k > 1 ? 'intermediate' : 'strong']]; },
    monitor(p, fs) {
      const s = SEMI[p.m], x = exc(s), k = p.R / x.a, q = 104 / Math.max(p.R, x.a), cx = 169, cy = 172, none = p.vw === 'crystal'; let g = txt(cx, 42, 'Crystal and exciton to scale', K, fs, 'middle', 'font-weight="600"');
      g += `<circle cx="${cx}" cy="${cy}" r="${(p.R * q).toFixed(1)}" fill="#fde9b8" stroke="${GOLD}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${(x.a * q).toFixed(1)}" fill="${B}" fill-opacity=".14" stroke="${B}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
      g += `<circle cx="42" cy="306" r="7" fill="#fde9b8" stroke="${GOLD}" stroke-width="2"/>` + txt(58, 306 + fs * 0.35, `crystal, R = ${nm(p.R)}`, K, fs, 'start') + `<circle cx="42" cy="${306 + fs * 1.7}" r="7" fill="#dbe5fb" stroke="${B}" stroke-width="2" stroke-dasharray="4 3"/>` + txt(58, 306 + fs * 2.05, `exciton, a_ex = ${nm(x.a)}`, K, fs, 'start');
      const [t, c, b] = k > 4 ? ['weak confinement', '#166534', '#dcfce7'] : k > 1 ? ['walls begin to matter', '#92400e', '#fef3c7'] : ['strong confinement', '#9f1239', '#ffe4e6']; g += `<rect x="40" y="366" width="258" height="32" rx="16" fill="${b}"/>` + txt(cx, 382 + fs * 0.35, t, c, fs * 1.05, 'middle', 'font-weight="700"');
      // bands, schematic
      const X = 350, W = 120, yc = 92, yv = 218, ye = 114; g += txt(452, 42, 'Energy of the electron', K, fs, 'middle', 'font-weight="600"') + `<rect x="${X}" y="62" width="${W}" height="${yc - 62}" fill="#dbeafe"/><path d="M${X} ${yc}h${W}" stroke="${B}" stroke-width="2.5"/><rect x="${X}" y="${yv}" width="${W}" height="26" fill="#cbd5e1"/><path d="M${X} ${yv}h${W}" stroke="#475569" stroke-width="2.5"/>` + txt(X + W + 8, 80, 'free', D, fs * 0.92, 'start') + txt(X + W + 8, yv + 18, 'bound', D, fs * 0.92, 'start');
      if (!none) g += `<path d="M${X + 8} ${ye}h${W - 16}" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 4"/>` + txt(X + W + 8, ye + fs * 0.5, 'exciton', '#7c3aed', fs * 0.92, 'start') + ball2(X + 62, ye, 9, B, '−') + ball2(X + 62, yv + 12, 9, RED, '+'); if (p.vw === 'absorb') g += arrowV(X + 62, yv - 2, ye + 12, light(1239.84 / s.Eg)) ; if (p.vw === 'emit') g += arrowV(X + 62, ye + 12, yv - 2, light(1239.84 / s.Eg));
      // binding energy against heat
      const Eb = x.Eb * 1e3, u = 110 / Math.max(Eb, KT); g += `<path d="M334 262H572" stroke="#cbd5e1"/>` + txt(452, 286, 'Will the pair survive?', K, fs, 'middle', 'font-weight="600"') + txt(338, 314, 'binding', D, fs * 0.95, 'start') + `<rect x="402" y="302" width="${(Eb * u).toFixed(1)}" height="15" rx="3" fill="#7c3aed"/>` + txt(408 + Eb * u, 314, f2(Eb, Eb < 10 ? 1 : 0) + ' meV', K, fs * 0.92, 'start') + txt(338, 342, 'heat', D, fs * 0.95, 'start') + `<rect x="402" y="330" width="${(KT * u).toFixed(1)}" height="15" rx="3" fill="#f97316"/>` + txt(408 + KT * u, 342, '26 meV', K, fs * 0.92, 'start');
      return g + txt(452, 374, k < 1 ? 'The walls hold the pair' : Eb < KT ? 'Heat at 300 K breaks' : 'The pair survives', k < 1 || Eb >= KT ? '#166534' : '#9a3412', fs, 'middle', 'font-weight="600"') + txt(452, 374 + fs * 1.35, k < 1 ? 'together, even at 300 K' : Eb < KT ? 'most pairs in a big crystal' : 'at room temperature', k < 1 || Eb >= KT ? '#166534' : '#9a3412', fs, 'middle', 'font-weight="600"');
    },
    scene({ T, G, W, cloud, v3, at, on }) {
      lamp(T, W, '#c4b5fd'); const bl = ball(T, G), ph = photon(T, W), pair = new T.Group(); G.add(pair); const sp = new T.SphereGeometry(1, 28, 20), e = new T.Mesh(sp, std(T, B, 0.1, 0.25)), h = new T.Mesh(sp, std(T, RED, 0.1, 0.25)), rope = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 1, 10), std(T, '#7c3aed', 0, 0.5)), ring = c => new T.Mesh(new T.TorusGeometry(1, 0.03, 10, 110), new T.MeshBasicMaterial({ color: c })), ce = ring('#2563eb'), ch = ring('#e11d48'), big = ring('#1d4ed8'); pair.add(e, h, rope, ce, ch, big);
      return (p, t, { tag, dark, white, fs, f }) => {
        const s = SEMI[p.m], x = exc(s), k = p.R / x.a, strong = k < 1, q = 1.3 / Math.max(p.R, x.a * x.re), r = p.R * q, z = 0.12, n = clamp(Math.round(p.R / 2.2) + 1, 2, 7), c = light(1239.84 / s.Eg), st = 1239.84 / s.Eg / 620, C = v3(...MODEL), L = v3(...LAMP), out = v3(2.75, 1.35, 0.7);
        bl.set(r, n, s, p.m); let grow = 1, show = p.vw !== 'crystal', a = t * 2.1; ph.off();
        if (p.vw === 'absorb') { const u = (t / 4.2) % 1; if (u < 0.38) { ph.put(L, C, 0.12 + 0.88 * u / 0.38, c, st); show = false; } else grow = ease((u - 0.38) / 0.2); }
        if (p.vw === 'emit') { const u = (t / 4.2) % 1; grow = 1 - ease((u - 0.25) / 0.2); if (u > 0.46) { show = false; ph.put(C, out, (u - 0.46) / 0.54, c, st); } }
        pair.visible = show; let g = '';
        // strong confinement: both partners move about inside the walls; otherwise circles of radius a·mₕ/M and a·mₑ/M
        const re = x.a * x.re * q, rh = x.a * x.rh * q, E = strong ? [0.5 * r * Math.sin(a * 0.9), 0.5 * r * Math.cos(a * 1.3)] : [re * Math.cos(a), re * Math.sin(a)], H = strong ? [0.42 * r * Math.sin(a * 0.7 + 2), 0.42 * r * Math.cos(a * 0.55 + 1)] : [-rh * Math.cos(a), -rh * Math.sin(a)], b = clamp(0.3 * re, 0.075, 0.11);
        e.position.set(E[0] * grow, E[1] * grow, z); h.position.set(H[0] * grow, H[1] * grow, z); e.scale.setScalar(b); h.scale.setScalar(b); ce.visible = ch.visible = rope.visible = !strong; big.visible = strong; ce.position.z = ch.position.z = big.position.z = z; ce.scale.set(re * grow + 1e-3, re * grow + 1e-3, 1); ch.scale.set(rh * grow + 1e-3, rh * grow + 1e-3, 1); big.scale.set(re, re, 1);
        const d = e.position.clone().sub(h.position), l = d.length(); if (l > 1e-3) { rope.scale.set(1, l, 1); rope.position.copy(e.position).add(h.position).multiplyScalar(0.5); rope.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); }
        cloud.mesh.visible = show && strong; if (strong) cloud.sphere(2 * r, Math.PI, 0);
        g += white('Lamp', on(LAMP[0] - 0.1, LAMP[1] + 0.62, LAMP[2])) + white(`${p.m} particle, enlarged`, [at(0, 0, 0)[0], Math.max(fs, at(0, r, 0)[1] - fs * 1.4)]) + dark(`R = ${nm(p.R)}`, at(0, -r - 0.17, 0.1));
        if (show && grow > 0.6) { const A = at(e.position.x, e.position.y, z), B2 = at(h.position.x, h.position.y, z), dn = A[1] > B2[1] ? 1 : -1; g += tag('electron −', A[0], A[1] + dn * fs * 1.9, '#fff', B) + tag('hole +', B2[0], B2[1] - dn * fs * 1.9, '#fff', RED); }
        if (show && strong) g += white('size of the pair in a big crystal', on(0.55, -1.52, 1)); if (p.vw === 'absorb' && !show) g += tag('light in', ...on(-1.15, 1.3, 0.5), '#fff', '#6d28d9'); if (p.vw === 'emit' && !show) g += tag('light out', ...on(1.85, 1.5, 0.5), '#fff', '#6d28d9'); return g;
      };
    },
  });

  /* ---------- 2. Size and colour ---------- */
  const DG = { CdSe: 'CdSe quantum dots', CdS: 'CdS quantum dots', GaAs: 'GaAs quantum dots', cuo: 'Measured: p-CuAlO₂ (Table 5.2 of the book)' }, CUO = [[10, 3.94], [20, 3.84], [30, 3.72], [60, 3.6]], ROW = [1.8, 2.1, 2.5, 3, 5];
  const terms = (s, r) => { const x = exc(s), a = E0 / x.mu / r / r, b = 1.786 * 1.439964 / s.ep / r, c = 0.248 * x.Eb; return { a, b, c, E: s.Eg + a - b - c }; };
  const DV = { one: 'One dot and its bottle', row: 'Five bottles, five sizes' };
  window.mountDotGap3 = (el, preset = {}) => panel(el, {
    flat: window.mountDotGap, title: 'Try it: size decides the colour', aria: 'Laboratory bench with an ultraviolet lamp, an enlarged quantum dot and glowing bottles of quantum dots', rest: 2.9,
    note: 'Follow the five steps, then choose your own values. The dot is drawn cut open, with its atoms larger than they are and fewer in number. The blue cloud is the trapped electron. The size of the dot changes to scale. Its gap comes from Eq. 5.88, which overshoots below about 2 nm. The last choice of material shows values measured by the authors of the book. Drag the model to turn it.',
    ctrls: [{ type: 'select', key: 'vw', label: 'Show', value: DV[preset.vw] ? preset.vw : 'one', options: Object.entries(DV) }, { type: 'select', key: 'm', label: 'Material', value: DG[preset.m] ? preset.m : 'CdSe', options: Object.entries(DG) }, { key: 'r', label: 'Dot radius r (nm)', min: 1.5, max: 6, step: 0.1, value: 5 }],
    steps: [['1. A big dot', { vw: 'one', m: 'CdSe', r: 5 }], ['2. A smaller dot', { vw: 'one', m: 'CdSe', r: 2.5 }], ['3. A very small dot', { vw: 'one', m: 'CdSe', r: 1.8 }], ['4. Five bottles', { vw: 'row', m: 'CdSe' }], ['5. A real measurement', { m: 'cuo' }]],
    hide: { r: p => p.m === 'cuo', vw: p => p.m === 'cuo' }, moves: p => p.vw === 'one' && p.m !== 'cuo', bench: p => p.m === 'cuo' || p.vw === 'row' ? 'bare' : 'stand', tap: (q, set) => { set('vw', 'one'); set('r', q); },
    say(p) {
      if (p.m === 'cuo') return 'The authors of the book made particles of CuAlO₂ in four sizes and measured the gap. The smaller the particle, the larger the gap: 3.34 eV in a big crystal, but 3.94 eV at 10 nm.';
      if (p.vw === 'row') return `Five bottles of the same material, ${p.m}, under one ultraviolet lamp. Only the size of the dots is different. The smallest dots give the shortest wavelength.`;
      const s = SEMI[p.m], q = terms(s, p.r), l = 1239.84 / q.E, d = q.E - s.Eg, k = kindOf(l); return `${p.r >= 4 ? 'In a big dot the electron has plenty of room, so its extra energy is small.' : p.r >= 2.2 ? 'In a smaller dot the electron is squeezed, so its energy goes up.' : 'In a very small dot the electron is squeezed hard, so its energy is much higher.'} The gap is ${f2(q.E, 2)} eV, which is ${f2(Math.abs(d), 2)} eV ${d >= 0 ? 'more' : 'less'} than in a big crystal. The light that comes out is ${k} (${f2(l, 0)} nm).`; },
    read(p) { if (p.m === 'cuo') return CUO.map(([a, b]) => [a + ' nm: shift from bulk', '+' + f2(b - 3.34) + ' eV']).concat([['Gap of a big crystal', '3.34 eV'], ['Trend', 'smaller size, larger gap']]); const s = SEMI[p.m], q = terms(s, p.r), d = q.E - s.Eg; return [['Squeezing, + h²/8μr²', '+' + f2(q.a, 3) + ' eV'], ['Attraction, − 1.8e²/4πε₀ε_r r', '−' + f2(q.b, 3) + ' eV'], ['Last term, − 0.248 E*_R', '−' + f2(q.c, 3) + ' eV'], ['Gap of a big crystal', f2(s.Eg, 2) + ' eV'], ['Gap of the dot', f2(q.E, 2) + ' eV'], ['Shift', (d >= 0 ? '+' : '−') + f2(Math.abs(d), 2) + ' eV']]; },
    monitor(p, fs) {
      const cu = p.m === 'cuo', s = cu ? { Eg: 3.34 } : SEMI[p.m], q = cu ? { E: 3.94 } : terms(s, p.r), l = 1239.84 / q.E, c = light(l), row = p.vw === 'row' && !cu; let g = '';
      // two gaps side by side
      const base = 246, u = 150 / Math.max(3.2, cu ? 4 : Math.max(q.E, terms(s, 1.8).E)), lad = (x, E, t, col) => { const y = base - E * u; return `<rect x="${x}" y="${y - 16}" width="84" height="16" fill="#dbeafe"/><path d="M${x} ${y}h84" stroke="${B}" stroke-width="2.5"/><rect x="${x}" y="${base}" width="84" height="16" fill="#cbd5e1"/><path d="M${x} ${base}h84" stroke="#475569" stroke-width="2.5"/>` + arrowV(x + 18, y + 3, base - 1, col, 4) + txt(x + 31, (y + base) / 2 + fs * 0.35, f2(E, 2) + ' eV', K, fs, 'start', 'font-weight="700"') + txt(x + 42, base + 18 + fs, t, K, fs * 0.95, 'middle'); };
      g += txt(169, 42, 'The gap', K, fs, 'middle', 'font-weight="600"') + lad(52, s.Eg, 'big crystal', light(1239.84 / s.Eg)) + lad(196, q.E, cu ? '10 nm' : `r = ${f2(p.r, 1)} nm`, c);
      // spectrum with a pointer
      const x0 = 34, W = 272, lx = v => x0 + W * clamp((v - 340) / 460, 0, 1), y = 322; g += `<defs><linearGradient id="spec">${[...Array(24)].map((_, i) => `<stop offset="${(i / 23).toFixed(3)}" stop-color="${light(340 + 460 * i / 23)}"/>`).join('')}</linearGradient></defs>` + txt(169, 304, cu ? 'Light with the energy of this gap' : 'Light that comes out', K, fs, 'middle', 'font-weight="600"') + `<rect x="${x0}" y="${y}" width="${W}" height="20" rx="4" fill="url(#spec)"/>`;
      const X = lx(l); g += `<path d="M${X} ${y + 21}l-8 14h16z" fill="${K}"/>` + txt(clamp(X, 104, 234), y + 38 + fs, `${f2(l, 0)} nm`, K, fs * 1.1, 'middle', 'font-weight="700"') + txt(clamp(X, 104, 234), y + 38 + fs * 2.3, kindOf(l), D, fs * 0.95, 'middle');
      // graph
      const gx = v => cu ? 372 + 196 * v / 100 : 372 + 196 * (v - 1.5) / 4.5, lo = cu ? 3.2 : s.Eg - 0.2, hi = cu ? 4.05 : terms(s, 1.8).E + 0.15, gy = e => 348 - 270 * (e - lo) / (hi - lo), path = (a, b) => { let d = ''; while (terms(s, a).E > hi) a += 0.02; for (let i = 0; i <= 60; i++) { const v = a + (b - a) * i / 60; d += `${i ? 'L' : 'M'}${gx(v).toFixed(1)} ${gy(Math.min(hi, terms(s, v).E)).toFixed(1)}`; } return d; };
      g += txt(452, 42, cu ? 'Measured gap (eV)' : 'Gap (eV) and size', K, fs, 'middle', 'font-weight="600"') + `<path d="M372 66V348H572" fill="none" stroke="#94a3b8" stroke-width="1.6"/>` + txt(470, 348 + fs * 2.6, cu ? 'particle size (nm)' : 'dot radius r (nm)', D, fs * 0.95, 'middle') + (cu ? [20, 40, 60, 80] : [2, 3, 4, 5, 6]).map(v => txt(gx(v), 348 + fs * 1.25, v, D, fs * 0.9, 'middle')).join('') + (cu ? [3.4, 3.6, 3.8, 4] : [1.5, 2, 2.5, 3, 3.5, 4, 4.5].filter(v => v > lo && v < hi)).map(v => txt(366, gy(v) + 4, f2(v, 1), D, fs * 0.88, 'end')).join('') + `<path d="M372 ${gy(s.Eg)}H572" stroke="${GOLD}" stroke-width="1.8" stroke-dasharray="6 5"/>` + txt(568, gy(s.Eg) + (cu ? fs * 1.2 : fs * 1.15), 'big crystal', GOLD, fs * 0.92, 'end');
      if (cu) g += `<path d="M${CUO.map(([a, b]) => `${gx(a)} ${gy(b)}`).join('L')}" fill="none" stroke="${B}" stroke-opacity=".5" stroke-width="2"/>` + CUO.map(([a, b]) => `<circle cx="${gx(a)}" cy="${gy(b)}" r="7" fill="${B}" stroke="#fff" stroke-width="1.5"/>` + txt(gx(a) + 12, gy(b) - 5, f2(b, 2), K, fs * 0.95, 'start')).join('');
      else g += `<path d="${path(1.5, 6)}" fill="none" stroke="#94a3b8" stroke-width="3"/>` + ROW.map(v => { const e = terms(s, v).E, k = light(1239.84 / e); return `<g data-q="${v}" style="cursor:pointer"><circle cx="${gx(v)}" cy="${gy(e)}" r="7" fill="${k}" stroke="#fff" stroke-width="1.4"/><circle cx="${gx(v)}" cy="${gy(e)}" r="14" fill="transparent"/></g>`; }).join('') + (row ? '' : `<circle cx="${gx(p.r)}" cy="${gy(Math.min(hi, q.E))}" r="10" fill="${c}" stroke="${K}" stroke-width="3"/>`);
      return g;
    },
    scene({ T, G, W, cloud, v3, at, on }) {
      const lampG = lamp(T, W, '#a78bfa'), bl = ball(T, G), uv = photon(T, W), ph = photon(T, W), BY = -1.38;
      // a glass bottle with glowing liquid
      const glassM = new T.MeshStandardMaterial({ color: '#dff0fa', roughness: 0.05, transparent: true, opacity: 0.28, depthWrite: false }), capM = std(T, '#2b3442', 0.2, 0.5), sh = document.createElement('canvas'); sh.width = sh.height = 64; const cx = sh.getContext('2d'), rg = cx.createRadialGradient(32, 32, 4, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = rg; cx.fillRect(0, 0, 64, 64); const soft = new T.CanvasTexture(sh);
      const bottle = () => { const g = new T.Group(), liq = new T.MeshStandardMaterial({ roughness: 0.6, envMapIntensity: 0.15 }), glow = new T.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }), dark = new T.MeshBasicMaterial({ map: soft, color: '#1e293b', transparent: true, opacity: 0.35, depthWrite: false }), add = (geo, m, y, o = 0) => { const k = new T.Mesh(geo, m); k.position.y = y; k.renderOrder = o; g.add(k); return k; }; for (const [m, w, y] of [[dark, 0.95, 0.004], [glow, 1.7, 0.008]]) { const k = add(new T.PlaneGeometry(w, w), m, y); k.rotation.x = -Math.PI / 2; }
        add(new T.CylinderGeometry(0.2, 0.2, 0.6, 40), liq, 0.33); add(new T.CylinderGeometry(0.235, 0.235, 0.92, 40), glassM, 0.47, 7); add(new T.CylinderGeometry(0.15, 0.15, 0.1, 32), glassM, 0.97, 7); add(new T.CylinderGeometry(0.175, 0.175, 0.16, 32), capM, 1.08); W.add(g); return { g, set(c) { liq.color.set(c); liq.emissive.set(c); liq.emissiveIntensity = 0.55; glow.color.set(c); } }; };
      const main = bottle(), rows = [], minis = []; main.g.position.set(-1.15, BY, 1.25); for (let i = 0; i < 5; i++) { const b = bottle(); b.g.position.set(-1.72 + 0.94 * i, BY, 0.55); rows.push(b); const h = new T.Group(); h.position.set(-1.72 + 0.94 * i, 0.5, 0.4); h.rotation.set(0.1, -0.3, 0); W.add(h); minis.push([h, ball(T, h)]); }
      return (p, t, { tag, dark, white, fs, f }) => {
        const cu = p.m === 'cuo', row = p.vw === 'row' || cu, C = v3(...MODEL), L = v3(...LAMP); let g = ''; uv.off(); ph.off(); lampG.visible = !row; bl.show(!row); main.g.visible = !row; cloud.mesh.visible = !row; rows.forEach(b => { b.g.visible = row && !cu; }); if (!row) minis.forEach(([h]) => { h.visible = false; });
        if (row) {
          const S = cu ? { c: ['#d9773f', '#e2574c'] } : SEMI[p.m]; minis.forEach(([h, b], i) => { h.visible = cu ? i < 4 : true; if (!h.visible) return; const x = cu ? -1.75 + [0, 0.8, 1.75, 3.2][i] : -1.72 + 0.94 * i, R = cu ? CUO[i][0] * 0.0145 : ROW[i] * 0.082, y = cu ? 0 : 0.42; h.position.set(x, y, 0.4); b.set(R, cu ? [1, 2, 3, 6][i] : [1, 1, 2, 2, 3][i], S, p.m + i);
            const dy = cu ? 0.95 : 0.55, a = on(x, y + dy, 0.4); if (cu) g += white(`${CUO[i][0]} nm`, a) + dark(`${f2(CUO[i][1], 2)} eV`, on(x, y - 1.0, 0.4)); else { const E = terms(S, ROW[i]).E; rows[i].set(light(1239.84 / E)); g += white(`r = ${ROW[i]}`, a) + dark(`${f2(1239.84 / E, 0)} nm`, on(x, BY - 0.12, 1.1)); } });
          return g + white(cu ? 'CuAlO₂ particles, enlarged' : `Same material, ${p.m}. Radius r in nm`, on(0, 1.55, 0));
        }
        const s = SEMI[p.m], q = terms(s, p.r), l = 1239.84 / q.E, c = light(l), r = 0.22 * p.r; bl.set(r, clamp(Math.round(p.r * 1.05), 2, 6), s, p.m); cloud.sphere(2 * r, Math.PI, 0); main.set(c);
        const u = (t / 4) % 1, out = v3(2.8, 1.3, 0.7); if (u < 0.45) uv.put(L, C, 0.12 + 0.88 * u / 0.45, '#7c3aed', 0.6); else if (u > 0.52) ph.put(C, out, (u - 0.52) / 0.48, c, clamp(l / 560, 0.6, 1.5));
        g += white('UV lamp', on(LAMP[0] - 0.05, LAMP[1] + 0.62, LAMP[2])) + white('One dot, enlarged', [at(0, 0, 0)[0], Math.max(fs, at(0, r, 0)[1] - fs * 1.4)]) + dark(`r = ${f2(p.r, 1)} nm`, at(0, -r - 0.17, 0.1)) + white('Bottle of these dots', on(-1.15, BY - 0.12, 1.7)); if (u > 0.52) g += tag(`light out: ${f2(l, 0)} nm`, ...on(1.9, 1.55, 0.5), '#fff', '#27496d');
        const bw = 158 * Math.min(1.35, f); return g + P.bar(584 - bw, 402, bw, Math.min(fs, 17));
      };
    },
  });
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { exciton: window.mountExciton3, dotgap: window.mountDotGap3 });
}
