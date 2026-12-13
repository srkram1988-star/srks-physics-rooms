// Differential calculus (Griffiths 1.2): derivative, gradient, del, divergence, curl, product rule, Laplacian.
{
  const { C, W, H, S, X, Y, f2, shell, readouts, loop, arrow, arrowGrid, contours } = window.SimKit;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const txt = (x, y, s, c, size = 13, anchor = 'middle', extra = '') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-family="Sora,sans-serif" ${extra}>${s}</text>`;
  const ln = (x1, y1, x2, y2, c, w = 1.5, extra = '') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const DASH = 'stroke-dasharray="5 5"';
  const layout = (el, ui, cols, nd = 1) => {
    const labs = [...el.querySelectorAll('.controls label')], top = document.createElement('div'), drops = document.createElement('div'), ctr = el.querySelector('.controls');
    el.classList.add('uv'); top.className = 'dp-top'; drops.className = 'dp-drops'; ctr.classList.add('dp-sliders'); ctr.style.setProperty('--cols', cols);
    ui.ro.replaceWith(top); top.append(ui.ro, drops); drops.append(...labs.slice(0, nd));
  };
  const setSlider = (el, ui, k, v) => { ui.p[k] = v; const i = el.querySelector(`[data-k="${k}"]`); if (i) i.value = v; const b = el.querySelector(`[data-v="${k}"]`); if (b) b.textContent = '= ' + v; };
  // numerical partial derivatives
  const h0 = 1e-3;
  const dX = (f, x, y) => (f(x + h0, y) - f(x - h0, y)) / (2 * h0), dY = (f, x, y) => (f(x, y + h0) - f(x, y - h0)) / (2 * h0);
  const lap = (f, x, y) => (f(x + 1e-2, y) + f(x - 1e-2, y) + f(x, y + 1e-2) + f(x, y - 1e-2) - 4 * f(x, y)) / 1e-4;
  // colour map: t in [0,1] -> night blue .. sky .. violet .. gold
  const ramp = t => {
    t = Math.max(0, Math.min(1, t));
    const stops = [[10, 18, 45], [30, 90, 160], [56, 189, 248], [167, 139, 250], [253, 230, 138]];
    const u = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(u)), f = u - i, a = stops[i], b = stops[i + 1];
    return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
  };
  const diverge = t => { // t in [-1,1]: blue (negative) .. dark .. red (positive)
    t = Math.max(-1, Math.min(1, t)); const a = Math.abs(t);
    return t >= 0 ? `rgba(248,113,113,${(0.08 + 0.5 * a).toFixed(2)})` : `rgba(56,189,248,${(0.08 + 0.5 * a).toFixed(2)})`;
  };
  const BG = [11, 15, 34];
  const mix = (col, op) => { const m = /rgba?\(([^)]+)\)/.exec(col), v = m[1].split(',').map(Number), a = (v.length > 3 ? v[3] : 1) * op; return `rgb(${[0, 1, 2].map(k => Math.round(BG[k] + (v[k] - BG[k]) * a)).join(',')})`; };
  const heat = (f, lo, hi, op = 0.55, nx = 64, ny = 32, div = false) => {
    let g = '<g shape-rendering="crispEdges">'; const cw = W / nx, ch = H / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = -4 + (i + 0.5) * 8 / nx, y = 2 - (j + 0.5) * 4 / ny, v = f(x, y);
      if (!isFinite(v)) continue;
      const fill = div ? diverge(v / Math.max(Math.abs(lo), Math.abs(hi))) : ramp((v - lo) / (hi - lo));
      g += `<rect x="${(i * cw).toFixed(1)}" y="${(j * ch).toFixed(1)}" width="${(cw + 0.8).toFixed(1)}" height="${(ch + 0.8).toFixed(1)}" fill="${mix(fill, op)}"/>`;
    }
    return g + '</g>';
  };
  const axes2 = () => ln(0, Y(0), W, Y(0), 'rgba(232,236,255,.18)', 1) + ln(X(0), 0, X(0), H, 'rgba(232,236,255,.18)', 1) + txt(W - 10, Y(0) - 6, 'x', '#9aa4c7', 12, 'end') + txt(X(0) + 8, 14, 'y', '#9aa4c7', 12, 'start');
  const probe = (x, y, c = C.ink) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" fill="${c}" stroke="#070b1a" stroke-width="1.5"/>`;
  const dragProbe = (el, ui, draw, kx = 'px', ky = 'py') => {
    let on = false;
    const move = e => {
      const r = ui.svg.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width * W - W / 2) / S, y = (H / 2 - (e.clientY - r.top) / r.height * H) / S;
      const ix = el.querySelector(`[data-k="${kx}"]`), iy = el.querySelector(`[data-k="${ky}"]`);
      const clamp = (v, inp) => Math.max(+inp.min, Math.min(+inp.max, Math.round(v / +inp.step) * +inp.step));
      setSlider(el, ui, kx, +clamp(x, ix).toFixed(2)); setSlider(el, ui, ky, +clamp(y, iy).toFixed(2)); draw();
    };
    ui.svg.style.cursor = 'crosshair'; ui.svg.style.touchAction = 'none';
    ui.svg.addEventListener('pointerdown', e => { on = true; ui.svg.setPointerCapture(e.pointerId); move(e); });
    ui.svg.addEventListener('pointermove', e => { if (on) move(e); });
    ui.svg.addEventListener('pointerup', () => { on = false; }); ui.svg.addEventListener('pointercancel', () => { on = false; });
  };

  /* 1.2.1 Ordinary derivative: slope of the graph, df = (df/dx) dx */
  const DFUN = {
    car: { label: 'Car speeding up: x(t) = 0.3 t²', f: t => 0.3 * t * t, d: t => 0.6 * t, a: 0, b: 8, xv: 't', yv: 'x', xu: 's', yu: 'm', slope: 'velocity v = dx/dt', su: 'm/s' },
    spring: { label: 'Mass on a spring: x(t) = 2 sin t', f: t => 2 * Math.sin(t), d: t => 2 * Math.cos(t), a: 0, b: 8, xv: 't', yv: 'x', xu: 's', yu: 'm', slope: 'velocity v = dx/dt', su: 'm/s' },
    pot: { label: 'Potential energy U(x) = x³ − 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, a: -2.4, b: 2.4, xv: 'x', yv: 'U', xu: 'm', yu: 'J', slope: 'dU/dx (force F = −dU/dx)', su: 'N' },
    slow: { label: 'Slowly varying: f(x) = 0.5 x + 2', f: x => 0.5 * x + 2, d: () => 0.5, a: 0, b: 8, xv: 'x', yv: 'f', xu: '', yu: '', slope: 'df/dx', su: '' },
  };
  window.mountDeriv = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the derivative as a slope',
      'The gold line is the tangent at the chosen point: its slope is the derivative. The violet line joins two points a step dx apart: as dx shrinks, its slope Δf/Δx closes in on the derivative, and the true change Δf closes in on df = (df/dx) dx.',
      [{ type: 'select', key: 'fn', label: 'Function', value: preset.fn || 'car', options: Object.entries(DFUN).map(([k, v]) => [k, v.label]) },
       { key: 'u', label: 'Point on the graph (%)', min: 0, max: 100, step: 1, value: preset.u ?? 45 },
       { key: 'dx', label: 'Step dx', min: 0.05, max: 3, step: 0.05, value: preset.dx ?? 1.5 }]);
    layout(el, ui, 2);
    const draw = () => {
      const F = DFUN[ui.p.fn], { a, b } = F, x0 = a + (b - a) * ui.p.u / 100, dx = ui.p.dx;
      const DX = 'd' + F.xv, DY = 'd' + F.yv, GX = 'Δ' + F.xv, GY = 'Δ' + F.yv;
      const cap = `The gold line is the tangent at the chosen point: its slope is the derivative. The violet line joins two points a step ${DX} apart: as ${DX} shrinks, its slope ${GY}/${GX} closes in on the derivative, and the true change ${GY} closes in on ${DY} = (${DY}/${DX}) ${DX}.`;
      el.querySelectorAll('*').forEach(n => { if (n.children.length === 0 && /^The gold line is the tangent/.test(n.textContent)) n.textContent = cap; });
      const sl = el.querySelector('input[data-k="dx"]'); if (sl && sl.parentNode.firstChild.nodeType === 3) sl.parentNode.firstChild.textContent = 'Step ' + DX + ' ';
      const xs = Array.from({ length: 161 }, (_, i) => a + (b - a) * i / 160), ys = xs.map(F.f);
      const lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.12 || 1;
      const L = 56, R = W - 20, T = 18, B = H - 34, px = x => L + (x - a) / (b - a) * (R - L), py = y => B - (y - lo + pad) / (hi - lo + 2 * pad) * (B - T);
      let g = ln(L, B, R, B, 'rgba(232,236,255,.35)', 1.2) + ln(L, T, L, B, 'rgba(232,236,255,.35)', 1.2);
      g += txt(R, B + 22, `${F.xv}${F.xu ? ' (' + F.xu + ')' : ''}`, '#9aa4c7', 12, 'end') + txt(L - 8, T + 6, `${F.yv}${F.yu ? ' (' + F.yu + ')' : ''}`, '#9aa4c7', 12, 'end');
      if (lo - pad < 0 && hi + pad > 0) g += ln(L, py(0), R, py(0), 'rgba(232,236,255,.15)', 1, DASH);
      g += `<polyline points="${xs.map((x, i) => `${px(x).toFixed(1)},${py(ys[i]).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.sky}" stroke-width="2.6"/>`;
      const y0 = F.f(x0), m = F.d(x0), x1 = x0 + dx, y1 = F.f(x1), sec = (y1 - y0) / dx;
      const tx = [a, b].map(x => [px(x), py(y0 + m * (x - x0))]);
      g += `<line x1="${tx[0][0].toFixed(1)}" y1="${tx[0][1].toFixed(1)}" x2="${tx[1][0].toFixed(1)}" y2="${tx[1][1].toFixed(1)}" stroke="${C.gold}" stroke-width="2"/>`;
      g += ln(px(x0), py(y0), px(x1), py(y1), C.violet, 2, DASH);
      // dx and df legs
      g += ln(px(x0), py(y0), px(x1), py(y0), C.ink, 1.4) + txt((px(x0) + px(x1)) / 2, py(y0) + (m >= 0 ? 16 : -8), DX, C.ink, 13);
      g += ln(px(x1), py(y0), px(x1), py(y0 + m * dx), C.gold, 3) + txt(px(x1) + 8, (py(y0) + py(y0 + m * dx)) / 2 + 4, DY, C.gold, 13, 'start');
      g += ln(px(x1) + 0.5, py(y0 + m * dx), px(x1) + 0.5, py(y1), C.pos, 3) ;
      g += `<circle cx="${px(x0).toFixed(1)}" cy="${py(y0).toFixed(1)}" r="5" fill="${C.gold}"/><circle cx="${px(x1).toFixed(1)}" cy="${py(y1).toFixed(1)}" r="4" fill="${C.violet}"/>`;
      ui.svg.innerHTML = `<svg x="0" y="0" width="${W}" height="${H}">${g}</svg>`;
      readouts(ui.ro, [[`Point: ${F.xv} = ${f2(x0)}`, `${F.yv} = ${f2(y0)}`], [`Slope = ${F.slope}`, `${f2(m)} ${F.su}`], [`Secant slope ${GY}/${GX}`, f2(sec)], [`${DY} = (${DY}/${DX}) ${DX}`, f2(m * dx)], [`True change ${GY}`, f2(y1 - y0)]]);
    };
    ui.onChange(draw); draw();
  };

  /* 1.2.2 Gradient: steepest ascent on a hill, dT = ∇T · dl */
  const LAND = {
    hill: { label: 'A hill: height h(x, y)', f: (x, y) => 5 - 0.55 * (x - 0.6) ** 2 - 1.3 * (y - 0.2) ** 2 + 0.35 * (x - 0.6) * (y - 0.2), lo: -6, hi: 5.2, name: 'h', unit: 'm' },
    pass: { label: 'A mountain pass (saddle)', f: (x, y) => 0.35 * x * x - 1.1 * y * y + 2, lo: -2.5, hi: 7.6, name: 'h', unit: 'm' },
    well: { label: 'Gravity well: U = −GMm / r near a planet', f: (x, y) => -30 / Math.sqrt(x * x + y * y + 1.2), lo: -28, hi: -6, name: 'U', unit: 'J' },
  };
  window.mountGradHill = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the gradient points uphill (3D hill)',
      'The surface is the landscape: height above the ground is h(x, y), and the lines on it are contour lines (paths of constant height). At the white ball, the gold arrow is ∇h: a horizontal vector pointing in the steepest uphill direction, at right angles to the highlighted contour through the ball; its length is the steepest slope. The sky arrow shows the actual steepest path up the surface. The white arrow is a step dl in the direction you choose, following the ground: dh = ∇h · dl = |∇h| |dl| cos θ. Drag the picture to turn it (sideways) or tilt it (up and down).',
      [{ type: 'select', key: 'ls', label: 'Landscape', value: preset.ls || 'hill', options: Object.entries(LAND).map(([k, v]) => [k, v.label]) },
       { type: 'select', key: 'show', label: 'Arrow', value: 'grad', options: [['grad', '∇h: steepest uphill'], ['force', 'Force −∇U: where a ball rolls']] },
       { key: 'px', label: 'Ball x', min: -3.4, max: 3.4, step: 0.1, value: preset.px ?? -1.6 },
       { key: 'py', label: 'Ball y', min: -2.2, max: 2.2, step: 0.1, value: preset.py ?? -0.9 },
       { key: 'th', label: 'Direction of step dl (°)', min: 0, max: 360, step: 5, value: preset.th ?? 160 }]);
    layout(el, ui, 3, 2);
    const VW = 600, VH = 400;
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '3 / 2';
    const XL = 3.6, YL = 2.4, NX = 36, NY = 24, ZH = 2.4, SC = 54;
    let yaw = preset.yaw ?? 28, elev = 40, grid = null, gKey = '';
    const STOPS = [[22, 60, 110], [30, 120, 170], [56, 189, 248], [167, 139, 250], [253, 230, 138]];
    const rampA = t => { t = Math.max(0, Math.min(1, t)); const u = t * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(u)), f = u - i; return STOPS[i].map((v, k) => v + (STOPS[i + 1][k] - v) * f); };
    const build = Lf => {
      const f = Lf.f, xs = [], v = [];
      for (let j = 0; j <= NY; j++) { v.push([]); for (let i = 0; i <= NX; i++) v[j].push(f(-XL + 2 * XL * i / NX, -YL + 2 * YL * j / NY)); }
      let lo = Infinity, hi = -Infinity; v.forEach(r => r.forEach(z => { lo = Math.min(lo, z); hi = Math.max(hi, z); }));
      if (Lf.cap) hi = Math.min(hi, Lf.cap); if (Lf.capLo) lo = Math.max(lo, Lf.capLo);
      return { v, lo, hi, k: ZH / (hi - lo), levels: Array.from({ length: 10 }, (_, i) => lo + (hi - lo) * (i + 0.5) / 10) };
    };
    const draw = () => {
      const Lf = LAND[ui.p.ls], f = Lf.f, { px, py, th } = ui.p;
      if (gKey !== ui.p.ls) { grid = build(Lf); gKey = ui.p.ls; }
      const { v, lo, hi, k } = grid, zd = h => Math.max(-0.1, Math.min(ZH * 1.04, (h - lo) * k));
      const ph = yaw * Math.PI / 180, e = elev * Math.PI / 180, cp = Math.cos(ph), sp = Math.sin(ph), ce = Math.cos(e), se = Math.sin(e);
      const P = (x, y, z) => { const xr = x * cp - y * sp, yr = x * sp + y * cp; return [VW / 2 + SC * xr, VH * 0.5 - SC * (yr * se + (z - ZH * 0.45) * ce), yr * ce - z * se]; };
      const L = (() => { const l = [-0.45, -0.55, 0.75], m = Math.hypot(...l); return l.map(c => c / m); })();
      const items = [], hl = f(px, py);
      const gx0 = i => -XL + 2 * XL * i / NX, gy0 = j => -YL + 2 * YL * j / NY;
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], hv = c.map(([a, b]) => v[b][a]);
        const pts = c.map(([a, b], q) => P(gx0(a), gy0(b), zd(hv[q])));
        const dzx = (zd(hv[1]) - zd(hv[0]) + zd(hv[2]) - zd(hv[3])) / 2 / (2 * XL / NX), dzy = (zd(hv[3]) - zd(hv[0]) + zd(hv[2]) - zd(hv[1])) / 2 / (2 * YL / NY);
        const n = [-dzx, -dzy, 1], nm = Math.hypot(...n), sh = 0.38 + 0.62 * Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / nm);
        const col = rampA((hv.reduce((s, z) => s + z, 0) / 4 - lo) / (hi - lo)).map(c => Math.round(c * sh));
        let g = `<polygon points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="rgb(${col})" stroke="rgb(${col})" stroke-width="0.6"/>`;
        // contour segments inside this cell (marching squares)
        const seg = (lev, stroke, w) => {
          const cr = [];
          for (let q = 0; q < 4; q++) { const a = hv[q], b = hv[(q + 1) % 4]; if ((a - lev) * (b - lev) < 0) { const t = (lev - a) / (b - a), A = c[q], B = c[(q + 1) % 4]; cr.push(P(gx0(A[0] + (B[0] - A[0]) * t), gy0(A[1] + (B[1] - A[1]) * t), zd(lev) + 0.01)); } }
          for (let q = 0; q + 1 < cr.length; q += 2) g += ln(cr[q][0], cr[q][1], cr[q + 1][0], cr[q + 1][1], stroke, w);
        };
        grid.levels.forEach(lev => seg(lev, 'rgba(7,11,26,.45)', 0.9));
        seg(hl, '#f8fafc', 2);
        items.push([pts.reduce((s, p) => s + p[2], 0) / 4, g]);
      }
      // side walls, so the landscape looks like a solid block of ground
      const edge = [];
      for (let i = 0; i < NX; i++) { edge.push([[i, 0], [i + 1, 0]]); edge.push([[i, NY], [i + 1, NY]]); }
      for (let j = 0; j < NY; j++) { edge.push([[0, j], [0, j + 1]]); edge.push([[NX, j], [NX, j + 1]]); }
      edge.forEach(([A, B]) => {
        const a = P(gx0(A[0]), gy0(A[1]), zd(v[A[1]][A[0]])), b = P(gx0(B[0]), gy0(B[1]), zd(v[B[1]][B[0]])), a0 = P(gx0(A[0]), gy0(A[1]), -0.25), b0 = P(gx0(B[0]), gy0(B[1]), -0.25);
        const nx = A[1] === B[1] ? 0 : (A[0] === 0 ? -1 : 1), ny = A[1] === B[1] ? (A[1] === 0 ? -1 : 1) : 0, sh = 0.45 + 0.4 * Math.max(0, nx * L[0] + ny * L[1]);
        const col = [70, 52, 120].map(c => Math.round(c * sh));
        items.push([(a[2] + b[2] + a0[2] + b0[2]) / 4 + 0.05, `<polygon points="${[a, b, b0, a0].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="rgb(${col})" stroke="rgb(${col})" stroke-width="0.6"/>`]);
      });
      items.sort((a, b) => b[0] - a[0]);
      // base outline and axis labels at ground level
      const base = [[-XL, -YL], [XL, -YL], [XL, YL], [-XL, YL]].map(([x, y]) => P(x, y, -0.25));
      let g = `<polygon points="${base.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="rgba(56,189,248,.05)" stroke="rgba(232,236,255,.25)" stroke-width="1" stroke-dasharray="4 4"/>`;
      g += items.map(it => it[1]).join('');
      // axis triad (bottom-left)
      const O = [70, VH - 40], tri = [['x', [1, 0, 0]], ['y', [0, 1, 0]], [Lf.name, [0, 0, 1]]];
      tri.forEach(([n, d]) => { const a = P(0, 0, ZH * 0.45), b = P(d[0] * 0.55, d[1] * 0.55, ZH * 0.45 + d[2] * 0.55); const dx = b[0] - a[0], dy = b[1] - a[1]; g += arrow(O[0], O[1], O[0] + dx, O[1] + dy, '#9aa4c7', 1, 1.6) + txt(O[0] + dx * 1.3, O[1] + dy * 1.3 + 4, n, '#cbd5f5', 12); });
      // probe, gradient and step
      const gx = dX(f, px, py), gy = dY(f, px, py), gm = Math.hypot(gx, gy), t = th * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t);
      const z0 = zd(hl), B0 = P(px, py, z0), force = ui.p.show === 'force', dir = force ? -1 : 1;
            if (gm > 1e-6) {
        const len = Math.min(2.2, 0.9 + 0.4 * gm), hx = dir * gx / gm, hy = dir * gy / gm;
        const G1 = P(px + hx * len, py + hy * len, z0);
        g += arrow(B0[0], B0[1], G1[0], G1[1], force ? C.pos : C.gold, 1, 3.4) + txt(G1[0] + 8, G1[1] - 6, force ? 'F = −∇U' : '∇' + Lf.name, force ? C.pos : C.gold, 14, 'start');
        // the path along the surface in that direction
        let path = [], prev = hl; for (let s = 0; s <= 1.0001; s += 0.05) { const x = px + hx * len * s, y = py + hy * len * s, fv = f(x, y); if (s > 0 && dir * (fv - prev) < 0) break; prev = fv; path.push(P(x, y, zd(fv) + 0.02)); }
        if (path.length < 2) path.push(path[0]);
        g += `<polyline points="${path.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>`;
        const pe = path[path.length - 1], pq = path[path.length - 2]; g += arrow(pq[0], pq[1], pe[0], pe[1], C.sky, 1, 3);
      }
      let sp2 = []; for (let s = 0; s <= 1.0001; s += 0.1) { const x = px + ux * 1.3 * s, y = py + uy * 1.3 * s; sp2.push(P(x, y, zd(f(x, y)) + 0.02)); }
      g += `<polyline points="${sp2.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`;
      { const pe = sp2[sp2.length - 1], pq = sp2[sp2.length - 2]; g += arrow(pq[0], pq[1], pe[0], pe[1], C.ink, 1, 2.2) + txt(pe[0] + 6, pe[1] + 14, 'dl', C.ink, 13, 'start'); }
      g += `<circle cx="${B0[0].toFixed(1)}" cy="${B0[1].toFixed(1)}" r="6.5" fill="#f8fafc" stroke="#070b1a" stroke-width="1.5"/>`;
      g += txt(VW - 12, 20, 'Drag to turn and tilt', '#9aa4c7', 12, 'end');
      // legend: every colour on the picture
      const LG = [[force ? C.pos : C.gold, 'arrow', force ? 'F = −∇U: force, steepest way down' : '∇' + Lf.name + ': gradient (flat arrow)'], [C.sky, 'arrow', force ? 'Path a ball rolls, on the ground' : 'Steepest way up, on the ground'], [C.ink, 'arrow', 'dl: your chosen step'], ['#f8fafc', 'line', 'Contour through the ball'], ['rgba(7,11,26,.7)', 'line', 'Other contours (constant ' + Lf.name + ')']];
      g += `<rect x="8" y="8" width="232" height="${LG.length * 19 + 10}" rx="8" fill="rgba(7,11,26,.72)" stroke="rgba(232,236,255,.15)"/>`;
      LG.forEach(([c, kind, t2], i) => { const yy = 24 + i * 19; g += (kind === 'arrow' ? arrow(16, yy, 42, yy, c, 1, 2.6) : ln(16, yy, 42, yy, c === 'rgba(7,11,26,.7)' ? '#64748b' : c, 2)) + txt(50, yy + 4, t2, '#e2e8f0', 11.5, 'start'); });
      ui.svg.innerHTML = g;
      const cosT = gm > 1e-9 ? (gx * ux + gy * uy) / gm : 0, ang = Math.acos(Math.max(-1, Math.min(1, cosT))) * 180 / Math.PI;
      readouts(ui.ro, [[`${Lf.name} at the ball`, f2(hl) + ' ' + Lf.unit], [`∂${Lf.name}/∂x`, f2(gx)], [`∂${Lf.name}/∂y`, f2(gy)], [`|∇${Lf.name}| (steepest slope)`, f2(gm)], ['Angle θ between ∇ and dl', gm > 1e-9 ? f2(ang, 0) + '°' : '—'], [`Slope along dl = |∇${Lf.name}| cos θ`, f2(gm * cosT)]]);
    };
    // drag: sideways turns, up/down tilts
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab';
    ui.svg.style.userSelect = 'none'; ui.svg.style.webkitUserSelect = 'none';
    ui.svg.addEventListener('pointerdown', e => { e.preventDefault(); drag = { x: e.clientX, y: e.clientY, yaw, elev }; ui.svg.setPointerCapture(e.pointerId); ui.svg.style.cursor = 'grabbing'; });
    ui.svg.addEventListener('pointermove', e => { if (!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * 0.5; elev = Math.max(12, Math.min(80, drag.elev + (e.clientY - drag.y) * 0.3)); draw(); });
    const up = () => { drag = null; ui.svg.style.cursor = 'grab'; };
    ui.svg.addEventListener('pointerup', up); ui.svg.addEventListener('pointercancel', up);
    ui.onChange(draw); draw();
  };

  /* 1.2.3 Del as an operator: the same ∇ makes a gradient, a divergence or a curl */
  const DEL = {
    grad: { label: '∇T: gradient of T = 0.5(x² − y²) + 0.4y', note: 'Input: the scalar T (colours). Output: the vector field ∇T (arrows).',
      T: (x, y) => 0.5 * (x * x - y * y) + 0.4 * y },
    div: { label: '∇ · v: divergence of v = 0.25x² x̂ + 0.5y ŷ', note: 'Input: the vector field v (arrows). Output: the scalar ∇ · v (colours: red positive, blue negative).',
      v: (x, y) => [0.25 * x * x, 0.5 * y], out: (x) => 0.5 * x + 0.5 },
    curl: { label: '∇ × v: curl of v = 0.25x² ŷ', note: 'Input: the vector field v (arrows). Output: the z-component of ∇ × v (colours: red out of the screen, blue into it).',
      v: (x) => [0, 0.25 * x * x], out: (x) => 0.5 * x },
  };
  window.mountDelOp = function (el, preset = {}) {
    const ui = shell(el, 'Try it: one operator ∇, three jobs',
      'Del, ∇ = x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z, does nothing on its own: it is an instruction to differentiate. Choose what it acts on. The boxes show the recipe worked out at the probe. Drag on the picture to move the probe.',
      [{ type: 'select', key: 'op', label: '∇ acting as', value: preset.op || 'grad', options: Object.entries(DEL).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Probe x', min: -3.6, max: 3.6, step: 0.1, value: 1.5 },
       { key: 'py', label: 'Probe y', min: -1.8, max: 1.8, step: 0.1, value: 0.8 }]);
    layout(el, ui, 2);
    const draw = () => {
      const D = DEL[ui.p.op], { px, py } = ui.p;
      let g = '', ro;
      if (ui.p.op === 'grad') {
        const T = D.T, G = (x, y) => [dX(T, x, y), dY(T, x, y)];
        g += heat(T, -2.5, 8.5) + arrowGrid(G, C.gold, 0.5) + axes2();
        const a = dX(T, px, py), b = dY(T, px, py);
        ro = [['T at probe', f2(T(px, py))], ['∂T/∂x', f2(a)], ['∂T/∂y', f2(b)], ['∇T = (∂T/∂x) x̂ + (∂T/∂y) ŷ', `${f2(a)}x̂ ${b < 0 ? '−' : '+'} ${f2(Math.abs(b))}ŷ`], ['Result is a', 'vector']];
      } else {
        const v = D.v, out = D.out;
        g += heat((x, y) => out(x, y), -2.5, 2.5, 1, 64, 32, true) + arrowGrid(v, C.violet, 0.5) + axes2();
        const vx = x => v(x, py)[0], vy = y => v(px, y)[1], vyx = x => v(x, py)[1], vxy = y => v(px, y)[0];
        const a = (vx(px + h0) - vx(px - h0)) / (2 * h0), b = (vy(py + h0) - vy(py - h0)) / (2 * h0), c = (vyx(px + h0) - vyx(px - h0)) / (2 * h0), d = (vxy(py + h0) - vxy(py - h0)) / (2 * h0);
        ro = ui.p.op === 'div'
          ? [['∂vₓ/∂x', f2(a)], ['∂v_y/∂y', f2(b)], ['∇ · v = ∂vₓ/∂x + ∂v_y/∂y', f2(a + b)], ['Meaning', a + b > 0.02 ? 'Spreading out (source)' : a + b < -0.02 ? 'Converging (sink)' : 'No net spreading'], ['Result is a', 'scalar']]
          : [['∂v_y/∂x', f2(c)], ['∂vₓ/∂y', f2(d)], ['(∇ × v)_z = ∂v_y/∂x − ∂vₓ/∂y', f2(c - d)], ['Meaning', c - d > 0.02 ? 'Swirls anticlockwise' : c - d < -0.02 ? 'Swirls clockwise' : 'No swirl here'], ['Result is a', 'vector (along ẑ)']];
      }
      g += probe(px, py, C.ink) + `<rect x="0" y="${H - 26}" width="${W}" height="26" fill="#070b1a" fill-opacity=".75"/>` + txt(10, H - 9, D.note, '#cdd3ee', 12, 'start');
      ui.svg.innerHTML = g;
      readouts(ui.ro, ro.map(([l, v]) => [l.replace(/_(\w)/g, '<sub>$1</sub>'), v]));
    };
    dragProbe(el, ui, draw);
    ui.onChange(draw); draw();
  };

  /* particles that drift with a 2D field */
  const particles = (n) => Array.from({ length: n }, () => ({ x: -4 + 8 * Math.random(), y: -2 + 4 * Math.random(), age: Math.random() * 4 }));
  const stepParticles = (P, F, dt, spawn, maxAge = 5) => {
    for (const p of P) {
      const [vx, vy] = F(p.x, p.y);
      p.x += (isFinite(vx) ? vx : 0) * dt * 0.6; p.y += (isFinite(vy) ? vy : 0) * dt * 0.6; p.age += dt;
      if (p.x < -4.2 || p.x > 4.2 || p.y < -2.2 || p.y > 2.2 || p.age > maxAge || !isFinite(vx)) Object.assign(p, spawn());
    }
  };
  const dots = (P, c) => P.map(p => `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="2.2" fill="${c}" fill-opacity="${Math.min(1, 0.25 + p.age * 0.5).toFixed(2)}"/>`).join('');
  const boxFlux = (F, px, py, h) => {
    let flux = 0, circ = 0; const n = 24, ds = 2 * h / n;
    for (let k = 0; k < n; k++) {
      const t = -h + (k + 0.5) * ds, R = F(px + h, py + t), L = F(px - h, py + t), T = F(px + t, py + h), B = F(px + t, py - h);
      flux += (R[0] - L[0] + T[1] - B[1]) * ds; circ += (R[1] - L[1] - T[0] + B[0]) * ds;
    }
    return { div: flux / (4 * h * h), curl: circ / (4 * h * h), flux, circ };
  };

  // arrows whose length grows in proportion to the speed (so speeding up or slowing down is visible)
  const linGrid = (F, color, step = 0.5) => {
    const pts = []; let g = '';
    for (let x = -4 + step / 2; x < 4; x += step) for (let y = -2 + step / 2; y < 2; y += step) { const [fx, fy] = F(x, y), m = Math.hypot(fx, fy); if (isFinite(m)) pts.push([x, y, fx, fy, m]); }
    const ref = pts.map(p => p[4]).sort((a, b) => a - b)[Math.floor(pts.length * 0.9)] || 1;
    for (const [x, y, fx, fy, m] of pts) {
      if (m < 1e-9) continue;
      const len = step * S * 0.85 * Math.max(0.12, Math.min(1, m / ref)), ux = fx / m, uy = fy / m, cx = X(x), cy = Y(y);
      g += arrow(cx - ux * len / 2, cy + uy * len / 2, cx + ux * len / 2, cy - uy * len / 2, color, 1);
    }
    return g;
  };
  /* 1.2.4 Divergence: sawdust on a pond */
  const rs = () => { const u = 2 * Math.random() - 1, t = 2 * Math.PI * Math.random(), q = Math.sqrt(1 - u * u); return [q * Math.cos(t), q * Math.sin(t), u]; };
  const DIVF = {
    source: { label: 'Source: v = r = x x̂ + y ŷ + z ẑ (Griffiths vₐ)', F: (x, y, z) => [x, y, z], k: 0.3, sphere: true, spawn: () => [-2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random()] },
    sink: { label: 'Sink: v = −r (a drain)', F: (x, y, z) => [-x, -y, -z], k: 0.3, sphere: true, spawn: () => [-2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random()], life: true },
    uniform: { label: 'Uniform flow: v = ẑ (Griffiths v_b)', F: () => [0, 0, 1], k: 0.5, spawn: () => [-2 + 4 * Math.random(), -2 + 4 * Math.random(), -2.3 + 0.05 * Math.random()] },
    stretch: { label: 'Growing flow: v = z ẑ (Griffiths v_c)', F: (x, y, z) => [0, 0, z], k: 0.3, spawn: () => [-2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random()] },
    point: { label: 'Point source: v = r̂ / r² (shape of the gravity of a point mass)', F: (x, y, z) => { const r2 = x * x + y * y + z * z, r = Math.sqrt(r2); return r2 < 0.03 ? [NaN, NaN, NaN] : [x / (r2 * r), y / (r2 * r), z / (r2 * r)]; }, k: 0.25, sphere: true, spawn: () => rs().map(c => c * 0.3) },
  };
  window.mountDivFlow = function (el, preset = {}) {
    const ui = shell(el, preset.thm ? 'Try it: the divergence theorem, sources inside = flow out (3D)' : 'Try it: divergence as flow through a closed surface (3D)',
      'The dots are tiny particles carried by the flow; the arrows show the velocity v. The closed surface is a small box for the straight flows, and a sphere for the flows with spherical symmetry (source, sink, point source). Each part of the surface is coloured by the flow through it: red where the flow comes out, blue where it goes in, and clear where the flow runs along the surface (no flow crosses it). Only the part of v perpendicular to the surface carries flow through it: flux = v · da. Add up the flux over the whole surface and divide by the volume inside: that is the divergence. Drag the picture to turn and tilt it.',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'source', options: Object.entries(DIVF).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Box x', min: -1.4, max: 1.4, step: 0.1, value: preset.px ?? 0 },
       { key: 'py', label: 'Box y', min: -1.4, max: 1.4, step: 0.1, value: preset.py ?? 0 },
       { key: 'pz', label: 'Box z', min: -1.4, max: 1.4, step: 0.1, value: preset.pz ?? 0 },
       { key: 'h', label: 'Size (half-width or radius)', min: 0.2, max: 1.2, step: 0.05, value: 0.9 }]);
    layout(el, ui, 4);
    const VW = 600, VH = 400, SC = 56;
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '3 / 2';
    let yaw = 30, elev = 24, key = '', P = [], faces = null, info = null;
    const newParticles = D => Array.from({ length: 220 }, () => {
      const p = D === DIVF.point ? D.spawn() : [-2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random(), -2.2 + 4.4 * Math.random()];
      if (D === DIVF.point) for (let k = 0, t = Math.random() * 8; k < 40; k++) { const v = D.F(...p); if (!isFinite(v[0])) break; for (let m = 0; m < 3; m++) p[m] += v[m] * t / 40 * D.k; }
      return { p, age: 1, life: 1.5 + 3.5 * Math.random() };
    });
    const proj = () => { const ph = yaw * Math.PI / 180, e = elev * Math.PI / 180, cp = Math.cos(ph), sp = Math.sin(ph), ce = Math.cos(e), se = Math.sin(e); return (x, y, z) => { const xr = x * cp - y * sp, yr = x * sp + y * cp; return [VW / 2 + SC * xr, VH / 2 + 4 - SC * (yr * se + z * ce), yr * ce - z * se]; }; };
    const FACES = [[0, 1, 'x'], [0, -1, 'x'], [1, 1, 'y'], [1, -1, 'y'], [2, 1, 'z'], [2, -1, 'z']];
    const divAt = (F, x, y, z) => { const e = 1e-3; return (F(x + e, y, z)[0] - F(x - e, y, z)[0] + F(x, y + e, z)[1] - F(x, y - e, z)[1] + F(x, y, z + e)[2] - F(x, y, z - e)[2]) / (2 * e); };
    const volInt = (F, c, h, sph) => { const n = 14, d = 2 * h / n; let s2 = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const x = -h + (i + 0.5) * d, y = -h + (j + 0.5) * d, z = -h + (k + 0.5) * d; if (sph && x * x + y * y + z * z > h * h) continue; const dv = divAt(F, c[0] + x, c[1] + y, c[2] + z); if (isFinite(dv)) s2 += dv * d * d * d; } return sph ? s2 * (4 / 3 * Math.PI * h ** 3) / (Math.max(1, countIn(n)) * d * d * d) : s2; };
    const countIn = n => { let m = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const x = -1 + (i + 0.5) * 2 / n, y = -1 + (j + 0.5) * 2 / n, z = -1 + (k + 0.5) * 2 / n; if (x * x + y * y + z * z <= 1) m++; } return m; };
    const compute = () => {
      const D = DIVF[ui.p.f], F = D.F, c = [ui.p.px, ui.p.py, ui.p.pz], h = ui.p.h, n = 10, ds = 2 * h / n;
      if (D.sphere) {
        const NT = 14, NPh = 28, Rr = h; let tot = 0; faces = [];
        for (let i = 0; i < NT; i++) for (let j = 0; j < NPh; j++) {
          const t0 = Math.PI * i / NT, t1 = Math.PI * (i + 1) / NT, f0 = 2 * Math.PI * j / NPh, f1 = 2 * Math.PI * (j + 1) / NPh, tm = (t0 + t1) / 2, fm = (f0 + f1) / 2;
          const nrm = [Math.sin(tm) * Math.cos(fm), Math.sin(tm) * Math.sin(fm), Math.cos(tm)], v = F(c[0] + Rr * nrm[0], c[1] + Rr * nrm[1], c[2] + Rr * nrm[2]);
          const dens = v[0] * nrm[0] + v[1] * nrm[1] + v[2] * nrm[2], fl = dens * Rr * Rr * (Math.cos(t0) - Math.cos(t1)) * (f1 - f0);
          faces.push({ sph: true, t0, t1, f0, f1, fl: dens, flux: fl }); tot += fl;
        }
        const vol = 4 / 3 * Math.PI * Rr ** 3, e = 1e-3;
        const dv = [0, 1, 2].reduce((s2, k) => { const a1 = c.slice(), a2 = c.slice(); a1[k] += e; a2[k] -= e; return s2 + (F(...a1)[k] - F(...a2)[k]) / (2 * e); }, 0);
        const inside = D === DIVF.point && Math.hypot(...c) < Rr;
        const fmt = v => (Math.abs(v) < 0.005 ? '0.00' : f2(v));
        info = { tot, div: tot / vol };
        readouts(ui.ro, [['∇ · v at the centre', inside && Math.hypot(...c) < 0.2 ? 'infinite (on the point source)' : isFinite(dv) ? fmt(dv) : '—'], ['Net outflow ∮ v · da', isFinite(tot) ? fmt(tot) + (inside ? '  (= 4π)' : '') : '—'], preset.thm ? ['Sources inside ∫ (∇ · v) dτ', inside ? '4π (all at the point source)' : fmt(volInt(F, c, Rr, true))] : ['Outflow ÷ volume', isFinite(tot) ? fmt(info.div) : '—'], ['Closed surface', `sphere, radius ${f2(Rr)}, area ${f2(4 * Math.PI * Rr * Rr)}`], ['The sphere is', !isFinite(tot) ? '—' : inside ? 'around the point source: all of it comes out' : Math.abs(info.div) < 0.03 ? 'neither: in = out' : info.div > 0 ? 'a source (more out)' : 'a sink (more in)']]);
        return;
      }
      faces = FACES.map(([ax, sg]) => {
        let fl = 0; const u = (ax + 1) % 3, w = (ax + 2) % 3;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = c.slice(); q[ax] += sg * h; q[u] += -h + (i + 0.5) * ds; q[w] += -h + (j + 0.5) * ds; fl += sg * F(...q)[ax] * ds * ds; }
        return { ax, sg, u, w, fl };
      });
      const tot = faces.reduce((s2, f) => s2 + f.fl, 0), vol = 8 * h * h * h, e = 1e-3;
      const dv = [0, 1, 2].reduce((s2, k) => { const a1 = c.slice(), a2 = c.slice(); a1[k] += e; a2[k] -= e; return s2 + (F(...a1)[k] - F(...a2)[k]) / (2 * e); }, 0);
      const inside = D === DIVF.point && Math.max(...c.map(Math.abs)) < h;
      info = { tot, div: tot / vol, dv, inside, pair: [0, 1, 2].map(k => faces.filter(f => f.ax === k).reduce((s2, f) => s2 + f.fl, 0)) };
      const fmt = v => (Math.abs(v) < 0.005 ? '0.00' : f2(v));
      readouts(ui.ro, [['∇ · v at the box centre', isFinite(dv) ? fmt(dv) : '—'], ['Net outflow ∮ v · da', isFinite(tot) ? fmt(tot) : '—'], preset.thm ? ['Sources inside ∫ (∇ · v) dτ', fmt(volInt(F, c, h, false))] : ['Outflow ÷ volume', isFinite(tot) ? fmt(info.div) : '—'], ['Through x, y, z faces', info.pair.map(fmt).join(',  ')], ['The box is', !isFinite(tot) ? '—' : inside ? 'around the point source: all of it comes out' : Math.abs(info.div) < 0.03 ? 'neither: in = out' : info.div > 0 ? 'a source (more out)' : 'a sink (more in)']]);
    };
    const paint = () => {
      const D = DIVF[ui.p.f], F = D.F, Pj = proj(), c = [ui.p.px, ui.p.py, ui.p.pz], h = ui.p.h, items = [];
      // velocity arrows on a 5 x 5 x 5 grid, length proportional to speed
      const pts = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 5; k++) { const q = [-1.8 + 0.9 * i, -1.8 + 0.9 * j, -1.8 + 0.9 * k], v = F(...q), m = Math.hypot(...v); if (isFinite(m) && m > 1e-9) pts.push([q, v, m]); }
      const ref = pts.map(t => t[2]).sort((x, y) => x - y)[Math.floor(pts.length * 0.9)] || 1;
      pts.forEach(([q, v, m]) => { const L = 0.75 * Math.max(0.12, Math.min(1, m / ref)) / m, a = Pj(q[0] - v[0] * L / 2, q[1] - v[1] * L / 2, q[2] - v[2] * L / 2), b = Pj(q[0] + v[0] * L / 2, q[1] + v[1] * L / 2, q[2] + v[2] * L / 2); items.push([(a[2] + b[2]) / 2, arrow(a[0], a[1], b[0], b[1], C.violet, (0.95 - 0.12 * (a[2] + b[2]) / 2).toFixed(2), 1.6)]); });
      P.forEach(({ p, age, life }) => { const s2 = Pj(...p), op = Math.min(1, 0.2 + age * 0.6, D.life ? Math.max(0.05, (life - age) * 0.8) : 1); items.push([s2[2], `<circle cx="${s2[0].toFixed(1)}" cy="${s2[1].toFixed(1)}" r="${(2.4 - 0.25 * s2[2]).toFixed(1)}" fill="${C.gold}" fill-opacity="${op.toFixed(2)}"/>`]); });
      const mx = Math.max(1e-6, ...faces.map(f => Math.abs(f.fl)));
      faces.forEach(f => {
        if (f.sph) {
          const sp = (t, ph) => Pj(c[0] + h * Math.sin(t) * Math.cos(ph), c[1] + h * Math.sin(t) * Math.sin(ph), c[2] + h * Math.cos(t));
          const cs = [sp(f.t0, f.f0), sp(f.t1, f.f0), sp(f.t1, f.f1), sp(f.t0, f.f1)], r = isFinite(f.fl) ? f.fl / mx : 0;
          const col = Math.abs(r) < 0.04 ? 'rgba(232,236,255,.05)' : r > 0 ? `rgba(248,113,113,${(0.1 + 0.3 * Math.abs(r)).toFixed(2)})` : `rgba(56,189,248,${(0.1 + 0.3 * Math.abs(r)).toFixed(2)})`;
          items.push([cs.reduce((s2, q) => s2 + q[2], 0) / 4 + 0.001, `<polygon points="${cs.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${col}" stroke="${C.ink}" stroke-opacity=".22" stroke-width=".6" stroke-linejoin="round"/>`]);
          return;
        }
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a1, b1]) => { const q = c.slice(); q[f.ax] += f.sg * h; q[f.u] += a1 * h; q[f.w] += b1 * h; return Pj(...q); });
        const r = isFinite(f.fl) ? f.fl / mx : 0, col = Math.abs(r) < 0.04 ? 'rgba(232,236,255,.05)' : r > 0 ? `rgba(248,113,113,${(0.12 + 0.4 * Math.abs(r)).toFixed(2)})` : `rgba(56,189,248,${(0.12 + 0.4 * Math.abs(r)).toFixed(2)})`;
        items.push([corners.reduce((s2, q) => s2 + q[2], 0) / 4 + 0.001, `<polygon points="${corners.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${col}" stroke="${C.ink}" stroke-opacity=".75" stroke-width="1.3" stroke-linejoin="round"/>`]);
      });
      items.sort((x, y) => y[0] - x[0]);
      let g = '';
      // frame: the edges of the region and the axes
      const O = Pj(0, 0, 0);
      [['x', [2.4, 0, 0]], ['y', [0, 2.4, 0]], ['z', [0, 0, 2.4]]].forEach(([nm, d]) => { const e2 = Pj(...d); g += arrow(O[0], O[1], e2[0], e2[1], 'rgba(232,236,255,.35)', 1, 1.2) + txt(e2[0] + (e2[0] > O[0] ? 8 : -8), e2[1] + 4, nm, '#9aa4c7', 12); });
      g += items.map(t => t[1]).join('');
      const LG = [['rgba(248,113,113,.6)', 'Surface: flow comes out'], ['rgba(56,189,248,.6)', 'Surface: flow goes in'], ['rgba(232,236,255,.12)', 'Surface: flow runs along it (none crosses)']];
      g += `<rect x="8" y="8" width="246" height="${LG.length * 19 + 28}" rx="8" fill="rgba(7,11,26,.72)" stroke="rgba(232,236,255,.15)"/>`;
      LG.forEach(([col, t2], i) => { const yy = 24 + i * 19; g += `<rect x="16" y="${yy - 7}" width="22" height="13" rx="2" fill="${col}" stroke="${C.ink}" stroke-opacity=".6"/>` + txt(46, yy + 4, t2, '#e2e8f0', 11.5, 'start'); });
      { const yy = 24 + LG.length * 19; g += arrow(16, yy, 40, yy, C.violet, 1, 1.6) + txt(46, yy + 4, 'Velocity v (longer = faster)', '#e2e8f0', 11.5, 'start'); }
      g += txt(VW - 12, 20, 'Drag to turn and tilt', '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = g;
    };
    const draw = () => { if (key !== ui.p.f) { const was = key && DIVF[key].sphere, now = !!DIVF[ui.p.f].sphere; if (key && was !== now) { const d = now ? [0, 0, 0, 0.9] : [0.9, 0.6, 0.7, 0.55]; ['px', 'py', 'pz', 'h'].forEach((k2, i) => setSlider(el, ui, k2, d[i])); } key = ui.p.f; P = newParticles(DIVF[key]); } compute(); paint(); };
    let drag = null;
    ui.svg.style.touchAction = 'pan-y'; ui.svg.style.cursor = 'grab'; ui.svg.style.userSelect = 'none'; ui.svg.style.webkitUserSelect = 'none';
    ui.svg.addEventListener('pointerdown', e => { e.preventDefault(); drag = { x: e.clientX, y: e.clientY, yaw, elev }; ui.svg.setPointerCapture(e.pointerId); ui.svg.style.cursor = 'grabbing'; });
    ui.svg.addEventListener('pointermove', e => { if (!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * 0.5; elev = Math.max(-10, Math.min(80, drag.elev + (e.clientY - drag.y) * 0.3)); paint(); });
    const up = () => { drag = null; ui.svg.style.cursor = 'grab'; };
    ui.svg.addEventListener('pointerup', up); ui.svg.addEventListener('pointercancel', up);
    ui.onChange(draw); draw();
    if (!still) loop(el, dt => {
      const D = DIVF[ui.p.f], F = D.F;
      for (const q of P) {
        const v = F(...q.p); q.age += dt;
        if (isFinite(v[0])) for (let k = 0; k < 3; k++) q.p[k] += v[k] * dt * D.k;
        if (!isFinite(v[0]) || q.p.some(c => Math.abs(c) > 2.4) || (D.life && q.age > q.life)) { q.p = D.spawn(); q.age = 0; q.life = 1.5 + 3.5 * Math.random(); }
      }
      paint();
    });
  };

  /* 1.2.5 Curl: a paddle wheel in the flow */
  const CURLF = {
    rot: { label: 'Turntable: v = −y x̂ + x ŷ (Griffiths vₐ)', F: (x, y) => [-0.5 * y, 0.5 * x] },
    shear: { label: 'Shear: v = x ŷ (Griffiths v_b)', F: (x) => [0, 0.4 * x] },
    river: { label: 'River: fast in the middle, slow at the banks', F: (x, y) => [1.2 * (1 - (y / 2) ** 2), 0] },
    radial: { label: 'Spreading out: v = x x̂ + y ŷ (no curl)', F: (x, y) => [0.5 * x, 0.5 * y] },
    vortex: { label: 'Bathtub vortex: v = (−y x̂ + x ŷ) / r²', F: (x, y) => { const r2 = x * x + y * y; return r2 < 0.04 ? [NaN, NaN] : [-0.7 * y / r2, 0.7 * x / r2]; } },
  };
  window.mountCurlWheel = function (el, preset = {}) {
    const ui = shell(el, 'Try it: curl as a paddle wheel',
      'The gold paddle wheel floats in the flow. If the water on one side moves faster than on the other, the wheel turns: that is curl. It spins at ω = ½ (∇ × v)_z, anticlockwise when the curl points out of the screen. Drag on the picture to move the wheel.',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'rot', options: Object.entries(CURLF).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Wheel x', min: -3.5, max: 3.5, step: 0.1, value: preset.px ?? 1.6 },
       { key: 'py', label: 'Wheel y', min: -1.6, max: 1.6, step: 0.1, value: preset.py ?? 0.5 }]);
    layout(el, ui, 2);
    let P = particles(140), base = '', key = '', ang = 0, w = 0;
    const spawnAny = () => ({ x: -4 + 8 * Math.random(), y: -2 + 4 * Math.random(), age: 0 });
    const draw = () => {
      const F = CURLF[ui.p.f].F, { px, py } = ui.p;
      if (key !== ui.p.f) { P = particles(140); key = ui.p.f; }
      const cz = dX((x, y) => F(x, y)[1], px, py) - dY((x, y) => F(x, y)[0], px, py), dv = dX((x, y) => F(x, y)[0], px, py) + dY((x, y) => F(x, y)[1], px, py);
      w = isFinite(cz) ? cz / 2 : 0;
      base = arrowGrid(F, 'rgba(167,139,250,.8)', 0.5) + axes2();
      readouts(ui.ro, [['(∇ × v)_z at the wheel'.replace('_z', '<sub>z</sub>'), isFinite(cz) ? f2(cz) : '—'], ['Wheel spin ω = ½ curl', isFinite(cz) ? f2(w) + ' rad/s' : '—'], ['Wheel turns', !isFinite(cz) ? 'on the vortex core' : Math.abs(cz) < 0.02 ? 'not at all' : cz > 0 ? 'anticlockwise' : 'clockwise'], ['∇ · v (for comparison)', isFinite(dv) ? f2(dv) : '—']]);
      paint();
    };
    const paint = () => {
      const cx = X(ui.p.px), cy = Y(ui.p.py), r = 0.32 * S;
      let wheel = `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(-ang * 180 / Math.PI).toFixed(1)})"><circle r="${(r * 0.35).toFixed(1)}" fill="none" stroke="${C.gold}" stroke-width="2"/>`;
      for (let k = 0; k < 4; k++) wheel += `<line x1="0" y1="0" x2="${(r * Math.cos(k * Math.PI / 2)).toFixed(1)}" y2="${(r * Math.sin(k * Math.PI / 2)).toFixed(1)}" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`;
      ui.svg.innerHTML = base + dots(P, 'rgba(232,236,255,.8)') + wheel + `<circle r="4" fill="${C.gold}"/></g>`;
    };
    dragProbe(el, ui, draw);
    ui.onChange(draw); draw();
    loop(el, dt => { ang += w * dt; if (!still) stepParticles(P, CURLF[ui.p.f].F, dt, spawnAny); paint(); });
  };

  /* 1.2.6 Product rule: d(fg) = f dg + g df, seen as the growth of a rectangle */
  const PROD = {
    rect: { label: 'Area of a growing rectangle: A = f g', f: t => 1.2 + 0.35 * t, g: t => 0.8 + 0.05 * t * t, df: () => 0.35, dg: t => 0.1 * t, fn: 'f', gn: 'g', pn: 'A = fg', fu: 'm', gu: 'm', pu: 'm²', tn: 't' },
    rocket: { label: 'Rocket: momentum p = m v, mass falls, speed rises', f: t => 4 - 0.3 * t, g: t => 0.6 + 0.35 * t, df: () => -0.3, dg: () => 0.35, fn: 'm', gn: 'v', pn: 'p = mv', fu: 'kg', gu: 'm/s', pu: 'kg m/s', tn: 't' },
    power: { label: 'Power of a force: P = F v, both rising', f: t => 1 + 0.25 * t, g: t => 0.5 + 0.125 * t, df: () => 0.25, dg: () => 0.125, fn: 'F', gn: 'v', pn: 'P = Fv', fu: 'N', gu: 'm/s', pu: 'W', tn: 't' },
  };
  window.mountProdRule = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the product rule as a growing rectangle',
      'The rectangle has sides f and g, so its area is fg. When time moves on by dt, the area gains a strip f dg along the top and a strip g df along the side (red if it shrinks). The tiny corner df dg vanishes as dt → 0, so d(fg) = f dg + g df.',
      [{ type: 'select', key: 'k', label: 'Example', value: preset.k || 'rect', options: Object.entries(PROD).map(([k, v]) => [k, v.label]) },
       { key: 't', label: 'Time t', min: 0, max: 6, step: 0.1, value: 2 },
       { key: 'dt', label: 'Step dt', min: 0.05, max: 2, step: 0.05, value: 1 }]);
    layout(el, ui, 2);
    const draw = () => {
      const E = PROD[ui.p.k], { t, dt } = ui.p, f = E.f(t), g = E.g(t), f1 = E.f(t + dt), g1 = E.g(t + dt), df = f1 - f, dg = g1 - g;
      const maxF = Math.max(...[0, 3, 6, 8].map(E.f)), maxG = Math.max(...[0, 3, 6, 8].map(E.g)), sc = Math.min((W - 200) / maxF, (H - 60) / maxG);
      const x0 = 96, y0 = H - 28, rx = v => x0 + v * sc, ry = v => y0 - v * sc;
      const rect = (a, b, c, d, fill, op, stroke = 'none') => `<rect x="${Math.min(rx(a), rx(c)).toFixed(1)}" y="${Math.min(ry(b), ry(d)).toFixed(1)}" width="${Math.abs(rx(c) - rx(a)).toFixed(1)}" height="${Math.abs(ry(d) - ry(b)).toFixed(1)}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.5"/>`;
      let s = rect(0, 0, f, g, C.sky, 0.28, C.sky);
      s += rect(0, g, f, g1, dg >= 0 ? C.violet : C.pos, 0.55) + rect(f, 0, f1, g, df >= 0 ? C.good : C.pos, 0.55) + rect(f, g, f1, g1, C.gold, 0.9);
      s += ln(x0, y0, x0 + maxF * sc + 20, y0, 'rgba(232,236,255,.35)', 1.2) + ln(x0, y0, x0, y0 - maxG * sc - 10, 'rgba(232,236,255,.35)', 1.2);
      s += txt(rx(f / 2), y0 + 18, `${E.fn} = ${f2(f)} ${E.fu}`, C.ink, 13) + txt(x0 - 8, ry(g / 2), `${E.gn} = ${f2(g)}`, C.ink, 13, 'end');
      s += txt(rx(f / 2), ry(g / 2) + 5, `${E.pn} = ${f2(f * g)}`, C.ink, 15);
      s += txt(rx(f / 2), ry(Math.max(g, g1)) - 6, `${E.fn} d${E.gn}`, dg >= 0 ? C.violet : C.pos, 13) + txt(rx(Math.max(f, f1)) + 6, ry(g / 2), `${E.gn} d${E.fn}`, df >= 0 ? C.good : C.pos, 13, 'start');
      ui.svg.innerHTML = s;
      readouts(ui.ro, [[`${E.fn} d${E.gn}`, f2(f * dg)], [`${E.gn} d${E.fn}`, f2(g * df)], [`${E.fn} d${E.gn} + ${E.gn} d${E.fn}`, f2(f * dg + g * df)], [`True change d(${E.fn}${E.gn})`, f2(f1 * g1 - f * g)], [`Corner d${E.fn} d${E.gn}`, f2(df * dg)]]);
    };
    ui.onChange(draw); draw();
  };

  /* 1.2.7 Laplacian: how a point compares with the average around it */
  const LAPF = {
    bump: { label: 'Bump in a rubber sheet: u = 3 e^(−r²)', f: (x, y) => 3 * Math.exp(-(x * x + y * y)), lo: 0, hi: 3 },
    bowl: { label: 'Bowl: u = 0.3(x² + y²)', f: (x, y) => 0.3 * (x * x + y * y), lo: 0, hi: 6 },
    p126a: { label: 'Problem 1.26(a): T = x² + 2xy + 3z + 4 (z = 0)', f: (x, y) => x * x + 2 * x * y + 4, lo: -8, hi: 34 },
    p126b: { label: 'Problem 1.26(b): T = sin x sin y sin z (z = π/2)', f: (x, y) => Math.sin(x) * Math.sin(y), lo: -1, hi: 1 },
    harm: { label: 'Unloaded rubber sheet: u = x² − y² (∇²u = 0)', f: (x, y) => x * x - y * y, lo: -4, hi: 16 },
  };
  window.mountLaplacian = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Laplacian compares a point with its neighbours',
      'The circle samples the height u all around the probe. If the average on the circle is higher than the centre (a dip), ∇²u > 0: on a stretched rubber sheet the tension pulls this point up. If it is lower (a bump), ∇²u < 0 and the tension pulls it down. For small circles, average − centre ≈ (ρ²/4) ∇²u. Drag on the map to move the probe.',
      [{ type: 'select', key: 'f', label: 'Function', value: preset.f || 'bump', options: Object.entries(LAPF).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Probe x', min: -3.4, max: 3.4, step: 0.1, value: preset.px ?? 0.4 },
       { key: 'py', label: 'Probe y', min: -1.5, max: 1.5, step: 0.1, value: preset.py ?? 0.2 },
       { key: 'rho', label: 'Circle radius ρ', min: 0.1, max: 0.6, step: 0.05, value: 0.4 }]);
    layout(el, ui, 3);
    let bg = '', key = '';
    const draw = () => {
      const L = LAPF[ui.p.f], f = L.f, { px, py, rho } = ui.p;
      if (key !== ui.p.f) { bg = heat(f, L.lo, L.hi); key = ui.p.f; }
      let avg = 0; const n = 64; for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n; avg += f(px + rho * Math.cos(a), py + rho * Math.sin(a)); } avg /= n;
      const c = f(px, py), ex = lap(f, px, py), est = 4 * (avg - c) / (rho * rho);
      let g = bg + axes2() + `<circle cx="${X(px).toFixed(1)}" cy="${Y(py).toFixed(1)}" r="${(rho * S).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="2" ${DASH}/>`;
      for (let k = 0; k < 12; k++) { const a = 2 * Math.PI * k / 12; g += `<circle cx="${X(px + rho * Math.cos(a)).toFixed(1)}" cy="${Y(py + rho * Math.sin(a)).toFixed(1)}" r="2.5" fill="${C.ink}"/>`; }
      g += probe(px, py, Math.abs(ex) < 0.05 ? C.ink : ex > 0 ? C.pos : C.sky);
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['u at the centre', f2(c)], ['Average on the circle', f2(avg)], ['∇²u ≈ 4(average − centre)/ρ²', f2(est)], ['∇²u (exact)', f2(ex)], ['A stretched sheet here is', Math.abs(ex) < 0.05 ? 'in balance: equals its neighbours' : ex > 0 ? 'pulled up (neighbours higher)' : 'pulled down (neighbours lower)']]);
    };
    dragProbe(el, ui, draw);
    ui.onChange(draw); draw();
  };

  window.Sims9Kit = { txt, ln, DASH, layout, setSlider, dX, dY, heat, axes2, ramp, mix, still };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { deriv: window.mountDeriv, gradhill: window.mountGradHill, delop: window.mountDelOp, divflow: window.mountDivFlow, curlwheel: window.mountCurlWheel, prodrule: window.mountProdRule, laplacian: window.mountLaplacian });
}
