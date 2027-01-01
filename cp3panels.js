// Computational Physics Module 3 (numerical methods for experiments): the kit for graphs and steps (window.NumKit) and ten panels.
// Every number in a panel is worked out by the method itself, with the same formulas as in the notes. Nothing is drawn from a stored answer.
{
  const X = window.EXTRA_SIMS = window.EXTRA_SIMS || {}, PI = Math.PI;
  const C = { sky: '#38bdf8', gold: '#fbbf24', red: '#f87171', good: '#4ade80', violet: '#a78bfa', ink: '#e8ecff', mute: '#aab4d4', grid: 'rgba(232,236,255,.11)', axis: 'rgba(232,236,255,.55)' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), f1 = v => (+v).toFixed(1);
  const neg = s => String(s).replace(/-/g, '−'), SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' }, sup = n => String(n).replace(/./g, c => SUP[c]), sub = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
  // a number for people: d significant digits, powers of ten for very small and very large ones
  const num = (v, d = 4) => { if (typeof v !== 'number') return String(v); if (!isFinite(v)) return '–'; if (v === 0) return '0'; const a = Math.abs(v); if (a < 1e-4 || a >= 1e6) { const e = Math.floor(Math.log10(a) + 1e-12), m = (v / 10 ** e).toFixed(Math.min(2, d - 1)); return neg(m) + ' × 10' + sup(e); } return neg(String(+v.toPrecision(d))); };
  const fix = (v, d = 2) => neg((Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d));
  const T = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.s || 15}" fill="${o.c || C.ink}" text-anchor="${o.a || 'middle'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.x ? ' ' + o.x : ''}>${esc(s)}</text>`;
  const L = (x1, y1, x2, y2, c = C.axis, w = 2, x = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
  const PL = (q, c, w = 2.5, x = '') => q.length < 2 ? '' : `<polyline points="${q.map(a => f1(a[0]) + ',' + f1(a[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
  const PG = (q, c, x = '') => `<polygon points="${q.map(a => f1(a[0]) + ',' + f1(a[1])).join(' ')}" fill="${c}" ${x}/>`;
  const O = (x, y, r, c, e = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" ${e}/>`;
  const R = (x, y, w, h, c, r = 0, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}" fill="${c}" ${e}/>`;
  const defs = id => `<defs>
    <linearGradient id="${id}wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#141d35"/></linearGradient>
    <linearGradient id="${id}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98350"/><stop offset=".5" stop-color="#9a683a"/><stop offset="1" stop-color="#6f4722"/></linearGradient>
    <linearGradient id="${id}metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef2f7"/><stop offset=".4" stop-color="#a9b4c4"/><stop offset="1" stop-color="#566275"/></linearGradient>
    <linearGradient id="${id}cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#dfe5ec"/><stop offset="1" stop-color="#9aa6b5"/></linearGradient>
    <linearGradient id="${id}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9ecb" stop-opacity=".8"/><stop offset="1" stop-color="#0c3f66" stop-opacity=".95"/></linearGradient>
    <linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b9bd0"/><stop offset="1" stop-color="#cfe6f5"/></linearGradient>
    <linearGradient id="${id}soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a42"/><stop offset="1" stop-color="#4b361f"/></linearGradient>
    <linearGradient id="${id}grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9a45"/><stop offset="1" stop-color="#2f5f27"/></linearGradient>
    <radialGradient id="${id}red" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb4a8"/><stop offset=".45" stop-color="#e0402f"/><stop offset="1" stop-color="#7a130b"/></radialGradient>
    <radialGradient id="${id}steel" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#aeb9c8"/><stop offset="1" stop-color="#3d4756"/></radialGradient>
    <radialGradient id="${id}glow"><stop offset="0" stop-color="#fff7cc"/><stop offset=".4" stop-color="#fde047" stop-opacity=".7"/><stop offset="1" stop-color="#fde047" stop-opacity="0"/></radialGradient></defs>`;
  const room = (id, w, h, y) => R(0, 0, w, h, `url(#${id}wall)`) + (y ? R(0, y, w, h - y, `url(#${id}wood)`) + R(0, y, w, 3, '#e2b77f', 0, 'opacity=".6"') : '');

  const nice = (a, b, n = 5) => { const d = (b - a) / n, e = 10 ** Math.floor(Math.log10(d)), m = d / e, s = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e, q = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9 * s; v += s) q.push(Math.abs(v) < s * 1e-9 ? 0 : +v.toPrecision(12)); return q; };
  // A graph. o: x, y = [low, high], xl, yl = names with units, w, h, log = true for powers of ten on both axes, lx / ly for one of them
  const plot = o => {
    const w = o.w || 600, h = o.h || 440, l = o.l || 64, r = 18, t = o.t || 34, b = 50, lx = o.log || o.lx, ly = o.log || o.ly, [x0, x1] = o.x, [y0, y1] = o.y;
    const X = v => l + ((lx ? Math.log10(Math.max(v, 1e-300)) : v) - x0) / (x1 - x0) * (w - l - r), Y = v => h - b - ((ly ? Math.log10(Math.max(v, 1e-300)) : v) - y0) / (y1 - y0) * (h - t - b);
    const pow = (a, z) => { const s = Math.max(1, Math.ceil((z - a) / 7)), q = []; for (let e = Math.ceil(a); e <= z; e += s) q.push(e); return q; };
    let s = '';
    for (const v of lx ? pow(x0, x1) : nice(x0, x1, o.nx || 6)) { const q = X(lx ? 10 ** v : v); s += L(q, t, q, h - b, C.grid, 1) + T(q, h - b + 20, lx ? '10' + sup(v) : neg(v), { c: C.mute }); }
    for (const v of ly ? pow(y0, y1) : nice(y0, y1, o.ny || 5)) { const q = Y(ly ? 10 ** v : v); s += L(l, q, w - r, q, C.grid, 1) + T(l - 8, q + 5, ly ? '10' + sup(v) : neg(v), { a: 'end', c: C.mute }); }
    const ax = !lx && !ly && y0 < 0 && y1 > 0 ? L(l, Y(0), w - r, Y(0), C.axis, 1.5) : '';
    s += ax + L(l, t, l, h - b, C.axis, 1.5) + L(l, h - b, w - r, h - b, C.axis, 1.5) + T((l + w - r) / 2, h - 10, o.xl || 'x') + T(10, 20, o.yl || 'y', { a: 'start' });
    const id = 'np' + Math.random().toString(36).slice(2, 8);
    return { X, Y, base: s, w, h, l, r, t, b, x: o.x, y: o.y, clip: q => `<clipPath id="${id}"><rect x="${l}" y="${t}" width="${w - l - r}" height="${h - t - b}"/></clipPath><g clip-path="url(#${id})">${q}</g>`,
      fn: (f, c, wd = 2.5, e = '', a = x0, z = x1, n = 160) => { const q = []; for (let i = 0; i <= n; i++) { const v = a + (z - a) * i / n, y = f(v); if (isFinite(y)) q.push([X(v), clamp(Y(y), -4000, 4000)]); } return PL(q, c, wd, e); },
      pts: (q, c, r0 = 5, e = '') => q.map(([a, v]) => O(X(a), clamp(Y(v), -4000, 4000), r0, c, e)).join(''), line: (q, c, wd = 2.5, e = '') => PL(q.map(([a, v]) => [X(a), clamp(Y(v), -4000, 4000)]), c, wd, e),
      ix: px => x0 + (px - l) / (w - l - r) * (x1 - x0), iy: py => y0 + (h - b - py) / (h - t - b) * (y1 - y0) };
  };
  // names of the curves, written on the graph in their own colours
  const key = (x, y, list, a = 'start') => list.map(([s, c], i) => T(x, y + 21 * i, s, { c, a, w: 600 })).join('');

  let gid = 0;
  // The common frame: drop-downs, numbers, one sentence, one or two pictures, buttons, sliders, a table.
  const frame = (el, c, preset = {}) => {
    const id = 'nk' + (++gid), p = {}, D = c.drops || [], S = c.sliders || [], K = c.checks || [];
    D.forEach(d => { p[d.k] = String(preset[d.k] ?? d.v); }); S.forEach(d => { p[d.k] = clamp(+(preset[d.k] ?? d.v), d.min, d.max); }); K.forEach(d => { p[d.k] = !!+(preset[d.k] ?? d.v); });
    if (el._nk) el._nk.stop(); if (el._clock) el._clock.stop();
    el.classList.add('ct');
    const two = c.two !== false, sv = n => `<div class="ct-scene"><svg viewBox="0 0 ${c.vw || 600} ${c.vh || 440}" role="img" aria-label="${esc(c.title.replace('Try it: ', '') + (n ? ': graph' : ''))}"></svg></div>`;
    el.innerHTML = `<h3>${esc(c.title)}</h3><p class="meta">${esc(c.intro)}</p>
      ${D.length || K.length ? `<div class="ct-drops">${D.map(d => `<label>${esc(d.label)}<select data-k="${d.k}">${d.opts.map(([v, l]) => `<option value="${v}"${v === p[d.k] ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`).join('')}${K.map(d => `<label class="ct-check"><input type="checkbox" data-k="${d.k}"${p[d.k] ? ' checked' : ''}> ${esc(d.label)}</label>`).join('')}</div>` : ''}
      <div class="readouts ct-ro"></div><div class="nd-say ct-say" aria-live="polite"></div>
      <div class="ct-pair stm-pair">${sv(0)}${two ? sv(1) : ''}</div><div class="stm-bar ct-btns"></div>
      ${S.length ? `<div class="controls">${S.map(d => `<label>${esc(d.label)}: <b data-o="${d.k}"></b><input type="range" data-k="${d.k}" aria-label="${esc(d.label)}" min="${d.min}" max="${d.max}" step="${d.step || 1}" value="${p[d.k]}"></label>`).join('')}</div>` : ''}<div class="nk-table"></div>`;
    const $ = s => el.querySelector(s), svgs = el.querySelectorAll('.ct-scene svg'), cbs = [], fmt = Object.fromEntries(S.map(d => [d.k, d.f || (v => num(v))]));
    const out = k => { const o = $(`[data-o="${k}"]`); if (o) o.textContent = fmt[k](p[k]); };
    const ui = { id, p, el, a: svgs[0], b: svgs[1], $, onChange: f => cbs.push(f), fire: k => cbs.forEach(f => f(k)),
      set: (k, v, keep) => { const n = $(`[data-k="${k}"]`); if (n && n.type === 'range') { v = clamp(v, +n.min, +n.max); if (!keep) v = +(+n.min + Math.round((v - n.min) / n.step) * n.step).toPrecision(10); } p[k] = v; if (n) n.value = v; out(k); },
      range: (k, a, z, s) => { const n = $(`[data-k="${k}"]`); n.min = a; n.max = z; n.step = s; },
      say: s => { const n = $('.ct-say'); if (n.textContent !== s) n.textContent = s; },
      ro: list => { $('.ct-ro').innerHTML = list.map(([l, v]) => `<div>${esc(l)}<b>${esc(typeof v === 'number' ? (Number.isInteger(v) && Math.abs(v) < 1e6 ? neg(v) : num(v)) : v)}</b></div>`).join(''); },
      table: (head, rows, on = -1) => { $('.nk-table').innerHTML = rows.length ? `<div class="tablewrap"><table class="mdtable"><thead><tr>${head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${i === on ? ' class="on"' : ''}>${r.map(x => `<td>${esc(typeof x === 'number' ? num(x, 6) : x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''; },
      btn: (label, f, ghost = true) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (ghost ? ' ghost' : ''); b.textContent = label; b.addEventListener('click', f); $('.ct-btns').append(b); return b; },
      // hit(x, y) says what was touched (or null), move(what, x, y) moves it
      drag: (svg, hit, move) => { let on = null; const pt = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; }; svg.style.touchAction = 'pan-y';
        svg.addEventListener('pointerdown', e => { on = hit(...pt(e)); if (on == null) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); move(on, ...pt(e)); });
        svg.addEventListener('pointermove', e => { if (on != null) move(on, ...pt(e)); else if (e.pointerType === 'mouse') svg.style.cursor = hit(...pt(e)) == null ? '' : 'grab'; });
        ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { on = null; })); svg.addEventListener('touchmove', e => { if (on != null) e.preventDefault(); }, { passive: false }); } };
    Object.keys(p).forEach(out);
    el.querySelectorAll('[data-k]').forEach(n => n.addEventListener(n.type === 'range' ? 'input' : 'change', () => { p[n.dataset.k] = n.type === 'checkbox' ? n.checked : n.type === 'range' ? +n.value : n.value; out(n.dataset.k); ui.fire(n.dataset.k); }));
    el._nk = { stop() {}, ui }; return ui;
  };
  // Shows a list of steps one after another. build() makes the list, draw(step, index, list) shows one.
  const stepper = (ui, build, draw, start = 0) => {
    let F = build(), i = Math.min(start, F.length - 1), on = false, timer = 0, seen = true;
    const halt = () => { on = false; clearTimeout(timer); };
    const paint = () => { draw(F[i], i, F); pb.textContent = on ? '❚❚ Pause' : i >= F.length - 1 ? '↻ Run again' : '▶ Run'; bb.disabled = !i; nb.disabled = i >= F.length - 1; };
    const tick = () => { clearTimeout(timer); if (on) timer = setTimeout(() => { if (!ui.el.isConnected) return halt(); if (seen && !document.hidden) { if (i < F.length - 1) i++; if (i >= F.length - 1) halt(); paint(); } tick(); }, 1200); };
    const nb = ui.btn('Next step', () => { halt(); if (i < F.length - 1) i++; paint(); }, false), bb = ui.btn('Back', () => { halt(); if (i) i--; paint(); });
    const pb = ui.btn('▶ Run', () => { if (on) halt(); else { if (i >= F.length - 1) i = 0; on = true; } paint(); tick(); }); ui.btn('Start again', () => { halt(); i = 0; paint(); });
    if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(ui.a);
    const api = { reset(k) { halt(); F = build(); i = Math.min(k ?? 0, F.length - 1); paint(); }, end() { halt(); i = F.length - 1; paint(); }, get i() { return i; }, get frames() { return F; } };
    ui.el._nk = { stop: halt, api, ui }; paint(); return api;
  };
  const lsq = q => { const n = q.length, s = (f) => q.reduce((a, v) => a + f(v), 0), sx = s(v => v[0]), sy = s(v => v[1]), sxx = s(v => v[0] ** 2), sxy = s(v => v[0] * v[1]), a1 = (n * sxy - sx * sy) / (n * sxx - sx * sx), a0 = (sy - a1 * sx) / n, my = sy / n, S = s(v => (v[1] - a0 - a1 * v[0]) ** 2), St = s(v => (v[1] - my) ** 2); return { a0, a1, S, r2: St ? 1 - S / St : 1, sx, sy, sxx, sxy, n }; };
  const diffs = y => { const d = [y.slice()]; while (d[d.length - 1].length > 1) { const u = d[d.length - 1]; d.push(u.slice(1).map((v, i) => +(v - u[i]).toPrecision(12))); } return d; };
  const trap = (f, a, b, n) => { const h = (b - a) / n; let s = (f(a) + f(b)) / 2; for (let i = 1; i < n; i++) s += f(a + i * h); return s * h; };
  const simp = (f, a, b, n) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  // a cup of tea on a table with a probe and its display; T in °C
  const cup = (id, T0, shown, label, tr = 30) => { const hot = clamp((T0 - tr) / 60, 0, 1), m = (a, b) => Math.round(a + (b - a) * hot);
    return defs(id) + room(id, 600, 440, 330) + `<ellipse cx="238" cy="362" rx="150" ry="20" fill="#000" opacity=".35"/>` + `<path d="M318 205 C400 190 405 300 306 292" fill="none" stroke="url(#${id}cup)" stroke-width="18"/>` + `<path d="M140 180 H330 L308 340 Q235 362 162 340 Z" fill="url(#${id}cup)"/><ellipse cx="235" cy="180" rx="95" ry="19" fill="#eef2f6"/><ellipse cx="235" cy="183" rx="84" ry="14" fill="rgb(${m(120, 165)},${m(62, 82)},${m(30, 34)})"/>`
      + [[-36, 0], [0, 12], [36, -4]].map(([x, y]) => `<path d="M${235 + x} ${160 + y} q-16 -24 0 -46 t0 -46" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${(0.42 * hot).toFixed(2)}"/>`).join('')
      + `<path d="M268 186 L322 60 Q334 40 360 46 L440 70" fill="none" stroke="#1f2937" stroke-width="5"/>` + L(266, 190, 288, 138, `url(#${id}metal)`, 6) + R(420, 50, 156, 92, '#1b2333', 12, 'stroke="#55627a" stroke-width="3"') + R(434, 64, 128, 44, '#b9d3a5', 5) + T(498, 96, shown, { s: 27, c: '#14240f', w: 700 }) + T(498, 130, label, { s: 15, c: '#dbe4ff' }); };
  window.NumKit = { C, T, L, PL, PG, O, R, defs, room, plot, key, frame, stepper, num, fix, neg, sup, sub, clamp, nice, lsq, diffs, trap, simp, cup, esc };

  /* ---------- 1. Discretisation: a thermometer that reads only now and then ---------- */
  X.n3sample = (el, preset) => {
    const ui = frame(el, { title: 'Try it: readings of a cup of tea', intro: 'The tea cools all the time, but the instrument stores a reading only now and then, and shows only some digits. The blue curve is the real temperature. The yellow points are all that the computer gets.',
      drops: [{ k: 'd', label: 'Smallest step of the display', v: '1', opts: [['0.1', '0.1 °C'], ['1', '1 °C'], ['5', '5 °C']] }], sliders: [{ k: 'h', label: 'Time between two readings', min: 1, max: 30, v: 10, f: v => v + ' min' }] }, preset);
    const p = ui.p, Ta = 30, T0 = 90, tau = 22, M = 60, real = t => Ta + (T0 - Ta) * Math.exp(-t / tau), rd = v => Math.round(v / +p.d) * +p.d; let t = 0;
    const dig = () => +p.d < 1 ? 1 : 0;
    const step = dt => { t = Math.min(M, t + dt * 4); draw(); };
    const draw = () => {
      const all = []; for (let u = 0; u <= M + 1e-9; u += p.h) all.push([u, rd(real(u))]); const now = all.filter(q => q[0] <= t + 1e-9), last = now[now.length - 1];
      let gap = 0, at = 0; const end = all[all.length - 1][0]; for (let u = 0; u <= end; u += 0.25) { const i = Math.min(all.length - 2, Math.floor(u / p.h)), a = all[i], b = all[i + 1], v = b ? a[1] + (b[1] - a[1]) * (u - a[0]) / p.h : a[1], e = Math.abs(v - real(u)); if (e > gap) { gap = e; at = u; } }
      const g = plot({ x: [0, M], y: [20, 100], xl: 'Time t (min)', yl: 'Temperature T (°C)' });
      ui.a.innerHTML = cup(ui.id, real(t), last[1].toFixed(dig()) + ' °C', `read at ${last[0]} min`);
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.fn(real, C.sky, 3, '', 0, Math.max(t, 0.01)) + g.line(now, C.gold, 2.5) + g.pts(now, C.gold, 6) + O(g.X(t), g.Y(real(t)), 5, C.sky) + key(580, 60, [['real temperature', C.sky], ['stored readings', C.gold]], 'end');
      ui.ro([['Time', fix(t, 1) + ' min'], ['Real temperature', fix(real(t), 2) + ' °C'], ['Last reading', last[1].toFixed(dig()) + ' °C'], ['Readings in one hour', all.length], ['Largest gap between line and curve', fix(gap, 2) + ' °C']]);
      ui.say(`One reading every ${p.h} min, rounded to ${p.d} °C. In the record the straight lines miss the real curve by up to ${fix(gap, 2)} °C (at about ${fix(at, 0)} min).`);
    };
    window.SimClock.loop(el, step, { active: () => t < M }); ui.onChange(() => draw()); draw();
    ui.el._nk.go = v => { t = v; draw(); };
  };

  /* ---------- 2. Truncation and rounding in a Taylor series ---------- */
  X.n3taylor = (el, preset) => {
    const ui = frame(el, { title: 'Try it: two errors in cos x', intro: 'The computer adds the series cos x = 1 − x²/2! + x⁴/4! − … and stops after a few terms. That is the truncation error. It also keeps only some digits of every number. That is the rounding error.',
      sliders: [{ k: 'd', label: 'Angle', min: 0, max: 360, step: 5, v: 50, f: v => v + '°' }, { k: 'n', label: 'Number of terms', min: 1, max: 14, v: 4 }, { k: 's', label: 'Digits kept in every number', min: 3, max: 15, v: 6 }] }, preset);
    const p = ui.p, rnd = v => +v.toPrecision(p.s), series = (x, n, r = v => v) => { let t = 1, s = 1; const q = [[1, 1]]; for (let k = 1; k < n; k++) { t = r(-t * x * x / ((2 * k - 1) * (2 * k))); s = r(s + t); q.push([t, s]); } return q; };
    const draw = () => { const x = p.d * PI / 180, ex = Math.cos(x), q = series(x, p.n, rnd), v = q[q.length - 1][1], ideal = series(x, 14), full = series(x, 14, rnd);
      const g = plot({ x: [0, 360], y: [-2.2, 2.2], xl: 'Angle (degrees)', yl: 'cos x', nx: 7 }), e = plot({ x: [0, 15], y: [-16, 3], ly: true, xl: 'Number of terms', yl: 'Size of the error', nx: 7 });
      ui.a.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip(g.fn(a => Math.cos(a * PI / 180), C.sky, 3) + g.fn(a => { const s = series(a * PI / 180, p.n); return s[s.length - 1][1]; }, C.gold, 2.5) + L(g.X(p.d), g.t, g.X(p.d), 390, C.mute, 1.5, 'stroke-dasharray="5 5"') + O(g.X(p.d), g.Y(v), 7, C.gold) + O(g.X(p.d), g.Y(ex), 4.5, C.sky)) + key(580, 54, [['cos x', C.sky], [`first ${p.n} term${p.n > 1 ? 's' : ''}`, C.gold]], 'end');
      const er = (a, i) => [i + 1, Math.max(Math.abs(a[1] - ex), 1e-16)];
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + e.base + e.clip(e.line(ideal.map(er), C.violet, 2, 'stroke-dasharray="6 5"') + e.line(full.map(er), C.gold, 2.5) + e.pts(full.map(er), C.gold, 4) + e.pts([er(q[q.length - 1], p.n - 1)], C.red, 8)) + key(580, 54, [[`with ${p.s} digits`, C.gold], ['with 16 digits', C.violet]], 'end');
      ui.ro([['x in radians', num(x, 7)], ['Sum of the terms', num(v, p.s)], ['Exact value', num(ex, 9)], ['Error', num(v - ex, 3)]]);
      const floor = Math.abs(v - ex), tr = Math.abs(ideal[p.n - 1][1] - ex); ui.say(floor < 1e-15 ? 'The sum agrees with the exact value in all digits that we can see.' : tr > 3 * 10 ** -p.s ? `The truncation error rules here: the terms that were left out add up to about ${num(tr, 2)}. Take more terms.` : `The truncation error is only ${num(tr, 2)}. What is left comes from rounding to ${p.s} digits. More terms do not help now.`);
      ui.table(['Term', 'Value of the term', 'Sum so far'], q.map((a, i) => [i ? `${i % 2 ? '−' : '+'} x${sup(2 * i)}/${2 * i}!` : '1', num(a[0], p.s), num(a[1], p.s)]));
    }; ui.onChange(draw); draw();
  };

  /* ---------- 3. The forward difference table ---------- */
  const DATA = {
    fall: { n: 'Falling ball, strobe photo every 0.1 s', x: [0, 0.1, 0.2, 0.3, 0.4, 0.5], y: [0, 4.9, 19.6, 44.1, 78.4, 122.5], xl: 't (s)', yl: 's (cm)', end: 'The second differences are all 9.8 cm and the third are zero. So s is a polynomial of degree 2 in t, and Δ²s = g h² = 980 cm/s² × (0.1 s)² = 9.8 cm.' },
    sq: { n: 'y = x²', x: [1, 2, 3, 4, 5], y: [1, 4, 9, 16, 25], end: 'For y = x² the second differences are constant: 2! = 2.' },
    cu: { n: 'y = x³', x: [1, 2, 3, 4, 5, 6], y: [1, 8, 27, 64, 125, 216], end: 'For y = x³ the third differences are constant: 3! = 6. The fourth are zero.' },
    sin: { n: 'y = sin x, four decimals', x: [45, 50, 55, 60], y: [0.7071, 0.766, 0.8192, 0.866], xl: 'x (°)', end: 'The differences become small quickly. So a few terms of Newton’s formula are enough.' },
    bad: { n: 'y = x³ with one wrong reading', x: [1, 2, 3, 4, 5, 6], y: [1, 8, 27, 67, 125, 216], end: 'The reading 67 should be 64. An error e = 3 spreads like the binomial coefficients: e, −3e, 3e, −e in the third differences. A table shows a wrong reading at once.' } };
  X.n3table = (el, preset) => {
    const ui = frame(el, { title: 'Try it: build a difference table', intro: 'Each number is the lower left neighbour minus the upper left neighbour. Press Next step and work out the number yourself before you look.', drops: [{ k: 'd', label: 'Data', v: 'fall', opts: Object.entries(DATA).map(([k, v]) => [k, v.n]) }] }, preset);
    const id = ui.id, build = () => { const D = DATA[ui.p.d], d = diffs(D.y), F = [{ k: 0, i: -1 }]; for (let k = 1; k < d.length; k++) for (let i = 0; i < d[k].length; i++) F.push({ k, i }); return F.map(f => ({ ...f, D, d })); };
    const S = stepper(ui, build, (f, n, F) => {
      const { D, d } = f, N = D.y.length, last = n === F.length - 1, cw = 540 / (N + 1), ch = 340 / N, cx = k => 52 + cw * (k + 0.42), cy = (k, i) => 92 + ch * (i + k / 2);
      let s = R(0, 0, 600, 440, '#f4efe2', 12) + R(0, 0, 600, 52, '#2b3a5c', 12) + R(0, 30, 600, 22, '#2b3a5c'); ['x', 'y', ...[...Array(N - 1).keys()].map(k => 'Δ' + (k ? sup(k + 1) : '') + 'y')].forEach((h, k) => { s += T(k ? cx(k - 1) + cw * 0.5 : 36, 34, h, { s: 18, w: 700 }); });
      const put = (k, i, v, on) => T(cx(k) + cw * 0.5, cy(k, i) + 6, neg(v), { s: N > 5 ? 16 : 18, c: on ? '#9a3412' : '#1e293b', w: on ? 700 : 500 });
      const shown = (k, i) => k < f.k || (k === f.k && i <= f.i); if (f.k) { const a = [cx(f.k - 1) + cw * 0.5, cy(f.k - 1, f.i)], b = [a[0], cy(f.k - 1, f.i + 1)], c = [cx(f.k) + cw * 0.5, cy(f.k, f.i)]; [a, b].forEach((q, j) => { s += R(q[0] - cw * 0.44, q[1] - 15, cw * 0.88, 30, j ? '#bfe3c9' : '#f9cfc4', 7) + L(q[0] + cw * 0.44, q[1], c[0] - cw * 0.44, c[1], '#64748b', 2); }); s += R(c[0] - cw * 0.44, c[1] - 16, cw * 0.88, 32, '#fde68a', 7, 'stroke="#d97706" stroke-width="2"'); }
      for (let i = 0; i < N; i++) s += T(36, cy(0, i) + 6, neg(D.x[i]), { s: 16, c: '#475569' }); d.forEach((c, k) => c.forEach((v, i) => { if (shown(k, i)) s += put(k, i, v, k === f.k && i === f.i); }));
      ui.a.innerHTML = s;
      if (ui.p.d === 'fall') { const y0 = 44, sc = 2.85; ui.b.innerHTML = defs(id) + R(0, 0, 600, 440, `url(#${id}wall)`, 12) + R(128, 22, 68, 400, '#ecd9a8', 3) + [...Array(14).keys()].map(k => L(196, y0 + k * 10 * sc, k % 5 ? 182 : 172, y0 + k * 10 * sc, '#4b3a1d', 1.5) + (k % 5 ? '' : T(168, y0 + k * 10 * sc + 5, k * 10, { c: '#4b3a1d', a: 'end', s: 14 }))).join('') + T(170, 436, 'cm', { s: 13, c: '#f4efe2' }) + D.y.map((v, i) => { const y = y0 + v * sc, hot = f.k === 1 && (i === f.i || i === f.i + 1); return O(270, y, 13, `url(#${id}red)`, `opacity="${hot ? 1 : 0.55}"`) + T(300, y + 5, `t = ${D.x[i].toFixed(1)} s`, { a: 'start', s: 15 }); }).join('') + D.y.slice(1).map((v, i) => f.k > 1 || (f.k === 1 && i <= f.i) ? L(420, y0 + D.y[i] * sc + 2, 420, y0 + v * sc - 2, i === f.i && f.k === 1 ? C.gold : C.mute, 4) + T(434, y0 + (D.y[i] + v) / 2 * sc + 5, `Δs = ${d[1][i]} cm`, { a: 'start', s: 15, c: i === f.i && f.k === 1 ? C.gold : C.ink }) : '').join(''); }
      else { const ys = D.y, m = Math.max(...ys), lo = Math.min(...ys), g = plot({ x: [D.x[0] - (D.x[1] - D.x[0]) * 0.3, D.x[N - 1] + (D.x[1] - D.x[0]) * 0.3], y: [lo - (m - lo) * 0.1, m + (m - lo) * 0.1], xl: D.xl || 'x', yl: D.yl || 'y' }); ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.line(D.x.map((v, i) => [v, ys[i]]), C.mute, 1.5, 'stroke-dasharray="5 5"') + g.pts(D.x.map((v, i) => [v, ys[i]]), C.sky, 6) + (f.k === 1 ? L(g.X(D.x[f.i]), g.Y(ys[f.i]), g.X(D.x[f.i + 1]), g.Y(ys[f.i]), C.gold, 2) + L(g.X(D.x[f.i + 1]), g.Y(ys[f.i]), g.X(D.x[f.i + 1]), g.Y(ys[f.i + 1]), C.gold, 4) : ''); }
      const nm = (k, i) => (k ? 'Δ' + (k > 1 ? sup(k) : '') : '') + 'y' + sub(i), W = v => v < 0 ? `(${neg(v)})` : neg(v);
      ui.say(last ? D.end : f.k ? `${nm(f.k, f.i)} = ${nm(f.k - 1, f.i + 1)} − ${nm(f.k - 1, f.i)} = ${neg(d[f.k - 1][f.i + 1])} − ${W(d[f.k - 1][f.i])} = ${neg(d[f.k][f.i])}` : `${N} readings at equal steps h = ${num(D.x[1] - D.x[0])}. They give differences up to order ${N - 1}.`);
      ui.ro([['Readings', N], ['Step h', num(D.x[1] - D.x[0])], ['Order now', f.k || '–'], ['Numbers still to find', F.length - 1 - n]]);
    }); ui.onChange(() => S.reset());
  };

  /* ---------- 4. Newton's forward formula ---------- */
  const TAB = {
    vap: { n: 'Vapour pressure of water', x: [20, 30, 40, 50, 60], y: [2.339, 4.247, 7.384, 12.352, 19.946], xl: 'Temperature (°C)', yl: 'Vapour pressure (kPa)', p: 0.5 },
    sin: { n: 'sin 45°, 50°, 55°, 60° (CSIR-NET December 2016)', x: [45, 50, 55, 60], y: [0.7071, 0.766, 0.8192, 0.866], xl: 'x (°)', yl: 'sin x', p: 1.4, f: x => Math.sin(x * PI / 180) },
    ht: { n: 'Height of a falling body (minor paper, November 2025)', x: [0, 1, 2, 3, 4], y: [100, 95, 80, 55, 20], xl: 't (s)', yl: 'Height (m)', p: 1.7 },
    gas: { n: 'Pressure and volume of a gas (November 2025)', x: [1, 2, 3, 4, 5], y: [10, 5.2, 3.6, 2.9, 2.4], xl: 'V (litre)', yl: 'P (atm)', p: 0.5 } };
  X.n3newton = (el, preset) => {
    const ui = frame(el, { title: 'Try it: Newton’s forward formula, term by term', intro: 'The curve of order n goes exactly through the first n + 1 points. Move the red point along x, also beyond the table. You can drag it in the graph.', drops: [{ k: 'd', label: 'Data', v: 'vap', opts: Object.entries(TAB).map(([k, v]) => [k, v.n]) }],
      sliders: [{ k: 'p', label: 'p = (x − x₀)/h', min: -0.6, max: 4.6, step: 0.05, v: 0.5, f: v => fix(v, 2) }, { k: 'n', label: 'Highest difference used', min: 1, max: 4, v: 2, f: v => 'Δ' + (v > 1 ? sup(v) : '') + 'y₀' }] }, preset);
    const p = ui.p; let g;
    const draw = () => { const D = TAB[p.d], N = D.x.length, d = diffs(D.y).map(c => c[0]), h = D.x[1] - D.x[0], n = Math.min(p.n, N - 1), P = (q, m) => { let c = 1, s = d[0]; const t = [d[0]]; for (let k = 1; k <= m; k++) { c *= (q - k + 1) / k; t.push(c * d[k]); s += c * d[k]; } return { s, t }; };
      const r = P(p.p, n), x = D.x[0] + p.p * h, lo = Math.min(...D.y), hi = Math.max(...D.y), q = D.x.map((v, i) => [v, D.y[i]]);
      g = plot({ x: [D.x[0] - 0.7 * h, D.x[N - 1] + 0.7 * h], y: [lo - 0.3 * (hi - lo), hi + 0.3 * (hi - lo)], xl: D.xl, yl: D.yl });
      const cols = [C.mute, '#7dd3fc', C.violet, C.good, C.gold];
      ui.a.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip([...Array(n).keys()].map(k => g.fn(v => P((v - D.x[0]) / h, k + 1).s, cols[k + 1], k + 1 === n ? 3.5 : 1.6, k + 1 === n ? '' : 'stroke-dasharray="6 5"')).join('') + g.pts(q, '#64748b', 7) + g.pts(q.slice(0, n + 1), C.sky, 7) + L(g.X(x), g.t, g.X(x), 390, C.red, 1.5, 'stroke-dasharray="4 5"') + O(g.X(x), g.Y(r.s), 8, C.red)) + (p.d === 'gas' ? key(300, 56, [['points used', C.sky], ['points not used', '#8fa0bd']]) : key(84, 56, [['points used', C.sky], ['points not used', '#8fa0bd']]));
      let acc = 0; const B = plot({ x: [-0.6, n + 0.6], y: [lo - 0.3 * (hi - lo), hi + 0.3 * (hi - lo)], xl: 'Terms added so far', yl: D.yl, nx: 1 });
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + B.base.replace(/<text[^>]*y="410\.0"[^>]*>[^<]*<\/text>/g, '') + B.clip(r.t.map((t, k) => { const a = acc; acc += t; const w = 300 / (n + 1), x0 = B.X(k) - w / 2; return k ? R(x0, B.Y(Math.max(a, acc)), w, Math.max(2, Math.abs(B.Y(a) - B.Y(acc))), t >= 0 ? C.good : C.red, 3) + L(x0 - 20, B.Y(a), x0 + w, B.Y(a), C.mute, 1) : R(x0, B.Y(acc), w, B.Y(Math.max(0, lo - 0.3 * (hi - lo))) - B.Y(acc), C.sky, 3); }).join('')) + r.t.map((_, k) => T(B.X(k), 411, k ? '+ Δ' + (k > 1 ? sup(k) : '') : 'y₀')).join('');
      const out = p.p < 0 || p.p > N - 1; ui.ro([['x', num(x)], ['p', fix(p.p, 2)], ['y(x)', num(r.s, 5)], ...(D.f ? [['True value', num(D.f(x), 5)]] : []), ['Last term', num(r.t[n], 3)]]);
      ui.say(out ? `x = ${num(x)} lies outside the table. This is extrapolation: the curves of different order run apart, so do not trust the value.` : `y = ${r.t.map((t, k) => (k ? (t < 0 ? ' − ' : ' + ') + num(Math.abs(t), 4) : num(t, 4))).join('')} = ${num(r.s, 5)}. The last term shows how much one more order changes the result.`);
      let c = 1; ui.table(['Term', 'Factor', 'Difference', 'Value'], r.t.map((t, k) => { if (k) c *= (p.p - k + 1) / k; return [['y₀', 'p Δy₀', 'p(p−1)/2! Δ²y₀', 'p(p−1)(p−2)/3! Δ³y₀', 'p(p−1)(p−2)(p−3)/4! Δ⁴y₀'][k], num(c, 4), num(d[k], 5), num(t, 5)]; })); };
    ui.onChange(k => { if (k === 'd') { ui.set('p', TAB[p.d].p); ui.set('n', 2); } draw(); }); ui.drag(ui.a, x => g && x > g.l ? 1 : null, (_, x) => { const D = TAB[p.d]; ui.set('p', (g.ix(x) - D.x[0]) / (D.x[1] - D.x[0])); draw(); }); draw();
  };

  /* ---------- 5. Least squares: a spring with loads ---------- */
  const coil = (x, y0, y1, n, w, c) => { let d = `M${x} ${f1(y0)} V${f1(y0 + 8)}`; const H = (y1 - y0 - 16) / n; for (let i = 0; i < n; i++) { const a = y0 + 8 + i * H; d += ` C${x + w} ${f1(a)} ${x + w} ${f1(a + H * 0.5)} ${x} ${f1(a + H * 0.5)} S${x - w} ${f1(a + H)} ${x} ${f1(a + H)}`; } return `<path d="${d} V${f1(y1)}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`; };
  X.n3fit = (el, preset) => {
    const ui = frame(el, { title: 'Try it: the line with the smallest squares', intro: 'A spring is loaded and its length is read six times. Turn and shift the line until the sum S of the red squares is as small as you can make it. Then press Best line. You can drag each reading up or down.',
      sliders: [{ k: 'a', label: 'Slope a₁', min: 0, max: 0.1, step: 0.001, v: 0.03, f: v => fix(v, 4) + ' cm/g' }, { k: 'b', label: 'Intercept a₀', min: 6, max: 20, step: 0.1, v: 15, f: v => fix(v, 2) + ' cm' }, { k: 'i', label: 'Load on the spring', min: 0, max: 5, v: 3, f: v => v * 50 + ' g' }] }, preset);
    const p = ui.p, D0 = [12.1, 14.4, 17.2, 19.4, 22.1, 24.3], Y = [...D0], id = ui.id, M = i => i * 50; let g;
    const draw = () => { const q = Y.map((y, i) => [M(i), y]), b = lsq(q), S = q.reduce((s, [x, y]) => s + (y - p.b - p.a * x) ** 2, 0), sc = 11, top = 62, y1 = top + Y[p.i] * sc;
      g = plot({ x: [-20, 290], y: [4, 32], xl: 'Load m (g)', yl: 'Length of the spring (cm)' }); const k = (g.X(100) - g.X(0)) / 100, ky = Math.abs(g.Y(1) - g.Y(0));
      ui.a.innerHTML = defs(id) + room(id, 600, 440, 400) + `<ellipse cx="170" cy="412" rx="120" ry="10" fill="#000" opacity=".35"/>` + R(80, 392, 190, 16, `url(#${id}metal)`, 4) + R(100, 30, 12, 364, `url(#${id}metal)`, 4) + R(100, 40, 170, 12, `url(#${id}metal)`, 4) + R(330, 52, 54, 346, '#ecd9a8', 3) + [...Array(31).keys()].map(v => L(330, top + v * sc, v % 5 ? 342 : 350, top + v * sc, '#4b3a1d', v % 5 ? 1 : 2) + (v % 5 ? '' : T(354, top + v * sc + 5, v, { a: 'start', s: 14, c: '#4b3a1d' }))).join('') + coil(240, 52, y1, 13, 17, '#c3ccd8') + L(222, y1, 330, y1, C.gold, 2, 'stroke-dasharray="6 4"') + (p.i ? L(240, y1, 240, y1 + 12, '#c3ccd8', 4) + [...Array(p.i).keys()].map(j => R(214, y1 + 12 + j * 12, 52, 11, `url(#${id}metal)`, 2)).join('') : O(240, y1 + 5, 5, '#c3ccd8')) + T(492, 200, `m = ${M(p.i)} g`, { s: 20, w: 700 }) + T(492, 232, `length ${fix(Y[p.i], 1)} cm`, { s: 20, c: C.gold, w: 700 });
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip(q.map(([x, y], i) => { const e = y - p.b - p.a * x, s = Math.abs(e) * ky, yy = Math.min(g.Y(y), g.Y(p.b + p.a * x)), side = e * p.a > 0 ? -1 : 1; return R(side > 0 ? g.X(x) : g.X(x) - s, yy, s, s, 'rgba(248,113,113,.28)', 0, 'stroke="#f87171" stroke-width="1.5"'); }).join('') + g.fn(x => p.b + p.a * x, C.gold, 3) + q.map((r, i) => O(g.X(r[0]), g.Y(r[1]), i === p.i ? 9 : 7, C.sky, i === p.i ? 'stroke="#fff" stroke-width="2"' : '')).join(''));
      ui.ro([['S = Σ[y − (a₀ + a₁x)]²', num(S, 4) + ' cm²'], ['Smallest possible S', num(b.S, 4) + ' cm²'], ['Best a₁', num(b.a1, 4) + ' cm/g'], ['Best a₀', num(b.a0, 4) + ' cm'], ['Spring constant g/a₁', b.a1 > 0 ? num(9.8 / (b.a1 * 10), 4) + ' N/m' : '–']]);
      ui.say(S < b.S * 1.0001 + 1e-12 ? `This is the best line: y = ${num(b.a0, 4)} + ${num(b.a1, 4)} x. No other straight line gives a smaller S. Slope in SI units: ${num(b.a1 * 10, 4)} m/kg, so k = 9.8/${num(b.a1 * 10, 4)} = ${num(0.98 / b.a1, 4)} N/m.` : `Each square stands on the gap between a reading and the line. Their total area is S = ${num(S, 4)} cm², ${num(S / b.S, 3)} times the smallest value.`);
      ui.table(['x (g)', 'y (cm)', 'x²', 'xy', 'y − (a₀ + a₁x)'], [...q.map(([x, y]) => [x, fix(y, 1), x * x, +(x * y).toFixed(1), fix(y - p.b - p.a * x, 2)]), ['Σx = ' + b.sx, 'Σy = ' + fix(b.sy, 1), 'Σx² = ' + b.sxx, 'Σxy = ' + fix(b.sxy, 1), '']], p.i); };
    ui.btn('Best line', () => { const b = lsq(Y.map((y, i) => [M(i), y])); ui.set('a', b.a1, true); ui.set('b', b.a0, true); draw(); }, false); ui.btn('Original readings', () => { Y.splice(0, 6, ...D0); draw(); });
    ui.drag(ui.b, (x, y) => { if (!g) return null; const i = Y.findIndex((v, j) => Math.hypot(x - g.X(M(j)), y - g.Y(v)) < 26); return i < 0 ? null : i; }, (i, x, y) => { Y[i] = Math.round(clamp(g.iy(y), 5, 31) * 10) / 10; ui.set('i', i); draw(); });
    ui.onChange(draw); draw();
  };

  /* ---------- 6. Linearisation ---------- */
  const LAW = {
    rc: { n: 'Discharge of a capacitor, V against t', x: [0, 10, 20, 30, 40, 50, 60], y: [9.0, 6.62, 4.95, 3.58, 2.71, 1.95, 1.47], xl: 't (s)', yl: 'V (volt)', good: 'semi', say: (b, a) => `V = ${num(a, 3)} e^(−t/RC) with RC = −1/slope = ${num(-1 / b, 4)} s.` },
    pen: { n: 'Pendulum, period against length', x: [0.2, 0.4, 0.6, 0.8, 1.0, 1.2], y: [0.9, 1.27, 1.55, 1.8, 2.01, 2.2], xl: 'L (m)', yl: 'T (s)', good: 'log', say: (b, a) => `T = ${num(a, 4)} L^${num(b, 3)}. Theory: T = (2π/√g) L^½ = 2.007 L^½.` },
    gas: { n: 'Gas at constant temperature, P against V', x: [1, 1.5, 2, 2.5, 3, 4], y: [6.02, 3.98, 3.01, 2.41, 1.99, 1.5], xl: 'V (litre)', yl: 'P (atm)', good: 'log', say: (b, a) => `P = ${num(a, 4)} V^${num(b, 3)}. Boyle’s law says P ∝ V⁻¹.` },
    sq: { n: 'Rolling ball, distance against time (CSIR-NET December 2024)', x: [1, 2, 3, 4, 5], y: [2.1, 8.1, 17.9, 32.2, 49.7], xl: 't', yl: 'y', good: 'log', say: (b, a) => `y = ${num(a, 3)} x^${num(b, 3)}, so y ∝ x².` } };
  X.n3linear = (el, preset) => {
    const ui = frame(el, { title: 'Try it: make the curve straight', intro: 'The left graph shows the readings. Choose what to plot on the right, until the points lie on a straight line. Then slope and intercept give the constants of the law.', drops: [{ k: 'd', label: 'Experiment', v: 'rc', opts: Object.entries(LAW).map(([k, v]) => [k, v.n]) }, { k: 'm', label: 'Plot on the right', v: 'plain', opts: [['plain', 'y against x'], ['semi', 'ln y against x'], ['log', 'ln y against ln x'], ['inv', 'y against 1/x']] }] }, preset);
    const p = ui.p, draw = () => { const D = LAW[p.d], q = D.x.map((x, i) => [x, D.y[i]]), TX = { plain: x => x, semi: x => x, log: Math.log, inv: x => 1 / x }[p.m], TY = p.m === 'semi' || p.m === 'log' ? Math.log : y => y, z = q.filter(r => p.m === 'plain' || p.m === 'semi' || r[0] > 0).map(([x, y]) => [TX(x), TY(y)]), b = lsq(z);
      const back = { plain: x => b.a0 + b.a1 * x, semi: x => Math.exp(b.a0 + b.a1 * x), log: x => Math.exp(b.a0) * x ** b.a1, inv: x => b.a0 + b.a1 / x }[p.m], rg = (v, k = 0.12) => { const a = Math.min(...v), c = Math.max(...v); return [a - k * (c - a), c + k * (c - a)]; };
      const g = plot({ x: [0, Math.max(...D.x) * 1.08], y: [0, Math.max(...D.y) * 1.15], xl: D.xl, yl: D.yl }), h = plot({ x: rg(z.map(r => r[0])), y: rg(z.map(r => r[1])), xl: { plain: D.xl, semi: D.xl, log: 'ln ' + D.xl.split(' ')[0], inv: '1/' + D.xl.split(' ')[0] }[p.m], yl: TY === Math.log ? 'ln ' + D.yl.split(' ')[0] : D.yl, l: 72 });
      ui.a.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip(g.fn(back, C.gold, 2.5, '', Math.max(0.04, 0), g.x[1]) + g.pts(q, C.sky, 7)) + key(580, 54, [['readings', C.sky], ['law from the line', C.gold]], 'end');
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + h.base + h.clip(h.fn(x => b.a0 + b.a1 * x, C.gold, 2.5) + z.map(([x, y]) => L(h.X(x), h.Y(y), h.X(x), h.Y(b.a0 + b.a1 * x), C.red, 2.5)).join('') + h.pts(z, C.sky, 7));
      const ok = p.m === D.good || (p.d === 'gas' && p.m === 'inv'); ui.ro([['Slope', num(b.a1, 4)], ['Intercept', num(b.a0, 4)], ['R² (1 = perfect line)', fix(b.r2, 5)]]);
      ui.say(ok ? `The points lie on a straight line. ${p.m === 'inv' ? `P = ${num(b.a1, 4)}/V, and the intercept is almost zero.` : D.say(b.a1, Math.exp(b.a0))}` : 'The points bend away from the line in a regular way. This is not the right choice of axes. Try another one.'); };
    ui.onChange(draw); draw();
  };

  /* ---------- 7. Numerical differentiation ---------- */
  const DF = { fall: { n: 'Ball thrown up: y = 20t − 4.9t², at t = 1 s', f: t => 20 * t - 4.9 * t * t, d: 10.2, d2: -9.8, x: 1, r: [0, 3], y: [-4, 30], xl: 't (s)', yl: 'y (m)' }, sin: { n: 'y = sin x, at x = 1', f: Math.sin, d: Math.cos(1), d2: -Math.sin(1), x: 1, r: [-0.6, 3], y: [-0.7, 1.7] }, exp: { n: 'y = eˣ, at x = 1', f: Math.exp, d: Math.E, d2: Math.E, x: 1, r: [-0.6, 2.4], y: [-1, 9] } };
  X.n3diff = (el, preset) => {
    const MM = { fwd: ['Forward: [f(x + h) − f(x)]/h', (f, x, h) => (f(x + h) - f(x)) / h, 1], bwd: ['Backward: [f(x) − f(x − h)]/h', (f, x, h) => (f(x) - f(x - h)) / h, 1], cen: ['Central: [f(x + h) − f(x − h)]/2h', (f, x, h) => (f(x + h) - f(x - h)) / (2 * h), 2], sec: ['Second derivative: [f(x + h) − 2f(x) + f(x − h)]/h²', (f, x, h) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h), 2] };
    const ui = frame(el, { title: 'Try it: how small should the step be?', intro: 'The derivative is the slope of the tangent (green). The computer takes the slope of a chord (yellow) between points that are a step h apart. Make h smaller and smaller and watch the error on the right.', drops: [{ k: 'f', label: 'Function', v: 'sin', opts: Object.entries(DF).map(([k, v]) => [k, v.n]) }, { k: 'm', label: 'Formula', v: 'fwd', opts: Object.entries(MM).map(([k, v]) => [k, v[0]]) }],
      sliders: [{ k: 'e', label: 'Step h', min: -14, max: 0, step: 0.25, v: 0, f: v => num(10 ** v, 3) }] }, preset);
    const p = ui.p, draw = () => { const D = DF[p.f], h = 10 ** p.e, [, m, ord] = MM[p.m], ex = p.m === 'sec' ? D.d2 : D.d, v = m(D.f, D.x, h), g = plot({ x: D.r, y: D.y, xl: D.xl || 'x', yl: D.yl || 'y' }), xa = p.m === 'fwd' ? D.x : D.x - h, xb = p.m === 'bwd' ? D.x : D.x + h, ya = D.f(xa), yb = D.f(xb);
      const e = plot({ x: [-15, 1], y: [-16, 2], log: true, xl: 'Step h', yl: 'Size of the error' }), E = M => { const q = []; for (let k = -14; k <= 0; k += 0.25) q.push([10 ** k, Math.max(Math.abs(MM[M][1](D.f, D.x, 10 ** k) - (M === 'sec' ? D.d2 : D.d)), 1e-16)]); return q; };
      const s1 = p.m === 'sec' ? '' : g.fn(x => ya + v * (x - xa), C.gold, 3);
      ui.a.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip(g.fn(D.f, C.sky, 3) + g.fn(x => D.f(D.x) + D.d * (x - D.x), C.good, 2, 'stroke-dasharray="7 5"') + s1 + (p.m === 'sec' ? g.pts([[D.x - h, ya], [D.x + h, yb]], C.gold, 7) : g.pts([[xa, ya], [xb, yb]], C.gold, 7)) + O(g.X(D.x), g.Y(D.f(D.x)), 6, C.red)) + key(580, 54, [['curve', C.sky], ['tangent', C.good], [p.m === 'sec' ? 'points used' : 'chord', C.gold]], 'end');
      const oth = p.m === 'sec' ? [] : ['fwd', 'cen'].filter(k => k !== p.m); ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + e.base + e.clip(oth.map(k => e.line(E(k), '#64748b', 1.5)).join('') + e.line(E(p.m), C.gold, 2.5) + O(e.X(h), e.Y(Math.max(Math.abs(v - ex), 1e-16)), 8, C.red)) + T(150, 62, '← rounding error', { c: C.mute }) + T(470, 410 - 24, 'truncation error →', { c: C.mute });
      ui.ro([['h', num(h, 3)], ['Formula gives', num(v, 9)], ['Exact', num(ex, 9)], ['Error', num(v - ex, 3)]]);
      ui.say(Math.abs(v - ex) < 1e-14 * Math.abs(ex) ? 'The formula gives the exact value here.' : h > 1e-2 ? `h is large. The error comes from the formula (truncation) and falls like ${ord === 2 ? 'h²' : 'h'}: with a ten times smaller h it becomes about ${ord === 2 ? '100' : '10'} times smaller.` : Math.abs(v - ex) > 3 * Math.min(...E(p.m).map(q => q[1])) && h < (p.m === 'fwd' || p.m === 'bwd' ? 1e-8 : p.m === 'cen' ? 1e-5 : 1e-4) ? 'h is too small. The numbers f(x + h) and f(x) agree in almost all digits, so their difference keeps only a few good digits. The rounding error rules.' : 'This is near the best region: truncation and rounding errors are both small.'); };
    ui.onChange(draw); draw();
  };

  /* ---------- 8. Trapezoidal and Simpson rule ---------- */
  const AR = { river: { n: 'Cross-section of a river (depth in m)', f: x => 4.2 * Math.sin(PI * x / 24) * (1 + 0.4 * Math.sin(PI * x / 12)) + 0.35 * Math.sin(PI * x / 6) ** 2, a: 0, b: 24, y: [0, 6], u: ' m²' }, exp: { n: 'eˣ from 0 to 1 (November 2025)', f: Math.exp, a: 0, b: 1, y: [0, 3], ex: Math.E - 1 }, sin: { n: 'sin x from 0 to π', f: Math.sin, a: 0, b: PI, y: [0, 1.2], ex: 2 }, inv: { n: '1/(1 + x) from 0 to 1', f: x => 1 / (1 + x), a: 0, b: 1, y: [0, 1.2], ex: Math.LN2 }, x4: { n: 'x⁴ from 0 to 4 (CSIR-NET June 2026)', f: x => x ** 4, a: 0, b: 4, y: [0, 280], ex: 204.8 } };
  AR.river.ex = simp(AR.river.f, 0, 24, 20000);
  X.n3area = (el, preset) => {
    const ui = frame(el, { title: preset.m === 'simp' ? 'Try it: Simpson’s 1/3 rule' : 'Try it: the trapezoidal rule', intro: 'The area is cut into n strips. The trapezoidal rule closes each strip with a straight line. Simpson’s rule closes each pair of strips with a parabola. Compare the errors on the right.', drops: [{ k: 'f', label: 'Area', v: 'river', opts: Object.entries(AR).map(([k, v]) => [k, v.n]) }, { k: 'm', label: 'Rule', v: 'trap', opts: [['trap', 'Trapezoidal'], ['simp', 'Simpson’s 1/3']] }], sliders: [{ k: 'n', label: 'Number of strips n', min: 1, max: 24, v: 4 }] }, preset);
    const p = ui.p, id = ui.id, draw = () => { const D = AR[p.f], S = p.m === 'simp', riv = p.f === 'river', n = p.n, bad = S && n % 2, h = (D.b - D.a) / n, v = (S ? simp : trap)(D.f, D.a, D.b, n), er = Math.abs(v - D.ex), sgn = riv ? -1 : 1;
      const g = plot({ x: [D.a - (D.b - D.a) * 0.06, D.b + (D.b - D.a) * 0.06], y: riv ? [-6, 1.6] : D.y, xl: riv ? 'Distance from the bank (m)' : 'x', yl: riv ? 'Depth (m)' : 'f(x)' }), pt = x => [g.X(x), g.Y(sgn * D.f(x))];
      let q = ''; const at = i => D.a + i * h; if (riv) { q += R(g.l, g.t, 600, g.Y(0) - g.t, `url(#${id}sky)`) + R(g.l, g.Y(0), 600, 400, `url(#${id}soil)`) + R(g.l, g.Y(0) - 5, 600, 7, `url(#${id}grass)`); const c = []; for (let i = 0; i <= 120; i++) c.push(pt(i * 0.2)); q += PG(c, `url(#${id}water)`); }
      const top = []; if (S) { for (let i = 0; i + 1 < n; i += 2) { const a = at(i), y = [0, 1, 2].map(k => D.f(a + k * h)), c = []; for (let k = 0; k <= 24; k++) { const s = k / 12; c.push([g.X(a + s * h), g.Y(sgn * (y[0] * (s - 1) * (s - 2) / 2 - y[1] * s * (s - 2) + y[2] * s * (s - 1) / 2))]); } top.push(c); } } else for (let i = 0; i < n; i++) top.push([pt(at(i)), pt(at(i + 1))]);
      q += top.map((c, i) => PG([[c[0][0], g.Y(0)], ...c, [c[c.length - 1][0], g.Y(0)]], i % 2 ? 'rgba(251,191,36,.34)' : 'rgba(251,191,36,.2)') + PL(c, C.gold, 3)).join(''); if (!riv) q += g.fn(D.f, C.sky, 3, '', D.a, D.b);
      for (let i = 0; i <= n; i++) { const a = pt(at(i)); q += L(a[0], g.Y(0), a[0], a[1], riv ? '#fff' : C.gold, 1.5) + O(a[0], a[1], 4.5, riv ? `url(#${id}steel)` : C.ink); }
      if (riv) { const bx = g.X(at(Math.round(n / 2))); q += `<path d="M${f1(bx - 46)} ${f1(g.Y(0) - 15)} H${f1(bx + 46)} L${f1(bx + 34)} ${f1(g.Y(0) + 6)} H${f1(bx - 34)} Z" fill="url(#${id}wood)" stroke="#4b2f16" stroke-width="1.5"/>`; }
      ui.a.innerHTML = defs(id) + R(0, 0, 600, 440, '#0b1124', 12) + g.base.replace(/−(?=\d+<)/g, riv ? '' : '−') + g.clip(q);
      const e = plot({ x: [0, 1.45], y: [-9, 2], log: true, xl: 'Number of strips n', yl: 'Error, in % of the exact value' }), E = (f, s) => { const c = []; for (let k = s; k <= 24; k += s) c.push([k, Math.max(100 * Math.abs(f(D.f, D.a, D.b, k) - D.ex) / D.ex, 1e-14)]); return c; }, t = E(trap, 1), w = E(simp, 2);
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + e.base + e.clip(e.line(t, C.violet, S ? 1.5 : 3) + e.pts(t, C.violet, 3) + e.line(w, C.good, S ? 3 : 1.5) + e.pts(w, C.good, 3) + (bad ? '' : O(e.X(n), e.Y(Math.max(100 * er / D.ex, 1e-14)), 9, 'none', 'stroke="#f87171" stroke-width="3"'))) + key(580, 54, [['trapezoidal', C.violet], ['Simpson', C.good]], 'end');
      const u = D.u || ''; ui.ro([['Strip width h', num(h, 4) + (riv ? ' m' : '')], ['Area by the rule', bad ? 'not allowed' : num(v, 6) + u], ['Exact area', num(D.ex, 6) + u], ['Error', bad ? '–' : num(v - D.ex, 3) + u]]);
      ui.say(bad ? `Simpson’s rule works with pairs of strips, so n must be even. With n = ${n} one strip is left without a partner. Move the slider by one.` : S ? `${n / 2} parabola${n > 2 ? 's' : ''}, each through three points. Once the strips are narrow, twice as many strips make the error about 16 times smaller.` : `${n} trapezium${n > 1 ? 's' : ''}. With twice as many strips the error becomes about 4 times smaller.`);
      ui.table(['i', riv ? 'x (m)' : 'x', riv ? 'depth (m)' : 'f(x)', 'weight'], n > 12 || bad ? [] : [...Array(n + 1).keys()].map(i => [i, num(at(i), 4), num(+D.f(at(i)).toFixed(10), 5), i === 0 || i === n ? 1 : S ? (i % 2 ? 4 : 2) : 2])); };
    ui.onChange(k => { if (k === 'm' && p.m === 'simp' && p.n % 2) ui.set('n', p.n + 1); draw(); }); draw();
  };

  /* ---------- 9. Bisection ---------- */
  const FN = {
    ball: { n: 'How deep does a floating ball sink?', f: (x, s) => x ** 3 - 3 * x * x + 4 * s, d: x => 3 * x * x - 6 * x, a: 0, b: 2, t: 'x³ − 3x² + 4s = 0' }, c1: { n: 'x³ − x − 1 = 0, between 1 and 2', f: x => x ** 3 - x - 1, d: x => 3 * x * x - 1, a: 1, b: 2 }, c2: { n: 'x³ − 2x − 5 = 0, between 2 and 3 (November 2025)', f: x => x ** 3 - 2 * x - 5, d: x => 3 * x * x - 2, a: 2, b: 3 }, c3: { n: 'x³ − x² − 1 = 0, between 1 and 2 (CSIR-NET June 2023)', f: x => x ** 3 - x * x - 1, d: x => 3 * x * x - 2 * x, a: 1, b: 2 }, cos: { n: 'cos x − x = 0, between 0 and 1', f: x => Math.cos(x) - x, d: x => -Math.sin(x) - 1, a: 0, b: 1 }, s7: { n: 'x² − 7 = 0, between 2 and 3', f: x => x * x - 7, d: x => 2 * x, a: 2, b: 3 } };
  const root = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
  X.n3bisect = (el, preset) => {
    const ui = frame(el, { title: 'Try it: halve the interval', intro: 'The function changes its sign between a and b, so a root lies between them. Take the middle, look at the sign there, and keep the half in which the sign still changes.', drops: [{ k: 'f', label: 'Equation', v: 'ball', opts: Object.entries(FN).map(([k, v]) => [k, v.n]) }], sliders: [{ k: 's', label: 'Density of the ball / density of water', min: 0.05, max: 0.95, step: 0.05, v: 0.6, f: v => fix(v, 2) }] }, preset);
    const p = ui.p, id = ui.id, build = () => { const D = FN[p.f], f = x => D.f(x, p.s), F = []; let a = D.a, b = D.b; for (let k = 1; k <= 12; k++) { const m = (a + b) / 2, left = f(a) * f(m) < 0; F.push({ k, a, b, m, fa: f(a), fm: f(m), left }); if (left) b = m; else a = m; } return F.map(q => ({ ...q, D, f, r: root(f, D.a, D.b) })); };
    const S = stepper(ui, build, (q, i, F) => { const { D, f } = q, ball = p.f === 'ball', ys = []; for (let k = 0; k <= 60; k++) ys.push(f(D.a + (D.b - D.a) * k / 60)); const lo = Math.min(...ys), hi = Math.max(...ys), g = plot({ x: [D.a - 0.06 * (D.b - D.a), D.b + 0.06 * (D.b - D.a)], y: [lo - 0.12 * (hi - lo), hi + 0.12 * (hi - lo)], xl: ball ? 'x = depth / radius' : 'x', yl: 'f(x)' });
      const keep = q.left ? [q.a, q.m] : [q.m, q.b]; ui.el.querySelector('[data-k="s"]').closest('.controls').style.display = ball ? '' : 'none';
      ui.a.innerHTML = defs(id) + R(0, 0, 600, 440, '#0b1124', 12) + g.base + R(g.X(q.a), g.t, g.X(q.b) - g.X(q.a), 356, 'rgba(56,189,248,.12)') + R(g.X(keep[0]), g.t, g.X(keep[1]) - g.X(keep[0]), 356, 'rgba(74,222,128,.2)') + g.fn(f, C.sky, 3, '', D.a, D.b) + [[q.a, 'a', C.ink], [q.b, 'b', C.ink], [q.m, 'x', C.gold]].map(([x, s, c]) => L(g.X(x), g.Y(0), g.X(x), g.Y(f(x)), c, 2, 'stroke-dasharray="4 4"') + O(g.X(x), g.Y(f(x)), 7, c)).join('') + (q.b - q.a > 0.12 * (D.b - D.a) ? [[q.a, 'a', C.ink], [q.b, 'b', C.ink], [q.m, 'x', C.gold]].map(([x, s, c]) => T(g.X(x), g.Y(0) + (f(x) > 0 ? 22 : -12), s, { s: 18, c, w: 700 })).join('') : '');
      const y0 = ball ? 252 : 52, dh = (430 - y0 - 30) / 12, bx = x => 60 + (x - D.a) / (D.b - D.a) * 500; let s = ''; for (let k = 0; k <= i; k++) { const u = F[k]; s += R(bx(u.a), y0 + k * dh, Math.max(1.5, bx(u.b) - bx(u.a)), dh * 0.72, k === i ? C.sky : 'rgba(56,189,248,.45)', 2) + T(50, y0 + k * dh + dh * 0.6, u.k, { a: 'end', s: 14, c: C.mute }); } s += L(bx(q.r), y0 - 8, bx(q.r), 406, C.red, 1.5, 'stroke-dasharray="5 4"') + T(bx(q.r), 426, 'root', { c: C.red }) + T(60, y0 - 12, 'The interval in every step', { a: 'start' });
      if (ball) { const r = 62, wl = 112, d = q.m * r; s += R(150, 20, 300, 196, 'rgba(255,255,255,.05)', 6) + O(300, wl + d - r, r, `url(#${id}red)`) + R(153, wl, 294, 101, `url(#${id}water)`, 0, 'opacity=".72"') + `<path d="M150 20 V216 H450 V20" fill="none" stroke="#dbeafe" stroke-width="4" opacity=".8"/>` + L(470, wl, 470, wl + d, C.gold, 3) + L(462, wl, 478, wl, C.gold, 2) + L(462, wl + d, 478, wl + d, C.gold, 2) + T(484, wl + d / 2 + 5, `depth ${fix(q.m, 3)} R`, { a: 'start', c: C.gold }) + T(20, 60, q.fm > 0 ? 'Too heavy: it' : 'Too light: it', { a: 'start' }) + T(20, 80, q.fm > 0 ? 'sinks deeper' : 'comes up', { a: 'start' }); }
      ui.b.innerHTML = defs(id) + R(0, 0, 600, 440, '#0b1124', 12) + s;
      ui.ro([['Step', q.k], ['a', num(q.a, 7)], ['b', num(q.b, 7)], ['x = (a + b)/2', num(q.m, 7)], ['f(x)', num(q.fm, 3)], ['Largest possible error', num((q.b - q.a) / 2, 3)]]);
      ui.say(`f(a) is ${q.fa < 0 ? 'negative' : 'positive'} and f(x) = ${num(q.fm, 3)} is ${q.fm < 0 ? 'negative' : 'positive'}. ${q.left ? 'The sign changes between a and x, so x becomes the new b.' : 'The sign is the same, so the root lies between x and b, and x becomes the new a.'}`);
      ui.table(['Step', 'a', 'b', 'x', 'f(x)'], F.slice(0, i + 1).map(u => [u.k, num(u.a, 7), num(u.b, 7), num(u.m, 7), num(u.fm, 3)]), i); });
    ui.onChange(() => S.reset());
  };

  /* ---------- 10. Newton-Raphson ---------- */
  const NR = { s7: { n: 'x² − 7 = 0 (square root of 7)', f: x => x * x - 7, d: x => 2 * x, r: [-1, 6], x: 1 }, c2: { n: 'x³ − 2x − 5 = 0 (November 2025)', f: x => x ** 3 - 2 * x - 5, d: x => 3 * x * x - 2, r: [-1, 4], x: 3 }, c5: { n: '3x³ − 4x − 5 = 0 (CSIR-NET June 2016)', f: x => 3 * x ** 3 - 4 * x - 5, d: x => 9 * x * x - 4, r: [-1, 3], x: 2 }, three: { n: '(x² − 1)(x − 2) = 0 (CSIR-NET June 2026)', f: x => (x * x - 1) * (x - 2), d: x => 3 * x * x - 4 * x - 1, r: [-2, 3], x: 0 }, cyc: { n: 'x³ − 2x + 2 = 0 (a bad start)', f: x => x ** 3 - 2 * x + 2, d: x => 3 * x * x - 2, r: [-2.5, 2], x: 0 }, cos: { n: 'cos x − x = 0', f: x => Math.cos(x) - x, d: x => -Math.sin(x) - 1, r: [-1, 3], x: 0.2 } };
  X.n3newtonr = (el, preset) => {
    const ui = frame(el, { title: 'Try it: follow the tangent', intro: 'Draw the tangent at the guess. Where it cuts the x axis is the next guess. You can drag the starting point in the graph.', drops: [{ k: 'f', label: 'Equation', v: 's7', opts: Object.entries(NR).map(([k, v]) => [k, v.n]) }], sliders: [{ k: 'x', label: 'First guess x₀', min: -1, max: 6, step: 0.05, v: 1, f: v => fix(v, 2) }] }, preset);
    const p = ui.p; let g, S; const range = () => { const r = NR[p.f].r; ui.range('x', ...r, 0.05); };
    const build = () => { const D = NR[p.f], F = []; let x = p.x; for (let k = 0; k < 9; k++) { const y = D.f(x), d = D.d(x), flat = Math.abs(d) < 1e-9, z = flat ? NaN : x - y / d; F.push({ k, x, y, d, z, flat }); if (flat || Math.abs(z - x) < 1e-13 || Math.abs(z) > 1e6) break; x = z; } return F.map(q => ({ ...q, D })); };
    range();
    S = stepper(ui, build, (q, i, F) => { const { D } = q, [a, b] = D.r, ys = []; for (let k = 0; k <= 60; k++) ys.push(D.f(a + (b - a) * k / 60)); const hi = Math.max(...ys), lo = Math.min(...ys); g = plot({ x: [a, b], y: [Math.max(lo, -0.6 * hi) - 0.08 * hi, hi * 1.05], xl: 'x', yl: 'f(x)' });
      const inX = v => v >= a && v <= b; ui.a.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + g.base + g.clip(g.fn(D.f, C.sky, 3) + F.slice(0, i).map(u => u.flat ? '' : L(g.X(u.x), clamp(g.Y(u.y), -3000, 3000), g.X(u.z), g.Y(0), 'rgba(251,191,36,.35)', 2)).join('') + L(g.X(q.x), g.Y(0), g.X(q.x), clamp(g.Y(q.y), -3000, 3000), C.red, 2, 'stroke-dasharray="4 4"') + g.fn(x => q.y + q.d * (x - q.x), C.gold, 2.5) + O(g.X(q.x), clamp(g.Y(q.y), -3000, 3000), 7, C.red) + (q.flat ? '' : O(g.X(q.z), g.Y(0), 7, C.gold))) + (inX(q.x) ? T(clamp(g.X(q.x), 80, 570), g.Y(0) + (q.y >= 0 ? 24 : -12), 'x' + sub(q.k), { c: C.red, s: 18, w: 700 }) : '') + (!q.flat && inX(q.z) && Math.abs(q.z - q.x) > 0.06 * (b - a) ? T(clamp(g.X(q.z), 80, 570), g.Y(0) + (q.y >= 0 ? 24 : -12), 'x' + sub(q.k + 1), { c: C.gold, s: 18, w: 700 }) : '');
      const end = F[F.length - 1], conv = Math.abs(end.z - end.x) < 1e-9, r = end.z, e = plot({ x: [-0.3, 9], y: [-16, 2], ly: true, xl: 'Step', yl: 'Distance from the root', nx: 9 }), er = F.slice(0, i + 1).map(u => [u.k, Math.max(Math.abs(u.x - r), 1e-16)]), bis = [...Array(10).keys()].map(k => [k, 0.5 * 2 ** -k]);
      ui.b.innerHTML = R(0, 0, 600, 440, '#0b1124', 12) + e.base + e.clip(e.line(bis, C.violet, 2, 'stroke-dasharray="6 5"') + (conv ? e.line(er, C.gold, 2.5) + e.pts(er, C.gold, 6) : '')) + key(580, 54, [['Newton-Raphson', C.gold], ['bisection, from a width of 1', C.violet]], 'end') + (conv ? '' : T(330, 240, 'These steps do not come to a root.', { s: 18, c: C.red }));
      ui.ro([['Step', q.k], ['x' + sub(q.k), num(q.x, 9)], ['f(x)', num(q.y, 3)], ['f′(x)', num(q.d, 4)], ['x' + sub(q.k + 1), q.flat ? 'not defined' : num(q.z, 9)]]);
      ui.say(q.flat ? 'The tangent is horizontal, f′(x) = 0. It never meets the axis, and the formula would divide by zero. Choose another start.' : `x${sub(q.k + 1)} = ${num(q.x, 6)} − (${num(q.y, 4)})/(${num(q.d, 4)}) = ${num(q.z, 9)}.` + (i === F.length - 1 ? conv ? ` The value does not change any more: the root is ${num(r, 9)}.` : ' The guesses jump about and do not settle. Newton-Raphson needs a good start.' : ''));
      ui.table(['n', 'xₙ', 'f(xₙ)', 'f′(xₙ)', 'xₙ₊₁'], F.slice(0, i + 1).map(u => [u.k, num(u.x, 9), num(u.y, 4), num(u.d, 5), u.flat ? '–' : num(u.z, 9)]), i); });
    ui.onChange(k => { if (k === 'f') { range(); ui.set('x', NR[p.f].x); } S.reset(); }); ui.drag(ui.a, (x, y) => S.i === 0 && x > g.l ? 1 : null, (_, x) => { ui.set('x', g.ix(x)); S.reset(); });
  };
}
