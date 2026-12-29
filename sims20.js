// Nanoscience Module 1, Units 2-6 (Chattopadhyay & Banerjee 5.3.6d to 5.3.6i and 3.3): nanodot, nanosheet, nanowire, excitons, confinement, density of states.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, dot, legend, makeProj, drag3D, glassSphere, poly, hull, add, mul, crv, seg, vec, lab, axes, ROSE, GREEN } = window.Sims11Kit;
  const { sn } = window.Sims12Kit;
  const { SB, RO, setup, E0, HB2, VIO, DIM, INK, hint, box, rect, graph, second, player, eV, MASS } = window.NanoKit;
  const G2 = 1 / (2 * Math.PI * HB2), G3 = 1 / (2 * Math.PI ** 2 * HB2 ** 1.5), G1 = 1 / (Math.PI * Math.sqrt(HB2));   // 2D, 3D, 1D density of states of a free electron (both spins): per eV nm², per eV^1.5 nm³, per eV^0.5 nm
  const shift = (Pj, dx, dy = 0) => (x, y, z) => { const p = Pj(x, y, z); return [p[0] + dx, p[1] + dy, p[2]]; };
  const cuboid = (Pj, a, b, c, fill = 'rgba(56,189,248,.10)', st = 'rgba(125,211,252,.65)') => { const P = []; for (const x of [-a, a]) for (const y of [-b, b]) for (const z of [-c, c]) P.push(Pj(x, y, z)); let g = poly(hull(P), fill); for (const s of [-1, 1]) for (const t of [-1, 1]) g += seg(Pj, [-a, s * b, t * c], [a, s * b, t * c], st, 1.3) + seg(Pj, [s * a, -b, t * c], [s * a, b, t * c], st, 1.3) + seg(Pj, [s * a, t * b, -c], [s * a, t * b, c], st, 1.3); return g; };

  /* ---------- 10. Nanodot: particle in a 3D box ---------- */
  const ND = { cube: 'Cube, L × L × L', brick: 'Unequal sides, L × 0.8L × 1.2L' };
  // colour of the probability: deep blue (small) through violet, pink and orange to pale yellow (largest)
  const HEAT = [[24, 42, 120], [49, 84, 214], [124, 58, 237], [219, 39, 119], [249, 115, 22], [253, 200, 60], [255, 250, 214]];
  const heat = t => { const u = Math.max(0, Math.min(0.9999, t)) * (HEAT.length - 1), i = Math.floor(u), f = u - i; return HEAT[i].map((v, k) => v + (HEAT[i + 1][k] - v) * f); };
  const HLUT = [...Array(256)].map((_, i) => heat(i / 255)), SIN2 = [1, 2, 3].map(n => Float32Array.from({ length: 513 }, (_, i) => Math.sin(n * Math.PI * i / 512) ** 2));
  // |ψ|² of the box drawn as glowing fog: one ray for each pixel; with cut, the exact values on a plane through a peak
  const fog = (cv, V, H, n, sc, cut) => {
    const w = Math.round(VW * sc), h = Math.round(VH * sc), g = cv.getContext('2d'); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const im = g.createImageData(w, h), D = im.data, [A, B, F] = V, T = n.map(k => SIN2[k - 1]), y0 = H[1] * (1 / n[1] - 1), rad = Math.hypot(...H) * 72, ds = 0.075, cx = VW / 2 - 95, cy = VH / 2 + 10, o = [0, 0, 0];
    for (let j = Math.max(0, Math.floor((cy - rad) * sc)); j < Math.min(h, (cy + rad) * sc); j++) for (let i = Math.max(0, Math.floor((cx - rad) * sc)); i < Math.min(w, (cx + rad) * sc); i++) {
      const a = ((i + 0.5) / sc - cx) / 72, b = (cy - (j + 0.5) / sc) / 72; let t0 = -1e9, t1 = 1e9;
      for (let k = 0; k < 3; k++) { o[k] = a * A[k] + b * B[k]; if (Math.abs(F[k]) < 1e-6) { if (Math.abs(o[k]) > H[k]) t1 = -1e9; continue; } const p = (-H[k] - o[k]) / F[k], q = (H[k] - o[k]) / F[k]; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); }
      if (t1 <= t0) continue; const m = (j * w + i) * 4, val = t => { let v = 1; for (let k = 0; k < 3; k++) v *= T[k][Math.max(0, Math.min(512, Math.round((o[k] + t * F[k] + H[k]) / (2 * H[k]) * 512)))]; return v; };
      if (cut) { if (Math.abs(F[1]) < 1e-3) continue; const t = (y0 - o[1]) / F[1]; if (t < t0 || t > t1) continue; const c = HLUT[Math.round(val(t) * 255)]; D[m] = c[0]; D[m + 1] = c[1]; D[m + 2] = c[2]; D[m + 3] = 240; continue; }
      let sum = 0, best = 0; for (let t = t0 + ds / 2; t < t1; t += ds) { const v = val(t); if (v > best) best = v; sum += v * Math.sqrt(v); }   // colour: strongest value along the ray; thickness of the fog: the sum
      if (best < 0.004) continue; const c = HLUT[Math.round(best * 255)]; D[m] = c[0]; D[m + 1] = c[1]; D[m + 2] = c[2]; D[m + 3] = 255 * (1 - Math.exp(-7 * sum * ds - 2.2 * best));
    }
    g.putImageData(im, 0, 0);
  };
  window.mountNanoDot = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: an electron trapped in a nanodot',
      'The cloud shows where the electron is likely to be. Its colour gives the strength of the probability |ψ|²: deep blue is small and pale yellow is largest. Choose the slice to see the values on a plane through the box. Each quantum number sets the number of clumps along one side. In a cube, states such as (2,1,1), (1,2,1) and (1,1,2) share one energy: they are degenerate. Choose unequal sides and the shared level splits. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Shape', value: preset.m || 'cube', options: Object.entries(ND) },
       { type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 0.067), options: Object.entries(MASS) },
       { type: 'select', key: 'vw', label: 'Show', value: preset.vw || 'cloud', options: [['cloud', 'Whole cloud'], ['cut', 'Slice through the box']] },
       { key: 'nx', label: 'n_x', min: 1, max: 3, step: 1, value: 2 }, { key: 'ny', label: 'n_y', min: 1, max: 3, step: 1, value: 1 }, { key: 'nz', label: 'n_z', min: 1, max: 3, step: 1, value: 1 },
       { key: 'L', label: 'Side L (nm)', min: 1, max: 20, step: 0.5, value: 7 }], 4, -28, 22);
    second(el); second(el);
    const wrap = document.createElement('div'), cv = document.createElement('canvas'); wrap.className = 'fogbox'; ui.svg.before(wrap); wrap.append(cv, ui.svg); let later = 0;
    const paint = quick => {
      const { m, nx, ny, nz, L } = ui.p, ms = +ui.p.ms, S = m === 'cube' ? [1, 1, 1] : [1, 0.8, 1.2], H = S.map(s => 1.35 * s), Pj = shift(makeProj(V, 72), -95), n = [nx, ny, nz];
      const en = q => q.reduce((t, v, i) => t + v * v / S[i] ** 2, 0), E1 = E0 / ms / L / L, cut = ui.p.vw === 'cut';
      fog(cv, V, H, n, quick === true ? 0.42 : 0.8, cut); clearTimeout(later); if (quick === true) later = setTimeout(() => { if (el.isConnected) paint(); }, 140);
      let g = cuboid(Pj, ...H, 'none');
      if (cut) { const y = H[1] * (1 / ny - 1); g += poly([[-H[0], y, -H[2]], [H[0], y, -H[2]], [H[0], y, H[2]], [-H[0], y, H[2]]].map(p => Pj(...p)), 'none', 'rgba(253,230,138,.8)'); }
      for (let i = 0; i < 60; i++) g += `<rect x="${58 + i * 2.4}" y="378" width="2.8" height="10" fill="rgb(${heat(i / 59).map(Math.round).join(',')})"/>`;
      g += txt(130, 371, 'Probability strength |ψ|²', DIM, 11.5) + txt(52, 388, '0', INK, 11.5, 'end') + txt(208, 388, 'largest', INK, 11.5, 'start');
      [['x', [H[0] + 0.25, -H[1], -H[2]]], ['y', [-H[0], H[1] + 0.25, -H[2]]], ['z', [-H[0], -H[1], H[2] + 0.2]]].forEach(([t, q]) => { g += lab(Pj, q, t, INK, 14); });
      const all = []; for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) for (let c = 1; c <= 5; c++) all.push([en([a, b, c]), [a, b, c]]);
      const lv = []; all.sort((a, b) => a[0] - b[0]).forEach(([e, q]) => { const l = lv[lv.length - 1]; if (l && Math.abs(l.e - e) < 1e-6) l.q.push(q); else lv.push({ e, q: [q] }); });
      const cur = en(n), top = m === 'cube' ? 28.5 : 30, Y = e => 352 - 300 * e / top, me = lv.find(l => Math.abs(l.e - cur) < 1e-6); let ly = 1e9;
      g += box(405, 30, 188, 340) + txt(499, 48, 'E / E₀, and number of states', DIM, 11);
      lv.filter(l => l.e < top - 1).forEach(l => { const on = l === me, y = Y(l.e), k = Math.min(l.q.length, 6), w = 90 / k; for (let i = 0; i < k; i++) g += ln(450 + i * w + 2, y, 450 + (i + 1) * w - 2, y, on ? C.gold : 'rgba(232,236,255,.45)', on ? 3.4 : 1.5); if (on || (ly - y > 13 && Math.abs(y - Y(cur)) > 12)) { g += txt(444, y + 4, f2(l.e, m === 'cube' ? 0 : 1), on ? C.gold : DIM, 10.5, 'end') + txt(546, y + 4, l.q.length + (on ? ' ←' : ''), on ? C.gold : DIM, 10.5, 'start'); ly = y; } });
      g += hint(); ui.svg.innerHTML = SB(g);
      RO(ui, [['Energy E', eV(E1 * cur)], ['E₀ = h²/8m*L²', eV(E1)], ['E / E₀', f2(cur, m === 'cube' ? 0 : 2)], ['Degeneracy (spin left out)', me.q.length], ['Ground state E₁₁₁', eV(E1 * en([1, 1, 1]))]]);
    };
    drag3D(ui, V, home, () => paint(true)); ui.onChange(() => paint()); paint();
  };

  /* ---------- 11. Nanosheet ---------- */
  const parab = (levels, kNow, eNow, kmax, m, xl) => { // subbands E(k) in a side panel
    const top = Math.max(eNow, levels[Math.min(2, levels.length - 1)].e) * 1.15 + 1e-9, G = graph(425, 62, 150, 280, -kmax, kmax, 0, top); let g = box(400, 30, 192, 345);
    levels.slice().reverse().forEach(l => { const kk = Math.min(kmax, Math.sqrt(Math.max(0, (top - l.e) * m / HB2))); if (l.e < top) g += G.path(k => l.e + HB2 * k * k / m, l.on ? C.gold : 'rgba(148,163,184,.55)', l.on ? 2.8 : 1.5, -kk, kk, '', 60) + (l.t && l.e > 0 ? txt(G.px(0), G.py(l.e) + 13, l.t, l.on ? C.gold : DIM, 10.5) : ''); });
    return g + G.frame(xl, 'E (up to ' + eV(top, 0) + ')', 18) + dot(G.px(kNow), G.py(eNow), C.sky, 6);
  };
  window.mountNanoSheet = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: an electron in a nanosheet',
      'The electron is squeezed along z between two walls a distance t apart, and runs freely in the plane. The violet curve is its standing wave across the sheet (n_z half-waves); the blue arrow is its free motion. Each n_z gives one curve E(k) on the right, called a sub-band. Make the sheet thinner: the sub-bands move apart as 1/t². Drag the picture to turn it.',
      [{ type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 0.067), options: Object.entries(MASS) },
       { key: 't', label: 'Thickness t (nm)', min: 1, max: 20, step: 0.5, value: 5 }, { key: 'nz', label: 'Sub-band n_z', min: 1, max: 3, step: 1, value: 1 },
       { key: 'kx', label: 'k_x (per nm)', min: -1, max: 1, step: 0.05, value: 0.3 }, { key: 'ky', label: 'k_y (per nm)', min: -1, max: 1, step: 0.05, value: 0.2 }], 4, -35, 20);
    const paint = () => {
      const { t, nz, kx, ky } = ui.p, ms = +ui.p.ms, e1 = E0 / ms / t / t, k = Math.hypot(kx, ky), h = 0.18 + 0.55 * t / 20, Pj = shift(makeProj(V, 62), -100); let g = '';
      const L = 2.1; g += poly([[-L, -L, -h], [L, -L, -h], [L, L, -h], [-L, L, -h]].map(p => Pj(...p)), 'rgba(56,189,248,.16)', 'rgba(125,211,252,.6)');
      g += crv(Pj, u => [-L, -L + 0.9 + 0.55 * Math.sin(nz * Math.PI * u), -h + 2 * h * u], 60, VIO, 2.8) + seg(Pj, [-L, -L + 0.9, -h], [-L, -L + 0.9, h], 'rgba(167,139,250,.5)', 1, DASH);
      for (const n of [1, 2, 3].slice(0, nz)) { const z = -h + 2 * h * (n - 0.5) / nz; g += poly([[-L, -L, z], [L, -L, z], [L, L, z], [-L, L, z]].map(p => Pj(...p)), 'rgba(253,230,138,.10)'); }
      if (k > 0) g += vec(Pj, [0, 0, 0], [1.6 * kx, 1.6 * ky, 0], C.sky, 'k', 3); const o = Pj(0, 0, 0); g += dot(o[0], o[1], C.gold, 7);
      g += poly([[-L, -L, h], [L, -L, h], [L, L, h], [-L, L, h]].map(p => Pj(...p)), 'rgba(56,189,248,.10)', 'rgba(125,211,252,.6)');
      for (const a of [-L, L]) for (const b of [-L, L]) g += seg(Pj, [a, b, -h], [a, b, h], 'rgba(125,211,252,.6)', 1.3);
      g += lab(Pj, [L + 0.25, -L, -h], 'x', INK) + lab(Pj, [-L, L + 0.25, -h], 'y', INK) + lab(Pj, [-L, -L, h + 0.25], 't', C.gold);
      const E = e1 * nz * nz + HB2 * k * k / ms; g += parab([1, 2, 3].map(n => ({ e: e1 * n * n, on: n === nz, t: 'n_z = ' + n })), k, E, 1.5, ms, 'in-plane k →') + hint(); ui.svg.innerHTML = SB(g);
      RO(ui, [['Confinement energy n_z²h²/8m*t²', eV(e1 * nz * nz)], ['Free energy ħ²k²/2m*', eV(HB2 * k * k / ms)], ['Total energy', eV(E)], ['Gap from sub-band 1 to 2', eV(3 * e1)], ['Compare: thermal energy, 300 K', '25.9 meV']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 12. Nanowire, rod, belt ---------- */
  const NWM = { wire: 'Nanowire: square t × t, very long', rod: 'Nanorod: square t × t, short', belt: 'Nanobelt: 4t wide, t thick' };
  window.mountNanoWire = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: an electron in a nanowire, nanorod or nanobelt',
      'Now two directions, y and z, are squeezed and only x is free. The face shows |ψ|² across the wire, with n_y clumps one way and n_z the other. Each pair (n_y, n_z) is its own sub-band. In the belt the wide side costs little energy, so its levels crowd together. The rod is drawn short: treat it as a wire only while it is much longer than it is thick. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Shape', value: preset.m || 'wire', options: Object.entries(NWM) },
       { type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 0.067), options: Object.entries(MASS) },
       { key: 't', label: 'Thickness t (nm)', min: 1, max: 20, step: 0.5, value: 10 }, { key: 'ny', label: 'n_y', min: 1, max: 3, step: 1, value: 1 }, { key: 'nz', label: 'n_z', min: 1, max: 3, step: 1, value: 1 },
       { key: 'kx', label: 'k_x (per nm)', min: -1, max: 1, step: 0.05, value: 0.3 }], 4, -40, 18);
    second(el);
    const paint = () => {
      const { m, t, ny, nz, kx } = ui.p, ms = +ui.p.ms, e1 = E0 / ms / t / t, wy = m === 'belt' ? 4 : 1, en = (a, b) => e1 * (a * a / wy / wy + b * b), h = m === 'belt' ? 0.26 : 0.55, b = h * wy, L = m === 'rod' ? 1.1 : 2.4, Pj = shift(makeProj(V, 60), -100); let g = cuboid(Pj, L, b, h);
      const face = V[2][0] < 0 ? L : -L, N = 14, M = Math.round(N * Math.min(2.4, wy));   // the end face turned towards us
      for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const u = (i + 0.5) / M, v = (j + 0.5) / N, w = (Math.sin(ny * Math.PI * u) * Math.sin(nz * Math.PI * v)) ** 2; if (w > 0.04) { const y0 = -b + 2 * b * i / M, y1 = -b + 2 * b * (i + 1) / M, z0 = -h + 2 * h * j / N, z1 = -h + 2 * h * (j + 1) / N; g += poly([[face, y0, z0], [face, y1, z0], [face, y1, z1], [face, y0, z1]].map(p => Pj(...p)), `rgba(253,230,138,${w.toFixed(2)})`); } }
      if (kx) g += vec(Pj, [0, 0, 0], [1.7 * kx, 0, 0], C.sky, 'k_x', 3.4); const o = Pj(0, 0, 0); g += dot(o[0], o[1], C.gold, 6);
      const all = []; for (let a = 1; a <= 5; a++) for (let c = 1; c <= 3; c++) all.push([en(a, c), a, c]); all.sort((p, q) => p[0] - q[0]);
      const lv = []; all.forEach(([e, a, c]) => { const l = lv.find(q => Math.abs(q.e - e) < 1e-9); if (l) { l.n++; l.on = l.on || (a === ny && c === nz); } else lv.push({ e, n: 1, on: a === ny && c === nz, t: `(${a},${c})` }); }); lv.forEach(l => { if (l.n > 1) l.t += ' × ' + l.n; });
      const show = lv.slice(0, 5); const me = lv.find(l => l.on); if (!show.includes(me)) show.push(me); if (m === 'belt') show.forEach(l => { if (!l.on) l.t = ''; });
      const E = en(ny, nz) + HB2 * kx * kx / ms; g += parab(show, kx, E, 1.5, ms, 'k_x →') + hint() + legend([[C.gold, '|ψ|² across the wire', 'line'], [C.sky, 'Free motion along x', 'arrow']], 8, 8, 180); ui.svg.innerHTML = SB(g);
      RO(ui, [['Confinement energy', eV(en(ny, nz))], ['Free energy ħ²k_x²/2m*', eV(HB2 * kx * kx / ms)], ['Total energy', eV(E)], ['Sub-bands at this energy', me.n], ['Lowest sub-band (1,1)', eV(en(1, 1))]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 13. Excitons ---------- */
  const SEMI = { CdSe: { me: 0.13, mh: 0.45, ep: 9.5, Eg: 1.74 }, CdS: { me: 0.19, mh: 0.8, ep: 5.7, Eg: 2.42 }, GaAs: { me: 0.067, mh: 0.45, ep: 12.9, Eg: 1.42 }, ZnO: { me: 0.19, mh: 1.21, ep: 8.5, Eg: 3.37 } };
  let nid = 0;
  const exc = s => { const mu = s.me * s.mh / (s.me + s.mh); return { mu, a: 0.0529177 * s.ep / mu, Eb: 13.6057 * mu / s.ep ** 2 }; };
  window.mountExciton = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: an exciton inside a nanoparticle',
      'Light lifts an electron (blue) and leaves a hole (pink). They attract and circle their common centre of mass like a loose hydrogen atom; the lighter electron swings wider. The glass ball is the nanoparticle, drawn to the same scale. When the ball is smaller than the exciton, the walls, not the attraction, decide the energy. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Material', value: preset.m || 'CdSe', options: Object.keys(SEMI).map(k => [k, `${k} (ε = ${SEMI[k].ep}, mₑ* = ${SEMI[k].me}, mₕ* = ${SEMI[k].mh})`]) },
       { key: 'R', label: 'Nanoparticle radius (nm)', min: 1, max: 30, step: 0.5, value: 8 }, { key: 't', label: 'Turn of the orbit', min: 0, max: 1, step: 0.01, value: 0.1 }], 2, -20, 30), gid = 'exball' + (++nid);
    const paint = () => {
      const s = SEMI[ui.p.m], x = exc(s), R = ui.p.R, sc = 2.2 / Math.max(R, x.a), Pj = makeProj(V, 70), a = 2 * Math.PI * ui.p.t, re = x.a * s.mh / (s.me + s.mh) * sc, rh = x.a * s.me / (s.me + s.mh) * sc, cir = r => u => [r * Math.cos(2 * Math.PI * u), r * Math.sin(2 * Math.PI * u), 0]; let g = '';
      const ratio = R / x.a, lat = 0.6; if (sc * lat > 0.12) for (let i = -18; i <= 18; i++) for (let j = -18; j <= 18; j++) { const p = [i * lat * sc, j * lat * sc, 0]; if (Math.hypot(...p) < R * sc) { const q = Pj(...p); g += dot(q[0], q[1], 'rgba(148,163,184,.45)', 2.2); } }
      g += glassSphere(Pj, R * sc, 70, gid) + crv(Pj, cir(re), 90, 'rgba(56,189,248,.7)', 1.6) + crv(Pj, cir(rh), 60, 'rgba(244,114,182,.7)', 1.6);
      const e = Pj(re * Math.cos(a), re * Math.sin(a), 0), h = Pj(-rh * Math.cos(a), -rh * Math.sin(a), 0), o = Pj(0, 0, 0);
      g += ln(e[0], e[1], h[0], h[1], 'rgba(253,230,138,.8)', 1.6, DASH) + dot(o[0], o[1], INK, 2.5) + dot(e[0], e[1], C.sky, 9) + txt(e[0], e[1] + 4, '−', '#070b1a', 13) + dot(h[0], h[1], ROSE, 9) + txt(h[0], h[1] + 4, '+', '#070b1a', 13);
      g += legend([[C.sky, 'Electron', 'dot'], [ROSE, 'Hole', 'dot'], [C.gold, 'Attraction (distance a_ex)', 'line']], 8, 8, 190) + hint(); ui.svg.innerHTML = SB(g);
      RO(ui, [['Reduced mass', f2(x.mu, 3) + ' m₀'], ['Exciton radius a_ex', f2(x.a, 1) + ' nm'], ['Binding energy', eV(x.Eb)], ['Nanoparticle radius / a_ex', f2(ratio, 2)], ['Confinement', ratio > 4 ? 'weak: nearly bulk' : ratio > 1 ? 'intermediate' : 'strong']]);
    };
    drag3D(ui, V, home, paint); player(el, ui, 't', 5, paint); ui.onChange(paint); paint();
  };

  /* ---------- 14. Band gap of a nanoparticle ---------- */
  const wlc = l => { // approximate colour of a wavelength in nm
    const f = l < 380 || l > 780 ? null : l < 440 ? [(440 - l) / 60, 0, 1] : l < 490 ? [0, (l - 440) / 50, 1] : l < 510 ? [0, 1, (510 - l) / 20] : l < 580 ? [(l - 510) / 70, 1, 0] : l < 645 ? [1, (645 - l) / 65, 0] : [1, 0, 0];
    return f && `rgb(${f.map(v => Math.round(255 * v ** 0.8)).join(',')})`; };
  const DG = { CdSe: 'CdSe quantum dots', CdS: 'CdS quantum dots', GaAs: 'GaAs quantum dots', cuo: 'Measured: p-CuAlO₂ (Table 5.2 of the book)' };
  window.mountDotGap = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: size decides the colour',
      'The band gap of a small crystal is E_g(bulk) plus a confinement term that grows as 1/r², less an attraction term that grows as 1/r, less a small constant (Eq. 5.88). Shrink the dot and its light moves towards the blue. The formula is only a guide below about 2 nm, where it overshoots. The last choice plots measured values from the book.',
      [{ type: 'select', key: 'm', label: 'Material', value: preset.m || 'CdSe', options: Object.entries(DG) },
       { key: 'r', label: 'Dot radius r (nm)', min: 1.5, max: 10, step: 0.1, value: 3 }], 1, 0, 0);
    const paint = () => {
      const { m, r } = ui.p; let g = '';
      if (m === 'cuo') {
        const D = [[10, 3.94], [20, 3.84], [30, 3.72], [60, 3.6]], G = graph(70, 50, 480, 280, 0, 100, 3.2, 4.1);
        g += G.frame('average particle size (nm) →', 'band gap (eV)') + ln(70, G.py(3.34), 550, G.py(3.34), C.gold, 1.6, DASH) + txt(546, G.py(3.34) - 8, 'bulk (above 90 nm): 3.34 eV', C.gold, 12.5, 'end');
        [0, 20, 40, 60, 80, 100].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11); }); [3.2, 3.4, 3.6, 3.8, 4].forEach(v => { g += txt(62, G.py(v) + 4, f2(v, 1), DIM, 11, 'end'); });
        g += `<polyline points="${D.map(([a, b]) => G.px(a) + ',' + G.py(b)).join(' ')}" fill="none" stroke="rgba(56,189,248,.5)" stroke-width="2"/>`; D.forEach(([a, b]) => { g += dot(G.px(a), G.py(b), C.sky, 7) + txt(G.px(a) + 12, G.py(b) - 8, f2(b) + ' eV', INK, 12.5, 'start'); });
        RO(ui, D.map(([a, b]) => [a + ' nm: shift from bulk', '+' + f2(b - 3.34) + ' eV']).concat([['Trend', 'smaller size, larger gap']]));
      } else {
        const s = SEMI[m], x = exc(s), T = q => [E0 / x.mu / q / q, 1.786 * 1.439964 / s.ep / q, 0.248 * x.Eb], Eg = q => { const [a, b, c] = T(q); return s.Eg + a - b - c; }, [a, b, c] = T(r), E = Eg(r), l = 1239.84 / E, col = wlc(l), G = graph(60, 50, 310, 280, 1.5, 10, s.Eg - 0.2, Math.max(4.2, s.Eg + 1.2));
        g += G.frame('dot radius r (nm) →', 'band gap (eV)') + ln(60, G.py(s.Eg), 370, G.py(s.Eg), C.gold, 1.5, DASH) + txt(366, G.py(s.Eg) + 16, 'bulk ' + s.Eg + ' eV', C.gold, 12, 'end') + G.path(q => Math.min(Eg(q), Math.max(4.2, s.Eg + 1.2)), C.sky, 2.8) + dot(G.px(r), Math.max(50, G.py(E)), C.gold, 7);
        [2, 4, 6, 8, 10].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11); }); [2, 3, 4].forEach(v => { if (v > s.Eg - 0.2) g += txt(52, G.py(v) + 4, v, DIM, 11, 'end'); });
        const cc = col || (l < 380 ? '#6d28d9' : '#7f1d1d'), R = 14 + 8 * r;
        g += box(395, 40, 190, 300) + `<circle cx="490" cy="170" r="${R + 16}" fill="${cc}" opacity=".18"/><circle cx="490" cy="170" r="${R}" fill="${cc}" opacity="${col ? 0.9 : 0.45}" stroke="rgba(255,255,255,.5)"/>` + txt(490, 62, 'Light given out', INK, 13) + txt(490, 300, f2(l, 0) + ' nm', INK, 17) + txt(490, 322, col ? 'visible' : l < 380 ? 'ultraviolet (not visible)' : 'infrared (not visible)', DIM, 12);
        RO(ui, [['Confinement term, + h²/8m*r²', '+' + f2(a, 3) + ' eV'], ['Attraction term, −1.8e²/εr', '−' + f2(b, 3) + ' eV'], ['Last term, −0.248 E*_R', '−' + f2(c, 3) + ' eV'], ['Gap of the dot', f2(E, 2) + ' eV'], ['Shift from bulk', (E > s.Eg ? '+' : '−') + f2(Math.abs(E - s.Eg), 2) + ' eV']]);
      }
      ui.svg.innerHTML = SB(g);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 15. Density of states in 0, 1, 2 and 3 dimensions ---------- */
  const DD = { 0: '0D: quantum dot', 1: '1D: quantum wire', 2: '2D: quantum well', 3: '3D: bulk crystal' };
  window.mountDosDim = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: how the density of states changes with dimension',
      'Each picture shows ρ(E), the number of states per unit energy (both spins counted), when 0, 1, 2 or 3 directions are free. Every squeezed direction has the same thickness t. The dot has only sharp lines: the height shows how many states share that energy. Move E to read the value.',
      [{ type: 'select', key: 'm', label: 'Dimension', value: String(preset.m ?? 0), options: Object.entries(DD) },
       { type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 0.067), options: Object.entries(MASS) },
       { key: 't', label: 'Thickness t of squeezed sides (nm)', min: 3, max: 20, step: 0.5, value: 10 }, { key: 'E', label: 'Energy E (% of the axis)', min: 0, max: 100, step: 1, value: 50 }], 2, 0, 0);
    second(el);
    const paint = () => {
      const d = +ui.p.m, ms = +ui.p.ms, e1 = E0 / ms / ui.p.t ** 2, top = 15 * e1, E = ui.p.E / 100 * top; let g = '';
      const lv = new Map(); const put = q => lv.set(q, (lv.get(q) || 0) + 1);
      for (let a = 1; a < 6; a++) { if (d === 2) put(a * a); else for (let b = 1; b < 6; b++) { if (d === 1) put(a * a + b * b); else if (d === 0) for (let c = 1; c < 6; c++) put(a * a + b * b + c * c); } }
      const L = [...lv].sort((a, b) => a[0] - b[0]).filter(q => q[0] <= 15), rho = e => d === 3 ? G3 * ms ** 1.5 * Math.sqrt(Math.max(0, e)) : d === 2 ? G2 * ms * L.filter(q => e >= q[0] * e1).length : d === 1 ? G1 * Math.sqrt(ms) * L.reduce((s, [q, n]) => e > q * e1 ? s + n / Math.sqrt(e - q * e1) : s, 0) : 0;
      const ymax = d === 0 ? 14 : d === 1 ? G1 * Math.sqrt(ms) * 7 / Math.sqrt(e1) : 1.15 * rho(top), G = graph(70, 40, 490, 290, 0, top, 0, ymax);
      if (d === 0) L.forEach(([q, n]) => { g += arrow(G.px(q * e1), G.py(0), G.px(q * e1), G.py(2 * n), q * e1 <= E ? C.gold : C.sky, 1, 3) + txt(G.px(q * e1), G.py(2 * n) - 8, 2 * n, INK, 12.5) + txt(G.px(q * e1), G.py(0) + 16, q + 'E₀', DIM, 11); });
      else { const f = e => Math.min(ymax * 1.02, rho(e)); g += G.fill(f, 'rgba(253,230,138,.25)', 0, Math.max(E, top * 1e-3)) + G.path(f, C.sky, 2.6, 0, top, '', 1400); if (d < 3) L.forEach(([q]) => { g += txt(G.px(q * e1), G.py(0) + 16, q + 'E₀', DIM, 11); }); }
      g += G.frame('', d === 0 ? 'number of states at each energy (with spin)' : `ρ(E), states per eV per ${['', 'nm', 'nm²', 'nm³'][d]}`) + txt(560, 366, 'energy E →   E₀ = h²/8m*t² = ' + eV(e1), DIM, 12, 'end') + ln(G.px(E), 40, G.px(E), 330, C.gold, 1.4, DASH);
      ui.svg.innerHTML = SB(g);
      const N = d === 0 ? 2 * L.reduce((s, [q, n]) => q * e1 <= E ? s + n : s, 0) : d === 3 ? 2 / 3 * E * rho(E) : d === 2 ? L.reduce((s, [q]) => s + G2 * ms * Math.max(0, E - q * e1), 0) : L.reduce((s, [q, n]) => s + 2 * n * G1 * Math.sqrt(ms) * Math.sqrt(Math.max(0, E - q * e1)), 0);
      RO(ui, [['Energy E', eV(E)], ['Free directions', d], ['ρ(E)', d === 0 ? 'lines only' : sn(rho(E))], ['States up to E' + ['', ' per nm', ' per nm²', ' per nm³'][d], d === 0 ? N : sn(N)], ['Shape', ['sharp lines', '1/√E spikes', 'flat steps', '√E curve'][d]]]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 16-17. Counting states in k-space ---------- */
  const KS = { 2: '2D box: count points in a quarter circle', 3: '3D box: count points in one eighth of a sphere' };
  window.mountKSpace = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: count the states',
      'Every allowed state of the box is one point with whole-number coordinates (n_x, n_y) or (n_x, n_y, n_z), all positive. States with energy below E lie inside radius n = √(E/E₀). Gold points are inside. Enlarge the radius: the count comes closer and closer to the area, or volume, formula. Drag the 3D picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Box', value: String(preset.m || 2), options: Object.entries(KS) },
       { key: 'n', label: 'Radius n', min: 2, max: 12, step: 0.25, value: 6 }], 1, -120, 24);
    const paint = () => {
      const d = +ui.p.m, n = ui.p.n; let g = '', c = 0;
      const count = (R, dim) => { let q = 0; const M = Math.floor(R + 1e-9); for (let a = 1; a <= M; a++) for (let b = 1; b <= M; b++) if (dim === 2) q += a * a + b * b <= R * R + 1e-9; else for (let e = 1; e <= M; e++) q += a * a + b * b + e * e <= R * R + 1e-9; return q; }; c = count(n, d);
      if (d === 2) {
        const s = 25, X = v => 60 + s * v, Y = v => 360 - s * v; g += ln(X(0), Y(0), X(13.5), Y(0), INK, 1.5) + ln(X(0), Y(0), X(0), Y(13.5), INK, 1.5) + txt(X(13.5), Y(0) + 18, 'n_x', INK, 13) + txt(X(0) - 16, Y(13.2), 'n_y', INK, 13);
        g += `<path d="M${X(0)} ${Y(0)}L${X(n)} ${Y(0)}A${s * n} ${s * n} 0 0 0 ${X(0)} ${Y(n)}Z" fill="rgba(253,230,138,.14)" stroke="#fde68a" stroke-width="2"/>`;
        for (let a = 1; a <= 13; a++) for (let b = 1; b <= 13; b++) { const i = a * a + b * b <= n * n + 1e-9; g += dot(X(a), Y(b), i ? C.gold : '#475569', i ? 5 : 3); }
        g += box(420, 60, 165, 130) + txt(502, 85, 'Points inside', DIM, 12) + txt(502, 110, c, C.gold, 20) + txt(502, 140, '¼ πn²', DIM, 12) + txt(502, 165, f2(Math.PI * n * n / 4, 1), C.sky, 20);
      } else {
        const M = Math.ceil(n) + 0.6, sc = 3.1 / M, Pj = (x, y, z) => makeProj(V, 76)(x * sc - 1.25, y * sc - 1.25, z * sc - 1.45), P = [];
        [[M, 0, 0, 'n_x'], [0, M, 0, 'n_y'], [0, 0, M, 'n_z']].forEach(([a, b, e, t]) => { const o = Pj(0, 0, 0), q = Pj(a, b, e); g += arrow(o[0], o[1], q[0], q[1], 'rgba(232,236,255,.6)', 1, 1.6) + lab(Pj, [a * 1.07, b * 1.07, e * 1.07], t, INK, 13); });
        const K = Math.ceil(n); for (let a = 1; a <= K; a++) for (let b = 1; b <= K; b++) for (let e = 1; e <= K; e++) { const r2 = a * a + b * b + e * e; if (r2 <= n * n + 1e-9) P.push([Pj(a, b, e), r2 / n / n]); }
        P.sort((a, b) => b[0][2] - a[0][2]); P.forEach(([p, f]) => { g += dot(p[0], p[1], f > 0.7 ? '#fde68a' : f > 0.35 ? '#a78bfa' : '#38bdf8', Math.max(2.4, 6 - n * 0.28)); });
        const q = Math.PI / 2, arc = f => crv(Pj, f, 40, 'rgba(253,230,138,.85)', 1.8); g += arc(u => [n * Math.cos(q * u), n * Math.sin(q * u), 0]) + arc(u => [n * Math.cos(q * u), 0, n * Math.sin(q * u)]) + arc(u => [0, n * Math.cos(q * u), n * Math.sin(q * u)]) + arc(u => [n * Math.cos(q * u) * 0.7071, n * Math.cos(q * u) * 0.7071, n * Math.sin(q * u)]) + hint();
      }
      ui.svg.innerHTML = SB(g); const F = d === 2 ? Math.PI * n * n / 4 : Math.PI * n ** 3 / 6;
      RO(ui, [['Energy E = n²E₀', f2(n * n, 1) + ' E₀'], ['Points inside, counted', c], [d === 2 ? 'Quarter circle, πn²/4' : 'Eighth of a sphere, πn³/6', f2(F, 1)], ['Counted / formula', f2(100 * c / F, 0) + ' %'], ['States with spin (× 2)', 2 * c]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 17. Thin film: from steps to the bulk curve ---------- */
  window.mountFilmDos = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a thin film grows into a bulk solid',
      'Blue is the density of states of a film of thickness t, divided by t so that it can be compared with a solid. Gold is the bulk √E curve. A thin film has a few tall steps. Make it thicker: the steps get smaller and more crowded until they follow the gold curve. The outer corner of every step lies exactly on it.',
      [{ type: 'select', key: 'ms', label: 'Electron mass', value: String(preset.ms || 0.067), options: Object.entries(MASS) },
       { key: 't', label: 'Film thickness t (nm)', min: 3, max: 100, step: 1, value: 10 }, { key: 'E', label: 'Energy E (eV)', min: 0.01, max: 1, step: 0.01, value: 0.3 }], 2, 0, 0);
    const paint = () => {
      const { t, E } = ui.p, ms = +ui.p.ms, e1 = E0 / ms / t / t, b = e => G3 * ms ** 1.5 * Math.sqrt(e), f = e => G2 * ms * Math.floor(Math.sqrt(e / e1) + 1e-9) / t, G = graph(60, 40, 500, 290, 0, 1, 0, 1.12 * b(1)); let g = '';
      g += G.path(f, C.sky, 2.4, 0, 1, '', 1600) + G.path(b, C.gold, 2.6, 0, 1) + G.frame('energy E (eV) →', 'ρ(E), states per eV per nm³'); [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11); });
      for (let n = 1; n * n * e1 <= 1 && n < 12; n++) g += dot(G.px(n * n * e1), G.py(b(n * n * e1)), C.gold, 4);
      g += ln(G.px(E), 40, G.px(E), 330, 'rgba(232,236,255,.4)', 1.2, DASH) + dot(G.px(E), G.py(f(E)), C.sky, 6) + legend([[C.sky, 'Film of thickness ' + t + ' nm', 'line'], [C.gold, 'Bulk solid', 'line']], 70, 46, 190); ui.svg.innerHTML = SB(g);
      RO(ui, [['First level h²/8m*t²', eV(e1)], ['Sub-bands open at E', Math.floor(Math.sqrt(E / e1) + 1e-9)], ['ρ of the film', sn(f(E)) + ' /eV nm³'], ['ρ of the bulk', sn(b(E)) + ' /eV nm³'], ['Film / bulk', f2(100 * f(E) / b(E), 0) + ' %']]);
    };
    ui.onChange(paint); paint();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanodot: window.mountNanoDot, nanosheet: window.mountNanoSheet, nanowire: window.mountNanoWire, exciton: window.mountExciton, dotgap: window.mountDotGap, dosdim: window.mountDosDim, kspace: window.mountKSpace, filmdos: window.mountFilmDos });
}
