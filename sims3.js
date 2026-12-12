// Simulators for Electrodynamics I and Modern Physics.
{
  const C = { sky: '#38bdf8', violet: '#a78bfa', ink: '#e8ecff', dim: 'rgba(232,236,255,.25)', pos: '#f87171', neg: '#38bdf8', gold: '#fde68a' };
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wlHue = l => l < 440 ? 270 - (l - 380) / 60 * 30 : l < 490 ? 240 - (l - 440) / 50 * 50 : l < 570 ? 190 - (l - 490) / 80 * 110 : l < 590 ? 80 - (l - 570) / 20 * 25 : l < 620 ? 55 - (l - 590) / 30 * 30 : Math.max(0, 25 - (l - 620) / 30 * 25);
  const fmt = (v, d = 2) => (Math.abs(v) >= 1000 ? v.toFixed(0) : v.toFixed(d));

  function shell(el, title, note, controls, h = 260) {
    el.innerHTML = `<h3>${title}</h3><svg class="graph" height="${h}"></svg>
      <div class="meta">${note}</div><div class="readouts"></div>
      <div class="controls">${controls.map(c => c.type === 'select'
        ? `<label>${c.label}<br><select data-k="${c.key}" style="margin-top:6px">${c.options.map(([v, l]) => `<option value="${v}" ${v == c.value ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`
        : `<label>${c.label} <b data-v="${c.key}"></b><input type="range" data-k="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"></label>`).join('')}</div>`;
    const p = {};
    controls.forEach(c => { p[c.key] = c.value; });
    const svg = el.querySelector('svg'), ro = el.querySelector('.readouts');
    const label = () => el.querySelectorAll('[data-v]').forEach(b => { b.textContent = '= ' + p[b.dataset.v]; });
    label();
    return { p, svg, ro, onChange(fn) {
      el.querySelectorAll('[data-k]').forEach(inp => inp.addEventListener('input', () => { p[inp.dataset.k] = +inp.value; label(); fn(); }));
    } };
  }
  const readouts = (ro, items) => { ro.innerHTML = items.map(([l, v]) => `<div>${l}<b>${v}</b></div>`).join(''); };
  function loop(el, step) {
    let last = null;
    const f = now => { if (!el.isConnected) return; const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05); last = now; step(dt); if (!still) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  const redrawOnResize = (el, svg, draw) => { const ro = new ResizeObserver(draw); ro.observe(svg); draw(); };

  // Field lines of two point charges.
  window.mountField = function (el, preset = {}) {
    const ui = shell(el, 'Try it: field lines of two charges', 'Lines start on positive charges and end on negative ones. Where lines crowd together, the field is strong.',
      [{ key: 'q1', label: 'Left charge q₁', min: -3, max: 3, step: 1, value: preset.q1 ?? 2 },
       { key: 'q2', label: 'Right charge q₂', min: -3, max: 3, step: 1, value: preset.q2 ?? -2 }], 280);
    const draw = () => {
      const W = ui.svg.clientWidth || 320, H = 280, d = Math.min(W * 0.18, 120);
      const Q = [{ x: W / 2 - d, y: H / 2, q: ui.p.q1 }, { x: W / 2 + d, y: H / 2, q: ui.p.q2 }];
      const E = (x, y) => { let ex = 0, ey = 0; for (const c of Q) { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r3 = r2 * Math.sqrt(r2); ex += c.q * dx / r3; ey += c.q * dy / r3; } return [ex, ey]; };
      let g = '';
      const anyPos = Q.some(c => c.q > 0);
      for (const c of Q) {
        if (!c.q || (anyPos ? c.q < 0 : false)) continue;
        const n = Math.abs(c.q) * 6, sgn = c.q > 0 ? 1 : -1;
        for (let i = 0; i < n; i++) {
          const a = (i + 0.5) / n * 2 * Math.PI; let x = c.x + 9 * Math.cos(a), y = c.y + 9 * Math.sin(a), pts = [`${x.toFixed(1)},${y.toFixed(1)}`];
          for (let s = 0; s < 600; s++) {
            const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; x += sgn * 3 * ex / m; y += sgn * 3 * ey / m;
            if (x < -40 || x > W + 40 || y < -40 || y > H + 40) break;
            if (Q.some(o => o !== c && o.q && Math.hypot(x - o.x, y - o.y) < 8)) { pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); break; }
            if (s % 2 === 0) pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          }
          g += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.violet}" stroke-opacity=".7" stroke-width="1.3"/>`;
        }
      }
      for (const c of Q) g += c.q ? `<circle cx="${c.x}" cy="${c.y}" r="${8 + Math.abs(c.q) * 2}" fill="${c.q > 0 ? C.pos : C.neg}"/><text x="${c.x}" y="${c.y + 5}" text-anchor="middle" fill="#070b1a" font-size="15" font-weight="700">${c.q > 0 ? '+' : '−'}</text>` : `<circle cx="${c.x}" cy="${c.y}" r="6" fill="none" stroke="${C.dim}"/>`;
      ui.svg.innerHTML = g;
      const [mx] = E(W / 2, H / 2);
      readouts(ui.ro, [['Total charge', String(ui.p.q1 + ui.p.q2)], ['Field at midpoint', `${fmt(Math.abs(mx) * d * d)} kq/d² ${mx > 0 ? '→' : mx < 0 ? '←' : ''}`],
        ['Picture', ui.p.q1 * ui.p.q2 < 0 ? 'Opposite charges attract' : ui.p.q1 * ui.p.q2 > 0 ? 'Like charges repel' : 'Single charge']]);
    };
    ui.onChange(draw); redrawOnResize(el, ui.svg, draw);
  };

  // Wheatstone bridge with an unknown resistor X. Balance by adjusting R.
  window.mountBridge = function (el, preset = {}) {
    const X = preset.X ?? 47;
    const ui = shell(el, 'Try it: balance a Wheatstone bridge', `P = Q = 100 Ω and the battery is 2 V. Adjust R until the galvanometer reads zero. Then R equals the unknown X.`,
      [{ key: 'R', label: 'Variable resistor R (Ω)', min: 1, max: 100, step: 1, value: preset.R ?? 20 }], 240);
    const draw = () => {
      const W = ui.svg.clientWidth || 320, H = 240, R = ui.p.R, P = 100, Qr = 100, V = 2;
      const vB = V * Qr / (P + Qr), vD = V * X / (R + X), dv = vB - vD;
      const cx = W / 2, top = 30, bot = 200, l = cx - 110, r = cx + 110, mid = 115;
      const ang = Math.max(-60, Math.min(60, dv * 600));
      const lab = (x, y, t) => `<text x="${x}" y="${y}" fill="${C.ink}" font-size="13" text-anchor="middle">${t}</text>`;
      let g = `<g stroke="${C.dim}" stroke-width="2" fill="none"><path d="M${cx} ${top} L${l} ${mid} L${cx} ${bot} L${r} ${mid} Z"/><line x1="${l}" y1="${mid}" x2="${r}" y2="${mid}"/><path d="M${cx} ${top} V10 H${W - 20} V${bot + 30} H${cx} V${bot}"/></g>`;
      g += lab((cx + l) / 2 - 20, (top + mid) / 2, 'P') + lab((cx + l) / 2 - 20, (mid + bot) / 2 + 10, 'Q') + lab((cx + r) / 2 + 20, (top + mid) / 2, `R = ${R}`) + lab((cx + r) / 2 + 20, (mid + bot) / 2 + 10, 'X = ?');
      g += `<rect x="${W - 32}" y="${(10 + bot + 30) / 2 - 18}" width="24" height="36" fill="#070b1a" stroke="${C.ink}"/>` + lab(W - 20, (10 + bot + 30) / 2 + 30, '2 V');
      g += `<circle cx="${cx}" cy="${mid}" r="26" fill="#070b1a" stroke="${Math.abs(dv) < 0.002 ? '#34d399' : C.sky}" stroke-width="2"/><line x1="${cx}" y1="${mid + 14}" x2="${cx + 20 * Math.sin(ang * Math.PI / 180)}" y2="${mid + 14 - 20 * Math.cos(ang * Math.PI / 180)}" stroke="${C.ink}" stroke-width="2"/>` + lab(cx, mid + 44, 'G');
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Voltage across G', `${fmt(dv * 1000, 1)} mV`], ['Status', Math.abs(dv) < 0.002 ? `Balanced: X = R = ${R} Ω` : 'Not balanced'], ['Balance condition', 'P/Q = R/X']]);
    };
    ui.onChange(draw); redrawOnResize(el, ui.svg, draw);
  };

  // Time dilation and length contraction.
  window.mountDilation = function (el, preset = {}) {
    const ui = shell(el, 'Try it: a clock on a fast spaceship', 'Both clocks are identical. Seen from the ground, the moving clock runs slow and the ship is shorter along its motion.',
      [{ key: 'b', label: 'Speed v/c', min: 0, max: 0.99, step: 0.01, value: preset.b ?? 0.8 }], 230);
    let t = 0;
    ui.onChange(() => {});
    loop(el, dt => {
      t += dt;
      const W = ui.svg.clientWidth || 320, H = 230, b = ui.p.b, g = 1 / Math.sqrt(1 - b * b);
      const clock = (cx, cy, tt, name) => { const a = tt * Math.PI / 2; return `<circle cx="${cx}" cy="${cy}" r="42" fill="#070b1a" stroke="${C.dim}" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<line x1="${cx + 34 * Math.sin(i * Math.PI / 2)}" y1="${cy - 34 * Math.cos(i * Math.PI / 2)}" x2="${cx + 40 * Math.sin(i * Math.PI / 2)}" y2="${cy - 40 * Math.cos(i * Math.PI / 2)}" stroke="${C.ink}"/>`).join('')}<line x1="${cx}" y1="${cy}" x2="${cx + 32 * Math.sin(a)}" y2="${cy - 32 * Math.cos(a)}" stroke="${C.sky}" stroke-width="3"/><text x="${cx}" y="${cy + 62}" text-anchor="middle" fill="${C.ink}" font-size="13">${name}</text>`; };
      const L0 = Math.min(W * 0.4, 220), L = L0 / g, sx = W * 0.55, sy = 70;
      let s = clock(W * 0.15, 80, t, 'Ground clock') + clock(W * 0.15 + 110, 80, t / g, 'Ship clock');
      s += `<g transform="translate(${sx} ${sy})"><path d="M0 0 H${L * 0.8} L${L} 18 L${L * 0.8} 36 H0 Z" fill="rgba(167,139,250,.25)" stroke="${C.violet}"/><path d="M0 0 H${L0} " stroke="${C.dim}" stroke-dasharray="4 4" transform="translate(0 52)"/><text x="0" y="72" fill="${C.ink}" font-size="12">Rest length shown dashed</text></g>`;
      ui.svg.innerHTML = s;
      readouts(ui.ro, [['γ = 1/√(1 − v²/c²)', fmt(g, 3)], ['1 s on the ship lasts', `${fmt(g, 3)} s on the ground`], ['Ship length', `${fmt(1 / g * 100, 1)}% of rest length`], ['Kinetic energy', `${fmt(g - 1, 3)} × mc²`]]);
    });
  };

  // Photoelectric effect.
  window.mountPhoto = function (el, preset = {}) {
    const ui = shell(el, 'Try it: shine light on a metal', 'Each photon carries hf. Below the threshold frequency, no electrons come out however bright the light is.',
      [{ key: 'f', label: 'Light frequency (× 10¹⁴ Hz)', min: 3, max: 15, step: 0.1, value: preset.f ?? 7 },
       { key: 'I', label: 'Brightness (photons per moment)', min: 1, max: 10, step: 1, value: preset.I ?? 5 },
       { key: 'phi', label: 'Metal', type: 'select', value: preset.phi ?? 2.28, options: [[2.28, 'Sodium (φ = 2.28 eV)'], [4.3, 'Zinc (φ = 4.3 eV)'], [4.7, 'Copper (φ = 4.7 eV)']] }], 230);
    let ph = [], el2 = [], acc = 0;
    ui.onChange(() => { ph = []; el2 = []; });
    loop(el, dt => {
      const W = ui.svg.clientWidth || 320, H = 230, { f, I, phi } = ui.p, E = 0.4136 * f, K = E - phi;
      const hue = wlHue(3000 / f);
      const col = f > 7.9 ? '#c4b5fd' : f < 4 ? '#7f1d1d' : `hsl(${hue},90%,60%)`;
      acc += dt * I * 3;
      while (acc > 1) { acc--; ph.push({ x: 20, y: 30 + Math.random() * 60 }); }
      const plate = W * 0.45;
      ph.forEach(p => { p.x += dt * 260; p.y += dt * 120; });
      ph = ph.filter(p => { if (p.y > 150 || p.x > plate) { if (K > 0) el2.push({ x: plate - 4 + Math.random() * 8, y: 160, v: 60 + 120 * Math.sqrt(K) }); return false; } return true; });
      el2.forEach(e => { e.x += dt * e.v; e.y -= dt * e.v * 0.25; });
      el2 = el2.filter(e => e.x < W);
      let g = `<rect x="${plate - 60}" y="160" width="140" height="18" fill="#94a3b8"/><text x="${plate + 10}" y="198" text-anchor="middle" fill="${C.ink}" font-size="12">metal plate</text>`;
      g += ph.map(p => `<path d="M${p.x - 14} ${p.y - 6} q3 -5 6 0 t6 0" stroke="${col}" stroke-width="2" fill="none"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="${col}"/>`).join('');
      g += el2.map(e => `<circle cx="${e.x}" cy="${e.y}" r="4" fill="${C.sky}"/>`).join('');
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Photon energy hf', `${fmt(E)} eV`], ['Threshold f₀ = φ/h', `${fmt(phi / 0.4136)} × 10¹⁴ Hz`], ['Max electron KE', K > 0 ? `${fmt(K)} eV` : 'no emission'], ['Stopping potential', K > 0 ? `${fmt(K)} V` : '–']]);
    });
  };

  // Bohr hydrogen atom: transitions between levels.
  window.mountBohr = function (el, preset = {}) {
    const ui = shell(el, 'Try it: make hydrogen emit a photon', 'The electron drops from the upper to the lower level. The photon carries away the energy difference.',
      [{ key: 'u', label: 'Upper level n', min: 2, max: 7, step: 1, value: preset.u ?? 3 },
       { key: 'l', label: 'Lower level n', min: 1, max: 6, step: 1, value: preset.l ?? 2 }], 260);
    const draw = () => {
      const W = ui.svg.clientWidth || 320; let { u, l } = ui.p; if (l >= u) l = u - 1;
      const En = n => -13.6 / (n * n), Y = n => 230 - 210 * (1 - 1 / (n * n));
      const dE = En(u) - En(l), lam = 1240 / dE;
      const vis = lam >= 380 && lam <= 750, hue = vis ? wlHue(lam) : 0;
      const col = vis ? `hsl(${hue},90%,60%)` : C.dim;
      const series = { 1: 'Lyman (ultraviolet)', 2: 'Balmer (visible)', 3: 'Paschen (infrared)', 4: 'Brackett (infrared)', 5: 'Pfund (infrared)', 6: 'Humphreys (infrared)' }[l];
      const x0 = 60, x1 = W * 0.55, xm = (x0 + x1) / 2, yu = Y(u), yl = Y(l);
      let g = '';
      for (let n = 1; n <= 7; n++) g += `<line x1="${x0}" y1="${Y(n)}" x2="${x1}" y2="${Y(n)}" stroke="${n === u || n === l ? C.ink : C.dim}"/>` + (n <= 3 || n === u || n === l ? `<text x="${x0 - 8}" y="${Y(n) + 4}" text-anchor="end" fill="${C.ink}" font-size="11">n=${n}</text><text x="${x1 + 6}" y="${Y(n) + 4}" fill="#9aa4c7" font-size="10">${En(n).toFixed(2)} eV</text>` : '');
      g += `<line x1="${xm}" y1="${yu}" x2="${xm}" y2="${yl - 8}" stroke="${C.sky}" stroke-width="2.5"/><path d="M${xm - 6} ${yl - 10} L${xm} ${yl} L${xm + 6} ${yl - 10}" fill="${C.sky}"/>`;
      g += `<path d="M${xm + 10} ${(yu + yl) / 2} q8 -10 16 0 t16 0 t16 0 t16 0" stroke="${col === C.dim ? C.ink : col}" stroke-width="3" fill="none"/>`;
      g += `<rect x="${W * 0.82}" y="40" width="${W * 0.12}" height="170" rx="8" fill="${col}" fill-opacity="${vis ? 0.9 : 0.15}"/><text x="${W * 0.88}" y="228" text-anchor="middle" fill="${C.ink}" font-size="11">${vis ? 'visible' : lam < 380 ? 'ultraviolet' : 'infrared'}</text>`;
      ui.svg.innerHTML = g;
      readouts(ui.ro, [['Transition', `n = ${u} → ${l}`], ['Photon energy', `${fmt(dE)} eV`], ['Wavelength', `${fmt(lam, 0)} nm`], ['Series', series]]);
    };
    ui.onChange(draw); redrawOnResize(el, ui.svg, draw);
  };
}
