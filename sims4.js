// Electrodynamics I simulators: vector fields, Gauss's law, potential, Lorentz force, fields of currents.
{
  const C = { sky: '#38bdf8', violet: '#a78bfa', ink: '#e8ecff', dim: 'rgba(232,236,255,.22)', pos: '#f87171', neg: '#38bdf8', gold: '#fde68a', good: '#34d399' };
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 600, H = 300, S = 75;             // world: x in [-4,4], y in [-2,2]; 75 px per unit
  const X = x => W / 2 + x * S, Y = y => H / 2 - y * S;
  const f2 = (v, d = 2) => (Object.is(Math.round(v * 10 ** d), -0) ? 0 : v).toFixed(d);

  function shell(el, title, note, controls) {
    el.innerHTML = `<h3>${title}</h3><svg class="graph" viewBox="0 0 ${W} ${H}" style="height:auto;aspect-ratio:2/1"></svg>
      <div class="meta">${note}</div><div class="readouts"></div>
      <div class="controls">${controls.map(c => c.type === 'select'
        ? `<label>${c.label}<br><select data-k="${c.key}" style="margin-top:6px;max-width:100%">${c.options.map(([v, l]) => `<option value="${v}" ${v == c.value ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`
        : c.type === 'button' ? `<div class="row"><button type="button" class="btn ghost" data-b="${c.key}">${c.label}</button></div>`
        : `<label>${c.label} <b data-v="${c.key}"></b><input type="range" data-k="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"></label>`).join('')}</div>`;
    const p = {};
    controls.forEach(c => { if (c.key && c.type !== 'button') p[c.key] = c.type === 'select' ? c.value : +c.value; });
    const svg = el.querySelector('svg'), ro = el.querySelector('.readouts');
    const label = () => el.querySelectorAll('[data-v]').forEach(b => { b.textContent = '= ' + p[b.dataset.v]; });
    label();
    return { p, svg, ro, el,
      onChange(fn) { el.querySelectorAll('[data-k]').forEach(inp => inp.addEventListener('input', () => { p[inp.dataset.k] = inp.tagName === 'SELECT' ? inp.value : +inp.value; label(); fn(inp.dataset.k); })); },
      onButton(k, fn) { const b = el.querySelector(`[data-b="${k}"]`); if (b) b.addEventListener('click', fn); } };
  }
  const readouts = (ro, items) => { ro.innerHTML = items.map(([l, v]) => `<div>${l}<b>${v}</b></div>`).join(''); };
  function loop(el, step) {
    let last = null;
    const f = now => { if (!el.isConnected) return; const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05); last = now; step(dt); if (!still) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function arrow(x1, y1, x2, y2, color, op = 1, w = 1.6) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(7, Math.hypot(x2 - x1, y2 - y1) * 0.45);
    return `<g stroke="${color}" stroke-opacity="${op}" stroke-width="${w}" fill="none" stroke-linecap="round"><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/><path d="M${(x2 - h * Math.cos(a - 0.45)).toFixed(1)} ${(y2 - h * Math.sin(a - 0.45)).toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${(x2 - h * Math.cos(a + 0.45)).toFixed(1)} ${(y2 - h * Math.sin(a + 0.45)).toFixed(1)}"/></g>`;
  }
  // Arrow grid of a world-space field F(x,y) -> [fx, fy]
  function arrowGrid(F, color, step = 0.5, skip) {
    let g = '';
    const pts = [];
    for (let x = -4 + step / 2; x < 4; x += step) for (let y = -2 + step / 2; y < 2; y += step) {
      if (skip && skip(x, y)) continue;
      const [fx, fy] = F(x, y), m = Math.hypot(fx, fy);
      if (isFinite(m)) pts.push([x, y, fx, fy, m]);
    }
    const sorted = pts.map(p => p[4]).sort((a, b) => a - b), ref = sorted[Math.floor(sorted.length * 0.85)] || 1;
    for (const [x, y, fx, fy, m] of pts) {
      if (m < 1e-9) { g += `<circle cx="${X(x)}" cy="${Y(y)}" r="1.5" fill="${color}" fill-opacity=".5"/>`; continue; }
      const len = step * S * 0.42 * Math.min(1, Math.sqrt(m / ref) + 0.25), ux = fx / m, uy = fy / m;
      const cx = X(x), cy = Y(y);
      g += arrow(cx - ux * len / 2, cy + uy * len / 2, cx + ux * len / 2, cy - uy * len / 2, color, Math.min(1, 0.35 + 0.65 * m / ref));
    }
    return g;
  }
  // Contour lines of a scalar field f(x,y) by marching squares, returned as SVG path data.
  function contours(f, levels, nx = 120, ny = 60) {
    const dx = 8 / nx, dy = 4 / ny, v = [];
    for (let j = 0; j <= ny; j++) { v[j] = []; for (let i = 0; i <= nx; i++) v[j][i] = f(-4 + i * dx, -2 + j * dy); }
    const out = {};
    for (const L of levels) {
      let d = '';
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const a = v[j][i], b = v[j][i + 1], c = v[j + 1][i + 1], e = v[j + 1][i];
        if (![a, b, c, e].every(isFinite)) continue;
        const x0 = -4 + i * dx, y0 = -2 + j * dy, P = [];
        const cut = (p, q, x1, y1, x2, y2) => { if ((p - L) * (q - L) < 0) { const t = (L - p) / (q - p); P.push([x1 + t * (x2 - x1), y1 + t * (y2 - y1)]); } };
        cut(a, b, x0, y0, x0 + dx, y0); cut(b, c, x0 + dx, y0, x0 + dx, y0 + dy); cut(c, e, x0 + dx, y0 + dy, x0, y0 + dy); cut(e, a, x0, y0 + dy, x0, y0);
        for (let k = 0; k + 1 < P.length; k += 2) d += `M${X(P[k][0]).toFixed(1)} ${Y(P[k][1]).toFixed(1)}L${X(P[k + 1][0]).toFixed(1)} ${Y(P[k + 1][1]).toFixed(1)}`;
      }
      out[L] = d;
    }
    return out;
  }
  const charge = (x, y, q, r = 11) => `<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${q > 0 ? C.pos : q < 0 ? C.neg : 'none'}" stroke="${q ? 'none' : C.dim}"/>${q ? `<text x="${X(x)}" y="${Y(y) + 5}" text-anchor="middle" fill="#070b1a" font-size="15" font-weight="700">${q > 0 ? '+' : '−'}</text>` : ''}`;

  window.SimKit = { C, still, W, H, S, X, Y, f2, shell, readouts, loop, arrow, arrowGrid, contours, charge };

  /* 1. Divergence and curl of a vector field, with a probe box and paddle wheel */
  const FIELDS = {
    radial: { label: 'Spreading out: F = x x̂ + y ŷ', F: (x, y) => [x, y] },
    swirl: { label: 'Swirling: F = −y x̂ + x ŷ', F: (x, y) => [-y, x] },
    both: { label: 'Spiral: F = (x − y) x̂ + (x + y) ŷ', F: (x, y) => [x - y, x + y] },
    shear: { label: 'Shear flow: F = y x̂', F: (x, y) => [y, 0] },
    saddle: { label: 'Saddle: F = x x̂ − y ŷ', F: (x, y) => [x, -y] },
    line: { label: 'Line charge: F = ŝ / s', F: (x, y) => { const r2 = x * x + y * y; return r2 < 1e-6 ? [NaN, NaN] : [x / r2, y / r2]; } },
    uniform: { label: 'Uniform: F = x̂ + 0.5 ŷ', F: () => [1, 0.5] },
  };
  window.mountVecField = function (el, preset = {}) {
    const ui = shell(el, 'Try it: divergence and curl', 'Move the probe. Net flow out of the small box measures the divergence; the paddle wheel spins with the curl (anticlockwise is positive ẑ).',
      [{ type: 'select', key: 'f', label: 'Vector field', value: preset.f || 'radial', options: Object.entries(FIELDS).map(([k, v]) => [k, v.label]) },
       { key: 'px', label: 'Probe x', min: -3, max: 3, step: 0.1, value: preset.px ?? 1.2 },
       { key: 'py', label: 'Probe y', min: -1.5, max: 1.5, step: 0.1, value: preset.py ?? 0.6 }]);
    let ang = 0, curl = 0, base = '';
    const measure = () => {
      const F = FIELDS[ui.p.f].F, h = 0.3, n = 24, { px, py } = ui.p;
      let flux = 0, circ = 0; const ds = 2 * h / n;
      for (let k = 0; k < n; k++) {
        const t = -h + (k + 0.5) * ds;
        const R = F(px + h, py + t), L = F(px - h, py + t), T = F(px + t, py + h), B = F(px + t, py - h);
        flux += (R[0] - L[0] + T[1] - B[1]) * ds;
        circ += (R[1] - L[1] - T[0] + B[0]) * ds;
      }
      const A = 4 * h * h; return { div: flux / A, curl: circ / A, flux, circ };
    };
    const draw = () => {
      const F = FIELDS[ui.p.f].F, m = measure(); curl = isFinite(m.curl) ? m.curl : 0;
      const h = 0.3 * S, cx = X(ui.p.px), cy = Y(ui.p.py);
      const tint = !isFinite(m.div) || Math.abs(m.div) < 0.05 ? 'rgba(232,236,255,.06)' : m.div > 0 ? 'rgba(248,113,113,.22)' : 'rgba(56,189,248,.22)';
      base = arrowGrid(F, C.violet) + (ui.p.f === 'line' ? charge(0, 0, 1, 7) : '') +
        `<rect x="${cx - h}" y="${cy - h}" width="${2 * h}" height="${2 * h}" fill="${tint}" stroke="${C.ink}" stroke-width="1.5" rx="3"/>`;
      readouts(ui.ro, [['∇ · F at probe', isFinite(m.div) ? f2(m.div) : '—'], ['(∇ × F)·ẑ at probe', isFinite(m.curl) ? f2(m.curl) : '—'],
        ['Box', !isFinite(m.div) ? 'On the source' : Math.abs(m.div) < 0.05 ? 'In = out' : m.div > 0 ? 'Net outflow (source)' : 'Net inflow (sink)'],
        ['Wheel', Math.abs(curl) < 0.05 ? 'Does not turn' : curl > 0 ? 'Turns anticlockwise' : 'Turns clockwise']]);
      paint();
    };
    const paint = () => {
      const cx = X(ui.p.px), cy = Y(ui.p.py), r = 0.22 * S;
      let w = `<g transform="translate(${cx} ${cy}) rotate(${(-ang * 180 / Math.PI).toFixed(1)})"><circle r="4" fill="${C.gold}"/>`;
      for (let k = 0; k < 4; k++) w += `<line x1="0" y1="0" x2="${(r * Math.cos(k * Math.PI / 2)).toFixed(1)}" y2="${(r * Math.sin(k * Math.PI / 2)).toFixed(1)}" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`;
      ui.svg.innerHTML = base + w + '</g>';
    };
    ui.onChange(draw); draw();
    loop(el, dt => { if (Math.abs(curl) > 0.01) { ang += curl * 0.6 * dt; paint(); } });
  };

  /* 2. Gauss's law: flux through a sphere, computed numerically */
  function sphereFlux(d, R) {   // flux of a unit point charge at distance d from the centre of a sphere of radius R, in units of q/ε0
    if (Math.abs(d - R) < 0.04) return NaN;
    let s = 0; const n = 400;
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n * Math.PI, c = Math.cos(t);
      s += (R - d * c) * R * R * Math.sin(t) / Math.pow(R * R + d * d - 2 * R * d * c, 1.5) * (Math.PI / n);
    }
    return s / 2;
  }
  window.mountGauss = function (el, preset = {}) {
    const ui = shell(el, "Try it: Gauss's law", 'The circle is a slice through a spherical Gaussian surface. Red ticks: field points out; blue ticks: field points in. The flux is computed by adding E · da over the whole sphere.',
      [{ key: 'R', label: 'Sphere radius R', min: 0.4, max: 1.9, step: 0.05, value: preset.R ?? 1.2 },
       { key: 'x1', label: 'Position of q₁ (x)', min: -3.5, max: 3.5, step: 0.1, value: preset.x1 ?? 0.4 },
       { key: 'q1', label: 'Charge q₁', min: -3, max: 3, step: 1, value: preset.q1 ?? 2 },
       { key: 'q2', label: 'Charge q₂ (fixed, outside)', min: -3, max: 3, step: 1, value: preset.q2 ?? 0 }]);
    const draw = () => {
      const { R, x1, q1, q2 } = ui.p, Q = [{ x: x1, y: 0, q: q1 }, { x: 2.9, y: 1.1, q: q2 }];
      const E = (x, y) => { let ex = 0, ey = 0; for (const c of Q) { if (!c.q) continue; const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy; if (r2 < 0.04) return [NaN, NaN]; const r3 = r2 * Math.sqrt(r2); ex += c.q * dx / r3; ey += c.q * dy / r3; } return [ex, ey]; };
      let g = arrowGrid(E, C.violet, 0.5, (x, y) => Q.some(c => c.q && Math.hypot(x - c.x, y - c.y) < 0.3));
      g += `<circle cx="${X(0)}" cy="${Y(0)}" r="${R * S}" fill="rgba(56,189,248,.06)" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
      for (let k = 0; k < 36; k++) {
        const a = k / 36 * 2 * Math.PI, nx = Math.cos(a), ny = Math.sin(a), [ex, ey] = E(R * nx, R * ny), en = ex * nx + ey * ny;
        if (!isFinite(en) || Math.abs(en) < 1e-3) continue;
        const L = Math.min(18, 6 + Math.abs(en) * 6) * Math.sign(en), x0 = X(R * nx), y0 = Y(R * ny);
        g += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 + nx * L).toFixed(1)}" y2="${(y0 - ny * L).toFixed(1)}" stroke="${en > 0 ? C.pos : C.neg}" stroke-width="2.5"/>`;
      }
      Q.forEach(c => { if (c.q) g += charge(c.x, c.y, c.q); });
      ui.svg.innerHTML = g;
      const f1 = q1 ? q1 * sphereFlux(Math.abs(x1), R) : 0, f2v = q2 ? q2 * sphereFlux(Math.hypot(2.9, 1.1), R) : 0, flux = f1 + f2v;
      const enc = (Math.abs(x1) < R ? q1 : 0) + (Math.hypot(2.9, 1.1) < R ? q2 : 0);
      readouts(ui.ro, [['Charge enclosed', `${enc} q`], ['Flux (computed)', isFinite(flux) ? `${f2(flux)} q/ε₀` : 'charge on the surface'],
        ['Gauss says', `${enc} q/ε₀`], ['Check', isFinite(flux) ? (Math.abs(flux - enc) < 0.02 ? '✓ Agrees' : 'Close the gap: refine') : '—']]);
    };
    ui.onChange(draw); draw();
  };

  /* 3. Potential and equipotentials of point charges */
  window.mountPotential = function (el, preset = {}) {
    const ui = shell(el, 'Try it: potential and equipotentials', 'Colour shows the potential V (red high, blue low). Thin lines are equipotentials. The yellow arrow is E = −∇V at the probe: always downhill and at right angles to the equipotentials.',
      [{ key: 'q1', label: 'Left charge q₁', min: -3, max: 3, step: 1, value: preset.q1 ?? 2 },
       { key: 'q2', label: 'Right charge q₂', min: -3, max: 3, step: 1, value: preset.q2 ?? -1 },
       { key: 'px', label: 'Probe x', min: -3.8, max: 3.8, step: 0.1, value: preset.px ?? 0 },
       { key: 'py', label: 'Probe y', min: -1.8, max: 1.8, step: 0.1, value: preset.py ?? 1 }]);
    const draw = () => {
      const { q1, q2, px, py } = ui.p, Q = [{ x: -1.5, y: 0, q: q1 }, { x: 1.5, y: 0, q: q2 }];
      const V = (x, y) => Q.reduce((s, c) => s + (c.q ? c.q / Math.max(0.08, Math.hypot(x - c.x, y - c.y)) : 0), 0);
      let g = '';
      const nx = 60, ny = 30;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = -4 + (i + 0.5) * 8 / nx, y = 2 - (j + 0.5) * 4 / ny, v = Math.tanh(V(x, y) / 2);
        g += `<rect x="${(i * W / nx).toFixed(1)}" y="${(j * H / ny).toFixed(1)}" width="${(W / nx + 0.6).toFixed(1)}" height="${(H / ny + 0.6).toFixed(1)}" fill="${v > 0 ? `rgba(248,113,113,${(v * 0.55).toFixed(2)})` : `rgba(56,189,248,${(-v * 0.55).toFixed(2)})`}"/>`;
      }
      const levels = [-3, -2, -1.4, -1, -0.7, -0.45, -0.25, -0.1, 0, 0.1, 0.25, 0.45, 0.7, 1, 1.4, 2, 3];
      const cs = contours(V, levels);
      for (const L of levels) if (cs[L]) g += `<path d="${cs[L]}" fill="none" stroke="${L === 0 ? C.ink : 'rgba(232,236,255,.45)'}" stroke-width="${L === 0 ? 1.6 : 1}"/>`;
      Q.forEach(c => { g += charge(c.x, c.y, c.q, c.q ? 11 : 6); });
      const h = 0.01, ex = -(V(px + h, py) - V(px - h, py)) / (2 * h), ey = -(V(px, py + h) - V(px, py - h)) / (2 * h), m = Math.hypot(ex, ey);
      const len = Math.min(60, 18 + m * 25);
      if (m > 1e-6) g += arrow(X(px), Y(py), X(px) + ex / m * len, Y(py) - ey / m * len, C.gold, 1, 2.5);
      g += `<circle cx="${X(px)}" cy="${Y(py)}" r="5" fill="${C.gold}"/>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['V at probe', `${f2(V(px, py))} kq/a`], ['|E| at probe', `${f2(m)} kq/a²`], ['Charges at', 'x = ±1.5 a'], ['Zero-V line', q1 * q2 < 0 ? 'Shown in white' : q1 || q2 ? 'None: V has one sign' : '—']]);
    };
    ui.onChange(draw); draw();
  };

  /* 4. Lorentz force: charged particle in uniform B (out of page) and E (up the page) */
  window.mountLorentz = function (el, preset = {}) {
    const ui = shell(el, 'Try it: the Lorentz force F = q(E + v × B)', 'B points out of the screen (dots); E points up. With E = 0 the particle circles. Add E and it drifts sideways at speed E/B, whatever its charge.',
      [{ key: 'B', label: 'Magnetic field B', min: 0, max: 2, step: 0.1, value: preset.B ?? 1 },
       { key: 'E', label: 'Electric field E', min: -1, max: 1, step: 0.05, value: preset.E ?? 0 },
       { key: 'v', label: 'Launch speed v₀', min: 0, max: 2, step: 0.1, value: preset.v ?? 1 },
       { type: 'select', key: 'q', label: 'Charge', value: String(preset.q ?? 1), options: [['1', 'Positive (+q)'], ['-1', 'Negative (−q)']] },
       { type: 'button', key: 'reset', label: 'Restart' }]);
    let s, trail;
    const reset = () => { s = { x: -2.5, y: 0, vx: ui.p.v, vy: 0, t: 0 }; trail = []; };
    reset();
    const grid = (() => { let g = ''; for (let x = -3.75; x < 4; x += 0.5) for (let y = -1.75; y < 2; y += 0.5) g += `<circle cx="${X(x)}" cy="${Y(y)}" r="1.6" fill="${C.dim}"/>`; return g; })();
    const paint = () => {
      const q = +ui.p.q;
      let g = grid;
      if (Math.abs(ui.p.E) > 0.01) for (let x = -3.5; x < 4; x += 1.75) g += arrow(X(x), Y(-1.6 * Math.sign(ui.p.E)), X(x), Y(1.6 * Math.sign(ui.p.E)), C.violet, 0.25, 1.5);
      if (trail.length > 1) g += `<polyline points="${trail.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.sky}" stroke-width="2"/>`;
      g += `<circle cx="${X(s.x)}" cy="${Y(s.y)}" r="8" fill="${q > 0 ? C.pos : C.neg}"/><text x="${X(s.x)}" y="${Y(s.y) + 4}" text-anchor="middle" fill="#070b1a" font-size="12" font-weight="700">${q > 0 ? '+' : '−'}</text>`;
      ui.svg.innerHTML = g;
      const B = ui.p.B, r = B > 0 ? ui.p.v / B : Infinity;
      readouts(ui.ro, [['Radius r = mv/qB', isFinite(r) ? f2(r) : '∞ (straight line)'], ['Period T = 2πm/qB', B > 0 ? f2(2 * Math.PI / B) : '—'],
        ['Drift speed E/B', B > 0 ? f2(ui.p.E / B) : '—'], ['Turns', B === 0 ? 'Not at all' : q > 0 ? 'Clockwise' : 'Anticlockwise']]);
    };
    ui.onChange(k => { if (k === 'v' || k === 'q') reset(); paint(); });
    ui.onButton('reset', () => { reset(); paint(); });
    paint();
    loop(el, dt => {
      const q = +ui.p.q, B = ui.p.B, E = ui.p.E, n = 8, h = dt * 1.6 / n;
      for (let i = 0; i < n; i++) {   // Boris pusher (m = 1, |q| = 1)
        const vmx = s.vx, vmy = s.vy + q * E * h / 2, t = q * B * h / 2, sc = 2 * t / (1 + t * t);
        const vpx = vmx + vmy * t, vpy = vmy - vmx * t;
        const nvx = vmx + vpy * sc, nvy = vmy - vpx * sc;
        s.vx = nvx; s.vy = nvy + q * E * h / 2; s.x += s.vx * h; s.y += s.vy * h;
      }
      trail.push([s.x, s.y]); if (trail.length > 900) trail.shift();
      if (Math.abs(s.x) > 4.3 || Math.abs(s.y) > 2.3) reset();
      paint();
    });
  };

  /* 5. Magnetic field of long straight currents; field lines are contours of A_z */
  window.mountBwires = function (el, preset = {}) {
    const ui = shell(el, 'Try it: magnetic field of straight currents', 'Arrows show B; the closed curves are field lines, drawn as contours of the vector potential A (for straight currents A points along the wires). ⊙ current out of the screen, ⊗ into it.',
      [{ type: 'select', key: 'cfg', label: 'Arrangement', value: preset.cfg || 'one', options: [['one', 'One wire'], ['same', 'Two wires, same direction'], ['opp', 'Two wires, opposite directions']] },
       { key: 'I1', label: 'Current I₁ (A)', min: 1, max: 20, step: 1, value: preset.I1 ?? 10 },
       { key: 'I2', label: 'Current I₂ (A)', min: 1, max: 20, step: 1, value: preset.I2 ?? 10 }]);
    const draw = () => {
      const { cfg, I1, I2 } = ui.p, Wr = cfg === 'one' ? [{ x: 0, y: 0, I: I1 }] : [{ x: -1.2, y: 0, I: I1 }, { x: 1.2, y: 0, I: cfg === 'same' ? I2 : -I2 }];
      const B = (x, y) => { let bx = 0, by = 0; for (const w of Wr) { const dx = x - w.x, dy = y - w.y, r2 = dx * dx + dy * dy; if (r2 < 0.02) return [NaN, NaN]; bx += -w.I * dy / r2; by += w.I * dx / r2; } return [bx, by]; };
      const A = (x, y) => Wr.reduce((s, w) => s - w.I * Math.log(Math.max(0.05, Math.hypot(x - w.x, y - w.y))), 0);
      let g = '';
      const lv = []; for (let k = -12; k <= 12; k++) lv.push(k * 4 + 0.37);
      const cs = contours(A, lv, 160, 80);
      for (const L of lv) if (cs[L]) g += `<path d="${cs[L]}" fill="none" stroke="rgba(56,189,248,.5)" stroke-width="1.2"/>`;
      g += arrowGrid(B, C.violet, 0.5, (x, y) => Wr.some(w => Math.hypot(x - w.x, y - w.y) < 0.3));
      for (const w of Wr) g += `<circle cx="${X(w.x)}" cy="${Y(w.y)}" r="12" fill="#070b1a" stroke="${C.gold}" stroke-width="2"/>` +
        (w.I > 0 ? `<circle cx="${X(w.x)}" cy="${Y(w.y)}" r="3.5" fill="${C.gold}"/>` : `<path d="M${X(w.x) - 6} ${Y(w.y) - 6}L${X(w.x) + 6} ${Y(w.y) + 6}M${X(w.x) + 6} ${Y(w.y) - 6}L${X(w.x) - 6} ${Y(w.y) + 6}" stroke="${C.gold}" stroke-width="2.5"/>`);
      ui.svg.innerHTML = g;
      // Real units: one world unit = 2 cm. Field at P, 2 cm above the midpoint.
      const mu = 4e-7 * Math.PI, d = 0.048, sP = 0.02;
      let items;
      if (cfg === 'one') items = [['B at 2 cm', `${(mu * I1 / (2 * Math.PI * sP) * 1e6).toFixed(0)} μT`], ['Formula', 'B = μ₀I / 2πs'], ['Direction', 'Anticlockwise circles (right-hand rule)']];
      else {
        const F = mu * I1 * I2 / (2 * Math.PI * d);
        items = [['Separation', '4.8 cm'], ['Force per metre', `${(F * 1e3).toFixed(2)} mN/m`], ['Wires', cfg === 'same' ? 'Attract' : 'Repel'], ['B midway', cfg === 'same' && I1 === I2 ? '0 (cancels)' : `${(mu * Math.abs(I1 + (cfg === 'same' ? -I2 : I2)) / (2 * Math.PI * d / 2) * 1e6).toFixed(0)} μT`]];
      }
      readouts(ui.ro, items);
    };
    ui.onChange(draw); draw();
  };
}
