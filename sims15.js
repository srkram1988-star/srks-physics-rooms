// Electrostatics, Griffiths 2.4: work to move a charge (2.4.1), energy of point charges (2.4.2), energy of a continuous distribution (2.4.3, 2.4.4).
{
  const { C, f2, shell, loop } = window.SimKit;
  const { txt, ln, DASH, layout, still } = window.Sims9Kit;
  const { VW, VH, RAD, dot, legend, makeProj, drag3D, add, mul, crv, seg, vec, lab, away, axes, ROSE, GREEN } = window.Sims11Kit;
  const { K, sub, norm, sn, SCS, RO, HINT, ball, plane, setup } = window.Sims12Kit;
  const { graph2 } = window.Sims14Kit;
  const VIO = '#a78bfa';
  const lerp = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);

  /* ---------- 2.4.1 The work it takes to move a charge ---------- */
  const WM = { straight: 'Straight path from a to b', detour: 'A long detour from a to b', round: 'There and back again (a → b → a)', inf: 'From far away to b: W = QV(b)' };
  window.mountWorkMove = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the work needed to move a test charge',
      'A source charge q sits at the origin. You carry a test charge Q from a to b, slowly, pushing with the force −QE that just balances the electric force QE (like lifting a brick at steady speed). The pink arrow is your push and the blue arrow is the electric force. The work you do depends only on the end points: compare the paths. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Path', value: preset.m || 'straight', options: Object.entries(WM) },
       { key: 'q', label: 'Source q (nC)', min: -5, max: 5, step: 0.5, value: 3 },
       { key: 'Q', label: 'Test charge Q (nC)', min: -3, max: 3, step: 0.5, value: 1 },
       { key: 'rb', label: 'b: distance from q (m)', min: 0.5, max: 2.4, step: 0.05, value: 0.8 },
       { key: 'fb', label: 'b: angle (°)', min: 0, max: 120, step: 5, value: 90 }], 4, -30, 32);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, q = ui.p.q * 1e-9, Q = ui.p.Q * 1e-9, Pj = makeProj(V, 80);
      const A = [2 * Math.cos(-40 * RAD), 2 * Math.sin(-40 * RAD), 0], B = [ui.p.rb * Math.cos(ui.p.fb * RAD), ui.p.rb * Math.sin(ui.p.fb * RAD), 0];
      const E = p => { const r = Math.max(norm(p), 0.08); return mul(p, K * q / r ** 3); };
      const det = u => add(lerp(A, B, u), add(mul(lerp(A, B, u), 0.9 * Math.sin(Math.PI * u)), [0, 0, 1.4 * Math.sin(Math.PI * u)]));
      const Far = mul(B, 3 / ui.p.rb);
      const path = m === 'straight' ? u => lerp(A, B, u) : m === 'detour' ? det : m === 'round' ? u => (u < 0.5 ? lerp(A, B, 2 * u) : det(2 - 2 * u)) : u => lerp(Far, B, u);
      const n = 600, Wc = [0];
      for (let i = 0; i < n; i++) { const p = path(i / n), p2 = path((i + 1) / n), mid = mul(add(p, p2), 0.5), dl = sub(p2, p); Wc.push(Wc[i] - Q * (E(mid)[0] * dl[0] + E(mid)[1] * dl[1] + E(mid)[2] * dl[2])); }
      if (m === 'round') { const big = Math.max(...Wc.map(Math.abs)); if (Math.abs(Wc[n]) < 1e-3 * big) Wc[n] = 0; }
      const u = (t / 5) % 1, k = Math.round(u * n), w = path(u);
      const Va = K * q / norm(A), Vb = K * q / norm(B), Vfar = K * q / 3;
      const Wtot = m === 'inf' ? Q * Vb : Wc[n], Wnow = m === 'inf' ? Wc[k] + Q * Vfar : Wc[k];
      let g = plane(Pj) + axes(Pj, 2.4);
      g += crv(Pj, path, 120, 'rgba(253,230,138,.85)', 2.4);
      if (m === 'inf') g += seg(Pj, Far, mul(Far, 1.25), 'rgba(253,230,138,.6)', 2.4, DASH) + away(Pj, mul(Far, 1.3), 'from ∞', C.gold, Pj(0, 0, 0), 10, 12);
      g += ball(Pj, [0, 0, 0], ui.p.q, 13, 'q');
      if (m !== 'inf') g += dot(Pj(...A)[0], Pj(...A)[1], C.ink, 5) + away(Pj, A, 'a', C.ink, Pj(0, 0, 0), 14);
      g += dot(Pj(...B)[0], Pj(...B)[1], C.ink, 5) + away(Pj, B, 'b', C.ink, Pj(0, 0, 0), 14);
      const F = mul(E(w), Q), Fm = norm(F) || 1, Fs = 0.4 * (0.6 + Math.min(1.4, 0.6 / Math.max(0.3, norm(w)) ** 2)) / Fm;
      if (ui.p.Q !== 0 && ui.p.q !== 0) { g += vec(Pj, w, mul(F, -Fs), ROSE, 'you: −QE', 3) + vec(Pj, w, mul(F, Fs), C.sky, 'QE', 2.4); }
      g += ball(Pj, w, ui.p.Q, 9, '');
      g += legend([[C.gold, 'Path of Q', 'line'], [ROSE, 'Your push −QE', 'arrow'], [C.sky, 'Electric force QE', 'arrow']], 8, 8, 200);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [['Work done so far', sn(Wnow) + ' J'], [m === 'round' ? 'Work for the round trip' : 'Work for the whole path', sn(m === 'round' ? Wc[n] : Wtot) + ' J'],
        m === 'inf' ? ['Q V(b), V(∞) = 0', sn(Q * Vb) + ' J'] : ['Q[V(b) − V(a)]', sn(m === 'round' ? 0 : Q * (Vb - Va)) + ' J'], ['V(a), V(b)', `${m === 'inf' ? '0 (at ∞)' : sn(Va) + ' V'}, ${sn(Vb)} V`],
        ['Meaning', (m === 'round' ? Wc[n] : Wtot) > 0 ? 'you do positive work: energy is stored' : (m === 'round' ? Math.abs(Wc[n]) < 1e-13 : Math.abs(Wtot) < 1e-13) ? 'no net work' : 'the field does the work: you hold Q back']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    if (!still) loop(el, dt => { t += dt; paint(); });
  };

  /* ---------- 2.4.2 Assembling point charges one by one ---------- */
  const AS = { square: 'Square: −q, +q, −q, then +q (Prob. 2.31)', same: 'Square: four equal charges +q', line: 'Line of four alternating charges (Prob. 2.33 idea)', pair: 'Two charges +q and −q' };
  window.mountAssemble = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the work to assemble point charges',
      'Bring the charges in from far away, one at a time, and nail each one down. The first is free. Each later one costs q × (potential of the charges already there). The thin lines join every pair: red for a pair that costs work (like charges), blue for a pair that gives work back (unlike charges). The total is the sum over pairs and does not depend on the order. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Charges', value: preset.m || 'square', options: Object.entries(AS) },
       { key: 'q', label: 'q (nC)', min: 0.5, max: 5, step: 0.5, value: 2 },
       { key: 'a', label: 'Side or spacing a (m)', min: 0.4, max: 1.4, step: 0.05, value: 1 },
       { key: 'n', label: 'Charges brought in so far', min: 1, max: 4, step: 1, value: 4 }], 4, -30, 35);
    let t = 0;
    const paint = () => {
      const m = ui.p.m, q = ui.p.q * 1e-9, a = ui.p.a, Pj = makeProj(V, 85), h = a / 2;
      const S = m === 'square' ? [[-h, h, 0, -1], [h, h, 0, 1], [h, -h, 0, -1], [-h, -h, 0, 1]] : m === 'same' ? [[-h, h, 0, 1], [h, h, 0, 1], [h, -h, 0, 1], [-h, -h, 0, 1]]
        : m === 'line' ? [[-3 * h, 0, 0, 1], [-h, 0, 0, -1], [h, 0, 0, 1], [3 * h, 0, 0, -1]] : [[-h, 0, 0, 1], [h, 0, 0, -1]];
      const N = Math.min(ui.p.n, S.length), P = S.map(s => s.slice(0, 3)), Qs = S.map(s => s[3] * q);
      const pairW = (i, j) => K * Qs[i] * Qs[j] / norm(sub(P[i], P[j]));
      const step = j => { let w = 0; for (let i = 0; i < j; i++) w += pairW(i, j); return w; };
      let tot = 0; for (let j = 0; j < N; j++) tot += step(j);
      let half = 0; for (let i = 0; i < N; i++) { let Vi = 0; for (let j = 0; j < N; j++) if (j !== i) Vi += K * Qs[j] / norm(sub(P[i], P[j])); half += 0.5 * Qs[i] * Vi; }
      const last = N - 1, u = Math.min(1, (t % 4) / 3), dir = norm(P[last]) > 1e-9 ? mul(P[last], 1 / norm(P[last])) : [0, -1, 0], start = add(P[last], add(mul(dir, 2.2), [0, 0, 1.2]));
      const here = N > 1 ? lerp(start, P[last], 1 - (1 - u) ** 2) : P[0];
      let g = plane(Pj);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const pos = Qs[i] * Qs[j] > 0, end = j === last ? here : P[j]; g += seg(Pj, P[i], end, pos ? 'rgba(248,113,113,.6)' : 'rgba(56,189,248,.6)', j === last ? 2.2 : 1.4, j === last ? DASH : ''); if (j === last && u >= 1) g += lab(Pj, mul(add(P[i], P[j]), 0.5), (pos ? '+' : '−') + sn(Math.abs(pairW(i, j))) + ' J', pos ? '#fca5a5' : '#7dd3fc', 11, 0, -6); }
      for (let i = 0; i < N - 1; i++) g += ball(Pj, P[i], Qs[i], 12, `q${'₁₂₃₄'[i]}`);
      g += ball(Pj, here, Qs[last], 12, `q${'₁₂₃₄'[last]}`);
      for (let i = N; i < S.length; i++) g += `<circle cx="${Pj(...P[i])[0].toFixed(1)}" cy="${Pj(...P[i])[1].toFixed(1)}" r="10" fill="none" stroke="rgba(232,236,255,.3)" stroke-dasharray="3 3"/>`;
      g += legend([['rgba(248,113,113,.8)', 'Pair costs work (like charges)', 'line'], ['rgba(56,189,248,.8)', 'Pair gives work back (unlike)', 'line']], 8, 8, 230);
      g += txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
      ui.svg.innerHTML = SCS(g);
      RO(ui, [[`Work to bring in q${'₁₂₃₄'[last]}`, N === 1 ? '0 (no field yet)' : sn(step(last)) + ' J'], ['Total so far: Σ pairs kqᵢqⱼ/𝓇ᵢⱼ', sn(tot) + ' J'], ['Same total from ½ Σ qᵢV(rᵢ)', sn(half) + ' J'], ['In units of kq²/a', N === 1 ? '0' : f2(tot / (K * q * q / a), 3)], ['Meaning', tot > 0 ? 'positive: you must do work, energy is stored' : tot < 0 ? 'negative: the charges pull together, energy is released' : 'zero']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
    if (!still) loop(el, dt => { t += dt; paint(); });
  };

  /* ---------- 2.4.3 / 2.4.4 Energy stored in the field ---------- */
  const ED = { shell: 'Spherical shell (Example 2.9)', ball: 'Uniform solid sphere (Prob. 2.34)', two: 'Shells: +q at R, −q at 2R (Prob. 2.36)', point: 'A point charge (section 2.4.4)' };
  window.mountEDensity = function (el, preset = {}) {
    const ui = shell(el, 'Try it: where the energy (ε₀/2)E² sits',
      'The energy per unit volume of the field is (ε₀/2)E². The curve is the energy in a thin spherical layer at radius r, per metre of thickness: (ε₀/2)E² × 4πr². The shaded area is the energy inside a sphere of radius a. Push a outwards: the shaded area grows towards the total W, which matches ½∫ρV dτ. For a point charge the curve blows up at r → 0 and the total is infinite.',
      [{ type: 'select', key: 'm', label: 'Charge', value: preset.m || 'shell', options: Object.entries(ED) },
       { key: 'q', label: 'Charge q (nC)', min: 0.5, max: 5, step: 0.5, value: 2 },
       { key: 'R', label: 'Radius R (m)', min: 0.3, max: 1.2, step: 0.05, value: 0.8 },
       { key: 'a', label: 'Integrate out to a (m)', min: 0.05, max: 4, step: 0.05, value: 2 }]);
    layout(el, ui, 3); ui.svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`); ui.svg.style.aspectRatio = '600 / 400';
    const paint = () => {
      const m = ui.p.m, q = ui.p.q * 1e-9, R = ui.p.R, a = ui.p.a, kq2 = K * q * q;
      const u = r => { if (r <= 0) return Infinity; if (m === 'shell') return r < R ? 0 : kq2 / (2 * r * r); if (m === 'ball') return r < R ? kq2 * r ** 4 / (2 * R ** 6) : kq2 / (2 * r * r); if (m === 'two') return r < R || r > 2 * R ? 0 : kq2 / (2 * r * r); return kq2 / (2 * r * r); };
      const Win = A => { if (m === 'shell') return A <= R ? 0 : kq2 / 2 * (1 / R - 1 / A); if (m === 'ball') return A <= R ? kq2 * A ** 5 / (10 * R ** 6) : kq2 / (10 * R) + kq2 / 2 * (1 / R - 1 / A); if (m === 'two') return A <= R ? 0 : kq2 / 2 * (1 / R - 1 / Math.min(A, 2 * R)); return Infinity; };
      const Wt = m === 'shell' ? kq2 / (2 * R) : m === 'ball' ? 3 * kq2 / (5 * R) : m === 'two' ? kq2 / (4 * R) : Infinity;
      const half = m === 'point' ? 0 : Wt;
      const top = 1.15 * kq2 / (2 * R * R);
      const { g: gg, px, py } = graph2([{ f: u, c: VIO, w: 2.6 }], 0, 4.2, 0, top, { cur: a, xl: 'r (m) →', marks: m === 'point' ? [] : m === 'two' ? [[R, 'R'], [2 * R, '2R']] : [[R, 'R']] });
      let d = `M${px(0.001).toFixed(1)} ${py(0).toFixed(1)}`; const lo = m === 'point' ? 0.02 : 0.001;
      for (let i = 0; i <= 200; i++) { const r = lo + (a - lo) * i / 200; d += `L${px(r).toFixed(1)} ${py(u(r)).toFixed(1)}`; }
      d += `L${px(a).toFixed(1)} ${py(0).toFixed(1)}Z`;
      let g = `<path d="${d}" fill="rgba(167,139,250,.25)" stroke="none"/>` + gg;
      g += txt(px(a) + 6, py(top) + 14, 'a', C.gold, 13, 'start');
      if (m === 'point') g += txt(px(0.15) + 6, py(top) + 30, '↑ grows without limit as r → 0', ROSE, 12, 'start');
      g += legend([[VIO, 'Energy per unit radius (ε₀/2)E² 4πr²', 'line']], VW - 290, 8, 270);
      ui.svg.innerHTML = SCS(g);
      const wi = Win(a);
      RO(ui, [['Energy inside radius a', isFinite(wi) ? sn(wi) + ' J' : '∞ (diverges at r → 0)'], ['Total W = (ε₀/2)∫E² dτ', isFinite(Wt) ? sn(Wt) + ' J' : '∞'], ['½ ∫ρV dτ (or ½ Σ qᵢVᵢ)', sn(half) + ' J' + (m === 'point' ? ' (no other charges)' : '')], ['Fraction inside a', isFinite(Wt) ? f2(100 * wi / Wt, 1) + ' %' : '—'], ['Energy outside radius a', m === 'point' ? sn(kq2 / (2 * a)) + ' J (finite)' : sn(Wt - wi) + ' J']]);
    };
    ui.onChange(paint); paint();
  };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { workmove: window.mountWorkMove, assemble: window.mountAssemble, edensity: window.mountEDensity });
}
