// "The volume integral ∫ ρ dτ": the mass of rectangular boxes of two materials, built up from small elements dτ on electronic scales.
// Lengths in centimetres, drawn to true size. Every element falls freely from DROP cm above its place; the scale shows the mass that has landed.
{
  const { f2, shell, readouts, loop } = window.SimKit, { layout, setSlider } = window.Sims9Kit, { stage, lay, mat, rand } = window.FieldView, { PI, sin, sqrt, min, max, abs, floor, round, hypot } = Math;
  const RHO = { pine: ['Pine wood', 500], rubber: ['Rubber', 1100], concrete: ['Concrete', 2400], alu: ['Aluminium', 2700], iron: ['Iron', 7870], copper: ['Copper', 8960], gold: ['Gold', 19300] };
  const DROP = 8, G = 981, FALL = sqrt(2 * DROP / G), TIME = 9, NM = 1000, TOP = 5.2, XS = 15.5;
  const kg = m => m >= 9.9995 ? f2(m) + ' kg' : m >= 0.99995 ? m.toFixed(3) + ' kg' : (m * 1000).toFixed(m * 1000 >= 100 ? 1 : m * 1000 >= 1 ? 2 : 3) + ' g', cap = s => s[0].toLowerCase() + s.slice(1);
  window.mountVolInt = function (el, preset = {}) {
    const mats = Object.entries(RHO).map(([k, [t, r]]) => [k, `${t}, ρ = ${r.toLocaleString('en-US')} kg/m³`]);
    const ui = shell(el, 'Try it: mass of a box, the volume integral ∫ ρ dτ (3D)',
      'Each box is built from small elements of volume dτ = dx dy dz. One element has the mass ρ dτ, where ρ is the density of the material at that place. The scale adds up the elements that have landed: Σ ρ dτ. When the box is full, the sum is the volume integral M = ∫ ρ dτ. If ρ is the same everywhere, this is simply M = ρ a b c. In the box made of two layers, ρ changes from place to place, so each element must be taken with its own density. Drag the gold ball to change the size of the box; drag the picture to turn it.',
      [{ type: 'select', key: 'w', label: 'What to weigh', value: preset.w || 'two', options: [['two', 'Two boxes of the same size, different materials'], ['one', 'One box made of two layers']] },
       { type: 'select', key: 'm1', label: 'Material 1', value: preset.m1 || 'pine', options: mats }, { type: 'select', key: 'm2', label: 'Material 2', value: preset.m2 || 'iron', options: mats },
       { key: 'a', label: 'Length a, along x (cm)', min: 6, max: 20, step: 0.5, value: 14 }, { key: 'b', label: 'Width b, along y (cm)', min: 6, max: 20, step: 0.5, value: 10 }, { key: 'c', label: 'Height c, along z (cm)', min: 4, max: 16, step: 0.5, value: 10 },
       { key: 'n', label: 'Elements along each edge', min: 1, max: 10, step: 1, value: 5 }, { key: 'm', label: 'Elements added (%)', min: 0, max: 100, step: 1, value: 0 }, { key: 'h', label: 'Height of the lower layer (% of c)', min: 0, max: 100, step: 5, value: 50 }]);
    layout(el, ui, 3, 3);
    const p = ui.p, row = k => el.querySelector(`[data-k="${k}"]`).closest('label'), two = () => p.w === 'two'; let s = 0, mine = -1, info = {}, shown = '', told = '';
    el.querySelector('[data-k="m"]').dataset.run = '1'; // Start again empties the boxes
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; if (still) { setSlider(el, ui, 'm', 60); }
    const N = () => p.n ** 3, landed = () => min(N(), max(0, floor((s - FALL) / TIME * N() + 1e-9))), rho = k => RHO[p[k]][1] * 1e-6; // kg/cm³
    const which = k => two() || (k + 0.5) / p.n * 100 < p.h ? 0 : 1; // material of layer k in the box of two layers, taken at the middle of the element
    const compute = () => {
      const V = p.a * p.b * p.c, dt = V / N(), L = landed(), n2 = p.n * p.n, R = [rho('m1'), rho('m2')]; let sum = [0, 0], all = [0, 0];
      for (let i = 0; i < N(); i++) { const k = floor(i / n2); if (two()) { for (const j of [0, 1]) { all[j] += R[j] * dt; if (i < L) sum[j] += R[j] * dt; } } else { const m = R[which(k)] * dt; all[0] += m; if (i < L) sum[0] += m; } }
      info = { V, dt, L, sum, all, exact: two() ? R.map(r => r * V) : [p.a * p.b * p.c * (R[0] * p.h + R[1] * (100 - p.h)) / 100], R };
    };
    const tell = () => {
      const { V, dt, L, sum, all, exact, R } = info, nm = k => RHO[p[k]][0], d = [p.a, p.b, p.c].map(q => f2(q / p.n)).join(' × '), out = [['Volume V = a b c', `${f2(V, 0)} cm³`], ['One element dτ = dx dy dz', `${d} cm = ${f2(dt)} cm³`], ['Elements added', `${L} of ${N()}`]];
      if (two()) { [0, 1].forEach(j => { const t = (p.m1 === p.m2 ? `Box ${j + 1}: ` : nm(j ? 'm2' : 'm1') + ': '); out.push([t + 'one element ρ dτ', kg(R[j] * dt)], [t + 'sum Σ ρ dτ so far', kg(sum[j])], [t + 'M = ∫ ρ dτ = ρ a b c', kg(exact[j])]); }); out.push(['M₂ / M₁ = ρ₂ / ρ₁', f2(exact[1] / exact[0])]); }
      else { const e = (all[0] / exact[0] - 1) * 100; out.push([`${nm('m1')} element (lower) ρ₁ dτ`, kg(R[0] * dt)], [`${nm('m2')} element (upper) ρ₂ dτ`, kg(R[1] * dt)], ['Sum Σ ρ dτ so far', kg(sum[0])], [`Sum of all ${N()} elements`, kg(all[0])], ['Exact ∫ ρ dτ = (ρ₁ h₁ + ρ₂ h₂) a b', kg(exact[0])], ['Sum compared with the exact mass', abs(e) < 0.005 ? 'equal' : `${e > 0 ? '+' : '−'}${f2(abs(e))} % (use smaller elements)`]); }
      const k = JSON.stringify(out); if (k !== told) { told = k; readouts(ui.ro, out); }
    };
    const X = j => two() ? (j ? XS : -XS) : 0, place = i => { const n = p.n, k = floor(i / (n * n)), r = i % (n * n); return [((r % n) + 0.5) / n * p.a - p.a / 2, (floor(r / n) + 0.5) / n * p.b - p.b / 2, TOP + (k + 0.5) / n * p.c, k]; };
    const above = i => { const t = s - (i + 1) * TIME / N(); return t >= FALL - 1e-9 ? 0 : t < 0 ? -1 : DROP - G * t * t / 2; };

    const paper = (S, w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new S.T3.CanvasTexture(c); t.colorSpace = S.T3.SRGBColorSpace; t.anisotropy = 8; return t; };
    const box = (S, w, d, h, m, x, y, z, r) => lay(S, new S.T3.BoxGeometry(w, d, h), m, x, y, z, r), cyl = (S, r, l, m, x, y, z, rot) => lay(S, new S.T3.CylinderGeometry(r, r, l, 32), m, x, y, z, rot);
    const lines = (base, dark, light, seed) => (c, w, h) => { const r = rand(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < h * 0.9; i++) { const y = r() * h, a = 1 + 3 * r(), f = r() * 6; c.strokeStyle = `rgba(${r() < 0.6 ? dark : light},${0.05 + 0.15 * r()})`; c.lineWidth = 0.6 + 1.7 * r(); c.beginPath(); for (let x = 0; x <= w; x += 24) c.lineTo(x, y + a * sin(x / 120 + f)); c.stroke(); } };
    const specks = (base, D, seed) => (c, w, h) => { const r = rand(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${D[floor(r() * D.length)]},${0.1 + 0.35 * r()})`; const q = 0.6 + 2.6 * r() * r(); c.beginPath(); c.arc(r() * w, r() * h, q, 0, 7); c.fill(); } };
    const LOOK = { pine: S => mat(S, '#ffffff', 0, 0.65, { map: paper(S, 256, 256, lines('#dcb27a', '140,86,36', '250,224,180', 5)) }), rubber: S => mat(S, '#2b2e33', 0, 0.85), concrete: S => mat(S, '#ffffff', 0, 0.95, { map: paper(S, 256, 256, specks('#a7a59f', ['70,70,68', '205,203,196', '120,116,108'], 9)) }), alu: S => mat(S, '#e3e7ec', 0.9, 0.34, { envMapIntensity: 1.5 }), iron: S => mat(S, '#83868b', 0.85, 0.4, { envMapIntensity: 1.2 }), copper: S => mat(S, '#e08250', 0.9, 0.3, { envMapIntensity: 1.6 }), gold: S => mat(S, '#ffcb4a', 0.95, 0.25, { envMapIntensity: 1.6 }) };
    const handle = () => [X(0) + p.a / 2, -p.b / 2, TOP + p.c];
    const S = stage(el, ui, { look: [0, -2, 9], dist: 80, yaw: 0.28, pitch: 0.36, pmin: 0.05, pmax: 1.45, fov: 30, near: 1, far: 400, back: 'linear-gradient(#cfd6dd,#98a3ae)', flat: () => { throw 0; },
      build(S) {
        const { T3, sc, R } = S, sun = new T3.DirectionalLight('#fff3e0', 2.5); sun.position.set(-28, 62, 38); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 5, far: 160 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.08; sun.shadow.radius = 4; sc.environment = window.PsiCloud.ambience(T3, R); sc.environmentIntensity = 0.8; sc.add(sun, sun.target, new T3.HemisphereLight('#eef5ff', '#8a7a66', 0.6)); R.toneMappingExposure = 0.95;
        const top = box(S, 88, 52, 2.4, mat(S, '#ffffff', 0, 0.6, { map: paper(S, 1024, 640, lines('#a97b4d', '84,50,22', '236,196,146', 7)) }), 0, 0, -1.2); top.castShadow = false;
        const steel = mat(S, '#7f8892', 0.85, 0.38), dark = mat(S, '#2a2e35', 0, 0.5), foot = mat(S, '#15171a', 0, 0.8);
        S.pans = [0, 1].map(() => { const g = new T3.Group(), hold = S.G; hold.add(g); S.G = g; box(S, 25, 25, 2.7, dark, 0, 0, 2.05); for (const a of [-10, 10]) for (const b of [-10, 10]) cyl(S, 1.2, 0.8, foot, a, b, 0.4, [PI / 2, 0, 0]); cyl(S, 4, 0.8, steel, 0, 0, 3.8, [PI / 2, 0, 0]); box(S, 23.6, 23.6, 1, steel, 0, 0, TOP - 0.5);
          box(S, 15, 2.6, 4.6, dark, 0, -13.7, 2.4, [-0.32, 0, 0]); const cv = document.createElement('canvas'); cv.width = 512; cv.height = 144; const t = new T3.CanvasTexture(cv); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; const q = lay(S, new T3.PlaneGeometry(12.6, 3.5), new T3.MeshBasicMaterial({ map: t, toneMapped: false }), 0, -15.02, 2.84, [PI / 2 - 0.32, 0, 0]); q.castShadow = false; S.G = hold; return { g, cv, t, now: '' }; });
        S.mats = {}; const m0 = mat(S, '#ffffff'); S.bits = [0, 1].map(() => { const k = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 1), m0, NM); k.frustumCulled = false; k.castShadow = k.receiveShadow = true; S.G.add(k); return k; });
        const rim = new T3.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, transparent: true, opacity: 0.8 }); S.edge = [0, 1].map(() => Array.from({ length: 12 }, () => { const k = cyl(S, 0.09, 1, rim, 0, 0, 0); k.castShadow = k.receiveShadow = false; return k; }));
        S.hi = [0, 1].map(() => { const k = lay(S, new T3.BoxGeometry(1, 1, 1), new T3.MeshBasicMaterial({ color: '#ffb300', transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false })); k.castShadow = k.receiveShadow = false; k.renderOrder = 6; return k; });
        S.ball = lay(S, new T3.SphereGeometry(0.75, 24, 16), mat(S, '#ffc02e', 0.4, 0.25, { emissive: '#ff9d00', emissiveIntensity: 0.3 }));
      },
      legend: () => [['#ffb300', 'box', 'The element dτ that is being added now'], ['#ffffff', 'line', `Outline of the box: a × b × c, drawn to scale`], ['#ffc02e', 'dot', 'Drag this ball to change a and c'], ['#8fd6a8', 'box', 'Display of the scale: mass of the elements that have landed']],
      tags: () => { const x = X(0), y = -p.b / 2, z = TOP + p.c, T = [[`a = ${p.a} cm`, x, y - 2.2, TOP - 0.2], [`b = ${p.b} cm`, x + p.a / 2 + 2.6, 0, TOP + 0.4], [`c = ${p.c} cm`, x - p.a / 2 - 1.5, y, TOP + p.c / 2]]; if (two()) T.push([cap(RHO[p.m1][0]).replace(/^./, c => c.toUpperCase()), -XS, -19.5, 0.8, '#ffe2a8'], [RHO[p.m2][0], XS, -19.5, 0.8, '#ffe2a8']); else { if (p.h > 0) T.push([RHO[p.m1][0], p.a / 2 + 13, y, TOP + p.c * p.h / 200, '#ffe2a8']); if (p.h < 100) T.push([RHO[p.m2][0], p.a / 2 + 13, y, TOP + p.c * (0.5 + p.h / 200), '#ffe2a8']); } const i = cur(), h = i < 0 ? -1 : max(0, above(i)); if (h >= 0) { const q = place(i); T.push(['dτ', X(two() ? 1 : 0) + q[0], q[1], q[2] + h + p.c / p.n / 2 + 1.4, '#ffd257']); } return T; },
      grab(q, r) { const h = handle(), a = S.spot(...h); if (hypot(q[0] - a[0], q[1] - a[1]) > max(18, r)) return null; return R => { const k = (-p.b / 2 - R.o[1]) / R.d[1]; if (k > 0) S.put({ a: 2 * (R.o[0] + k * R.d[0] - X(0)), c: R.o[2] + k * R.d[2] - TOP }); }; } });
    // the newest element that has been let go; none when the box is full
    const cur = () => { const i = min(N(), floor(s / TIME * N() + 1e-9)) - 1; return landed() >= N() ? -1 : i; };
    const lcd = (o, t) => { if (o.now === t) return; o.now = t; const c = o.cv.getContext('2d'); c.fillStyle = '#9fd8b4'; c.fillRect(0, 0, 512, 144); c.strokeStyle = '#3b5a48'; c.lineWidth = 8; c.strokeRect(0, 0, 512, 144); c.fillStyle = '#10261a'; c.font = '700 92px "Courier New",monospace'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(t, 486, 78); o.t.needsUpdate = true; };
    const put = () => {
      const M = put.M || (put.M = new S.T3.Matrix4()), g = 0.94, d = [p.a / p.n * g, p.b / p.n * g, p.c / p.n * g], c = [0, 0], n = min(N(), floor(s / TIME * N() + 1e-9));
      for (let i = 0; i < n; i++) { const h = max(0, above(i)), q = place(i), J = two() ? [0, 1] : [which(q[3])]; for (const j of J) S.bits[j].setMatrixAt(c[j]++, M.makeScale(...d).setPosition(X(j) + q[0], q[1], q[2] + h)); }
      S.bits.forEach((k, j) => { k.count = c[j]; k.instanceMatrix.needsUpdate = true; });
      const i = cur(), h = i < 0 ? 0 : max(0, above(i)); S.hi.forEach((k, j) => { k.visible = i >= 0 && (two() || !j); if (k.visible) { const q = place(i); k.position.set(X(j) + q[0], q[1], q[2] + h); k.scale.set(...d.map(v => v * 1.05)); } });
      S.pans.forEach((o, j) => { if (o.g.visible) lcd(o, kg(info.sum[j])); });
    };
    const show3 = () => {
      const t = two(); S.pans.forEach((o, j) => { o.g.visible = t || !j; o.g.position.x = X(j); }); ['m1', 'm2'].forEach((k, j) => { S.bits[j].material = S.mats[p[k]] || (S.mats[p[k]] = LOOK[p[k]](S)); });
      S.edge.forEach((E, j) => { let n = 0; const L = [p.a, p.b, p.c]; for (let ax = 0; ax < 3; ax++) for (const u of [-1, 1]) for (const w of [-1, 1]) { const k = E[n++], q = [0, 0, 0]; q[(ax + 1) % 3] = u * L[(ax + 1) % 3] / 2; q[(ax + 2) % 3] = w * L[(ax + 2) % 3] / 2; k.visible = t || !j; k.position.set(X(j) + q[0], q[1], TOP + p.c / 2 + q[2]); k.rotation.set(ax === 2 ? PI / 2 : 0, 0, ax === 0 ? PI / 2 : 0); k.scale.set(1, L[ax], 1); } }); S.ball.position.set(...handle()); put();
    };
    const step = dt => { if (dt && s < TIME + FALL) { s = min(TIME + FALL, s + dt); mine = round(100 * landed() / N()); if (p.m !== mine) setSlider(el, ui, 'm', mine); compute(); tell(); } S.ready(put); S.dirty(); };
    const draw = () => {
      if (p.m !== mine) { s = p.m > 0 ? p.m / 100 * TIME + FALL : 0; if (mine >= 0 && el._clock) el._clock.pause(); mine = p.m; }
      row('h').style.display = two() ? 'none' : ''; compute(); tell(); S.legend(); S.ready(show3); S.dirty();
    };
    ui.onChange(draw); draw(); S.tools(); loop(el, step); el.fs = { S, p, step, get info() { return info; }, get s() { return s; }, above, landed, FALL, DROP };
  };
  window.EXTRA_SIMS.volint = window.mountVolInt;
}
