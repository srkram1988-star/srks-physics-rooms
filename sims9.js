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
    heater: { label: 'Temperature near a heater', f: (x, y) => 20 + 30 / Math.sqrt(x * x + y * y + 0.4), lo: 25, hi: 65, name: 'T', unit: '°C' },
  };
  window.mountGradHill = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the gradient points uphill',
      'Colours and contour lines show the landscape (bright = high). The gold arrow is ∇h at the probe: it points straight uphill, at right angles to the contour line, and its length is the steepest slope. The white arrow is a step dl in the direction you choose: the change is dh = ∇h · dl = |∇h| |dl| cos θ. Drag on the map to move the probe.',
      [{ type: 'select', key: 'ls', label: 'Landscape', value: preset.ls || 'hill', options: Object.entries(LAND).map(([k, v]) => [k, v.label]) },
       { type: 'select', key: 'show', label: 'Arrow', value: 'grad', options: [['grad', '∇h: steepest uphill'], ['force', 'Force −∇U: where a ball rolls']] },
       { key: 'px', label: 'Probe x', min: -3.6, max: 3.6, step: 0.1, value: preset.px ?? -1.6 },
       { key: 'py', label: 'Probe y', min: -1.8, max: 1.8, step: 0.1, value: preset.py ?? -0.9 },
       { key: 'th', label: 'Direction of step dl (°)', min: 0, max: 360, step: 5, value: preset.th ?? 60 }]);
    layout(el, ui, 3, 2);
    let bg = '', bgKey = '';
    const draw = () => {
      const Lf = LAND[ui.p.ls], f = Lf.f, { px, py, th } = ui.p;
      if (bgKey !== ui.p.ls) {
        const lv = Array.from({ length: 11 }, (_, i) => Lf.lo + (Lf.hi - Lf.lo) * (i + 0.5) / 11), cs = contours(f, lv);
        bg = heat(f, Lf.lo, Lf.hi) + Object.values(cs).map(d => `<path d="${d}" stroke="rgba(232,236,255,.35)" stroke-width="1" fill="none"/>`).join('');
        bgKey = ui.p.ls;
      }
      const gx = dX(f, px, py), gy = dY(f, px, py), gm = Math.hypot(gx, gy), t = th * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t);
      const dir = ui.p.show === 'force' ? -1 : 1, sc = Math.min(1.6, 1.1 / Math.max(gm, 0.25)) * S;
      let g = bg + axes2();
      const cx = X(px), cy = Y(py);
      if (gm > 1e-6) g += arrow(cx, cy, cx + dir * gx * sc, cy - dir * gy * sc, ui.p.show === 'force' ? C.pos : C.gold, 1, 3.4) + txt(cx + dir * gx * sc + 8, cy - dir * gy * sc - 6, ui.p.show === 'force' ? 'F = −∇U' : '∇' + Lf.name, ui.p.show === 'force' ? C.pos : C.gold, 14, 'start');
      g += arrow(cx, cy, cx + ux * 0.9 * S, cy - uy * 0.9 * S, C.ink, 1, 2.2) + txt(cx + ux * 0.9 * S + 6, cy - uy * 0.9 * S + 14, 'dl', C.ink, 13, 'start');
      g += probe(px, py, C.ink);
      const cosT = gm > 1e-9 ? (gx * ux + gy * uy) / gm : 0, ang = Math.acos(Math.max(-1, Math.min(1, cosT))) * 180 / Math.PI;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [[`∂${Lf.name}/∂x`, f2(gx)], [`∂${Lf.name}/∂y`, f2(gy)], [`|∇${Lf.name}| (steepest slope)`, f2(gm)], ['Angle θ between ∇ and dl', gm > 1e-9 ? f2(ang, 0) + '°' : '—'], [`Slope along dl = |∇${Lf.name}| cos θ`, f2(gm * cosT)]]);
    };
    dragProbe(el, ui, draw);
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
  const stepParticles = (P, F, dt, spawn) => {
    for (const p of P) {
      const [vx, vy] = F(p.x, p.y);
      p.x += (isFinite(vx) ? vx : 0) * dt * 0.6; p.y += (isFinite(vy) ? vy : 0) * dt * 0.6; p.age += dt;
      if (p.x < -4.2 || p.x > 4.2 || p.y < -2.2 || p.y > 2.2 || p.age > 5 || !isFinite(vx)) Object.assign(p, spawn());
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

  /* 1.2.4 Divergence: sawdust on a pond */
  const DIVF = {
    source: { label: 'Tap / source: v = x x̂ + y ŷ (Griffiths vₐ = r)', F: (x, y) => [0.5 * x, 0.5 * y], spawn: () => { const a = Math.random() * 2 * Math.PI, r = 0.15 + 1.6 * Math.random(); return { x: r * Math.cos(a), y: r * Math.sin(a), age: 0 }; } },
    sink: { label: 'Drain / sink: v = −(x x̂ + y ŷ)', F: (x, y) => [-0.5 * x, -0.5 * y], spawn: () => { const a = Math.random() * 2 * Math.PI; return { x: 4 * Math.cos(a), y: 2 * Math.sin(a), age: 0 }; } },
    uniform: { label: 'Steady current: v = x̂ (Griffiths v_b)', F: () => [1, 0], spawn: () => ({ x: -4.1, y: -2 + 4 * Math.random(), age: 0 }) },
    stretch: { label: 'Speeding up: v = x x̂ for x > 0 (Griffiths v_c)', F: (x) => [Math.max(0.15, 0.5 * x + 0.3), 0], spawn: () => ({ x: -4 + 1.5 * Math.random(), y: -2 + 4 * Math.random(), age: 0 }) },
    point: { label: 'Point source in 2D: v = r̂ / r', F: (x, y) => { const r2 = x * x + y * y; return r2 < 0.02 ? [NaN, NaN] : [0.6 * x / r2, 0.6 * y / r2]; }, spawn: () => { const a = Math.random() * 2 * Math.PI; return { x: 0.2 * Math.cos(a), y: 0.2 * Math.sin(a), age: 0 }; } },
  };
  window.mountDivFlow = function (el, preset = {}) {
    const ui = shell(el, 'Try it: divergence as spreading out',
      'The dots are sawdust floating on moving water; the arrows show the velocity v. The box at the probe counts what flows out minus what flows in, per unit area: that is the divergence. Red box: more leaves than enters (a source). Blue box: more enters than leaves (a sink). Drag on the picture to move the box.',
      [{ type: 'select', key: 'f', label: 'Flow', value: preset.f || 'source', options: Object.entries(DIVF).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Box x', min: -3.5, max: 3.5, step: 0.1, value: preset.px ?? 1.5 },
       { key: 'py', label: 'Box y', min: -1.6, max: 1.6, step: 0.1, value: preset.py ?? 0.6 },
       { key: 'h', label: 'Box size', min: 0.15, max: 0.6, step: 0.05, value: 0.35 }]);
    layout(el, ui, 3);
    let P = particles(160), base = '', key = '';
    const draw = () => {
      const D = DIVF[ui.p.f], F = D.F, { px, py, h } = ui.p, m = boxFlux(F, px, py, h);
      if (key !== ui.p.f) { P = particles(160); key = ui.p.f; }
      const tint = !isFinite(m.div) ? 'rgba(232,236,255,.06)' : Math.abs(m.div) < 0.03 ? 'rgba(232,236,255,.08)' : m.div > 0 ? 'rgba(248,113,113,.28)' : 'rgba(56,189,248,.28)';
      base = arrowGrid(F, 'rgba(167,139,250,.8)', 0.5) + axes2() + `<rect x="${(X(px) - h * S).toFixed(1)}" y="${(Y(py) - h * S).toFixed(1)}" width="${(2 * h * S).toFixed(1)}" height="${(2 * h * S).toFixed(1)}" fill="${tint}" stroke="${C.ink}" stroke-width="1.5" rx="3"/>`;
      const exact = dX((x, y) => F(x, y)[0], px, py) + dY((x, y) => F(x, y)[1], px, py);
      readouts(ui.ro, [['∇ · v at the box', isFinite(exact) ? f2(exact) : 'infinite (on the source)'], ['Net outflow ∮ v · da', isFinite(m.flux) ? f2(m.flux) : '—'], ['Outflow ÷ area', isFinite(m.div) ? f2(m.div) : '—'], ['The box is', !isFinite(m.div) ? 'on the point source' : Math.abs(m.div) < 0.03 ? 'neither: in = out' : m.div > 0 ? 'a source' : 'a sink']]);
      paint();
    };
    const paint = () => { ui.svg.innerHTML = base + dots(P, C.gold); };
    dragProbe(el, ui, draw);
    ui.onChange(draw); draw();
    if (!still) loop(el, dt => { stepParticles(P, DIVF[ui.p.f].F, dt, DIVF[ui.p.f].spawn); paint(); });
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
    power: { label: 'Power on a resistor: P = V I, both rising', f: t => 1 + 0.25 * t, g: t => 0.5 + 0.125 * t, df: () => 0.25, dg: () => 0.125, fn: 'V', gn: 'I', pn: 'P = VI', fu: 'V', gu: 'A', pu: 'W', tn: 't' },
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
    bump: { label: 'Hot spot: T = 3 e^(−r²)', f: (x, y) => 3 * Math.exp(-(x * x + y * y)), lo: 0, hi: 3 },
    bowl: { label: 'Cold spot: T = 0.3(x² + y²)', f: (x, y) => 0.3 * (x * x + y * y), lo: 0, hi: 6 },
    p126a: { label: 'Problem 1.26(a): T = x² + 2xy + 3z + 4 (z = 0)', f: (x, y) => x * x + 2 * x * y + 4, lo: -8, hi: 34 },
    p126b: { label: 'Problem 1.26(b): T = sin x sin y sin z (z = π/2)', f: (x, y) => Math.sin(x) * Math.sin(y), lo: -1, hi: 1 },
    harm: { label: 'No charge, no source: V = x² − y² (∇²V = 0)', f: (x, y) => x * x - y * y, lo: -4, hi: 16 },
  };
  window.mountLaplacian = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Laplacian compares a point with its neighbours',
      'The circle samples T all around the probe. If the average on the circle is higher than the centre, ∇²T > 0 and heat flows in: the point warms up. If it is lower, ∇²T < 0 and the point cools. For small circles, average − centre ≈ (ρ²/4) ∇²T. Drag on the map to move the probe.',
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
      readouts(ui.ro, [['T at the centre', f2(c)], ['Average on the circle', f2(avg)], ['∇²T ≈ 4(average − centre)/ρ²', f2(est)], ['∇²T (exact)', f2(ex)], ['Heat flow says', Math.abs(ex) < 0.05 ? 'no change: equals its neighbours' : ex > 0 ? 'warms up (neighbours hotter)' : 'cools down (neighbours colder)']]);
    };
    dragProbe(el, ui, draw);
    ui.onChange(draw); draw();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { deriv: window.mountDeriv, gradhill: window.mountGradHill, delop: window.mountDelOp, divflow: window.mountDivFlow, curlwheel: window.mountCurlWheel, prodrule: window.mountProdRule, laplacian: window.mountLaplacian });
}
