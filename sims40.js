// window.FieldView: the 3D stage of the gradient, divergence and curl panels (three.js, loaded when a panel is opened),
// and the two panels that stand on real ground: "Gradient on a hill" and "Climbing a hill".
// Everything inside the stage uses the axes of the notes: x to the right, y away from the reader, z up. 1 unit of the scene = 1 metre.
// The ground is one smooth function h(x, y): the mesh, the contours, the arrows and the numbers all read the same function, and heights are never stretched.
{
  const { f2, shell, readouts } = window.SimKit, { layout, dX, dY } = window.Sims9Kit, { PI, sin, cos, hypot, min, max, abs, exp, floor, sqrt } = Math;
  const clamp = (v, a, b) => max(a, min(b, v)), mk = (t, k, x) => { const n = document.createElement(t); if (k) n.className = k; if (x) n.textContent = x; return n; };
  const COL = { gold: '#ffc933', sky: '#19a7f5', white: '#ffffff', violet: '#7c4dff', red: '#ff4a4a' };
  const rand = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  /* ---------- smooth noise with continuous slope ---------- */
  const hash = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const smooth = t => t * t * t * (t * (6 * t - 15) + 10), noise = (x, y, w = 0) => { const i = floor(x), j = floor(y), u = smooth(x - i), v = smooth(y - j), q = (a, b) => w ? hash((a % w + w) % w, (b % w + w) % w) : hash(a, b); return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; };
  const step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  // a tile of noise: R coarse, G fine, B and A the slope of the coarse one (for bumps and ripples)
  let tileCv = null; const tile = T3 => { const N = 256; if (!tileCv) { tileCv = mk('canvas'); tileCv.width = tileCv.height = N; const c = tileCv.getContext('2d'), im = c.createImageData(N, N), a = new Float32Array(N * N), f = (x, y, w, o) => { let s = 0, k = 0.5; for (let i = 0; i < 4; i++) { s += k * noise(x / N * w + o, y / N * w + o, w); w *= 2; k *= 0.55; } return s / 1.02; }; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) a[j * N + i] = f(i, j, 8, 0); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, gx = a[j * N + (i + 1) % N] - a[j * N + (i + N - 1) % N], gy = a[(j + 1) % N * N + i] - a[(j + N - 1) % N * N + i]; im.data.set([a[k] * 255, 127.5 + gx * 900, 127.5 + gy * 900, 255], k * 4); } c.putImageData(im, 0, 0); }
    const t = new T3.CanvasTexture(tileCv); t.wrapS = t.wrapT = 1000; t.flipY = false; t.anisotropy = 4; return t; };

  /* ---------- the stage ----------
     o: { look:[x,y,z], dist, yaw, pitch, pmin, pmax, fov, back (CSS), legend:() => [[colour, kind, text]], tags:() => [[text, x, y, z, colour]], floor(x, y), grab(ray, at) -> move(ray, at) or null, flat } */
  const stage = (el, ui, o) => {
    const pair = mk('div', 'stm-pair fs3'), box = mk('div', 'stm-3d on'), gl = mk('canvas'), over = ui.svg, bar = mk('div', 'stm-bar lab-shows fs-bar'), leg = mk('div', 'fs-legend'), meta = el.querySelector('.meta');
    gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', el.querySelector('h3').textContent.replace('Try it: ', '3D picture: ')); gl.style.background = o.back || '#0d1526';
    over.replaceWith(pair); over.classList.remove('graph'); over.setAttribute('viewBox', '0 0 600 400'); over.removeAttribute('style'); box.append(gl, over); pair.append(box); meta.before(bar, leg);
    const home = { yaw: o.yaw, pitch: o.pitch, z: 1 }, view = { ...home }; let R = null, sc, cam, G, T3 = null, due = false, pr = 0, scale = 1, last = 0, late = 0; const make = [], S = { el, view, on: {} };
    const pos = () => { const d = o.dist / view.z, l = S.look || o.look, q = [l[0] + d * sin(view.yaw) * cos(view.pitch), l[1] - d * cos(view.yaw) * cos(view.pitch), l[2] + d * sin(view.pitch)]; if (o.floor) q[2] = max(q[2], o.floor(q[0], q[1]) + 6); return [q, l]; };
    const aim = () => { const [q, l] = pos(); cam.position.set(q[0], q[2], -q[1]); cam.lookAt(l[0], l[2], -l[1]); cam.updateMatrixWorld(); };
    const spot = (x, y, z) => { const v = new T3.Vector3(x, z, -y).project(cam); return [(v.x + 1) * 300, (1 - v.y) * 200, v.z]; };
    const tags = () => { const u = clamp(560 / (gl.clientWidth || 560), 0.8, 1.6), z = 13 * u; over.innerHTML = (o.tags ? o.tags() : []).map(([s, x, y, h, c]) => { const [X, Y, d] = spot(x, y, h); if (d > 1) return ''; const w = s.length * z * 0.58 + 10 * u, X1 = clamp(X, w / 2 + 3, 597 - w / 2), Y1 = clamp(Y, z, 396 - z); return `<rect x="${(X1 - w / 2).toFixed(1)}" y="${(Y1 - z * 0.8).toFixed(1)}" width="${w.toFixed(1)}" height="${(z * 1.6).toFixed(1)}" rx="${(z * 0.8).toFixed(1)}" fill="#070b1a" fill-opacity=".78"/><text x="${X1.toFixed(1)}" y="${(Y1 + z * 0.35).toFixed(1)}" text-anchor="middle" font-family="Sora,sans-serif" font-weight="600" font-size="${z.toFixed(1)}" fill="${c || '#fff'}">${s}</text>`; }).join(''); };
    const paint = () => { due = false; if (!R) return; if (!el.isConnected || !gl.isConnected) { stop(); return; } const w = gl.clientWidth; if (!w) return; const h = Math.round(w * 2 / 3), now = performance.now(), gap = now - last; last = now; late = gap > 26 && gap < 200 ? late + 1 : max(0, late - 2); if (late > 40 && scale > 0.5) { scale *= 0.8; late = 0; } const r = min(window.devicePixelRatio || 1, 3, sqrt(1.7e6 / (w * h))) * scale, q = R.getSize(new T3.Vector2()); if (abs(r - pr) > 0.01) { pr = r; R.setPixelRatio(r); } if (q.x !== w || q.y !== h) R.setSize(w, h, false); aim(); if (o.frame) o.frame(S); R.render(sc, cam); tags(); };
    const dirty = () => { if (!due) { due = true; requestAnimationFrame(paint); } };
    const stop = () => { if (!R) return; sc.traverse(k => { if (k.geometry) k.geometry.dispose(); if (k.material) { if (k.material.map) k.material.map.dispose(); k.material.dispose(); } }); if (sc.environment) sc.environment.dispose(); R.dispose(); R.forceContextLoss(); R = null; };
    const legend = () => { leg.innerHTML = o.legend().map(([c, k, t]) => `<span><i class="${k}" style="--c:${c}"></i>${t}</span>`).join(''); };
    const button = (t, f, l, k = l ? 'lab-chip fs-tool' : 'lab-chip') => { const b = mk('button', k, t); b.type = 'button'; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', f); bar.append(b); return b; };
    S.chip = (k, t, c, on, f) => { S.on[k] = on; const b = button(t, () => { S.on[k] = !S.on[k]; b.setAttribute('aria-pressed', S.on[k]); if (R) f(S.on[k]); dirty(); }); b.style.setProperty('--dot', c); b.setAttribute('aria-pressed', on); };
    const zoom = q => { view.z = clamp(view.z * q, 0.75, 3); dirty(); };
    S.tools = () => { button('+', () => zoom(1.25), 'Move closer'); button('−', () => zoom(0.8), 'Move away'); button('Reset view', () => { Object.assign(view, home); dirty(); }, 'Reset view'); };
    // set sliders from a drag; the sliders stay the masters
    S.put = v => { for (const k in v) { const n = el.querySelector(`[data-k="${k}"]`); if (!n || !isFinite(v[k])) continue; const s = +n.step || 1, q = clamp(+n.min + Math.round((v[k] - n.min) / s) * s, +n.min, +n.max); if (abs(q - n.value) < s / 1e3) continue; n.value = String(+q.toFixed(6)); n.dispatchEvent(new Event('input', { bubbles: true })); } };
    // pointers: take hold of an object, or turn the view; two fingers zoom
    const at = e => { const b = gl.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 600, (e.clientY - b.top) / b.height * 400]; };
    const ray = q => { aim(); const r = new T3.Raycaster(); r.setFromCamera(new T3.Vector2(q[0] / 300 - 1, 1 - q[1] / 200), cam); const { origin: a, direction: d } = r.ray; return { o: [a.x, -a.z, a.y], d: [d.x, -d.z, d.y] }; };
    const dn = new Map(); let held = null; S.spot = spot;
    const reach = e => (e.pointerType === 'touch' ? 26 : 14) * 600 / (gl.clientWidth || 600);
    gl.addEventListener('pointerdown', e => { if (!R) return; const q = at(e); gl.setPointerCapture(e.pointerId); if (!dn.size && o.grab) { aim(); const m = o.grab(q, reach(e), S, true); if (m) { held = { id: e.pointerId, m }; gl.classList.add('hold'); return; } } dn.set(e.pointerId, [e.clientX, e.clientY]); });
    gl.addEventListener('pointermove', e => { if (!R) return; if (held) { if (held.id === e.pointerId) { const q = at(e); held.m(ray(q), q); dirty(); } return; } const a = dn.get(e.pointerId); if (!a) { if (e.pointerType === 'mouse' && o.grab) { aim(); gl.classList.toggle('over', !!o.grab(at(e), reach(e), S)); } return; } const b = [e.clientX, e.clientY]; if (dn.size === 2) { const c = [...dn].find(([i]) => i !== e.pointerId)[1], d0 = hypot(a[0] - c[0], a[1] - c[1]); if (d0 > 5) zoom(hypot(b[0] - c[0], b[1] - c[1]) / d0); } else { const k = 4 / (gl.clientWidth || 600); view.yaw -= (b[0] - a[0]) * k; view.pitch = clamp(view.pitch + (b[1] - a[1]) * k, o.pmin ?? 0.15, o.pmax ?? 1.45); } dn.set(e.pointerId, b); dirty(); });
    ['pointerup', 'pointercancel'].forEach(t => gl.addEventListener(t, e => { if (held && held.id === e.pointerId) { held = null; gl.classList.remove('hold'); } dn.delete(e.pointerId); }));
    gl.addEventListener('touchmove', e => { if (held || dn.size > 1) e.preventDefault(); }, { passive: false });
    gl.addEventListener('webglcontextlost', e => e.preventDefault()); gl.addEventListener('webglcontextrestored', dirty);
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!gl.isConnected) { ro.disconnect(); stop(); } else dirty(); }); ro.observe(gl); }
    // a new starting view, for panels with more than one scene
    S.home = h => { Object.assign(home, h); Object.assign(view, h); dirty(); };
    S.ready = f => { if (R) f(S); else make.push(f); };
    const wait = t => { over.innerHTML = `<text x="300" y="205" text-anchor="middle" font-family="Sora,sans-serif" font-size="15" fill="#fff">${t}</text>`; }; wait('Loading the 3D picture');
    (async () => {
      T3 = await window.loadThree(); if (!gl.isConnected) return;
      const r = new T3.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); r.toneMapping = T3.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFShadowMap;
      sc = new T3.Scene(); cam = new T3.PerspectiveCamera(o.fov || 32, 1.5, o.near || 0.1, o.far || 100); G = new T3.Group(); G.rotation.x = -PI / 2; sc.add(G);
      Object.assign(S, { T3, R: r, sc, cam, G }); o.build(S); R = r; make.splice(0).forEach(f => f(S)); legend(); dirty(); document.fonts?.ready.then(dirty);
    })().catch(e => { console.warn('3D view not available.', e); if (o.flat) { try { o.flat(); } catch (x) { wait('The 3D view is not available on this device.'); } } });
    Object.defineProperties(S, { live: { get: () => !!R }, scale: { get: () => scale } }); return Object.assign(S, { dirty, legend, gl, paint });
  };

  /* ---------- parts ---------- */
  const UP = T3 => new T3.Vector3(0, 1, 0);
  const lay = (S, geo, mat, x = 0, y = 0, z = 0, r) => { const k = new S.T3.Mesh(geo, mat); k.position.set(x, y, z); if (r) k.rotation.set(...r); k.castShadow = !mat.transparent; k.receiveShadow = true; S.G.add(k); return k; };
  const mat = (S, color, metalness = 0, roughness = 0.6, x = {}) => new S.T3.MeshStandardMaterial({ color, metalness, roughness, ...x });
  // one arrow from a point, along a vector, both in metres; it is drawn over the ground so that it can always be seen
  const arrow = (S, c, w, top = true) => { const { T3 } = S, m = new T3.MeshBasicMaterial({ color: c, toneMapped: false, depthTest: !top, transparent: top }), k = new T3.Group(), a = new T3.Mesh(new T3.CylinderGeometry(1, 1, 1, 14), m), b = new T3.Mesh(new T3.CylinderGeometry(0, 1, 1, 22), m), v = new T3.Vector3(), u = UP(T3); k.add(a, b); [a, b].forEach(q => { q.renderOrder = top ? 20 : 0; }); S.G.add(k); return { k, set(p, d) { const l = hypot(...d); k.visible = l > w * 0.6; if (!k.visible) return; const h = min(w * 5.5, l * 0.6); k.position.set(...p); k.quaternion.setFromUnitVectors(u, v.set(d[0] / l, d[1] / l, d[2] / l)); a.scale.set(w, l - h * 0.9, w); a.position.y = (l - h * 0.9) / 2; b.scale.set(w * 2.6, h, w * 2.6); b.position.y = l - h / 2; } }; };
  // a line of short rods through given points
  const rope = (S, n, w, top = true, opacity = 1) => { const { T3 } = S, m = new T3.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, depthTest: !top, transparent: top, opacity, depthWrite: opacity === 1 }), k = new T3.InstancedMesh(new T3.CylinderGeometry(1, 1, 1, 8), m, n), M = new T3.Matrix4(), q = new T3.Quaternion(), u = UP(T3), d = new T3.Vector3(), p = new T3.Vector3(), s = new T3.Vector3(), c = new T3.Color(); k.frustumCulled = false; k.renderOrder = top ? 19 : 0; k.count = 0; k.setColorAt(0, c); S.G.add(k); return { k, set(P, col) { k.count = clamp(P.length - 1, 0, n); for (let i = 0; i < k.count; i++) { const a = P[i], b = P[i + 1], l = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1e-6; d.set((b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l); q.setFromUnitVectors(u, d); p.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); s.set(w, l * 1.06, w); k.setMatrixAt(i, M.compose(p, q, s)); k.setColorAt(i, c.set(typeof col === 'function' ? col(i) : col)); } k.instanceMatrix.needsUpdate = true; k.instanceColor.needsUpdate = true; } }; };
  // many arrows at once: list of [point, vector]
  const arrows = (S, n, c, w) => { const { T3 } = S, m = mat(S, c, 0, 0.45, { emissive: c, emissiveIntensity: 0.35 }), a = new T3.InstancedMesh(new T3.CylinderGeometry(1, 1, 1, 8), m, n), b = new T3.InstancedMesh(new T3.CylinderGeometry(0, 1, 1, 12), m, n), M = new T3.Matrix4(), q = new T3.Quaternion(), u = UP(T3), d = new T3.Vector3(), p = new T3.Vector3(), s = new T3.Vector3(); [a, b].forEach(k => { k.frustumCulled = false; S.G.add(k); }); return { a, b, set(L) { let i = 0; for (const [o, v] of L) { const l = hypot(...v); if (i >= n || !(l > 1e-3)) continue; const h = min(w * 7, l * 0.5), f = min(1, l / (w * 12) + 0.3); d.set(v[0] / l, v[1] / l, v[2] / l); q.setFromUnitVectors(u, d); const at = t => p.set(o[0] + d.x * t, o[1] + d.y * t, o[2] + d.z * t); a.setMatrixAt(i, M.compose(at((l - h) / 2), q, s.set(w * f, l - h, w * f))); b.setMatrixAt(i, M.compose(at(l - h / 2), q, s.set(w * 2.8 * f, h, w * 2.8 * f))); i++; } a.count = b.count = i; a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = true; }, show(v) { a.visible = b.visible = v; } }; };
  // join several shapes into one, each with its own colour
  const join = (S, L) => { const { T3 } = S, P = [], N = [], C = [], I = [], c = new T3.Color(); for (const [g, col, x = 0, y = 0, z = 0, jig = 0, r = null] of L) { const p = g.attributes.position, n = g.attributes.normal, o = P.length / 3; for (let i = 0; i < p.count; i++) { const f = 1 + jig * (noise(p.getX(i) * 1.9 + 9.1 + x, p.getY(i) * 1.9 + p.getZ(i) * 2.3 + 4.7) - 0.5) * 2, sh = r ? r(p.getY(i), i) : 1; P.push(p.getX(i) * f + x, p.getY(i) * (jig ? 0.5 + f / 2 : 1) + y, p.getZ(i) * f + z); N.push(n.getX(i), n.getY(i), n.getZ(i)); c.set(col); C.push(c.r * sh, c.g * sh, c.b * sh); } for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + o); g.dispose(); } const g = new T3.BufferGeometry(), A = (a, k) => new T3.BufferAttribute(new Float32Array(a), k); g.setAttribute('position', A(P, 3)); g.setAttribute('normal', A(N, 3)); g.setAttribute('color', A(C, 3)); g.setIndex(I); return g; };

  /* ---------- the ground ---------- */
  const bump = (x, y, a, cx, cy, sx, sy, r) => { const u = (x - cx) * cos(r) + (y - cy) * sin(r), v = -(x - cx) * sin(r) + (y - cy) * cos(r); return a * exp(-u * u / (2 * sx * sx) - v * v / (2 * sy * sy)); };
  const n0 = (x, y, l, o) => noise(x / l + o, y / l + o * 1.7) - 0.5;
  // rough ground on the slopes, smoother on the plain, and low hills far outside the part where the ball can go
  const ground = main => (x, y) => { const H = main(x, y), k = 0.22 + 0.78 * min(1, H / 45), r = hypot(x / 1.35, y); return H + 5 + k * (11 * n0(x, y, 58, 3.3) + 8 * (0.36 - sqrt(n0(x, y, 33, 7.1) ** 2 + 0.012) * 1.7) + 2.4 * n0(x, y, 15, 1.9)) + (r > 170 ? step(170, 900, r) * 230 * max(0, noise(x / 310 + 5.2, y / 310 + 2.6) - 0.22) : 0); };
  const LAND = {
    hill: { label: 'A hill: height h(x, y)', name: 'h', unit: 'm', dh: 5, f: ground((x, y) => bump(x, y, 64, 26, 12, 66, 45, 0.35) + bump(x, y, 21, -58, -22, 40, 27, 0.5) + bump(x, y, 11, 92, -46, 34, 26, -0.4)) },
    pass: { label: 'A mountain pass (saddle)', name: 'h', unit: 'm', dh: 5, f: ground((x, y) => bump(x, y, 74, 112, 14, 56, 58, 0.2) + bump(x, y, 66, -112, -8, 54, 62, -0.25) + bump(x, y, 24, 0, 0, 80, 40, 0)) },
    // the Earth, 1 kg, distances in units of 100 km; inside the Earth: a uniform ball
    well: { label: 'Gravity well: U = −GMm / r near a planet', name: 'U', unit: 'MJ', dh: 5, k: 1, per: 10, sheet: true, f: (x, y) => { const r = hypot(x, y), R = 63.71; return r > R ? -3986 / r : -3986 * (3 * R * R - r * r) / (2 * R * R * R); } },
    two: { label: 'Two peaks with a valley between', name: 'h', unit: 'm', dh: 5, f: ground((x, y) => bump(x, y, 60, -72, 20, 42, 38, 0.3) + bump(x, y, 46, 80, -16, 38, 35, -0.3)) },
  };
  const SKY = [0.80, 0.88, 0.94];
  const PARS = `uniform sampler2D uN; uniform float uHl, uDh, uPx, uMode, uCon; uniform vec2 uBall; varying vec2 vP; varying float vH; varying float vS;
    float line(float d, float w){ return 1.0 - smoothstep(w * uPx - 0.6, w * uPx + 0.6, d); }`;
  const terrain = S => {
    const { T3 } = S, N = 230, E = 900, U = { uN: { value: tile(T3) }, uHl: { value: 0 }, uDh: { value: 5 }, uPx: { value: 1 }, uMode: { value: 0 }, uCon: { value: 1 }, uBall: { value: new T3.Vector2(1e4, 0) } };
    // cells of about 1.6 m in the middle, larger far away
    const line = Array.from({ length: N + 1 }, (_, i) => { const t = 2 * i / N - 1; return 175 * t + (E - 175) * Math.sign(t) * abs(t) ** 6; });
    const g = new T3.BufferGeometry(), P = new Float32Array((N + 1) ** 2 * 3), Q = new Float32Array(P.length), I = new Uint32Array(N * N * 6); let k = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; I.set((i + j) % 2 ? [a, b, d, a, d, c] : [a, b, c, b, d, c], k); k += 6; }
    g.setAttribute('position', new T3.BufferAttribute(P, 3)); g.setAttribute('normal', new T3.BufferAttribute(Q, 3)); g.setIndex(new T3.BufferAttribute(I, 1));
    const m = mat(S, '#ffffff', 0, 0.95); m.envMapIntensity = 0.5;
    m.onBeforeCompile = q => {
      Object.assign(q.uniforms, U);
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; varying float vH; varying float vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xy; vH = position.z; vS = length(normal.xy) / max(normal.z, 0.05);');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\n' + PARS).replace('#include <color_fragment>', `
        vec4 a1 = texture2D(uN, vP / 610.0), a2 = texture2D(uN, vP.yx / 143.0 + 0.3), a3 = texture2D(uN, vP / 31.0), a4 = texture2D(uN, vP.yx / 6.5);
        float edge = 1.0 - smoothstep(190.0, 330.0, length(vP / vec2(1.3, 1.0)));
        if (uMode < 0.5) {
          float s = vS + (a3.r - 0.5) * 0.5 + (a2.r - 0.5) * 0.35;
          vec3 c = mix(vec3(0.055, 0.135, 0.022), vec3(0.17, 0.235, 0.045), smoothstep(0.3, 0.7, a1.r * 0.5 + a2.r * 0.5));
          c = mix(c, vec3(0.30, 0.27, 0.09), smoothstep(0.50, 0.68, a2.r) * 0.45 + smoothstep(40.0, 75.0, vH + a2.r * 20.0) * 0.3 * edge);
          c *= 0.62 + 0.75 * a3.r; c *= 0.72 + 0.55 * a4.r;
          vec3 soil = vec3(0.20, 0.135, 0.075) * (0.7 + 0.6 * a4.r), rock = mix(vec3(0.20, 0.185, 0.165), vec3(0.40, 0.375, 0.335), a3.r) * (0.55 + 0.85 * a4.r);
          c = mix(c, soil, smoothstep(0.72, 0.92, s) * 0.6); c = mix(c, rock, smoothstep(0.86, 1.02, s));
          diffuseColor.rgb = c;
        } else {
          float r = length(vP); vec3 c = mix(vec3(0.05, 0.075, 0.19), vec3(0.16, 0.20, 0.42), smoothstep(-95.0, -15.0, vH));
          vec3 e = mix(vec3(0.03, 0.14, 0.34), vec3(0.10, 0.26, 0.09), smoothstep(0.50, 0.56, a2.r)); c = mix(e, c, smoothstep(63.2, 64.2, r));
          c = mix(c, vec3(0.75, 0.9, 1.0), line(abs(r - 63.71) / fwidth(r), 0.9)); diffuseColor.rgb = c;
        }
        { vec2 q = vP - uBall; vec2 sd = normalize(vec2(330.0, 40.0)); float al = dot(q, sd), ac = abs(q.x * sd.y - q.y * sd.x); float sh = (1.0 - smoothstep(2.2, 3.8, ac)) * smoothstep(-2.5, 0.0, al) * (1.0 - smoothstep(3.0, 7.0, al)); sh = max(sh * 0.55, 0.7 * (1.0 - smoothstep(0.6, 3.2, length(q)))); diffuseColor.rgb *= 1.0 - sh; }
        float cc = vH / uDh, w1 = fwidth(cc), show = uCon * edge * (1.0 - smoothstep(0.25, 0.6, w1));
        float L1 = line(abs(fract(cc - 0.5) - 0.5) / w1, 0.55), L5 = line(abs(fract(cc / 5.0 - 0.5) - 0.5) / (w1 / 5.0), 0.9);
        vec3 ink = uMode < 0.5 ? vec3(0.03, 0.02, 0.01) : vec3(0.55, 0.65, 0.95);
        diffuseColor.rgb = mix(diffuseColor.rgb, ink, max(L1 * 0.5, L5 * 0.8) * show);
        float HL = line(abs(vH - uHl) / fwidth(vH), 1.25) * edge; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), HL);`)
        .replace('#include <normal_fragment_maps>', `if (uMode < 0.5) { vec2 b1 = texture2D(uN, vP / 31.0).gb - 0.5, b2 = texture2D(uN, vP / 6.5).gb - 0.5; float fk = 1.0 - smoothstep(300.0, 700.0, length(vP)); vec2 g2 = (b1 * 0.55 + b2 * 0.5) * fk * (0.6 + min(vS, 1.0)); normal = normalize(normal - (viewMatrix * vec4(g2.x, 0.0, -g2.y, 0.0)).xyz); }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.75) * HL;');
    };
    const mesh = lay(S, g, m); mesh.frustumCulled = false; mesh.castShadow = true;
    return { U, mesh, set(L) { const f = L.f; let i = 0; for (const y of line) for (const x of line) { const e = 0.25 + hypot(x, y) / 400, a = (f(x - e, y) - f(x + e, y)) / (2 * e), b = (f(x, y - e) - f(x, y + e)) / (2 * e), l = hypot(a, b, 1); P[i] = x; P[i + 1] = y; P[i + 2] = f(x, y); Q[i] = a / l; Q[i + 1] = b / l; Q[i + 2] = 1 / l; i += 3; } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; U.uDh.value = L.dh; U.uMode.value = L.sheet ? 1 : 0; } };
  };
  const woods = S => {
    const { T3 } = S, cone = (r, h) => new T3.CylinderGeometry(0.02, r, h, 9, 2), ball = r => new T3.SphereGeometry(r, 9, 7), pole = (r, h) => new T3.CylinderGeometry(r * 0.7, r, h, 6), dark = h => (y => 0.55 + 0.45 * clamp(y / h + 0.5, 0, 1));
    const fir = join(S, [[pole(0.16, 1.6), '#4a3420', 0, 0.7, 0], [cone(1.75, 3), '#1f4420', 0, 2.5, 0, 0.18, dark(3)], [cone(1.4, 2.7), '#244d24', 0, 4.1, 0, 0.18, dark(2.7)], [cone(1.0, 2.3), '#2a5628', 0, 5.6, 0, 0.18, dark(2.3)], [cone(0.6, 1.9), '#31602d', 0, 7.0, 0, 0.15, dark(1.9)]]);
    const oak = join(S, [[pole(0.24, 2.6), '#54402a', 0, 1.2, 0], [ball(1.9), '#34591f', 0, 4.0, 0, 0.3, dark(3.8)], [ball(1.35), '#3f6a26', 1.25, 3.5, 0.4, 0.3, dark(2.7)], [ball(1.4), '#2f521d', -1.1, 3.6, 0.7, 0.3, dark(2.8)], [ball(1.3), '#476f2a', 0.1, 5.1, -0.7, 0.3, dark(2.6)]]);
    const stone = join(S, [[new T3.SphereGeometry(1, 8, 6), '#8b857a', 0, 0.25, 0, 0.5]]);
    const m = mat(S, '#ffffff', 0, 0.9, { vertexColors: true }), M = new T3.Matrix4(), q = new T3.Quaternion(), v = new T3.Vector3(), s = new T3.Vector3(), up = new T3.Quaternion().setFromAxisAngle(new T3.Vector3(1, 0, 0), PI / 2), sp = new T3.Quaternion(), c = new T3.Color(), Y = UP(T3);
    const kinds = [[fir, 620], [oak, 420], [stone, 190]].map(([g, n]) => { const k = new T3.InstancedMesh(g, m, n); k.castShadow = k.receiveShadow = true; k.frustumCulled = false; S.G.add(k); return k; });
    return { kinds, show(v2) { kinds.forEach((k, i) => { if (i < 2) k.visible = v2; }); }, set(L) { const r = rand(4242), f = L.f; kinds.forEach((k, t) => { let i = 0; const n = k.instanceMatrix.count; for (let a = 0; a < 26000 && i < n && !L.sheet; a++) {
      const R0 = 690 * r() ** 0.62, an = 2 * PI * r(), x = R0 * cos(an) * 1.1, y = R0 * sin(an), u = r(), inside = abs(x) < 195 && abs(y) < 132, h = f(x, y), sl = hypot(dX(f, x, y), dY(f, x, y));
      if (t < 2) { const w = noise(x / 74 + 11, y / 74 + 3); if (w < 0.52 + (t ? 0.04 : 0) || sl > 0.5 || (t ? noise(x / 50, y / 50) > 0.5 : noise(x / 50, y / 50) < 0.42)) continue; if (inside && (h > 24 || u > 0.45)) continue; if (hypot(x, y + 330) < 120) continue; }
      else if (!inside || (sl < 0.45 ? u > 0.06 : u > 0.6)) continue;
      const z = t < 2 ? 0.8 + 0.75 * r() : 0.35 + 1.1 * r() ** 2; q.copy(up).multiply(sp.setFromAxisAngle(Y, 2 * PI * r())); k.setMatrixAt(i, M.compose(v.set(x, y, h - (t < 2 ? 0.25 : 0.1)), q, s.set(z, t < 2 ? z * (0.85 + 0.35 * r()) : z * 0.8, z))); const b = 0.75 + 0.5 * r(); k.setColorAt(i, c.setRGB(b * (0.92 + 0.25 * r()), b, b * 0.92)); i++; } k.count = i; k.instanceMatrix.needsUpdate = true; if (k.instanceColor) k.instanceColor.needsUpdate = true; }); } };
  };
  const outdoors = S => {
    const { T3, sc, R } = S, dome = new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, uniforms: { uN: { value: tile(T3) }, uD: { value: 0 } }, vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D uN; uniform float uD; varying vec3 vD; void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.0); vec3 c = mix(vec3(${SKY}), vec3(0.27, 0.50, 0.80), pow(min(h * 1.7, 1.0), 0.62)); vec2 p = d.xz / (h + 0.16); float n = texture2D(uN, p * 0.07).r * 0.65 + texture2D(uN, p * 0.23).r * 0.35; c = mix(c, vec3(0.985), smoothstep(0.38, 0.80, n) * smoothstep(0.02, 0.2, h) * 0.75); vec3 k = mix(vec3(0.055, 0.075, 0.16), vec3(0.02, 0.028, 0.07), h); gl_FragColor = vec4(mix(c, k, uD), 1.0); }` });
    const ball = new T3.Mesh(new T3.SphereGeometry(1500, 32, 20), dome); ball.renderOrder = -5; sc.add(ball);
    const sun = new T3.DirectionalLight('#fff0d6', 3.4), sky = new T3.HemisphereLight('#cfe4ff', '#6b6a48', 1.35); sun.position.set(-330, 215, 40); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -330, right: 330, top: 260, bottom: -260, near: 20, far: 900 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.9; sun.shadow.radius = 3; sc.add(sun, sun.target, sky);
    R.toneMappingExposure = 0.92; const day = new T3.Color(...SKY.map(v => v)), fog = { isFog: true, name: '', color: new T3.Color(), near: 420, far: 1150 }; sc.fog = fog; R.shadowMap.autoUpdate = false;
    return { dark(v) { dome.uniforms.uD.value = v ? 1 : 0; if (v) fog.color.setRGB(0.0045, 0.0065, 0.022); else fog.color.setRGB(...SKY.map(q => q <= 0.04045 ? q / 12.92 : ((q + 0.055) / 1.055) ** 2.4)); fog.near = v ? 260 : 420; fog.far = v ? 640 : 1150; void day; R.shadowMap.needsUpdate = true; } };
  };
  // where a ray meets the ground: march, then halve
  const strike = (f, { o, d }) => { let a = 0, st = 2; for (let t = 0; t < 1200; t += st) { if (o[2] + d[2] * t < f(o[0] + d[0] * t, o[1] + d[1] * t)) { let b = t; a = max(0, t - st); for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (o[2] + d[2] * m < f(o[0] + d[0] * m, o[1] + d[1] * m)) b = m; else a = m; } return [o[0] + d[0] * a, o[1] + d[1] * a]; } } return null; };
  const near = (S, q, p, r) => { const a = S.spot(...p); return hypot(q[0] - a[0], q[1] - a[1]) < r; };
  // the steepest way, up (s = 1) or down (s = −1), followed over the ground (RK4) for a given distance on the map
  const steepest = (f, x, y, s, len) => { const n = 40, h = len / n, P = [[x, y]], u = (a, b) => { const p = dX(f, a, b), q = dY(f, a, b), m = hypot(p, q); return m < 1e-3 ? null : [s * p / m, s * q / m]; }; for (let i = 0; i < n; i++) { const a = u(x, y); if (!a) break; const b = u(x + h / 2 * a[0], y + h / 2 * a[1]), c = b && u(x + h / 2 * b[0], y + h / 2 * b[1]), d = c && u(x + h * c[0], y + h * c[1]); if (!d || a[0] * d[0] + a[1] * d[1] < 0) break; x += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); y += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); P.push([x, y]); } return P; };

  /* ---------- 1.2.2 the gradient on a hill ---------- */
  const flatHill = window.mountGradHill, RB = 3.2, GL = 80, DL = 32;
  window.mountGradHill = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the gradient points uphill (3D hill)',
      'The surface is the landscape: height above the ground is h(x, y), and the lines on it are contour lines (paths of constant height). At the white ball, the gold arrow is ∇h: a horizontal vector pointing in the steepest uphill direction, at right angles to the highlighted contour through the ball; its length is the steepest slope. The sky arrow shows the actual steepest path up the surface. The white arrow is a step dl in the direction you choose, following the ground: dh = ∇h · dl = |∇h| |dl| cos θ. Drag the ball over the ground, drag the tip of dl to turn it, or drag the picture to turn it (sideways) or tilt it (up and down).',
      [{ type: 'select', key: 'ls', label: 'Landscape', value: preset.ls || 'hill', options: ['hill', 'pass', 'well'].map(k => [k, LAND[k].label]) },
       { type: 'select', key: 'show', label: 'Arrow', value: 'grad', options: [['grad', '∇h: steepest uphill'], ['force', 'Force −∇U: where a ball rolls']] },
       { key: 'px', label: '<span class="fs-x">Ball x (m)</span>', min: -170, max: 170, step: 1, value: preset.px ?? -62 },
       { key: 'py', label: '<span class="fs-y">Ball y (m)</span>', min: -110, max: 110, step: 1, value: preset.py ?? -36 },
       { key: 'th', label: 'Direction of step dl (°)', min: 0, max: 360, step: 5, value: preset.th ?? 330 }]);
    layout(el, ui, 3, 2); const p = ui.p; let now = {}, was = '';
    const calc = () => { const L = LAND[p.ls], f = L.f, gx = dX(f, p.px, p.py), gy = dY(f, p.px, p.py), g = hypot(gx, gy), t = p.th * PI / 180, ux = cos(t), uy = sin(t), force = p.show === 'force', s = force ? -1 : 1, h = f(p.px, p.py); return { L, f, gx, gy, g, ux, uy, force, s, h, c: [p.px, p.py, h + RB * sqrt(1 + g * g)] }; };
    const S = stage(el, ui, { look: [8, 0, 26], dist: 385, yaw: -0.42, pitch: 0.37, pmin: 0.16, pmax: 1.35, fov: 34, near: 2, far: 3200, back: '#a9c3dc', floor: (x, y) => LAND[p.ls].f(x, y), flat: () => flatHill(el, {}),
      build(S) { Object.assign(S, { air: outdoors(S), land: terrain(S), wood: woods(S), ball: lay(S, new S.T3.SphereGeometry(RB, 32, 20), mat(S, '#ffffff', 0, 0.3, { emissive: '#ffffff', emissiveIntensity: 0.18 })), gold: arrow(S, COL.gold, 1.35), blue: rope(S, 60, 1.05), tip: arrow(S, COL.sky, 1.3), step: rope(S, 40, 0.8), end: arrow(S, COL.white, 1.15) }); },
      legend() { const { L, force } = now, n = L.name; return [[force ? COL.red : COL.gold, 'arrow', force ? 'F = −∇U: force, steepest way down (flat arrow)' : `∇${n}: gradient (flat arrow), ${GL} m long for a slope of 1`], [COL.sky, 'arrow', force ? 'Steepest way down, on the ground: a ball starts to roll this way' : 'Steepest way up, on the ground'], ['#ffffff', 'arrow', 'dl: your chosen step'], ['#ffffff', 'line', 'Contour through the ball'], [L.sheet ? '#8ea3e6' : '#1b1208', 'line', `Other contours, every ${L.dh} ${L.unit}`]].map(q => L.sheet ? [q[0], q[1], q[2].replace(/, \d+ m long.*/, ', to scale').replace('on the ground', 'on the surface')] : q); },
      tags() { const { L, c, gx, gy, g, s, force, ux, uy } = now, k = GL * s, e = 9, T = []; if (g > 0.03) T.push([force ? 'F = −∇U' : '∇' + L.name, c[0] + gx * k + e * s * gx / g, c[1] + gy * k + e * s * gy / g, c[2] + 5, force ? '#ff8f8f' : COL.gold]); const a = c[0] + ux * (DL + 8), b = c[1] + uy * (DL + 8); T.push(['dl', a, b, L.f(a, b) + 2]); if (L.sheet) T.push(["Earth's surface", 45, -45, L.f(45, -45), '#bfe3ff']); return T; },
      grab(q, r) { const { c, f, ux, uy } = now, a = p.px + ux * DL, b = p.py + uy * DL; if (near(S, q, [a, b, f(a, b)], r)) return R => { const w = strike(f, R); if (w) S.put({ th: (Math.atan2(w[1] - p.py, w[0] - p.px) * 180 / PI + 360) % 360 }); }; if (near(S, q, c, r + 4)) return R => { const w = strike(f, R); if (w) S.put({ px: w[0], py: w[1] }); }; return null; },
      frame(S) { S.land.U.uPx.value = S.R.getPixelRatio(); } });
    S.chip('con', 'Contours', '#c9b28a', true, v => { S.land.U.uCon.value = v ? 1 : 0; }); S.chip('tree', 'Trees', '#4c8a3a', true, v => { S.wood.show(v); S.R.shadowMap.needsUpdate = true; }); S.tools();
    const show3 = () => { S.ball.castShadow = false; const { L, f, gx, gy, g, s, c, h, ux, uy, force } = now; if (was !== p.ls) { was = p.ls; S.land.set(L); S.wood.set(L); S.air.dark(L.sheet); S.look = L.sheet ? [0, 0, -45] : null; }
      S.ball.position.set(...c); S.land.U.uBall.value.set(p.px, p.py); S.land.U.uHl.value = h; S.gold.k.children[0].material.color.set(force ? COL.red : COL.gold); S.gold.set(c, [gx * GL * s, gy * GL * s, 0]);
      const on = (x, y) => [x, y, f(x, y) + 1.1], W = steepest(f, p.px, p.py, s, clamp(g * GL, 10, 90)).map(q => on(...q)), D = Array.from({ length: 21 }, (_, i) => on(p.px + ux * DL * i / 20, p.py + uy * DL * i / 20)), cap = (P, A) => { const a = P[max(0, P.length - 4)], b = P[P.length - 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d) || 1; A.set(b, d.map(v => v / l * 7.5)); };
      const go = g > 0.004 && W.length > 5; S.blue.k.visible = S.tip.k.visible = go; if (go) { S.blue.set(W, COL.sky); cap(W, S.tip); } S.step.set(D, COL.white); cap(D, S.end); };
    const draw = () => { now = calc(); const { L, gx, gy, g, ux, uy, h } = now, n = L.name, k = L.per || 1, u = L.per ? ' N' : '', c = g > 1e-9 ? (gx * ux + gy * uy) / g : 0, th = Math.acos(clamp(c, -1, 1)) * 180 / PI, m = L.sheet ? '× 100 km' : 'm'; el.querySelector('.fs-x').textContent = `Ball x (${m})`; el.querySelector('.fs-y').textContent = `Ball y (${m})`;
      const flat = g < 0.004; readouts(ui.ro, [[`${n} at the ball${L.per ? ' (1 kg)' : ''}`, f2(h, 1) + ' ' + L.unit], [`∂${n}/∂x`, f2(gx * k) + u], [`∂${n}/∂y`, f2(gy * k) + u], [`|∇${n}| (steepest slope)`, f2(g * k) + (u || ` (${f2(Math.atan(g) * 180 / PI, 0)}°)`)], ['Angle θ between ∇ and dl', flat ? '—' : f2(th, 0) + '°'], [`Slope along dl = |∇${n}| cos θ`, f2(g * c * k) + u]]); S.legend(); S.ready(show3); S.dirty(); };
    ui.onChange(draw); draw(); el.fs = { S, get now() { return now; }, steepest, LAND, p };
  };

  /* ---------- 1.3.3 the gradient theorem: a walk over the hill ---------- */
  const flatPath = window.mountGradPath, RT = { straight: 'Straight line from a to b', via: 'Through the waypoint w', zig: 'Zig-zag route through w', loop: 'Closed loop: a to b and back to a' };
  window.GRADPATH_PLACES = [['hill', LAND.hill.label], ['two', LAND.two.label], ['tower', 'The Eiffel Tower (Griffiths)']]; // the tower is in sims45.js
  window.mountGradPath = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the climb depends only on where you start and finish (3D)',
      'A hiker walks over the hill from a to b along the route you choose. At each small step dl, the height changes by dh = ∇h · dl. Adding up all the small rises and falls along the route (the line integral of ∇h) always gives the same answer, h(b) − h(a), however winding the route. Around a closed loop it gives zero. Drag the waypoint w over the ground to change the route; drag the picture to turn it.',
      [{ type: 'select', key: 'ls', label: 'Landscape', value: preset.ls || 'hill', options: window.GRADPATH_PLACES },
       { type: 'select', key: 'rt', label: 'Route', value: preset.rt || 'via', options: Object.entries(RT) },
       { key: 'wx', label: 'Waypoint x (m)', min: -160, max: 160, step: 1, value: -20 },
       { key: 'wy', label: 'Waypoint y (m)', min: -105, max: 105, step: 1, value: 80 }]);
    layout(el, ui, 2, 2); const p = ui.p, a = [-140, -80], b = [120, 50]; let now = {}, was = '';
    const route = () => { const w = [p.wx, p.wy], seg = (c, d, n = 200) => Array.from({ length: n }, (_, i) => [c[0] + (d[0] - c[0]) * i / n, c[1] + (d[1] - c[1]) * i / n]); if (p.rt === 'straight') return [...seg(a, b), b]; if (p.rt === 'via') return [...seg(a, w), ...seg(w, b), b]; if (p.rt === 'loop') return [...seg(a, w), ...seg(w, b), ...seg(b, a), a];
      const P = [a, [a[0] + 40, a[1] + 60], [w[0] - 30, w[1] - 55], w, [w[0] + 35, w[1] - 80], [b[0] - 35, b[1] + 45], b].map(q => [clamp(q[0], -175, 175), clamp(q[1], -118, 118)]); let o = []; for (let i = 0; i < P.length - 1; i++) o = o.concat(seg(P[i], P[i + 1], 100)); return [...o, b]; };
    const S = stage(el, ui, { look: [0, 0, 20], dist: 425, yaw: -0.35, pitch: 0.55, pmin: 0.16, pmax: 1.35, fov: 34, near: 2, far: 3200, back: '#a9c3dc', floor: (x, y) => LAND[p.ls].f(x, y), flat: () => flatPath(el, {}),
      build(S) { const { T3 } = S, pole = c => { const k = new T3.Group(), m = mat(S, '#e8e8e8', 0.2, 0.4), f = mat(S, c, 0, 0.7, { side: 2 }), r = new T3.Mesh(new T3.CylinderGeometry(0.7, 0.7, 20, 10), m), q = new T3.Mesh(new T3.PlaneGeometry(11, 6.5), f); r.rotation.x = PI / 2; r.position.z = 10; q.rotation.x = PI / 2; q.position.set(5.6, 0, 16.5); [r, q].forEach(n => { n.castShadow = true; k.add(n); }); S.G.add(k); return k; };
        Object.assign(S, { air: outdoors(S), land: terrain(S), wood: woods(S), way: rope(S, 620, 1.15, false), ghost: rope(S, 620, 0.8, true, 0.3), fa: pole('#ffffff'), fb: pole('#ff5a4a'), w: lay(S, new T3.SphereGeometry(RB, 28, 18), mat(S, '#8b5cff', 0, 0.35, { emissive: '#7c4dff', emissiveIntensity: 0.35 })) }); S.land.U.uHl.value = -1e4; S.w.castShadow = false; },
      legend: () => [[COL.gold, 'line', 'Step uphill: dh > 0'], [COL.sky, 'line', 'Step downhill: dh < 0'], ['#8b5cff', 'dot', 'Waypoint w'], ['rgba(255,255,255,.35)', 'line', 'Faint: the part behind the hill'], ['#1b1208', 'line', 'Contours, every 5 m']],
      tags() { const f = LAND[p.ls].f, T = [['a', a[0], a[1], f(...a) + 27], ['b', b[0], b[1], f(...b) + 27]]; if (p.rt !== 'straight') T.push(['w', p.wx, p.wy, f(p.wx, p.wy) + 13, '#cbb8ff']); return T; },
      grab(q, r) { if (p.rt === 'straight') return null; const f = LAND[p.ls].f; return near(S, q, [p.wx, p.wy, f(p.wx, p.wy) + RB], r + 4) ? R => { const w = strike(f, R); if (w) S.put({ wx: w[0], wy: w[1] }); } : null; },
      frame(S) { S.land.U.uPx.value = S.R.getPixelRatio(); } });
    S.chip('con', 'Contours', '#c9b28a', true, v => { S.land.U.uCon.value = v ? 1 : 0; }); S.chip('tree', 'Trees', '#4c8a3a', true, v => { S.wood.show(v); S.R.shadowMap.needsUpdate = true; }); S.tools();
    const show3 = () => { const f = LAND[p.ls].f, W = now.W; if (was !== p.ls) { was = p.ls; S.land.set(LAND[p.ls]); S.wood.set(LAND[p.ls]); S.air.dark(false); } S.fa.position.set(a[0], a[1], f(...a)); S.fb.position.set(b[0], b[1], f(...b)); S.w.visible = p.rt !== 'straight'; S.w.position.set(p.wx, p.wy, f(p.wx, p.wy) + RB); S.land.U.uBall.value.set(S.w.visible ? p.wx : 1e4, p.wy); [S.way, S.ghost].forEach(k => k.set(W.map(q => [q[0], q[1], f(...q) + 1.2]), i => (f(...W[i + 1]) >= f(...W[i]) ? COL.gold : COL.sky))); };
    const draw = () => { if (p.ls === 'tower') { window.TowerSwap(el, 'tower', preset); return; } const f = LAND[p.ls].f, W = route(); let sum = 0, up = 0, down = 0, len = 0; for (let i = 0; i < W.length - 1; i++) { const m = [(W[i][0] + W[i + 1][0]) / 2, (W[i][1] + W[i + 1][1]) / 2], dl = [W[i + 1][0] - W[i][0], W[i + 1][1] - W[i][1]], dh = dX(f, ...m) * dl[0] + dY(f, ...m) * dl[1]; sum += dh; if (dh > 0) up += dh; else down -= dh; len += hypot(...dl); } const loop = p.rt === 'loop', diff = f(...(loop ? a : b)) - f(...a); now = { W, sum, diff, up, down };
      readouts(ui.ro, [['Route length (on the map)', f2(len, 0) + ' m'], ['Total climbed', f2(up, 1) + ' m'], ['Total descended', f2(down, 1) + ' m'], ['∫ ∇h · dl (climbed − descended)', f2(sum, 1) + ' m'], [loop ? 'h(a) − h(a)' : 'h(b) − h(a)', f2(diff, 1) + ' m']]); S.legend(); S.ready(show3); S.dirty(); };
    ui.onChange(draw); draw(); el.fs = { S, get now() { return now; }, p };
  };
  window.FieldView = { stage, lay, mat, arrow, arrows, join, tile, near, rand, COL, rope, outdoors, noise };
  Object.assign(window.EXTRA_SIMS, { gradhill: window.mountGradHill, gradpath: window.mountGradPath });
}
