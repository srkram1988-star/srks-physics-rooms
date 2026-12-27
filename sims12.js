// Electrostatics, Griffiths 2.1: superposition (2.1.1), Coulomb's law (2.1.2), the field (2.1.3), continuous charge (2.1.4).
{
  const { C, f2, shell, readouts, loop, arrow } = window.SimKit;
  const { txt, ln, DASH, layout, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, viewFrom, makeProj, drag3D, add, mul, dotp, crv, seg, vec, lab, away, axes, comp, ROSE, GREEN } = window.Sims11Kit;
  const K = 8.9875517923e9;
  const sub = (a, b) => a.map((v, i) => v - b[i]), norm = a => Math.hypot(...a);
  const sci = v => { if (!isFinite(v)) return '∞'; const a = Math.abs(v); if (a === 0) return '0'; if (a >= 0.01 && a < 1e4) return f2(v, a < 1 ? 3 : 2).replace('-', '−'); const e = Math.floor(Math.log10(a)); return `${(v / 10 ** e).toFixed(2).replace('-', '−')} × 10^${e}`; };
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sn = v => sci(v).replace(/\^(-?\d+)/, (_, e) => e.split('').map(c => SUP[c]).join(''));
  const SCS = s => s.replace(/𝓇̂/g, '<tspan class="scr">r̂</tspan>').replace(/𝓇/g, '<tspan class="scr">r</tspan>');
  const SCH = s => s.replace(/𝓇̂/g, '<span class="scr">r̂</span>').replace(/𝓇/g, '<span class="scr">r</span>');
  const RO = (ui, items) => { readouts(ui.ro, items); ui.ro.innerHTML = SCH(ui.ro.innerHTML); };
  const cs = v => { const m = Math.max(...v.map(Math.abs)); if (!m) return '0'; const ps = []; ['x̂', 'ŷ', 'ẑ'].forEach((u, i) => { const c = v[i]; if (Math.abs(c) < m * 1e-3) return; ps.push((ps.length ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + sn(Math.abs(c)) + ' ' + u); }); return ps.join(''); };
  const HINT = 'Drag to turn any way · double-tap to reset';
  let gid = 0;
  // a charge drawn as a glowing ball with its sign
  const ball = (Pj, p, q, r = 11, lbl = '') => {
    const s = Pj(...p), c = q > 0 ? C.pos || '#f87171' : q < 0 ? '#38bdf8' : '#94a3b8', id = 'cb' + (++gid);
    return `<defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".75"/></radialGradient></defs>`
      + `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${r}" fill="url(#${id})" stroke="#070b1a" stroke-width="1.5"/>`
      + txt(s[0], s[1] + 4.5, q > 0 ? '+' : q < 0 ? '−' : '0', '#070b1a', 13)
      + (lbl ? txt(s[0], s[1] - r - 7, lbl, '#e2e8f0', 13) : '');
  };
  const plane = (Pj, L = 2.6) => { let g = ''; for (let i = -2; i <= 2; i++) { g += seg(Pj, [i * L / 2, -L, 0], [i * L / 2, L, 0], 'rgba(232,236,255,.07)', 1) + seg(Pj, [-L, i * L / 2, 0], [L, i * L / 2, 0], 'rgba(232,236,255,.07)', 1); } return g; };
  const setup = (el, title, note, ctrls, cols, yaw, elev) => {
    const ui = shell(el, title, note, ctrls); layout(el, ui, cols);
    ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    el.querySelectorAll('.meta, label > b ~ *, label').forEach(n => { if (n.tagName === 'LABEL') n.childNodes.forEach(c => { if (c.nodeType === 3 && c.textContent.includes('𝓇')) { const sp = document.createElement('span'); sp.innerHTML = SCH(c.textContent); c.replaceWith(sp); } }); else if (n.classList.contains('meta')) n.innerHTML = SCH(n.innerHTML); });
    const home = () => viewFrom(yaw, elev), V = home();
    return { ui, V, home };
  };

  /* ---------- 2.1.1 Superposition of forces on a test charge ---------- */
  const SPM = { three: 'Three source charges: each force alone', tip: 'Three source charges: add tip to tail', clock12: 'Clock face: 12 equal charges (Prob. 2.1a)', clock11: 'Clock face: the 6 o\'clock charge removed (Prob. 2.1b)' };
  window.mountSuperpose = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: superposition, one force from each source charge',
      'The test charge Q = +1 μC sits at P in the xy plane. Each source charge pushes or pulls on Q as if the others were not there (thin arrows). The real force is their vector sum (thick gold arrow). Move P with the sliders, change the charges, or pick a clock face from Griffiths Problem 2.1. Arrows are scaled to fit. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'three', options: Object.entries(SPM) },
       { key: 'q1', label: 'q₁ (μC)', min: -5, max: 5, step: 0.5, value: 3 },
       { key: 'q2', label: 'q₂ (μC)', min: -5, max: 5, step: 0.5, value: -2 },
       { key: 'q3', label: 'q₃ (μC)', min: -5, max: 5, step: 0.5, value: 2 },
       { key: 'px', label: 'P: x (m)', min: -1.5, max: 1.5, step: 0.05, value: 0.2 },
       { key: 'py', label: 'P: y (m)', min: -1.5, max: 1.5, step: 0.05, value: 0.3 }], 5, -20, 52);
    const paint = () => {
      const m = ui.p.m, Pj = makeProj(V, 92), P = [ui.p.px, ui.p.py, 0], clock = m.startsWith('clock');
      let src;
      if (clock) { const a = 1.3; src = Array.from({ length: 12 }, (_, i) => ({ q: ui.p.q1 || 1, p: [a * Math.sin(i * 30 * RAD), a * Math.cos(i * 30 * RAD), 0], n: (i || 12) + '' })); if (m === 'clock11') src = src.filter(s => s.n !== '6'); }
      else src = [{ q: ui.p.q1, p: [-1.1, -0.6, 0], n: 'q₁' }, { q: ui.p.q2, p: [1.1, -0.7, 0], n: 'q₂' }, { q: ui.p.q3, p: [0.1, 1.1, 0], n: 'q₃' }];
      const Qc = 1e-6, cols = [C.sky, ROSE, GREEN];
      const F = src.map(s => { const r = sub(P, s.p), d = norm(r); return d < 0.08 ? null : mul(r, K * s.q * 1e-6 * Qc / (d * d * d)); });
      if (F.some(f => !f)) { ui.svg.innerHTML = axes(Pj, 2) + txt(VW / 2, VH / 2, 'P is sitting on a source charge: move it away.', C.gold, 15); RO(ui, [['Net force on Q', '—']]); return; }
      const net = F.reduce(add, [0, 0, 0]), fn = norm(net), big = Math.max(fn, ...F.map(norm)), sc = big ? 1.25 / big : 0;
      let g = plane(Pj) + axes(Pj, 2.2);
      src.forEach(s => { g += seg(Pj, s.p, P, 'rgba(232,236,255,.13)', 1, DASH); });
      src.forEach((s, i) => { g += ball(Pj, s.p, s.q, clock ? 8 : 11, clock ? '' : `${s.n} = ${f2(s.q)} μC`); if (clock) g += lab(Pj, mul(s.p, 1.18), s.n, '#9aa4c7', 11); });
      if (m === 'tip') {
        let o = P;
        F.forEach((f, i) => { g += vec(Pj, o, mul(f, sc), cols[i], `F${i + 1}`, 2.6); o = add(o, mul(f, sc)); });
      } else if (!clock) F.forEach((f, i) => { g += vec(Pj, P, mul(f, sc), cols[i], `F${i + 1}`, 2.4, 0.9); });
      else F.forEach(f => { g += vec(Pj, P, mul(f, sc * 0.9), 'rgba(56,189,248,.55)', '', 1.6); });
      if (fn > big * 1e-6) g += vec(Pj, P, mul(net, sc), C.gold, 'F', 4);
      g += ball(Pj, P, 1, 9, 'Q');
      g += legend(clock ? [['rgba(56,189,248,.8)', 'Force from each charge', 'arrow'], [C.gold, 'Net force F', 'arrow']] : [[C.sky, 'F₁ from q₁ alone', 'arrow'], [ROSE, 'F₂ from q₂ alone', 'arrow'], [GREEN, 'F₃ from q₃ alone', 'arrow'], [C.gold, 'F = F₁ + F₂ + F₃', 'arrow']], 8, 8, 196);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const sum = F.reduce((a, f) => a + norm(f), 0);
      if (clock) RO(ui, [['Charges on the clock', `${src.length} × ${f2(ui.p.q1 || 1)} μC, 1.3 m from the centre`], ['Net force F', cs(net) + ' N'], ['|F|', sn(fn) + ' N'], ['kqQ/a² (one charge at the centre-to-rim distance)', sn(K * Math.abs(ui.p.q1 || 1) * 1e-12 / 1.69) + ' N'], ['Sum of the magnitudes', sn(sum) + ' N']]);
      else RO(ui, [['|F₁|, |F₂|, |F₃|', F.map(f => sn(norm(f))).join(', ') + ' N'], ['Net force F', cs(net) + ' N'], ['|F|', sn(fn) + ' N'], ['|F₁| + |F₂| + |F₃| (not the answer)', sn(sum) + ' N'], ['Direction of F', `${f2((Math.atan2(net[1], net[0]) / RAD + 360) % 360, 1)}° from +x`]]);
    };
    drag3D(ui, V, home, paint);
    ui.onChange(k => { if (k === 'm' && ui.p.m.startsWith('clock')) { const s = (key, v) => { ui.p[key] = v; const i = el.querySelector(`[data-k="${key}"]`); if (i) i.value = v; const b = el.querySelector(`[data-v="${key}"]`); if (b) b.textContent = '= ' + v; }; s('px', 0); s('py', 0); } paint(); }); paint();
  };

  /* ---------- 2.1.2 Coulomb's law ---------- */
  const CLM = { force: 'Position vectors and the forces', sep: 'Position and separation vectors only', graph: 'How F falls off with distance' };
  window.mountCoulomb = function (el, preset = {}) {
    const { ui, V, home } = setup(el, "Try it: Coulomb's law between two point charges",
      'The source charge q sits at position r′ and the test charge Q at position r, both measured from the origin O. The separation vector 𝓇 = r − r′ runs from q to Q. The force on Q points along 𝓇̂, the direction from q to Q: away from q for like charges, towards q for unlike charges. Q pulls on q with an equal and opposite force. Change the charges, the distance and the direction, and drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'force', options: Object.entries(CLM) },
       { key: 'q', label: 'Source q (μC)', min: -5, max: 5, step: 0.5, value: 2 },
       { key: 'Q', label: 'Test Q (μC)', min: -5, max: 5, step: 0.5, value: 1 },
       { key: 'r', label: 'Distance 𝓇 (m)', min: 0.2, max: 2, step: 0.05, value: 1 },
       { key: 'a', label: 'Direction of Q from q (°)', min: 0, max: 360, step: 5, value: 35 }], 4, -25, 30);
    const paint = () => {
      const m = ui.p.m, Pj = makeProj(V, 88), q = ui.p.q * 1e-6, Q = ui.p.Q * 1e-6, r = ui.p.r, a = ui.p.a * RAD;
      const rp = [-0.9, -0.5, 0.35], u = [Math.cos(a) * Math.cos(20 * RAD), Math.sin(a) * Math.cos(20 * RAD), Math.sin(20 * RAD)], R = add(rp, mul(u, r));
      const F = K * q * Q / (r * r), Fref = K * 25e-12 / 0.04, len = F ? Math.sign(F) * (0.35 + 1.0 * Math.min(1, Math.log10(1 + 9 * Math.abs(F) / (K * 25e-12)) / 1.0)) : 0;
      let g = plane(Pj) + axes(Pj, 2.2);
      const cut = (v, e = 0.15) => { const L = norm(v); return mul(v, Math.max(0, L - e) / L); };   // stop the arrowhead at the edge of the ball
      g += vec(Pj, [0, 0, 0], cut(rp), '#a78bfa', '', 2.4) + vec(Pj, [0, 0, 0], cut(R), '#cbd5f5', '', 2.4) + vec(Pj, add(rp, mul(u, 0.13)), cut(mul(u, r - 0.13)), C.sky, '', 3.2);
      g += away(Pj, mul(rp, 0.5), 'r′', '#a78bfa', Pj(...R), 16, 15) + away(Pj, mul(R, 0.5), 'r', '#cbd5f5', Pj(...rp), 16, 15);
      g += away(Pj, add(rp, mul(u, r * 0.6)), `𝓇 = ${f2(r)} m`, C.sky, Pj(0, 0, 0), 26, 13);
      const o = Pj(0, 0, 0); g += dot(o[0], o[1], '#e2e8f0', 3.5) + txt(o[0] - 12, o[1] + 16, 'O', '#e2e8f0', 13);
      if (m !== 'sep' && F) { g += vec(Pj, R, mul(u, len), C.gold, 'F on Q', 3.6) + vec(Pj, rp, mul(u, -len), GREEN, 'F on q', 3.6); }
      g += ball(Pj, rp, ui.p.q, 12, 'q') + ball(Pj, R, ui.p.Q, 12, 'Q');
      if (m === 'graph') {   // inset: F against 𝓇 for the present charges
        const x0 = VW - 230, y0 = VH - 150, w = 210, h = 120, fmax = Math.abs(K * q * Q) / 0.04 || 1;
        let path = ''; for (let i = 0; i <= 80; i++) { const rr = 0.2 + 1.8 * i / 80, y = y0 + h - h * Math.min(1, Math.abs(K * q * Q) / (rr * rr) / fmax); path += (i ? 'L' : 'M') + (x0 + w * (rr - 0.2) / 1.8).toFixed(1) + ' ' + y.toFixed(1); }
        const cx = x0 + w * (r - 0.2) / 1.8, cy = y0 + h - h * Math.min(1, Math.abs(F) / fmax);
        g += `<rect x="${x0 - 10}" y="${y0 - 22}" width="${w + 20}" height="${h + 46}" rx="8" fill="rgba(7,11,26,.82)" stroke="rgba(232,236,255,.15)"/>` + ln(x0, y0 + h, x0 + w, y0 + h, 'rgba(232,236,255,.5)', 1) + ln(x0, y0, x0, y0 + h, 'rgba(232,236,255,.5)', 1)
          + `<path d="${path}" fill="none" stroke="${C.sky}" stroke-width="2"/>` + dot(cx, cy, C.gold, 5) + txt(x0 + w / 2, y0 - 8, '|F| against 𝓇: inverse square', '#e2e8f0', 11.5) + txt(x0 + w, y0 + h + 15, '𝓇 →', '#9aa4c7', 11, 'end');
      }
      g += legend([['#a78bfa', 'r′: position of the source q', 'arrow'], ['#cbd5f5', 'r: position of the test charge Q', 'arrow'], [C.sky, '𝓇 = r − r′: from q to Q', 'arrow']].concat(m === 'sep' ? [] : [[C.gold, 'Force on Q', 'arrow'], [GREEN, 'Force on q (equal, opposite)', 'arrow']]), 8, 8, 226);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const kind = !F ? 'no force (a charge is zero)' : F > 0 ? 'repulsive (like charges)' : 'attractive (unlike charges)';
      const v3 = a => `(${a.map(c => f2(c)).join(', ')}) m`.replace(/-/g, '−');
      if (m === 'sep') RO(ui, [['Position of q: r′', v3(rp)], ['Position of Q: r', v3(R)], ['𝓇 = r − r′', v3(sub(R, rp))], ['|𝓇|', f2(r) + ' m'], ['𝓇̂ = 𝓇/|𝓇|', cs(u)]]);
      else RO(ui, [['|F| = k|qQ|/𝓇²', sn(Math.abs(F)) + ' N'], ['Type', kind], ['Force on Q', cs(mul(u, F)) + ' N'], ['𝓇 = r − r′', v3(sub(R, rp))], ['|F| if 𝓇 were doubled', sn(Math.abs(F) / 4) + ' N (one quarter)']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2.1.3 The electric field: Example 2.1 and Problem 2.2 ---------- */
  const EFM = { ex21: 'Two equal charges +q, +q (Example 2.1)', pr22: 'Equal and opposite +q, −q (Problem 2.2)', map: 'Field map in the xz plane (+q, +q)', mapd: 'Field map in the xz plane (+q, −q)' };
  window.mountEField = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the electric field above a pair of charges',
      'Two charges sit on the x axis at x = ±d/2, and P is a height z above their midpoint. E₁ and E₂ are the fields of each charge alone; E is their vector sum. For equal charges the sideways parts cancel; for opposite charges the upward parts cancel. The field map shows E at many points at once. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'ex21', options: Object.entries(EFM) },
       { key: 'q', label: 'q (nC)', min: 1, max: 10, step: 0.5, value: 4 },
       { key: 'd', label: 'Separation d (m)', min: 0.2, max: 2.4, step: 0.05, value: 1.4 },
       { key: 'z', label: 'Height z of P (m)', min: 0.1, max: 2.2, step: 0.05, value: 0.9 }], 3, -10, 18);
    const paint = () => {
      const m = ui.p.m, Pj = makeProj(V, 92, 0.6), q = ui.p.q * 1e-9, d = ui.p.d, z = ui.p.z, opp = m === 'pr22' || m === 'mapd';
      const S = [{ p: [-d / 2, 0, 0], q }, { p: [d / 2, 0, 0], q: opp ? -q : q }], P = [0, 0, z];
      const Ef = X => S.map(s => { const r = sub(X, s.p), n = norm(r); return mul(r, K * s.q / (n * n * n)); });
      let g = axes(Pj, 2.2);
      if (m.startsWith('map')) {
        for (let x = -2; x <= 2.001; x += 0.333) for (let h = -1.2; h <= 2.2; h += 0.333) {
          const X = [x, 0, h]; if (S.some(s => norm(sub(X, s.p)) < 0.2)) continue;
          const E = Ef(X).reduce(add, [0, 0, 0]), e = norm(E), L = 0.26 * Math.min(1, 0.25 + Math.log10(1 + e / 5) / 2.2);
          g += vec(Pj, sub(X, mul(E, L / e / 2)), mul(E, L / e), `rgba(56,189,248,${Math.min(0.95, 0.35 + Math.log10(1 + e) / 5).toFixed(2)})`, '', 1.5);
        }
        g += seg(Pj, [0, 0, -1.2], [0, 0, 2.2], 'rgba(253,230,138,.35)', 1.2, DASH);
      }
      const [E1, E2] = Ef(P), E = add(E1, E2), big = Math.max(norm(E1), norm(E)), sc = 1.1 / big;
      if (!m.startsWith('map')) {
        S.forEach(s => { g += seg(Pj, s.p, P, 'rgba(232,236,255,.3)', 1.2, DASH); });
        g += vec(Pj, P, mul(E1, sc), C.sky, 'E₁', 2.6, 0.95) + vec(Pj, P, mul(E2, sc), ROSE, 'E₂', 2.6, 0.95);
        g += seg(Pj, add(P, mul(E1, sc)), add(P, mul(E, sc)), 'rgba(244,114,182,.35)', 1.2, DASH) + seg(Pj, add(P, mul(E2, sc)), add(P, mul(E, sc)), 'rgba(56,189,248,.35)', 1.2, DASH);
      }
      g += vec(Pj, P, mul(E, sc), C.gold, 'E', 4);
      g += lab(Pj, [0.12, 0, z / 2], 'z', '#cbd5f5', 13, 10) + seg(Pj, [-d / 2, 0, -0.18], [d / 2, 0, -0.18], 'rgba(232,236,255,.45)', 1) + lab(Pj, [0, 0, -0.36], 'd', '#cbd5f5', 13);
      g += ball(Pj, S[0].p, 1, 11, '+q') + ball(Pj, S[1].p, opp ? -1 : 1, 11, opp ? '−q' : '+q');
      const pp = Pj(...P); g += dot(pp[0], pp[1], C.ink, 5) + txt(pp[0] + 14, pp[1] - 8, 'P', C.ink, 14);
      g += legend([[C.sky, 'E₁: left charge alone', 'arrow'], [ROSE, 'E₂: right charge alone', 'arrow'], [C.gold, 'E = E₁ + E₂', 'arrow']], 8, 8, 190);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const r2 = z * z + d * d / 4, exact = opp ? K * q * d / r2 ** 1.5 : K * 2 * q * z / r2 ** 1.5, far = opp ? K * q * d / z ** 3 : K * 2 * q / (z * z);
      RO(ui, [['E₁ + E₂ at P', cs(E) + ' N/C'], [opp ? 'Formula: kqd/(z² + d²/4)^(3/2), along x̂' : 'Formula: 2kqz/(z² + d²/4)^(3/2), along ẑ', sn(exact) + ' N/C'],
        [opp ? 'Far away (z ≫ d): kqd/z³' : 'Far away (z ≫ d): k(2q)/z²', sn(far) + ' N/C'], ['Far-away value ÷ exact', f2(far / exact, 3)], ['Force on a 1 nC test charge at P', sn(exact * 1e-9) + ' N']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2.1.4 Continuous charge: chop into dq and add ---------- */
  const CDM = { line: 'Line segment of length 2L (Example 2.2)', ring: 'Circular ring of radius R (Problem 2.5)', disk: 'Flat disk of radius R (Problem 2.6)' };
  window.mountContCharge = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: a continuous charge, chopped into pieces dq',
      'The charge is chopped into N small pieces. Each piece dq acts like a point charge and gives a little field dE at P (faint arrows, drawn enlarged). One piece is picked out with its separation vector 𝓇 (gold) and its dE (pink). Add all the dE as vectors: the sideways parts cancel and the sum approaches the exact integral as N grows. λ = 1 nC/m for the line and ring, σ = 1 nC/m² for the disk. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Charge distribution', value: preset.m || 'line', options: Object.entries(CDM) },
       { key: 'L', label: 'Size L or R (m)', min: 0.3, max: 2, step: 0.05, value: 1.2 },
       { key: 'z', label: 'Height z of P (m)', min: 0.1, max: 2.2, step: 0.05, value: 1 },
       { key: 'N', label: 'Number of pieces N', min: 2, max: 40, step: 1, value: 8 }], 3, -28, 22);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, Pj = makeProj(V, 92, 0.5), L = ui.p.L, z = ui.p.z, N = ui.p.N, P = [0, 0, z], lam = 1e-9;
      const pcs = [];   // {p: centre, dq}
      if (m === 'line') for (let i = 0; i < N; i++) { const x = -L + (i + 0.5) * 2 * L / N; pcs.push({ p: [x, 0, 0], dq: lam * 2 * L / N, a: [x - L / N, 0, 0], b: [x + L / N, 0, 0] }); }
      else if (m === 'ring') for (let i = 0; i < N; i++) { const f = (i + 0.5) * 2 * Math.PI / N; pcs.push({ p: [L * Math.cos(f), L * Math.sin(f), 0], dq: lam * 2 * Math.PI * L / N, f }); }
      else { const M = Math.max(6, N); for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const s = (i + 0.5) * L / N, f = (j + 0.5) * 2 * Math.PI / M; pcs.push({ p: [s * Math.cos(f), s * Math.sin(f), 0], dq: lam * s * (L / N) * (2 * Math.PI / M), s, f }); } }
      const dE = pcs.map(c => { const r = sub(P, c.p), n = norm(r); return mul(r, K * c.dq / (n * n * n)); });
      const E = dE.reduce(add, [0, 0, 0]);
      const exact = m === 'line' ? K * lam * 2 * L / (z * Math.sqrt(z * z + L * L)) : m === 'ring' ? K * lam * 2 * Math.PI * L * z / (z * z + L * L) ** 1.5 : 2 * Math.PI * K * lam * (1 - z / Math.sqrt(z * z + L * L));
      const big = Math.max(...dE.map(norm)), sc = 1.0 / Math.max(norm(E), 1e-30), scd = 0.75 / big;
      let g = axes(Pj, 2.2);
      if (m === 'line') g += seg(Pj, [-L, 0, 0], [L, 0, 0], 'rgba(248,113,113,.35)', 7);
      else if (m === 'ring') g += crv(Pj, u => [L * Math.cos(u * 2 * Math.PI), L * Math.sin(u * 2 * Math.PI), 0], 90, 'rgba(248,113,113,.35)', 7);
      else { g += `<polygon points="${Array.from({ length: 72 }, (_, i) => Pj(L * Math.cos(i * 5 * RAD), L * Math.sin(i * 5 * RAD), 0)).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="rgba(248,113,113,.16)" stroke="rgba(248,113,113,.5)" stroke-width="1.4"/>`; for (let i = 1; i < N; i++) g += crv(Pj, u => [i * L / N * Math.cos(u * 2 * Math.PI), i * L / N * Math.sin(u * 2 * Math.PI), 0], 60, 'rgba(248,113,113,.22)', 0.8); }
      const k = Math.floor(t * 1.6) % pcs.length;
      pcs.forEach((c, i) => { const s = Pj(...c.p); g += `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${i === k ? 6 : m === 'disk' ? 2.2 : 3.6}" fill="${i === k ? C.gold : '#f87171'}" stroke="#070b1a" stroke-width="1"/>`; });
      if (pcs.length <= 160) dE.forEach((e, i) => { if (i !== k) g += vec(Pj, P, mul(e, scd), 'rgba(244,114,182,.28)', '', 1.2); });
      g += vec(Pj, pcs[k].p, sub(P, pcs[k].p), 'rgba(253,230,138,.8)', '𝓇', 2) + vec(Pj, P, mul(dE[k], scd), ROSE, 'dE', 2.8);
      g += vec(Pj, P, mul(E, sc), C.gold, 'E', 4);
      const pp = Pj(...P); g += dot(pp[0], pp[1], C.ink, 5) + txt(pp[0] - 14, pp[1] - 8, 'P', C.ink, 14);
      g += legend([['rgba(253,230,138,.9)', '𝓇: from the piece dq to P', 'arrow'], [ROSE, 'dE: one piece (enlarged)', 'arrow'], [C.gold, 'E = sum of all the dE', 'arrow']], 8, 8, 206);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      const F = { line: 'Exact: 2kλL/(z√(z² + L²))', ring: 'Exact: kλ(2πR)z/(z² + R²)^(3/2)', disk: 'Exact: 2πkσ[1 − z/√(z² + R²)]' }[m];
      const tot = pcs.reduce((a, c) => a + c.dq, 0);
      RO(ui, [['Total charge', sn(tot) + ' C'], [`Sum of ${pcs.length} pieces: E`, cs(E) + ' N/C'], [F, sn(exact) + ' N/C'], ['Error of the sum', f2(Math.abs(E[2] - exact) / exact * 100, 2) + ' %'], ['Point-charge value kQ/z²', sn(K * tot / (z * z)) + ' N/C']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    if (!still) loop(el, dt => { const k0 = Math.floor(t * 1.6); t += dt; if (Math.floor(t * 1.6) !== k0) paint(); });
  };

  window.Sims12Kit = { K, sub, norm, sci, sn, cs, SCS, SCH, RO, HINT, ball, plane, setup };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { superpose: window.mountSuperpose, coulomb: window.mountCoulomb, efield: window.mountEField, contcharge: window.mountContCharge });
}
