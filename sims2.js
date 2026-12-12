// Extra simulators: orbit (Kepler), standing waves, rotating frame.
// Each mount function draws into el and keeps animating while el is in the page.
{
  const C = { sky: '#38bdf8', violet: '#a78bfa', ink: '#e8ecff', dim: 'rgba(232,236,255,.25)' };
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (v, d = 2) => (Math.abs(v) >= 1000 ? v.toFixed(0) : v.toFixed(d));

  function shell(el, title, note, controls) {
    el.innerHTML = `<h3>${title}</h3><svg class="graph" height="260"></svg>
      <div class="meta">${note}</div><div class="readouts"></div>
      <div class="controls">${controls.map(c => c.type === 'check'
        ? `<label class="row" style="margin-top:12px"><input type="checkbox" data-k="${c.key}" ${c.value ? 'checked' : ''} style="width:22px;height:22px"> ${c.label}</label>`
        : `<label>${c.label} <b data-v="${c.key}"></b><input type="range" data-k="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"></label>`).join('')}</div>
      <div class="row"><button class="btn ghost" data-reset>Restart</button></div>`;
    const p = {};
    controls.forEach(c => { p[c.key] = c.value; });
    const svg = el.querySelector('svg'), ro = el.querySelector('.readouts');
    const label = () => el.querySelectorAll('[data-v]').forEach(b => { b.textContent = '= ' + p[b.dataset.v]; });
    label();
    return { p, svg, ro, label, onChange(fn) {
      el.querySelectorAll('[data-k]').forEach(inp => inp.addEventListener('input', () => { p[inp.dataset.k] = inp.type === 'checkbox' ? inp.checked : +inp.value; label(); fn(inp.dataset.k); }));
      el.querySelector('[data-reset]').addEventListener('click', () => fn('reset'));
    } };
  }
  const readouts = (ro, items) => { ro.innerHTML = items.map(([l, v]) => `<div>${l}<b>${v}</b></div>`).join(''); };
  function loop(el, step) {
    let last = null;
    const f = now => { if (!el.isConnected) return; const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05); last = now; step(dt); if (!still) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }

  // Kepler orbit: GM = 1, start at r = 1 moving sideways with speed f × (circular speed).
  window.mountOrbit = function (el, preset = {}) {
    const ui = shell(el, 'Try it: launch a planet', 'The star sits at one focus. Shaded wedges are swept in equal times: Kepler\'s second law.',
      [{ key: 'f', label: 'Launch speed (× circular speed)', min: 0.5, max: 1.6, step: 0.01, value: preset.f ?? 1.2 }]);
    let s, trail, wedges, tW;
    const reset = () => { s = { x: 1, y: 0, vx: 0, vy: ui.p.f, t: 0 }; trail = []; wedges = [[{ x: 1, y: 0 }]]; tW = 0; };
    reset();
    ui.onChange(reset);
    loop(el, dt => {
      const W = ui.svg.clientWidth || 320, H = 260, f = ui.p.f;
      const e = Math.abs(f * f - 1), E = f * f / 2 - 1, bound = E < 0;
      const a = bound ? 1 / (2 - f * f) : Infinity;
      const b = bound ? a * Math.sqrt(Math.max(1 - e * e, 0)) : 1;
      const scale = bound ? Math.min((W - 30) / (2 * a), (H - 30) / (2 * b)) : Math.min(W / 9, H / 6);
      const cx = bound ? W / 2 - (1 - a) * scale : W * 0.72, cy = H / 2;
      const n = Math.ceil(dt / 0.002);
      for (let i = 0; i < n; i++) {
        const h = dt / n * 1.6, r3 = Math.pow(s.x * s.x + s.y * s.y, 1.5);
        s.vx -= s.x / r3 * h; s.vy -= s.y / r3 * h; s.x += s.vx * h; s.y += s.vy * h; s.t += h; tW += h;
        trail.push({ x: s.x, y: s.y }); if (trail.length > 4000) trail.shift();
        wedges[wedges.length - 1].push({ x: s.x, y: s.y });
        if (tW > 0.5) { tW = 0; wedges.push([{ x: s.x, y: s.y }]); if (wedges.length > 7) wedges.shift(); }
      }
      if (Math.hypot(s.x, s.y) > 12) reset();
      const X = q => (cx + q.x * scale).toFixed(1), Y = q => (cy - q.y * scale).toFixed(1);
      let g = wedges.filter((_, i) => i % 2 === 0).map(w => `<path d="M${cx} ${cy} ${w.map(q => `L${X(q)} ${Y(q)}`).join(' ')}Z" fill="${C.violet}" fill-opacity=".22"/>`).join('');
      g += `<polyline points="${trail.map(q => X(q) + ',' + Y(q)).join(' ')}" fill="none" stroke="${C.sky}" stroke-width="1.6" stroke-opacity=".7"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="10" fill="#fde68a"/><circle cx="${cx}" cy="${cy}" r="18" fill="#fde68a" fill-opacity=".15"/>`;
      g += `<circle cx="${X(s)}" cy="${Y(s)}" r="6" fill="${C.sky}"/>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Orbit', f === 1 ? 'Circle' : bound ? 'Ellipse' : Math.abs(E) < 0.01 ? 'Parabola' : 'Hyperbola'],
        ['Eccentricity e', fmt(e)], ['Energy E', E < 0 ? 'Negative (bound)' : 'Positive (escapes)'],
        ['Period', bound ? fmt(Math.pow(a, 1.5)) + ' × circular' : 'none']]);
    });
  };

  // Standing waves on a string fixed at both ends, built from two travelling waves.
  window.mountWave = function (el, preset = {}) {
    const ui = shell(el, 'Try it: standing waves on a string', 'String of length 1 m fixed at both ends. Dashed: the two travelling waves that add up to the standing wave.',
      [{ key: 'n', label: 'Harmonic n', min: 1, max: 6, step: 1, value: preset.n ?? 3 },
       { key: 'T', label: 'Tension T (N)', min: 10, max: 400, step: 10, value: preset.T ?? 100 },
       { key: 'mu', label: 'Mass per length μ (g/m)', min: 1, max: 20, step: 1, value: preset.mu ?? 10 },
       { key: 'parts', label: 'Show the two travelling waves', type: 'check', value: preset.parts ?? true }]);
    let t = 0;
    ui.onChange(k => { if (k === 'reset') t = 0; });
    loop(el, dt => {
      const W = ui.svg.clientWidth || 320, H = 260, { n, T, mu } = ui.p;
      const v = Math.sqrt(T / (mu / 1000)), f = n * v / 2, lam = 2 / n;
      t += dt * 0.6; // slowed so it can be seen; one visual cycle per ~1.7 s
      const k = n * Math.PI, w = 2 * Math.PI * 0.6;
      const pad = 20, A = H * 0.18, X = x => (pad + x * (W - 2 * pad)).toFixed(1);
      const path = fn => { let d = ''; for (let i = 0; i <= 120; i++) { const x = i / 120; d += `${i ? 'L' : 'M'}${X(x)} ${(H / 2 - fn(x) * A).toFixed(1)} `; } return d; };
      let g = `<line x1="${pad}" y1="${H / 2}" x2="${W - pad}" y2="${H / 2}" stroke="${C.dim}"/>`;
      if (ui.p.parts) {
        g += `<path d="${path(x => 0.5 * Math.sin(k * x - w * t))}" fill="none" stroke="${C.violet}" stroke-dasharray="5 4" stroke-opacity=".8"/>`;
        g += `<path d="${path(x => 0.5 * Math.sin(k * x + w * t))}" fill="none" stroke="${C.ink}" stroke-dasharray="5 4" stroke-opacity=".45"/>`;
      }
      g += `<path d="${path(x => Math.sin(k * x) * Math.cos(w * t))}" fill="none" stroke="${C.sky}" stroke-width="3"/>`;
      for (let j = 0; j <= n; j++) g += `<circle cx="${X(j / n)}" cy="${H / 2}" r="4" fill="${C.ink}"/>`;
      g += `<rect x="${pad - 6}" y="${H / 2 - 30}" width="6" height="60" fill="${C.dim}"/><rect x="${W - pad}" y="${H / 2 - 30}" width="6" height="60" fill="${C.dim}"/>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Wave speed v = √(T/μ)', fmt(v, 1) + ' m/s'], ['Wavelength λ = 2L/n', fmt(lam) + ' m'],
        ['Frequency f = nv/2L', fmt(f, 1) + ' Hz'], ['Nodes (with ends)', String(n + 1)]]);
    });
  };

  // Rotating platform: a puck slides straight out from the centre (inertial view)
  // but curves when watched from the rotating platform (Coriolis).
  window.mountFrame = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a puck on a merry-go-round', 'Left: seen from the ground, the puck moves in a straight line while the platform turns. Right: seen by someone riding the platform, its path curves.',
      [{ key: 'w', label: 'Platform spin Ω (rad/s)', min: 0, max: 3, step: 0.05, value: preset.w ?? 1.2 },
       { key: 'v', label: 'Puck speed v (m/s)', min: 0.2, max: 2, step: 0.05, value: preset.v ?? 0.6 }]);
    let t = 0;
    ui.onChange(() => { t = 0; });
    loop(el, dt => {
      const W = ui.svg.clientWidth || 320, H = 260, { w, v } = ui.p;
      t += dt; if (v * t > 1) t = 0;
      const R = Math.min(W / 4 - 12, H / 2 - 16), c1 = W / 4, c2 = 3 * W / 4, cy = H / 2;
      const pts = (rot) => { const out = []; for (let s = 0; s <= t; s += 0.02) { const r = v * s, th = rot ? -w * s : 0; out.push(`${(r * Math.cos(th) * R).toFixed(1)},${(-r * Math.sin(th) * R).toFixed(1)}`); } return out.join(' '); };
      const disc = (cx, ang) => `<g transform="translate(${cx} ${cy})"><circle r="${R}" fill="rgba(56,189,248,.06)" stroke="${C.dim}"/>
        <g transform="rotate(${(-ang * 180 / Math.PI).toFixed(1)})">${[0, 1, 2, 3].map(i => `<line x1="0" y1="0" x2="${(R * Math.cos(i * Math.PI / 2)).toFixed(1)}" y2="${(R * Math.sin(i * Math.PI / 2)).toFixed(1)}" stroke="${C.dim}"/>`).join('')}
        <circle cx="${R - 6}" cy="0" r="5" fill="${C.violet}"/></g>`;
      const r = v * t;
      let g = disc(c1, w * t) + `<polyline points="${pts(false)}" fill="none" stroke="${C.sky}" stroke-width="2"/><circle cx="${(r * R).toFixed(1)}" cy="0" r="6" fill="${C.sky}"/></g>`;
      g += disc(c2, 0) + `<polyline points="${pts(true)}" fill="none" stroke="${C.sky}" stroke-width="2"/><circle cx="${(r * Math.cos(-w * t) * R).toFixed(1)}" cy="${(-r * Math.sin(-w * t) * R).toFixed(1)}" r="6" fill="${C.sky}"/></g>`;
      g += `<text x="${c1}" y="${H - 2}" text-anchor="middle" fill="${C.ink}" font-size="12">Ground (inertial)</text><text x="${c2}" y="${H - 2}" text-anchor="middle" fill="${C.ink}" font-size="12">Platform (rotating)</text>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Coriolis acceleration 2Ωv', fmt(2 * w * v) + ' m/s²'], ['Centrifugal at edge Ω²r', fmt(w * w * 1) + ' m/s²'], ['Deflection', w === 0 ? 'none' : 'to the right (Ω anticlockwise)']]);
    });
  };
}
