// window.LabKit: one engine for every panel in which a body really moves.
// Units: SI everywhere, and 1 unit of the 3D scene = 1 metre. Physics: fixed step h with RK4, driven by requestAnimationFrame.
// The model runs ahead of the picture, so the graph can show the coming motion; the picture and the graph read the same numbers.
// Rules for panels: no easing or tweening of physical motion, no energy from nowhere, arrows drawn to a scale that is written on the picture.
{
  const { PI, K, D, clamp, L, R, T } = window.OscKit, { SB, RO, setup } = window.NanoKit, { still } = window.Sims9Kit, NS = 'http://www.w3.org/2000/svg';
  const mk = (t, k) => { const n = document.createElement(t); if (k) n.className = k; return n; }, sv = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };

  const rk4 = (f, y, h) => { const n = y.length, a = f(y), q = new Array(n); for (let i = 0; i < n; i++) q[i] = y[i] + h / 2 * a[i]; const b = f(q); for (let i = 0; i < n; i++) q[i] = y[i] + h / 2 * b[i]; const c = f(q); for (let i = 0; i < n; i++) q[i] = y[i] + h * c[i]; const d = f(q); return y.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };

  /* ---------- the room: a plain wall, a wooden bench, one lamp at the upper left in front ---------- */
  const trail = (T3, g, n, c, r) => { const k = new T3.InstancedMesh(new T3.SphereGeometry(r, 12, 8), new T3.MeshBasicMaterial({ color: c, toneMapped: false }), n), m = new T3.Matrix4(); k.frustumCulled = false; k.count = 0; g.add(k); return { k, set(q, z) { k.count = Math.min(n, q.length); for (let i = 0; i < k.count; i++) { const s = 1 - 0.75 * i / k.count; m.makeScale(s, s, s); m.setPosition(q[i][0], q[i][1], q[i][2] ?? z); k.setMatrixAt(i, m); } k.instanceMatrix.needsUpdate = true; } }; };
  const rand = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const planks = (c, w, h) => { const r = rand(77); c.fillStyle = '#bd8f5c'; c.fillRect(0, 0, w, h); for (let b = 0; b < 4; b++) { c.fillStyle = ['#c39664', '#b98a56', '#c69b6a', '#b58653'][b]; c.fillRect(0, b * h / 4, w, h / 4); } for (let i = 0; i < 520; i++) { const y = r() * h, a = 2 + r() * 5, k = 0.002 + r() * 0.006, f = r() * 6; c.strokeStyle = r() < 0.6 ? `rgba(92,56,24,${0.05 + 0.13 * r()})` : `rgba(255,226,180,${0.05 + 0.1 * r()})`; c.lineWidth = 0.5 + 1.6 * r(); c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + a * Math.sin(k * x + f)); c.stroke(); } c.fillStyle = 'rgba(70,40,16,.45)'; for (let b = 1; b < 4; b++) c.fillRect(0, b * h / 4 - 1, w, 2); };
  const shade = (c, w) => { const g = c.createRadialGradient(64, 64, 6, 64, 64, 64); g.addColorStop(0, 'rgba(20,14,8,.75)'); g.addColorStop(0.55, 'rgba(20,14,8,.38)'); g.addColorStop(1, 'rgba(20,14,8,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); };
  const room = (T3, gl) => {
    const Rn = new T3.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); Rn.toneMapping = T3.ACESFilmicToneMapping; Rn.toneMappingExposure = 0.95; Rn.shadowMap.enabled = true; Rn.shadowMap.type = T3.PCFShadowMap;
    const sc = new T3.Scene(), cam = new T3.PerspectiveCamera(30, 600 / 440, 0.1, 20), sun = new T3.DirectionalLight('#fff4e2', 2.5); sun.position.set(-1.7, 3.9, 3.0); sun.target.position.set(0, 0.7, -0.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -1.9, right: 1.9, top: 1.7, bottom: -1.5, near: 0.5, far: 8 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.004; sun.shadow.radius = 5;
    sc.environment = window.PsiCloud.ambience(T3, Rn); sc.environmentIntensity = 0.6; sc.add(sun, sun.target, new T3.HemisphereLight('#f3f8ff', '#a99a88', 0.6));
    const tex = (w, h, draw, col = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); if (col) t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; return t; };
    const grain = tex(1024, 512, planks);
    const M = (color, metalness = 0, roughness = 0.6, x = {}) => new T3.MeshStandardMaterial({ color, metalness, roughness, ...x });
    const mats = { steel: M('#c9d0d9', 0.95, 0.25), iron: M('#2f3742', 0.55, 0.5), brass: M('#d8a23e', 0.95, 0.22), rubber: M('#22262c', 0, 0.9), wood: new T3.MeshStandardMaterial({ map: grain, roughness: 0.5 }), cotton: M('#4a4e57', 0, 0.95), white: M('#f4f1e6', 0, 0.55), glass: M('#d5ecf7', 0, 0.06, { transparent: true, opacity: 0.25, depthWrite: false, side: T3.DoubleSide }) };
    const add = (g, geo, m, x = 0, y = 0, z = 0, r) => { const k = new T3.Mesh(geo, typeof m === 'string' ? mats[m] : m); k.position.set(x, y, z); if (r) k.rotation.set(...r); k.castShadow = !k.material.transparent; k.receiveShadow = true; g.add(k); return k; };
    const bx = (...a) => new T3.BoxGeometry(...a), cy = (a, b, h, n = 40) => new T3.CylinderGeometry(a, b, h, n), sp = r => new T3.SphereGeometry(r, 48, 32);
    add(sc, bx(14, 9, 0.05), M('#cfd9e1', 0, 0.95), 0, 1, -2.8); add(sc, bx(5.2, 0.05, 1.7), 'wood', 0, -0.025, -0.18); add(sc, bx(5.2, 0.5, 0.03), M('#7d5a37', 0, 0.7), 0, -0.3, 0.62);
    // the dark line where two bodies touch
    const blob = tex(128, 128, shade);
    const contact = (g, w, d, x, z, y = 0.0015) => { const k = add(g, new T3.PlaneGeometry(w, d), new T3.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false }), x, y, z, [-PI / 2, 0, 0]); k.receiveShadow = false; return k; };
    // an arrow in the plane of the picture; set(x, y) takes its length in metres of the scene. It is drawn over the bodies.
    const arrow = (g, c, rank = 9) => { const k = new T3.Group(), m = new T3.MeshBasicMaterial({ color: c, toneMapped: false, depthTest: false, transparent: true }), a = add(k, cy(1, 1, 1, 14), m), b = add(k, cy(0, 1, 1, 20), m); [a, b].forEach(o => { o.castShadow = o.receiveShadow = false; o.renderOrder = rank; }); g.add(k); return { k, set(x, y) { const l = Math.hypot(x, y); k.visible = l > 0.004; if (!k.visible) return; const h = Math.min(0.055, l * 0.55), w = 0.0085 * Math.min(1, 0.45 + l * 6); a.scale.set(w, l - h, w); a.position.y = (l - h) / 2; b.scale.set(w * 2.7, h, w * 2.7); b.position.y = l - h / 2; k.rotation.z = Math.atan2(-x, y); } }; };
    return { T3, Rn, sc, cam, M, mats, add, bx, cy, sp, tex, contact, arrow, trail: (...z) => trail(T3, ...z) };
  };

  /* ---------- the panel ----------
     c.start(p) state at rest at the start      c.f(y, p) its rate of change        c.h fixed step (s)
     c.change(k, y, p, q, t) the state after control k changed (null: not yet possible, ask again after the next step)
     c.sync(y, p, t) a second model to compare with, restarted from the present state
     c.sample(y, p, s, t) the numbers that the graph needs           c.span(p) seconds shown on the graph
     c.rig(room) the bodies: { look, dist, yaw, pitch, z, tags, set(p, y, on, past), grab(point, p, y) } */
  const panel = (el, preset, c) => {
    const wd = l => (window.SolverKit?.dots || (z => z))(l), ctr = c.ctrls.map(q => ({ ...q, label: wd(q.label), value: preset[q.key] ?? q.value })), nd = ctr.filter(q => q.type === 'select').length, { ui } = setup(el, c.title, wd(c.note), ctr, Math.max(2, Math.min(4, ctr.length - nd)), 0, 0);
    el.classList.add('uv', 'stm', 'ndot'); const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n)); if (!nd) { const l = [...drops.children]; el.querySelector('.dp-sliders').prepend(...l); drops.remove(); el.querySelector('.dp-top').style.gridTemplateColumns = 'minmax(0,1fr)'; }
    const pair = mk('div', 'stm-pair'), svg = ui.svg, tools = mk('div', 'stm-bar'), shows = mk('div', 'stm-bar lab-shows'), steps = mk('div', 'stm-bar nd-steps'), say = mk('p', 'nd-say'), live = mk('div', 'lab-live'), box = mk('div', 'lab-box'), left = mk('div', 'stm-3d on'), gl = mk('canvas'), over = sv('svg', { viewBox: '0 0 600 440' });
    say.setAttribute('aria-live', 'polite'); svg.before(steps, say, pair); svg.setAttribute('viewBox', '0 0 600 440'); svg.style.aspectRatio = '600 / 440'; svg.classList.add('ladder'); gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', 'Laboratory bench: ' + c.title.replace('Try it: ', '')); left.append(gl, over); pair.append(left, svg); box.append(live); pair.after(box, tools, shows); svg.innerHTML = '<g></g><g></g><g></g>';
    const h = c.h, REC = c.rec || 10, dt = h * REC, p = ui.p; let old = { ...p }, quiet = false;

    /* the model */
    let y, n, s, w, W, buf, b0, ahead, marks; const time = () => n * h, f = z => c.f(z, p);
    const plan = () => { W = c.span(p); w = null; ahead = { y: y.slice(), n }; if (!buf) { buf = []; b0 = Math.ceil(n / REC); } buf.length = Math.max(0, Math.min(buf.length, Math.ceil(n / REC) - b0)); if (buf.length) buf[buf.length - 1].cut = true; more(); };
    const more = () => { const end = Math.ceil((n * h + W) / dt); while (b0 + buf.length <= end) { const m = (b0 + buf.length) * REC; while (ahead.n < m) { ahead.y = rk4(f, ahead.y, h); ahead.n++; } buf.push(c.sample(ahead.y, p, s, m * h)); } const lose = Math.floor((n * h - W * 1.3) / dt) - b0; if (lose > 400) { buf.splice(0, lose); b0 += lose; } };
    const reset = y0 => { y = y0 || c.start(p); n = 0; w = null; buf = null; marks = c.meter ? c.meter() : null; s = c.sync(y, p, 0); plan(); };
    const apply = k => { const z = c.change(k, y, p, old, time()); if (!z) { w = k; return; } y = z; marks = c.meter ? c.meter() : null; s = c.sync(y, p, time()); plan(); };
    const advance = () => { const a = y; y = rk4(f, y, h); n++; if (marks) marks.see(a, y, n, h); if (w) apply(w); };

    /* the monitor */
    let mon, ymx = 0, grid = '', fs = 13;
    const g0 = c.graph, px = (t, t0) => g0.x + g0.w * (t - t0) / W, py = v => g0.y + g0.h / 2 * (1 - clamp(v / ymx, -1.02, 1.02)), t0 = t => Math.max(0, t - 0.72 * W);
    const curves = g0.curves.map(q => { const future = sv('path', { fill: 'none', stroke: q.color, 'stroke-width': q.dash ? 2.2 : 2.4, 'stroke-linejoin': 'round', 'stroke-opacity': q.dash ? 0.9 : 0.32 }), past = sv('path', { fill: 'none', stroke: q.color, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }); return { q, future, past }; });
    const lay = sv('g', {}), axis = sv('g', {}), head = sv('g', {}); lay.append(axis); curves.forEach(o => { lay.append(o.future); if (!o.q.dash) lay.append(o.past); }); lay.append(head);
    const build = () => { fs = (svg.clientWidth || 520) < 420 ? 17 : 13.5; mon = c.monitor(p, fs); svg.children[0].innerHTML = SB(c.screen + mon.base); if (!lay.parentNode) svg.children[1].append(lay); grid = ''; const q = c.say(p).replace(/(\d) (?=(s|cm|m|J|%|kg)\b|%)/g, '$1\u00a0'); if (say.textContent !== q) say.textContent = q; RO(ui, c.ro(p).map(([a, v]) => [wd(a), wd(v)])); sb.forEach((b, i) => { const a = Object.entries(c.steps[i][1]).every(([k, v]) => String(p[k]) === String(v)); b.classList.toggle('ghost', !a); b.setAttribute('aria-pressed', a); }); };
    const graph = () => {
      const t = time() + lag, a = t0(t), i0 = Math.max(0, Math.ceil(a / dt) - b0), i1 = Math.min(buf.length - 1, Math.floor((a + W) / dt) - b0), st = Math.max(1, Math.round(W / dt / 280)); let mx = 0;
      for (let i = i0; i <= i1; i += st) for (const o of curves) mx = Math.max(mx, Math.abs(buf[i][o.q.key])); const m = g0.tops.find(v => v >= mx * 1.04) || mx * 1.05; if (m !== ymx) { ymx = m; grid = ''; }
      const id = ymx + '|' + W + '|' + fs + '|' + a.toFixed(4); if (id !== grid) { grid = id; const sx = [0.2, 0.5, 1, 2, 5, 10].find(v => W / v <= 7) || 20, sy = g0.ticks(ymx); let q = R(g0.x, g0.y, g0.w, g0.h, '#ffffff', 0, 'stroke="#cbd5e1"'); for (let v = Math.ceil(a / sx - 1e-6) * sx; v <= a + W + 1e-9; v += sx) q += L(px(v, a), g0.y, px(v, a), g0.y + g0.h, '#e2e8f0', 1) + T(px(v, a), g0.y + g0.h + fs * 1.05, +v.toFixed(1), D, fs * 0.82); for (let v = -Math.floor(ymx / sy + 1e-6) * sy; v <= ymx + 1e-9; v += sy) q += L(g0.x, py(v), g0.x + g0.w, py(v), v ? '#e2e8f0' : '#94a3b8', v ? 1 : 1.4) + T(g0.x - 5, py(v) + fs * 0.3, String(+v.toFixed(2)).replace('-', '−'), D, fs * 0.82, 'end'); axis.innerHTML = q + T(g0.x, g0.y - 6, g0.ylabel, K, fs * 0.92, 'start', 1) + T(g0.x + g0.w, g0.y + g0.h + fs * 2.1, 'time (s)', D, fs * 0.88, 'end'); }
      const now = c.sample(c.glide(y, lag, p), p, s, t); let hd = '';
      for (const { q, future, past } of curves) {
        let A = '', B = '', pen = 0; const pt = (tt, v) => px(tt, a).toFixed(1) + ' ' + py(v).toFixed(1);
        if (q.dash) { const on = Math.max(2, Math.round(6 / (g0.w * dt * st / W))), all = on + Math.max(1, Math.round(on * 0.8)); for (let i = i0; i <= i1; i++) { const m = b0 + i; if (m % st) continue; const lit = (m / st) % all < on; if (buf[i].cut) { pen = 0; continue; } B += lit ? (pen ? 'L' : 'M') + pt(m * dt, buf[i][q.key]) : pen ? 'L' + pt(m * dt, buf[i][q.key]) : ''; pen = lit; } future.setAttribute('d', B); }
        else { for (let i = i0; i <= i1; i++) { const m = b0 + i; if (m % st && i !== i1) continue; const tt = m * dt; if (tt <= t) A += (A ? 'L' : 'M') + pt(tt, buf[i][q.key]); else B += 'L' + pt(tt, buf[i][q.key]); } const e = pt(t, now[q.key]); past.setAttribute('d', A ? A + 'L' + e : ''); future.setAttribute('d', 'M' + e + B); }
        if (!q.dash) hd += `<circle cx="${px(t, a).toFixed(1)}" cy="${py(now[q.key]).toFixed(1)}" r="6.5" fill="${q.color}" stroke="#fff" stroke-width="1.8"/>`;
      }
      head.innerHTML = hd; svg.children[2].innerHTML = SB(mon.live ? mon.live(c.glide(y, lag, p)) : '');
    };
    const tiles = c.live.map(l => { const d = mk('div'), b = mk('b'); d.append(l, b); live.append(d); return b; });
    let told = 0; const tell = (now, all) => { if (!all && now - told < 100) return; told = now; c.tell(y, p, time(), marks).forEach((v, i) => { if (tiles[i].innerHTML !== v) tiles[i].innerHTML = v; }); };

    /* the picture */
    let R3 = null, rig = null, view = null, pr = 0, scale = 1, used = false; const vis = Object.fromEntries(c.shows.map(q => [q.key, q.on]));
    const aim = () => { const a = rig.look, d = rig.dist / view.z; R3.cam.position.set(a[0] + d * Math.sin(view.yaw) * Math.cos(view.pitch), a[1] + d * Math.sin(view.pitch), a[2] + d * Math.cos(view.yaw) * Math.cos(view.pitch)); R3.cam.lookAt(...a); R3.cam.updateMatrixWorld(); };
    const draw = () => { const W0 = gl.clientWidth; if (!R3 || !W0) return; const H0 = Math.round(W0 * 440 / 600), q = R3.Rn.getSize(new R3.T3.Vector2()), r = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(1.7e6 / (W0 * H0))) * scale; if (Math.abs(r - pr) > 0.01) { pr = r; R3.Rn.setPixelRatio(r); } if (q.x !== W0 || q.y !== H0) R3.Rn.setSize(W0, H0, false); aim(); const yy = c.glide(y, lag, p); let past = []; if (vis.trail) { const every = c.every || 2, e = Math.floor((time() + lag) / dt) - b0; for (let i = e, k = c.tail(p) / dt; i >= 0 && e - i < k; i--) if ((b0 + i) % every === 0) past.push(buf[i].at); } rig.set(p, yy, vis, past); R3.Rn.render(R3.sc, R3.cam); };
    const spot = (x, yy, z) => { const q = new R3.T3.Vector3(x, yy, z).project(R3.cam); return [(q.x + 1) * 300, (1 - q.y) * 220]; };
    const tags = () => { if (!R3 || !gl.clientWidth) return; aim(); const u = clamp(520 / gl.clientWidth, 1, 1.55), z = 12.5 * u, [lx, ly, lz] = rig.look; let g = rig.tags(p, used).map(([s1, x, yy, zz]) => { const [X0, Y0] = spot(x, yy, zz), ww = s1.length * z * 0.56 + 14, X = clamp(X0, ww / 2 + 4, 596 - ww / 2), Y = clamp(Y0, z, 436 - z); return R(X - ww / 2, Y - z * 0.85, ww, z * 1.7, '#ffffff', z * 0.85, 'fill-opacity=".9"') + T(X, Y + z * 0.35, s1, K, z, 'middle', 1); }).join('');
      const a = spot(lx - 0.5, ly, rig.z), b = spot(lx + 0.5, ly, rig.z), m = Math.hypot(b[0] - a[0], b[1] - a[1]), B = rig.bar, len = B * m, rows = c.scales(p, vis), H = z * (1.7 + 1.35 * (rows.length + 1)), Y = 430 - H, wide = Math.max(len, ...rows.map(r => r[0].length * z * 0.52), 17 * z * 0.52) + 20, X = 586 - wide; void lz;
      g += R(X, Y, wide, H, '#ffffff', 8, 'fill-opacity=".9"') + L(X + 10, Y + z * 0.75, X + 10 + len, Y + z * 0.75, K, 2.5) + L(X + 10, Y + z * 0.35, X + 10, Y + z * 1.15, K, 2) + L(X + 10 + len, Y + z * 0.35, X + 10 + len, Y + z * 1.15, K, 2) + T(X + 10, Y + z * 2.25, `${B} m (1 m = ${Math.round(m * gl.clientWidth / 600)} px)`, K, z * 0.92, 'start', 1) + rows.map(([r, k], i) => T(X + 10, Y + z * (2.25 + 1.35 * (i + 1)), r, k, z * 0.92, 'start', 1)).join(''); over.innerHTML = SB(g); };

    /* the clock: the time that is not yet a full step stays in lag */
    let on = !still, run = false, seen = true, slow = 1, last = 0, lag = 0, held = null, slowF = 0;
    const show = all => { graph(); draw(); tell(performance.now(), all); };
    const tick = now => { if (!run) return; if (!el.isConnected) { stop(); return; } if (!seen) { run = false; return; } const q = (now - last) / 1000, d = clamp(q, 0, 0.1); last = now; slowF = q > 0.024 ? slowF + 1 : Math.max(0, slowF - 2); if (slowF > 45 && scale > 0.45) { scale *= 0.75; slowF = 0; } if (!held) { lag += d * slow; while (lag >= h) { advance(); lag -= h; } more(); } show(false); requestAnimationFrame(tick); };
    const go = () => { pb.textContent = on ? '❚❚ Pause' : '▶ Play'; if (on && seen && !run) { run = true; last = performance.now(); requestAnimationFrame(tick); } if (!on) run = false; };
    const from = (y0, play) => { lag = 0; reset(y0); if (play) { on = true; go(); } show(true); };
    const button = (box, tx, fn, l, k = 'btn ghost') => { const b = mk('button', k); b.type = 'button'; b.textContent = tx; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', fn); box.append(b); return b; };
    const put = (k, v) => { const q = el.querySelector(`[data-k="${k}"]`); if (!q || q.value === String(v)) return; quiet = true; q.value = v; ['input', 'change'].forEach(e => q.dispatchEvent(new Event(e, { bubbles: true }))); quiet = false; old = { ...p }; };
    const sb = c.steps.map(([t, q]) => button(steps, t, () => { Object.entries(q).forEach(([k, v]) => put(k, v)); build(); tags(); from(null, !still); }));
    const pb = button(tools, '❚❚ Pause', () => { on = !on; go(); show(true); }, '', 'btn'); button(tools, 'Start again', () => from(null, true));
    const sl = button(tools, 'Slow motion', () => { slow = slow === 1 ? 0.25 : 1; sl.classList.toggle('ghost', slow === 1); sl.setAttribute('aria-pressed', slow !== 1); }); sl.setAttribute('aria-pressed', false);
    button(tools, `Step ${c.click} s`, () => { on = false; go(); lag = 0; for (let i = Math.round(c.click / h); i--;) advance(); more(); show(true); }, `Pause and move on by ${c.click} seconds`);
    shows.append(Object.assign(mk('span', 'lab-lbl'), { textContent: 'Show' })); c.shows.forEach(q => { const b = button(shows, q.label, () => { vis[q.key] = !vis[q.key]; b.setAttribute('aria-pressed', vis[q.key]); show(true); tags(); }, '', 'lab-chip'); b.style.setProperty('--dot', q.color); b.setAttribute('aria-pressed', q.on); });

    const init3 = async () => {
      const T3 = await window.loadThree(); if (!el.isConnected) return; R3 = room(T3, gl); rig = c.rig(R3); const home = () => { view = { yaw: rig.yaw, pitch: rig.pitch, z: 1 }; }; home(); show(true); tags(); document.fonts?.ready.then(tags);
      const zoom = q => { view.z = clamp(view.z * q, 0.7, 2.2); show(true); tags(); }; button(tools, '+', () => zoom(1.2), 'Move closer'); button(tools, '−', () => zoom(1 / 1.2), 'Move away'); button(tools, 'Reset view', () => { home(); show(true); tags(); });
      const ray = new T3.Raycaster(), hit = e => { const b = gl.getBoundingClientRect(); aim(); ray.setFromCamera(new T3.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), R3.cam); const { origin: o, direction: d } = ray.ray, k = (rig.z - o.z) / d.z; return [o.x + k * d.x, o.y + k * d.y]; };
      const near = (q, e) => { const b = rig.body(p, y), a = spot(b[0], b[1], rig.z), g = spot(b[0] + b[2], b[1], rig.z), m = Math.hypot(g[0] - a[0], g[1] - a[1]) * gl.clientWidth / 600 / b[2]; return Math.hypot(q[0] - b[0], q[1] - b[1]) < Math.max(b[2] * 1.25, (e.pointerType === 'touch' ? 30 : 16) / m); };
      const dn = new Map();
      gl.addEventListener('pointerdown', e => { const q = hit(e); gl.setPointerCapture(e.pointerId); if (!dn.size && near(q, e)) { y = c.glide(y, lag, p); lag = 0; held = { id: e.pointerId, move: rig.grab(q, p, y) }; used = true; from(c.rest(y)); gl.classList.add('hold'); tags(); return; } dn.set(e.pointerId, [e.clientX, e.clientY]); });
      gl.addEventListener('pointermove', e => { if (held) { if (held.id !== e.pointerId) return; reset(held.move(hit(e))); if (!run) show(true); return; } const a = dn.get(e.pointerId); if (!a) { if (e.pointerType === 'mouse') gl.classList.toggle('over', near(hit(e), e)); return; } const b = [e.clientX, e.clientY]; if (dn.size === 2) { const o = [...dn].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - o[0], a[1] - o[1]); if (d0 > 5) view.z = clamp(view.z * Math.hypot(b[0] - o[0], b[1] - o[1]) / d0, 0.7, 2.2); } else { const k = 3 / (gl.clientWidth || 600); view.yaw = clamp(view.yaw - (b[0] - a[0]) * k, -1.1, 1.1); view.pitch = clamp(view.pitch + (b[1] - a[1]) * k, 0.02, 1.1); } dn.set(e.pointerId, b); if (!run) show(true); tags(); });
      ['pointerup', 'pointercancel'].forEach(t => gl.addEventListener(t, e => { if (held && held.id === e.pointerId) { held = null; gl.classList.remove('hold'); Object.entries(c.told(y, p)).forEach(([k, v]) => put(k, v)); build(); last = performance.now(); from(y, true); } dn.delete(e.pointerId); }));
      gl.addEventListener('webglcontextlost', e => { e.preventDefault(); }); gl.addEventListener('webglcontextrestored', () => show(true));
    };
    const stop = () => { run = false; if (R3) { R3.sc.environment.dispose(); R3.sc.traverse(k => { if (k.geometry) k.geometry.dispose(); if (k.material && k.material.map) k.material.map.dispose(); }); R3.Rn.dispose(); R3.Rn.forceContextLoss(); R3 = null; } };
    if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; if (seen) go(); }).observe(pair);
    let w0 = 0; if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); stop(); return; } if (svg.clientWidth !== w0) { w0 = svg.clientWidth; build(); show(true); tags(); } }); ro.observe(svg); }
    ui.onChange(k => { if (quiet) return; if (String(p[k]) === String(old[k])) return; if (held) { old = { ...p }; return; } y = c.glide(y, lag, p); lag = 0; if (n === 0) { const q = c.start(p); reset(k === c.startKey ? (y[0] < 0 ? q.map(v => -v) : q) : y); } else apply(k); old = { ...p }; build(); show(true); tags(); });
    reset(); build(); show(true); go();
    // for tests: read the model without the picture
    el.lab = { get y() { return y; }, get t() { return time(); }, get marks() { return marks; }, get on() { return run; }, get scale() { return scale; }, p, advance: k => { while (k--) advance(); more(); }, show: () => show(true) };
    over.innerHTML = T(300, 220, 'Loading the lab', '#9aa4c7', 14); (window.loadThree ? init3() : Promise.reject(new Error('no 3D'))).catch(e => { console.warn('3D view not available.', e); R3 = null; over.innerHTML = T(300, 220, 'The 3D view is not available on this device.', '#9aa4c7', 14); });
  };
  window.LabKit = { rk4, room, panel, trail, planks, shade };
}
