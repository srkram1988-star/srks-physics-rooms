// Nanoscience Module 1, Unit 2: a working scanning tunnelling microscope (Chattopadhyay & Banerjee Fig. 5.21).
// Left: the instrument in 3D (sims26.js), with a flat drawing (SVG) as a fallback. Right: the picture it builds line by line (canvas).
{
  const { C, f2 } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { SB, RO, setup, HB2, DIM, INK } = window.NanoKit;
  const G0 = 77481;                                   // conductance quantum 2e²/h in nA per volt
  const LIMIT = 100, NOISE = 0.002;                   // amplifier limit and noise, nA
  const SIZE = 3, NX = 121, NY = 84;                   // picture: 3 nm wide, points per line, lines
  const SURF = {
    gr: { name: 'Graphite', a: 0.246, A: 0.05 },
    grstep: { name: 'Graphite with a step one layer high', a: 0.246, A: 0.05, step: 0.335 },
    au: { name: 'Gold (111)', a: 0.288, A: 0.03 },
    auvac: { name: 'Gold with one atom missing', a: 0.288, A: 0.03, vac: true },
  };
  const MODES = { cc: 'Constant current', ch: 'Constant height' };
  const TIPS = { one: 'Sharp: one atom at the end', blunt: 'Blunt: many atoms at the end' };
  const BLUNT = [[0, 0], ...[0, 1, 2, 3, 4, 5].map(i => [0.13 * Math.cos(i * Math.PI / 3 + 0.3), 0.13 * Math.sin(i * Math.PI / 3 + 0.3)])];
  const rowH = a => a * Math.sqrt(3) / 2, XS = 1.62;
  const vacAt = a => { const j = 2 * Math.round(SIZE / 2 / (2 * rowH(a))); return [Math.round(SIZE / 2 / a) * a, j * rowH(a)]; };
  // height of the electron cloud above the mean plane, nm (triangular lattice of bright spots)
  const height = (S, x, y) => {
    const k = 2 * Math.PI / S.a, wave = y => { const s = k * y / Math.sqrt(3); return Math.cos(k * x - s) + Math.cos(2 * s) + Math.cos(k * x + s); }, up = S.step ? 1 / (1 + Math.exp(-(x - XS) / 0.025)) : 0;
    let h = S.A / 4.5 * (up ? wave(y) * (1 - up) + wave(y + S.a / Math.sqrt(3)) * up : wave(y));   // on the upper sheet the bright atoms sit over the hollows below
    if (S.vac) { const [vx, vy] = vacAt(S.a); h -= 1.3 * S.A * Math.exp(-((x - vx) ** 2 + (y - vy) ** 2) / 0.014); }
    h += (S.step || 0) * up;
    return h;
  };
  const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return (v - Math.floor(v) + ((v * 7.13) % 1 + 1) % 1 - 1); };   // −1…1, repeatable
  const pA = I => { const a = Math.abs(I); return a >= 1 ? f2(a, 1) + ' nA' : a >= 0.001 ? f2(a * 1000, a < 0.01 ? 1 : 0) + ' pA' : a > 0 ? '< 1 pA' : '0'; };
  const RAMP = [[58, 12, 10], [128, 30, 16], [196, 76, 22], [240, 146, 60], [255, 214, 150], [255, 250, 232]];
  const rgb = t => { const u = Math.max(0, Math.min(0.9999, t)) * 5, i = Math.floor(u), f = u - i; return RAMP[i].map((v, k) => Math.round(v + (RAMP[i + 1][k] - v) * f)); };
  const ramp = (t, l) => { const u = Math.max(0, Math.min(0.9999, t)) * 5, i = Math.floor(u), f = u - i; return 'rgb(' + RAMP[i].map((v, k) => Math.round(Math.max(0, Math.min(255, (v + (RAMP[i + 1][k] - v) * f) * l)))).join(',') + ')'; };
  let uid = 0;

  window.mountStmLab = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: a working scanning tunnelling microscope',
      'Press Scan. The tip crosses the sample line by line, and every line is added to the picture beside it. Drag the microscope to turn it any way you like, and tap a part to see what it does. The small window shows the atoms at the end of the tip. The movements of the tube are drawn much larger than they are. The current is a simple model, I = (2e²/h) V e<sup>−2k₃d</sup>, with a little amplifier noise.',
      [{ type: 'select', key: 'm', label: 'Sample', value: preset.m || 'gr', options: Object.entries(SURF).map(([k, s]) => [k, s.name]) },
       { type: 'select', key: 'w', label: 'How it scans', value: preset.w || 'cc', options: Object.entries(MODES) },
       { type: 'select', key: 'tip', label: 'Tip', value: preset.tip || 'one', options: Object.entries(TIPS) },
       { type: 'select', key: 'spd', label: 'Speed', value: preset.spd || 'auto', options: [['auto', 'First lines slow, then fast'], ['slow', 'Slow all the time']] },
       { key: 'd', label: 'Tip gap d (nm)', min: 0.35, max: 0.8, step: 0.01, value: 0.45 },
       { key: 'V', label: 'Sample voltage V (volt)', min: -1, max: 1, step: 0.05, value: 0.1 },
       { key: 'phi', label: 'Work function φ (eV)', min: 3, max: 5.5, step: 0.1, value: 4.5 },
       { key: 's', label: 'Scan done (%)', min: 0, max: 100, step: 0.5, value: 100 }], 4, 0, 0);
    el.classList.add('uv', 'stm');
    const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n));
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn'; btn.textContent = '▶ Scan';
    const pair = document.createElement('div'), cv = document.createElement('canvas'), id = 'stm' + (++uid);
    const box = document.createElement('div'), gl = document.createElement('canvas'), bar = document.createElement('div'), info = document.createElement('p');
    box.className = 'stm-3d'; bar.className = 'stm-bar'; info.className = 'stm-info'; info.setAttribute('aria-live', 'polite');
    pair.className = 'stm-pair'; ui.svg.before(pair); box.append(ui.svg); pair.append(box, cv); bar.append(btn); pair.after(bar, info);
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Picture of the surface built up by the scan'); cv.style.touchAction = 'pan-y';
    ui.svg.setAttribute('viewBox', '0 0 600 440'); ui.svg.style.aspectRatio = '600 / 440';
    let yaw = 45, elev = 38, img = null, key = '', phase = 0;

    // everything about one point of the scan
    const model = () => {
      const p = ui.p, S = SURF[p.m], q = 2 * Math.sqrt(p.phi / HB2), I0 = G0 * Math.abs(p.V) * Math.exp(-q * p.d), off = p.tip === 'blunt' ? BLUNT : BLUNT.slice(0, 1);
      const heff = (x, y) => off.length === 1 ? height(S, x, y) : Math.log(off.reduce((a, o) => a + Math.exp(q * height(S, x + o[0], y + o[1])), 0) / off.length) / q;
      const at = (x, y, i, j) => {
        const h = heff(x, y);
        if (p.w === 'cc') { const n = I0 > 0 ? Math.max(-0.06, Math.min(0.06, NOISE * hash(i, j) / (q * I0))) : 0; return { z: p.d + h + n, h, I: I0, v: h + n }; }
        const I = I0 * Math.exp(q * h), lim = Math.min(LIMIT, I); return { z: p.d, h, I: lim, v: lim + (I0 > 0 ? NOISE * hash(i, j) : 0), crash: p.d - h < 0.06, over: I > LIMIT };
      };
      // scale of the picture: the full swing that a perfect tip would see on a flat terrace (plus the step, if the tip follows it)
      const hi = S.A * 2 / 3, lo = -S.A / 3, dip = S.vac ? 1.0 * S.A : 0;
      const sc = p.w === 'cc' ? [lo - dip, hi + (S.step || 0)] : [I0 * Math.exp(q * (lo - dip)), I0 * Math.exp(q * hi)];
      return { p, S, q, I0, at, sc, cc: p.w === 'cc' };
    };
    const picture = M => {
      const k = [M.p.m, M.p.w, M.p.tip, M.p.d, M.p.V, M.p.phi].join(); if (k === key) return;
      key = k; img = []; const [a, b] = M.sc;
      for (let j = 0; j < NY; j++) { const r = new Float32Array(NX); for (let i = 0; i < NX; i++) { const v = M.at(SIZE * i / (NX - 1), SIZE * j / (NY - 1), i, j).v; r[i] = M.I0 > 0 && b > a ? Math.max(-0.35, Math.min(1.5, (v - a) / (b - a))) : 0; } img.push(r); }
    };
    // where the tip is: lines go forward in 80 % of the time and fly back in 20 %
    const where = () => { const L = ui.p.s / 100 * NY, done = L >= NY, j = done ? NY - 1 : Math.floor(L), f = done ? 0.4 : L - j, u = f < 0.8 ? f / 0.8 : 1 - (f - 0.8) / 0.2; return { j, u, done, col: done || f >= 0.8 ? NX : Math.max(1, Math.ceil(u * NX)) }; };

    const drawPicture = (M, W) => {
      const w = cv.clientWidth || 560, r = Math.min(2, window.devicePixelRatio || 1), h = Math.round(w * 440 / 600); if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      const g = cv.getContext('2d'), k = cv.width / 600; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, 600, 440);
      const cy = Math.cos(yaw * Math.PI / 180), sy = Math.sin(yaw * Math.PI / 180), se = Math.sin(elev * Math.PI / 180), ce = Math.cos(elev * Math.PI / 180), L = 370, Z = M.S.step && M.cc ? 84 : 46, B = 16;
      const P = (u, v, z) => { const x = (u - 0.5) * L, y = (0.5 - v) * L, X = x * cy + y * sy, Y = -x * sy + y * cy; return [300 + X, 236 - Y * se - z * ce]; };
      const quad = (a, f) => { g.fillStyle = f; g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
      quad([P(0, 0, -B), P(1, 0, -B), P(1, 1, -B), P(0, 1, -B)], '#1b2136');
      const rows = W.done ? NY : W.j + (W.col >= 2 ? 1 : 0), jo = [...Array(Math.max(0, NY - 1)).keys()], io = [...Array(NX - 1).keys()];
      if (cy < 0) jo.reverse(); if (sy < 0) io.reverse();   // far strips first, near ones last
      const have = (i, j) => W.done || j < W.j || (j === W.j && i < W.col), U = i => i / (NX - 1), Vv = j => j / (NY - 1);
      // far edges of the empty tray
      g.strokeStyle = 'rgba(232,236,255,.25)'; g.lineWidth = 1; g.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]].forEach(([a, b], i) => { const p = P(a, b, -B); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke();
      for (const j of jo) for (const i of io) {
        if (!have(i + 1, j + 1)) continue;
        const a = img[j][i], b = img[j][i + 1], c = img[j + 1][i + 1], d = img[j + 1][i], t = (a + b + c + d) / 4, sl = (a + d - b - c) * 0.9 * (Z / 42) + (c + d - a - b) * 0.35 * (Z / 42);
        const q = [P(U(i), Vv(j), a * Z), P(U(i + 1), Vv(j), b * Z), P(U(i + 1), Vv(j + 1), c * Z), P(U(i), Vv(j + 1), d * Z)];
        g.fillStyle = g.strokeStyle = ramp(0.12 + 0.72 * t, Math.max(0.55, Math.min(1.35, 1 + sl))); g.lineWidth = 0.7; g.beginPath(); q.forEach((p, n) => n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke();
      }
      // cut sides
      const lastRow = W.done ? NY - 1 : Math.max(0, W.j - (W.col >= NX ? 0 : 1)), side = (pts, dark) => { const n = pts.length; if (n < 2) return; g.fillStyle = dark; g.beginPath(); pts.forEach(([u, v, z], i) => { const p = P(u, v, z * Z); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); for (let i = n - 1; i >= 0; i--) { const p = P(pts[i][0], pts[i][1], -B); g.lineTo(p[0], p[1]); } g.closePath(); g.fill(); };
      if (lastRow > 0) {
        const alongX = j => io.length && [...Array(NX).keys()].map(i => [U(i), Vv(j), img[j][i]]), alongY = i => [...Array(lastRow + 1).keys()].map(j => [U(i), Vv(j), img[j][i]]);
        if (cy > 0) side(alongX(lastRow), '#7d2015'); else side(alongX(0), '#7d2015');
        if (sy > 0) side(alongY(NX - 1), '#5a150e'); else side(alongY(0), '#5a150e');
      }
      g.font = '13px Sora, sans-serif'; g.fillStyle = DIM; g.textAlign = 'left'; g.fillText(`${M.S.name.split(' with')[0]}, 3 nm × 3 nm`, 14, 24); g.textAlign = 'right'; g.fillText('Drag to turn', 586, 24);
      g.textAlign = 'left'; g.fillText(M.cc ? 'Height of the tip' : 'Tunnelling current', 14, 424); for (let i = 0; i < 90; i++) { g.fillStyle = ramp(0.12 + 0.72 * i / 90, 1); g.fillRect(160 + i, 413, 1.5, 12); } g.fillStyle = DIM; g.fillText(M.cc ? 'low to high' : 'weak to strong', 260, 424);
      if (!W.done && M.I0 > 0) { const i = Math.min(NX - 1, Math.round(W.u * (NX - 1))), z = img[W.j][i] * Z, p = P(U(i), Vv(W.j), z); g.fillStyle = '#e2e8f0'; g.beginPath(); g.moveTo(p[0], p[1] - 3); g.lineTo(p[0] - 9, p[1] - 36); g.lineTo(p[0] + 9, p[1] - 36); g.closePath(); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(p[0], p[1] - 4, 3.5, 0, 7); g.fill(); }
      if (!M.I0) { g.fillStyle = INK; g.textAlign = 'center'; g.fillText('No voltage, so no current and no picture', 300, 60); }
    };

    const ball = (x, y, r, k) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#${id}${k})"/>`;
    const grad = (k, a, b, c) => `<radialGradient id="${id}${k}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
    const spot = (M, W) => M.at(SIZE * W.u, SIZE * W.j / (NY - 1), Math.round(W.u * (NX - 1)), W.j);
    const readings = (M, W, now) => RO(ui, [['Current now', now.crash ? 'tip crash' : now.over ? 'above ' + LIMIT + ' nA' : pA(now.I)], ['Tip height z', f2(now.z, 3) + ' nm'], ['Decay constant k₃', f2(M.q / 2, 2) + ' per nm'], ['0.1 nm closer: I grows', f2(Math.exp(0.1 * M.q), 1) + ' times'], ['Electrons go', !M.I0 ? 'nowhere' : M.p.V >= 0 ? 'tip to sample' : 'sample to tip'], ['Line', `${W.j + 1} of ${NY}`]]);
    // the 3D microscope, with its labels written on the SVG that lies over it
    let scope = null, dt = null;
    const drawScope = (M, W, now) => {
      scope.update({ M, W, now, img, key, phase, dt, text: { I: now.crash ? 'CRASH' : now.over ? 'TOO LARGE' : pA(now.I), V: (M.p.V < 0 ? '−' : '+') + f2(Math.abs(M.p.V), 2) + ' V' } }); scope.render();
      const { WIN: w } = scope, z = Math.max(1, Math.min(1.7, 520 / (box.clientWidth || 520))), fs = 12 * z, T = (x, y, t, c, a = 'middle') => txt(x, y, t, c, fs.toFixed(1), a); let g = '';
      if (scope.full()) { const [tx, ty] = scope.tipAt(); g += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" fill="none" stroke="${INK}" stroke-width="1.3"/>` + ln(tx + 8, ty - 5, w.x, w.y + w.h, 'rgba(226,232,240,.55)', 1, DASH) + ln(tx + 5, ty - 8, w.x, w.y, 'rgba(226,232,240,.35)', 1, DASH); }
      const used = [[w.x, w.y, w.x + w.w, w.y + w.h + fs + 10]];
      for (const l of scope.labels()) { const b = l.t.length * fs * 0.6 + 12, h = fs + 8, x = Math.max(4, Math.min(596 - b, l.side < 0 ? l.x - b - 8 : l.side === 1 ? l.x + 8 : l.x - b / 2)), y = Math.max(4, Math.min(436 - h, l.side === 2 ? l.y + 4 : l.side ? l.y - h / 2 : l.y - h - 4)); if (used.some(u => x < u[2] && x + b > u[0] && y < u[3] && y + h > u[1])) continue; used.push([x, y, x + b, y + h]); g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="#0b1022" fill-opacity=".78"/>` + T(x + b / 2, y + fs * 0.95 + 3, l.t, INK); }
      g += `<rect x="${w.x}" y="${w.y}" width="${w.w}" height="${w.h}" rx="10" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="${(w.x + w.w / 2 - fs * 6.5).toFixed(1)}" y="${w.y + w.h + 3}" width="${(fs * 13).toFixed(1)}" height="${(fs + 7).toFixed(1)}" rx="9" fill="#0b1022" fill-opacity=".78"/>` + T(w.x + w.w / 2, w.y + w.h + fs + 5, now.crash ? 'The tip hits the surface!' : scope.full() ? `gap here ${f2(now.z - now.h, 3)} nm` : 'the whole microscope', now.crash ? '#fb7185' : '#34d399');
      if (!scope.full()) g += T(12, 424, now.crash ? 'The tip hits the surface!' : `gap here ${f2(now.z - now.h, 3)} nm`, now.crash ? '#fb7185' : '#34d399', 'start');
      ui.svg.innerHTML = g;
    };
    const drawInstrument = (M, W, now) => {
      const { p, S } = M, x = SIZE * W.u, y = SIZE * W.j / (NY - 1), I = now.I;
      const bend = (W.u - 0.5) * 22, bendY = (W.j / NY - 0.5) * 6, ext = (0.45 - now.z) * 30;                // drawn far larger than life
      let g = `<defs>${grad('b', '#bfdbfe', '#3b5bdb', '#12205e')}${grad('r', '#fecaca', '#dc2626', '#450a0a')}${grad('l', '#ffffff', '#93c5fd', '#1d4ed8')}<linearGradient id="${id}t"><stop offset="0" stop-color="#7f1d1d"/><stop offset=".3" stop-color="#ef4444"/><stop offset=".55" stop-color="#dc2626"/><stop offset="1" stop-color="#5b1010"/></linearGradient><linearGradient id="${id}e"><stop offset="0" stop-color="#475569"/><stop offset=".4" stop-color="#cbd5e1"/><stop offset="1" stop-color="#334155"/></linearGradient><clipPath id="${id}c"><circle cx="312" cy="318" r="88"/></clipPath></defs>`;
      // sample and voltage
      g += `<path d="M22 316 L66 272 H226 L182 316 Z" fill="#5eead4" fill-opacity=".75"/><path d="M22 316 H182 V342 H22 Z" fill="#2dd4bf" fill-opacity=".55"/><path d="M182 316 L226 272 V298 L182 342 Z" fill="#0ea5e9" fill-opacity=".7"/>` + txt(60, 334, 'Sample', '#04211d', 13);
      const sg = p.V >= 0;
      g += ln(60, 342, 60, 366, INK, 1.6) + ln(sg ? 44 : 51, 366, sg ? 76 : 69, 366, INK, sg ? 1.8 : 4) + ln(sg ? 51 : 44, 374, sg ? 69 : 76, 374, INK, sg ? 4 : 1.8) + ln(60, 374, 60, 392, INK, 1.6) + ln(46, 392, 74, 392, INK, 2) + ln(51, 397, 69, 397, INK, 1.6) + ln(56, 402, 64, 402, INK, 1.4) + txt(84, 366, 'Tunnelling voltage', DIM, 12, 'start') + txt(84, 382, (p.V < 0 ? '−' : '+') + f2(Math.abs(p.V), 2) + ' V on the sample', C.gold, 12, 'start');
      // piezo tube, bending from its fixed top
      const bx = 124 + bend, by = 214 + bendY + ext, tube = (a, b, f, o = '') => `<path d="M${124 + a} 48 Q${124 + a} 130 ${bx + a} ${by} L${bx + b} ${by} Q${124 + b} 130 ${124 + b} 48 Z" fill="${f}" ${o}/>`;
      g += tube(-32, 32, `url(#${id}t)`) + `<ellipse cx="${bx}" cy="${by}" rx="32" ry="6" fill="#7f1d1d"/>` + tube(-27, -11, `url(#${id}e)`) + tube(12, 27, `url(#${id}e)`) + `<ellipse cx="124" cy="48" rx="32" ry="7" fill="#fca5a5"/><rect x="84" y="34" width="80" height="10" rx="3" fill="#475569"/>`;
      g += `<path d="M${bx - 11} ${by + 3} L${bx + 11} ${by + 3} L${bx + 1.2} ${by + 42} L${bx - 1.2} ${by + 42} Z" fill="#cbd5e1" stroke="#64748b"/>`;
      const tx = bx, ty = by + 42;
      g += txt(16, 100, 'Piezo-', DIM, 12, 'start') + txt(16, 116, 'electric', DIM, 12, 'start') + txt(16, 132, 'tube with', DIM, 12, 'start') + txt(16, 148, 'electrodes', DIM, 12, 'start') + txt(bx - 20, by + 28, 'Tip', INK, 12, 'end');
      // control wires
      [0, 6, 12].forEach((o, i) => { g += `<path d="M${112 + i * 12} 38 V${10 + o} H${576 - o} V${150 + o} H510" fill="none" stroke="${[C.sky, C.gold, '#a78bfa'][i]}" stroke-width="1.6"/>`; });
      g += txt(340, 42, 'Control voltages for the tube', DIM, 12);
      // amplifier, control unit, monitor
      g += `<path d="M${bx + 7} ${by + 14} C ${bx + 60} ${by + 40},220 130,262 158" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M262 128 V188 L318 158 Z" fill="#64748b" stroke="${INK}"/>` + txt(286, 98, 'Tunnelling current', DIM, 12) + txt(286, 114, 'amplifier', DIM, 12) + ln(318, 158, 392, 158, INK, 1.8) + txt(355, 150, now.over ? 'too large' : pA(I), now.over ? '#fb7185' : '#34d399', 13);
      g += `<rect x="392" y="130" width="118" height="72" rx="6" fill="#334155" stroke="${INK}"/>` + txt(451, 84, 'Distance control', DIM, 12) + txt(451, 100, 'and scanning unit', DIM, 12);
      [['x', x, C.sky], ['y', y, C.gold], ['z', now.z, '#a78bfa']].forEach(([n, v, c], i) => { g += txt(402, 150 + i * 19, n, c, 13, 'start') + txt(500, 150 + i * 19, f2(v, n === 'z' ? 3 : 2) + ' nm', INK, 13, 'end'); });
      g += ln(484, 202, 484, 262, INK, 1.8) + `<rect x="418" y="262" width="164" height="128" rx="8" fill="#475569" stroke="${INK}"/><rect x="428" y="272" width="144" height="108" rx="10" fill="#020617"/>` + txt(500, 408, 'Data processing and display', DIM, 12);
      // the last lines on the monitor
      const [a, b] = [0, 1]; for (let n = 5; n >= 0; n--) { const j = W.j - n; if (j < 0) continue; const col = n ? NX : W.col, base = 362 - n * 13; let d = ''; for (let i = 0; i < col; i++) d += `${i ? 'L' : 'M'}${(434 + 132 * i / (NX - 1)).toFixed(1)} ${(base - (img[j][i] - a) / (b - a) * (M.S.step && M.cc ? 20 : 11)).toFixed(1)}`; g += `<path d="${d}" fill="none" stroke="${n ? '#0ea5e9' : '#34d399'}" stroke-opacity="${n ? 0.35 + 0.1 * (5 - n) : 1}" stroke-width="${n ? 1.2 : 2}"/>`; }
      // magnified view
      const K = 100, cx = 312, y0 = 376, R = S.a * K / 2 * 1.02, top = y0 - R, Y = h => top - h * K, rh = rowH(S.a), jr = Math.round(y / rh), sh = ((jr % 2) + 2) % 2 * S.a / 2;
      g += ln(tx - 6, ty - 8, 250, 256, DIM, 1, DASH) + ln(tx + 2, ty + 10, 240, 368, DIM, 1, DASH) + `<circle cx="${tx}" cy="${ty - 2}" r="15" fill="none" stroke="${INK}" stroke-width="1.2"/><circle cx="312" cy="318" r="88" fill="#0b1022"/><g clip-path="url(#${id}c)">`;
      const [vx, vy] = vacAt(S.a), up = u => S.step && u > XS ? S.step * K : 0;
      for (let layer = 2; layer >= 0; layer--) for (let i = Math.floor((x - 1.1) / S.a) - 1; i <= (x + 1.1) / S.a + 1; i++) { const u = i * S.a + (layer ? S.a / 2 * (layer % 2) : 0) + sh, gone = !layer && S.vac && Math.abs(u - vx) < 0.05 && Math.abs(jr * rh - vy) < 0.05, near = !layer && Math.abs(u - x) < S.a / 2; if (!gone) g += ball(cx + (u - x) * K, y0 - up(u) + layer * R * 1.65, R, near ? 'l' : 'b'); if (!layer && up(u)) g += ball(cx + (u - x) * K, y0 + R * 0.4, R, 'b'); }
      const ay = Y(now.z), r = 12.5, blunt = p.tip === 'blunt', rowsT = blunt ? [5, 6, 7, 8] : [1, 2, 3, 4, 5];
      if (M.I0 > 0) { const n = Math.max(1, Math.min(9, Math.round(3 + 2 * Math.log10(Math.max(I, 1e-3) / 0.1)))), ends = blunt ? [-1, 0, 1] : [0], yb = Y(now.h), gap = yb - ay; for (const e of ends) for (let i = 0; i < n; i++) { let f = (i / n + phase) % 1; if (!sg) f = 1 - f; g += `<circle cx="${(cx + e * 2 * r + 3.2 * Math.sin(i * 2.4)).toFixed(1)}" cy="${(ay + f * gap).toFixed(1)}" r="2.4" fill="#34d399"/>`; } }
      for (let q = rowsT.length - 1; q >= 0; q--) for (let i = 0; i < rowsT[q]; i++) g += ball(cx + (i - (rowsT[q] - 1) / 2) * 2 * r, ay - r - q * r * 1.72, r, 'r');
      g += `</g><circle cx="312" cy="318" r="88" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(312, 424, now.crash ? 'The tip hits the surface!' : `gap here ${f2(now.z - now.h, 3)} nm`, now.crash ? '#fb7185' : '#34d399', 13);
      ui.svg.innerHTML = SB(g);
    };
    const paint = () => { const M = model(), W = where(); picture(M); const now = spot(M, W); drawPicture(M, W); scope ? drawScope(M, W, now) : drawInstrument(M, W, now); readings(M, W, now); };
    let due = false; const soon = () => { if (due || on) return; due = true; requestAnimationFrame(() => { due = false; if (!on) paint(); }); };

    // the scan: five slow lines, then fast ones
    let on = false, last = 0; const inp = el.querySelector('[data-k="s"]'), show = el.querySelector('[data-v="s"]');
    const put = v => { ui.p.s = v; inp.value = v; if (show) show.textContent = '= ' + Math.round(v); };
    const set = s => { on = s; btn.textContent = on ? '❚❚ Pause' : '▶ Scan'; if (on) { if (ui.p.s >= 100) put(0); last = performance.now(); requestAnimationFrame(tick); } };
    const tick = t => { if (!on || !el.isConnected) return; dt = Math.min(0.06, Math.max(0, t - last) / 1000); const L = ui.p.s / 100 * NY; last = t; phase = (phase + dt * 0.9) % 1; put(Math.min(100, ui.p.s + 100 / NY * dt / (L < 5 || ui.p.spd === 'slow' ? 2.4 : 0.14))); paint(); dt = null; ui.p.s >= 100 ? set(false) : requestAnimationFrame(tick); };
    const one = document.createElement('button'); one.type = 'button'; one.className = 'btn ghost'; one.textContent = 'Step'; one.setAttribute('aria-label', 'Pause and move on by a small step'); btn.after(one); one.addEventListener('click', () => { set(false); put(ui.p.s >= 100 ? 0 : Math.min(100, ui.p.s + 50 / NY)); paint(); });
    btn.addEventListener('click', () => set(!on)); inp.addEventListener('pointerdown', () => set(false));
    let from = null; cv.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY, yaw, elev]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!from) return; yaw = from[2] + (e.clientX - from[0]) * 0.5; elev = Math.max(18, Math.min(90, from[3] + (e.clientY - from[1]) * 0.4)); if (!on) paint(); });
    ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { from = null; }));
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!el.isConnected) { ro.disconnect(); if (scope) { scope.dispose(); scope = null; } return; } soon(); }); ro.observe(cv); }
    ui.onChange(soon); paint();
    const button = (t, f, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost'; b.textContent = t; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', () => { f(b); soon(); }); bar.append(b); return b; };
    const start3d = () => window.StmScope(gl, { SIZE, NX, NY, XS, rgb, height, rowH, vacAt }).then(k => {
      if (!el.isConnected) { k.dispose(); return; }
      scope = k; gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', 'Three-dimensional model of the microscope'); box.prepend(gl); box.classList.add('on');
      const sw = () => { scope.swap(); swap.textContent = scope.full() ? 'Atoms large' : 'Microscope large'; }, swap = button('Atoms large', sw);
      button('+', () => scope.zoom(1.2), 'Zoom in'); button('−', () => scope.zoom(1 / 1.2), 'Zoom out'); button('Reset view', () => scope.reset());
      const pos = e => { const b = gl.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 600, (e.clientY - b.top) / b.height * 440]; }, down = new Map(); let grab = null, moved = 0;
      gl.addEventListener('pointerdown', e => { const q = pos(e); down.set(e.pointerId, q); if (down.size === 1) { grab = q; moved = 0; } gl.setPointerCapture(e.pointerId); });
      gl.addEventListener('pointermove', e => { const a = down.get(e.pointerId); if (!a) return; const b = pos(e); if (down.size === 2) { const c = [...down].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - c[0], a[1] - c[1]), d1 = Math.hypot(b[0] - c[0], b[1] - c[1]); if (d0 > 5) scope.zoom(d1 / d0); moved = 99; } else { moved += Math.hypot(b[0] - a[0], b[1] - a[1]); if (moved > 4) scope.rotate(grab[0], grab[1], b[0] - a[0], b[1] - a[1]); } down.set(e.pointerId, b); soon(); });
      const up = e => { const a = down.get(e.pointerId); down.delete(e.pointerId); if (!a || e.type !== 'pointerup' || moved > 4) return; const q = scope.part(a[0], a[1]); info.textContent = ''; if (q) { const b = document.createElement('b'); b.textContent = q[0] + '. '; info.append(b, q[1]); } };
      gl.addEventListener('pointerup', up); gl.addEventListener('pointercancel', up); gl.addEventListener('dblclick', () => { scope.reset(); soon(); });
      paint();
    });
    if (window.StmScope) start3d().catch(e => console.warn('3D microscope not available, using the flat drawing.', e));
  };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { stmlab: window.mountStmLab });
}
