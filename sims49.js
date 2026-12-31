// Computational Physics Module 1 (Beecher, Computational Thinking, chapter 2): panels for logic and algorithms.
// Every algorithm really runs: run() makes a list of frames (line of the pseudocode, values of the variables, a sentence),
// and the panel only shows them, so Back, Next step and Play can never disagree with the pseudocode.
{
  const X = window.EXTRA_SIMS = window.EXTRA_SIMS || {}, PI = Math.PI;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), show = v => typeof v === 'number' ? String(v).replace('-', '−') : typeof v === 'boolean' ? (v ? 'true' : 'false') : String(v);
  let gid = 0;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" fill="${o.c || '#e8ecff'}" text-anchor="${o.a || 'middle'}" font-weight="${o.w || 500}"${o.x || ''}>${esc(s)}</text>`;
  // one light from the upper left for every scene
  const defs = id => `<defs>
    <linearGradient id="${id}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98350"/><stop offset=".5" stop-color="#9a683a"/><stop offset="1" stop-color="#6f4722"/></linearGradient>
    <linearGradient id="${id}block" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0cf9c"/><stop offset=".55" stop-color="#d9ac6e"/><stop offset="1" stop-color="#a87840"/></linearGradient>
    <linearGradient id="${id}hot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fde68a"/><stop offset=".55" stop-color="#fbbf24"/><stop offset="1" stop-color="#b7791f"/></linearGradient>
    <linearGradient id="${id}ok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a7f3d0"/><stop offset=".55" stop-color="#4cc38f"/><stop offset="1" stop-color="#217a55"/></linearGradient>
    <linearGradient id="${id}metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset=".45" stop-color="#a9b4c4"/><stop offset="1" stop-color="#5b6678"/></linearGradient>
    <linearGradient id="${id}wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#141d35"/></linearGradient>
    <linearGradient id="${id}board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e9f1"/></linearGradient>
    <linearGradient id="${id}slate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4650"/><stop offset="1" stop-color="#232b33"/></linearGradient>
    <linearGradient id="${id}glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#166534"/><stop offset=".25" stop-color="#86efac"/><stop offset=".4" stop-color="#22a35a"/><stop offset="1" stop-color="#0c4a27"/></linearGradient>
    <radialGradient id="${id}red" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb4a8"/><stop offset=".45" stop-color="#e0402f"/><stop offset="1" stop-color="#7a130b"/></radialGradient>
    <radialGradient id="${id}black" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a5adba"/><stop offset=".4" stop-color="#2b303a"/><stop offset="1" stop-color="#05070b"/></radialGradient>
    <radialGradient id="${id}glow"><stop offset="0" stop-color="#fff7cc"/><stop offset=".35" stop-color="#fde047" stop-opacity=".75"/><stop offset="1" stop-color="#fde047" stop-opacity="0"/></radialGradient>
    <filter id="${id}sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="3" dy="5" stdDeviation="4" flood-color="#000" flood-opacity=".45"/></filter></defs>`;
  const bench = (id, y, w = 600, h = 440) => `<rect width="${w}" height="${h}" fill="url(#${id}wall)"/><rect y="${y}" width="${w}" height="${h - y}" fill="url(#${id}wood)"/><rect y="${y}" width="${w}" height="3" fill="#e2b77f" opacity=".6"/>`;
  const whiteboard = (id, w, h) => `<rect width="${w}" height="${h}" rx="10" fill="url(#${id}metal)"/><rect x="9" y="9" width="${w - 18}" height="${h - 18}" rx="4" fill="url(#${id}board)"/>`;

  // The common frame. c: { title, intro, drops, sliders, checks, vw, vh, code (right side: monitor with pseudocode) or side (own html) }
  const frame = (el, c, preset = {}) => {
    const id = 'ct' + (++gid), p = {};
    const D = c.drops || [], L = c.sliders || [], K = c.checks || [];
    D.forEach(d => { p[d.k] = String(preset[d.k] ?? d.v); }); L.forEach(d => { p[d.k] = clamp(+(preset[d.k] ?? d.v), d.min, d.max); }); K.forEach(d => { p[d.k] = !!+(preset[d.k] ?? d.v); });
    if (el._ct) el._ct.stop();
    el.classList.add('ct');
    el.innerHTML = `<h3>${esc(c.title)}</h3><p class="meta">${esc(c.intro)}</p>
      ${D.length || K.length ? `<div class="ct-drops">${D.map(d => `<label>${esc(d.label)}<select data-k="${d.k}">${d.opts.map(([v, l]) => `<option value="${v}"${v === p[d.k] ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`).join('')}${K.map(d => `<label class="ct-check"><input type="checkbox" data-k="${d.k}"${p[d.k] ? ' checked' : ''}> ${esc(d.label)}</label>`).join('')}</div>` : ''}
      <div class="readouts ct-ro"></div>
      <div class="nd-say ct-say" aria-live="polite"></div>
      <div class="ct-pair"><div class="ct-scene"><svg viewBox="0 0 ${c.vw || 600} ${c.vh || 440}" role="img" aria-label="${esc(c.title)}"></svg></div>
      <div class="ct-side">${c.side || `<div class="ct-mon"><div class="ct-montop"><i></i><i></i><i></i><span>${esc(c.monitor || 'Pseudocode')}</span></div><ol class="ct-code"></ol></div><div class="ct-stand"></div><div class="ct-vars" aria-label="State: the variables and their values"></div>`}</div></div>
      <div class="stm-bar ct-btns"></div>
      ${L.length ? `<div class="controls">${L.map(d => `<label>${esc(d.label)}: <b data-o="${d.k}">${show(p[d.k])}</b><input type="range" data-k="${d.k}" aria-label="${esc(d.label)}" min="${d.min}" max="${d.max}" step="${d.step || 1}" value="${p[d.k]}"></label>`).join('')}</div>` : ''}`;
    const $ = s => el.querySelector(s), svg = $('.ct-scene svg'), cbs = [];
    const ui = { id, p, el, svg, $, onChange: f => cbs.push(f), out: (k, v) => { const o = $(`[data-o="${k}"]`); if (o) o.textContent = show(v); },
      set: (k, v) => { const n = $(`[data-k="${k}"]`); p[k] = v; if (n) { if (n.type === 'checkbox') n.checked = v; else n.value = v; } ui.out(k, v); },
      say: s => { const n = $('.ct-say'); if (n.textContent !== s) n.textContent = s; },
      ro: list => { $('.ct-ro').innerHTML = list.map(([l, v]) => `<div>${esc(l)}<b>${esc(show(v))}</b></div>`).join(''); },
      btn: (label, f, ghost = true) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (ghost ? ' ghost' : ''); b.textContent = label; b.addEventListener('click', f); $('.ct-btns').append(b); return b; },
      code: lines => { $('.ct-code').innerHTML = lines.map(l => { const n = /^ */.exec(l)[0].length; return `<li style="--in:${n / 2}"><code>${esc(l.trim())}</code></li>`; }).join(''); },
      line: n => { el.querySelectorAll('.ct-code li').forEach((li, i) => li.classList.toggle('on', i + 1 === n)); },
      vars: (now, old = {}) => { $('.ct-vars').innerHTML = Object.entries(now).map(([k, v]) => `<div class="${old && k in old && old[k] === v ? '' : 'new'}"><span>${esc(k)}</span><b>${esc(show(v))}</b></div>`).join(''); },
      pt: e => { const m = svg.getScreenCTM().inverse(), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [q.x, q.y]; } };
    el.querySelectorAll('[data-k]').forEach(n => n.addEventListener(n.type === 'range' ? 'input' : 'change', () => { p[n.dataset.k] = n.type === 'checkbox' ? n.checked : n.type === 'range' ? +n.value : n.value; ui.out(n.dataset.k, p[n.dataset.k]); cbs.forEach(f => f(n.dataset.k)); }));
    el._ct = { stop() {}, ui };
    return ui;
  };

  // Plays a list of frames. build() gives the frames, draw(frame, previous frame, index) shows one.
  const stepper = (ui, build, draw) => {
    let F = build(), i = 0, on = false, timer = 0, speed = 1, seen = true;
    const paint = () => { draw(F[i], F[i - 1], i, F); pb.textContent = on ? '❚❚ Pause' : i >= F.length - 1 ? '↻ Run again' : '▶ Run'; bb.disabled = !i; nb.disabled = i >= F.length - 1; };
    const halt = () => { on = false; clearTimeout(timer); };
    const tick = () => { clearTimeout(timer); if (!on) return; timer = setTimeout(() => { if (!ui.el.isConnected) return halt(); if (seen && !document.hidden) { if (i < F.length - 1) i++; if (i >= F.length - 1) halt(); paint(); } tick(); }, 1100 / speed); };
    const pb = ui.btn('▶ Run', () => { if (on) halt(); else { if (i >= F.length - 1) i = 0; on = true; } paint(); tick(); }, false);
    const nb = ui.btn('Next step', () => { halt(); if (i < F.length - 1) i++; paint(); });
    const bb = ui.btn('Back', () => { halt(); if (i) i--; paint(); });
    ui.btn('Start again', () => api.reset());
    const sb = ui.btn('Speed: normal', () => { speed = speed === 1 ? 3 : speed === 3 ? 0.5 : 1; sb.textContent = 'Speed: ' + (speed === 1 ? 'normal' : speed === 3 ? 'fast' : 'slow'); });
    if (window.IntersectionObserver) new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; }).observe(ui.svg);
    const api = { reset() { halt(); F = build(); i = 0; paint(); }, get i() { return i; }, get frames() { return F; }, end() { halt(); i = F.length - 1; paint(); }, halt };
    ui.el._ct = { stop: halt, api, ui }; paint(); return api;
  };

  /* ---------- 1. Deductive arguments: circles and a magnet ---------- */
  const ARGS = {
    socrates: { l: 'Socrates is mortal', p1: 'Socrates is a man.', p2: 'All men are mortal.', c: 'Socrates is mortal.', A: 'Men', B: 'Mortals', m: 'S', nm: 'Socrates', one: 'A', poke: false },
    copper: { l: 'Copper conducts', p1: 'Copper is a metal.', p2: 'All metals conduct electricity.', c: 'Copper conducts electricity.', A: 'Metals', B: 'Conductors', m: 'Cu', nm: 'Copper', one: 'A', poke: false },
    missie: { l: 'Missie is brown', p1: 'Missie is a dog.', p2: 'All dogs are brown.', c: 'Missie is brown.', A: 'Dogs', B: 'Brown things', m: 'M', nm: 'Missie', one: 'A', poke: true },
    tennis: { l: 'The Earth is a tennis ball', p1: 'The Earth is round.', p2: 'All tennis balls are round.', c: 'The Earth is a tennis ball.', A: 'Tennis balls', B: 'Round things', m: 'E', nm: 'The Earth', one: 'B', poke: false },
    graphite: { l: 'Graphite is a metal', p1: 'Graphite conducts electricity.', p2: 'All metals conduct electricity.', c: 'Graphite is a metal.', A: 'Metals', B: 'Conductors', m: 'C', nm: 'Graphite', one: 'B', poke: false } };
  X.ctsets = (el, preset) => {
    const ui = frame(el, { title: 'Try it: test an argument with circles', intro: 'Each circle on the whiteboard holds all things of one kind. Drag the magnet. Look for a place where both premises are true but the conclusion is false. If such a place exists, the conclusion does not follow.', vw: 600, vh: 400,
      drops: [{ k: 'a', label: 'Argument', v: 'socrates', opts: Object.entries(ARGS).map(([k, v]) => [k, v.l]) }], side: '<div class="ct-arg"></div>' }, preset);
    let m = [300, 330], drag = false; const id = ui.id;
    const geo = a => ({ B: [330, 200, 150], A: a.poke ? [215, 215, 85] : [285, 215, 78] }), inside = (q, c) => Math.hypot(q[0] - c[0], q[1] - c[1]) < c[2];
    const paint = () => {
      const a = ARGS[ui.p.a], g = geo(a), iA = inside(m, g.A), iB = inside(m, g.B), P1 = a.one === 'A' ? iA : iB, P2 = !a.poke, concl = a.one === 'A' ? iB : iA, counter = P1 && P2 && !concl, tf = v => v ? 'true' : 'false';
      ui.svg.innerHTML = defs(id) + whiteboard(id, 600, 400) + `<circle cx="${g.B[0]}" cy="${g.B[1]}" r="${g.B[2]}" fill="#0ea5e9" fill-opacity=".13" stroke="#0369a1" stroke-width="4"/>` + `<circle cx="${g.A[0]}" cy="${g.A[1]}" r="${g.A[2]}" fill="#7c3aed" fill-opacity=".15" stroke="#6d28d9" stroke-width="4"/>` +
        T(g.B[0] + 20, g.B[1] - 104, a.B, { s: 20, c: '#075985', w: 700 }) + T(g.A[0], g.A[1] - 40, a.A, { s: 18, c: '#5b21b6', w: 700 }) +
        `<g class="mag" tabindex="0" role="button" aria-label="Magnet ${esc(a.nm)}, move with the arrow keys" style="cursor:grab" filter="url(#${id}sh)"><circle cx="${m[0]}" cy="${m[1]}" r="21" fill="url(#${id}red)" stroke="${counter ? '#f59e0b' : '#7a130b'}" stroke-width="${counter ? 5 : 1.5}"/>${T(m[0], m[1] + 6, a.m, { s: 17, c: '#fff', w: 700 })}</g>` + T(m[0], m[1] + 42, a.nm, { s: 15, c: '#1e293b', w: 600 });
      ui.ro([['Premise 1', tf(P1)], ['Premise 2', tf(P2)], ['Conclusion', tf(concl)]]);
      ui.$('.ct-arg').innerHTML = `<ol><li class="${P1}">${esc(a.p1)}</li><li class="${P2}">${esc(a.p2)}</li><li class="${concl} end">Therefore: ${esc(a.c)}</li></ol><div class="row">${[['In the small circle', 'A'], ['In the large circle only', 'B'], ['Outside both', 'O']].map(([l, k]) => `<button type="button" class="lab-chip" data-put="${k}">${l}</button>`).join('')}</div>`;
      ui.el.querySelectorAll('[data-put]').forEach(b => b.addEventListener('click', () => { m = b.dataset.put === 'A' ? (a.poke ? [165, 235] : [285, 235]) : b.dataset.put === 'B' ? [425, 220] : [80, 330]; paint(); }));
      ui.say(!P1 ? `Premise 1 is false here. Move the magnet into the circle “${a.one === 'A' ? a.A : a.B}” so that premise 1 is true.` : a.poke ? `The form is good, but premise 2 is false: some dogs lie outside the brown circle. ${concl ? 'Missie happens to be brown here, but the argument does not prove it.' : 'Missie is a dog and is not brown. False premises give an unreliable conclusion: garbage in, garbage out.'}` : counter ? `Found one! Both premises are true and the conclusion is false. So the conclusion does not follow, and the argument is invalid.` : a.one === 'A' ? 'Both premises are true, and the conclusion is true too. Try every point of the small circle: it is always inside the large one. The argument is valid.' : 'Here all three are true. But is this the only place where both premises are true? Try the rest of the large circle.');
      if (drag === 'key') ui.$('.mag').focus();
    };
    const move = q => { m = [clamp(q[0], 34, 566), clamp(q[1], 34, 350)]; paint(); };
    ui.svg.style.touchAction = 'pan-y';
    ui.svg.addEventListener('pointerdown', e => { const q = ui.pt(e); if (Math.hypot(q[0] - m[0], q[1] - m[1]) > 45) return; drag = true; ui.svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    ui.svg.addEventListener('pointermove', e => { if (drag === true) move(ui.pt(e)); }); ['pointerup', 'pointercancel'].forEach(t => ui.svg.addEventListener(t, () => { drag = false; }));
    ui.svg.addEventListener('touchstart', e => { if (e.target.closest('.mag')) e.preventDefault(); }, { passive: false });
    ui.svg.addEventListener('keydown', e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!d) return; e.preventDefault(); drag = 'key'; move([m[0] + d[0], m[1] + d[1]]); drag = false; });
    ui.onChange(() => { m = [80, 330]; paint(); }); m = [80, 330]; paint();
  };

  /* ---------- 2. Inductive argument: balls from a jar ---------- */
  X.ctjar = (el, preset) => {
    const ui = frame(el, { title: 'Try it: a conclusion that is only probable', intro: 'The jar holds 100 balls. Each person draws one ball without looking, notes the colour and puts it back. Before the draw we say: “The next ball will probably be red.” How often are we right?', vw: 600, vh: 400,
      sliders: [{ k: 'r', label: 'Red balls in the jar (out of 100)', min: 50, max: 100, v: 99 }], side: '<svg class="graph ct-graph" viewBox="0 0 560 330" role="img" aria-label="Share of red balls against the number of draws"></svg>' }, preset);
    const id = ui.id, pos = []; let seed = 11, h = [], last = null; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let r = 0, k = 0; k < 100; r++) for (let c = 0; c < 10 - (r % 2) && k < 100; c++, k++) pos.push([152 + c * 21.4 + (r % 2) * 10.7, 344 - r * 18.6]);
    const mix = pos.map((_, i) => i); for (let i = 99; i; i--) { const j = Math.floor(rnd() * (i + 1)); [mix[i], mix[j]] = [mix[j], mix[i]]; }
    seed = (Date.now() % 2147483000) + 1;
    const paint = () => {
      const R = ui.p.r, n = h.length, red = h.reduce((a, b) => a + b, 0);
      ui.svg.innerHTML = defs(id) + bench(id, 330, 600, 400) + `<ellipse cx="250" cy="362" rx="135" ry="12" fill="#000" opacity=".4"/>` + pos.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10.4" fill="url(#${id}${mix[i] < R ? 'red' : 'black'})"/>`).join('') +
        `<path d="M150 60 Q136 72 136 100 V340 Q136 360 156 360 H344 Q364 360 364 340 V100 Q364 72 350 60" fill="#bfe3ff" fill-opacity=".1" stroke="#d7ecff" stroke-opacity=".8" stroke-width="3"/><ellipse cx="250" cy="60" rx="100" ry="11" fill="none" stroke="#d7ecff" stroke-width="3"/><path d="M152 110 V320" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>` +
        (last === null ? T(480, 200, 'Draw a ball', { s: 18 }) : `<ellipse cx="480" cy="352" rx="40" ry="8" fill="#000" opacity=".4"/><circle cx="480" cy="316" r="36" fill="url(#${id}${last ? 'red' : 'black'})"/>` + T(480, 262, last ? 'Red' : 'Black', { s: 20, w: 700 }));
      const gx = i => 60 + 480 * i / Math.max(100, n), gy = v => 280 - 240 * v; let s = 0; const step = Math.max(1, Math.floor(n / 400)), pts = []; h.forEach((v, i) => { s += v; if (i % step === 0 || i === n - 1) pts.push(`${gx(i + 1).toFixed(1)},${gy(s / (i + 1)).toFixed(1)}`); });
      ui.$('.ct-graph').innerHTML = `<path d="M60 30 V280 H545" fill="none" stroke="#9aa4c7" stroke-width="2"/>` + [0, 0.5, 1].map(v => T(50, gy(v) + 5, String(v), { a: 'end', c: '#c7d0ee' })).join('') + `<path d="M60 ${gy(R / 100)} H540" stroke="#fbbf24" stroke-width="2" stroke-dasharray="7 5"/>` + T(540, gy(R / 100) + 22, `P(red) = ${(R / 100).toFixed(2)}`, { a: 'end', c: '#fbbf24' }) + (pts.length ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#f87171" stroke-width="3"/>` : '') + T(300, 316, `Number of draws (${Math.max(100, n)} at the right end)`, { c: '#c7d0ee' }) + T(66, 22, 'Share of red balls so far', { a: 'start', c: '#fca5a5' });
      ui.ro([['Chance of red', (R / 100).toFixed(2)], ['Draws', n], ['Red drawn', red], ['Black drawn', n - red], ['Share of red', n ? (red / n).toFixed(3) : '–']]);
      ui.say(!n ? `${R} of the 100 balls are red. Press “Draw one ball”.` : R === 100 ? 'All balls are red. Now the conclusion is certain: the argument has become deductive.' : last ? `Red. The conclusion was right this time. Over many draws it is right in about ${R} of 100 cases, never in all of them for sure.` : 'Black! The premises were true and the conclusion was still false this time. That can happen in every inductive argument.');
    };
    const draw = k => { for (let i = 0; i < k; i++) h.push(last = rnd() * 100 < ui.p.r ? 1 : 0); paint(); };
    ui.btn('Draw one ball', () => draw(1), false); ui.btn('Draw 100 balls', () => draw(100)); ui.btn('Start again', () => { h = []; last = null; paint(); });
    ui.onChange(() => { h = []; last = null; paint(); }); paint();
  };

  /* ---------- 3. Logical operators as switches and a lamp ---------- */
  const OPS = {
    and: ['AND (conjunction)', 'P ∧ Q', (p, q) => p && q, 'Two switches in series. The current needs both.'],
    or: ['OR (disjunction)', 'P ∨ Q', (p, q) => p || q, 'Two switches in parallel. One closed path is enough, and both together also work.'],
    not: ['NOT (negation)', '¬P', p => !p, 'A switch that opens when it is pressed, like the door switch of a refrigerator lamp. The lamp shows the opposite of P.'],
    imp: ['IMPLIES (implication)', 'P → Q', (p, q) => !p || q, 'P opens the upper path when pressed, Q closes the lower path. The lamp goes out in one case only: P true and Q false.'],
    iff: ['IF AND ONLY IF (biconditional)', 'P ↔ Q', (p, q) => p === q, 'Two two-way switches, as on a staircase. The lamp glows when both stand on the same side.'],
    xor: ['Either, but not both (exclusive OR)', '¬(P ↔ Q)', (p, q) => p !== q, 'The staircase wires crossed. This is the “or” of “soup or salad”. It is not the logical OR.'] };
  X.ctlogic = (el, preset) => {
    const ui = frame(el, { title: 'Try it: logical operators as switches', intro: 'A pressed switch means “true”. The lamp glows when the whole statement is true. Tap the switches and watch the row of the truth table and the part of the Venn diagram.', vw: 600, vh: 400,
      drops: [{ k: 'o', label: 'Operator', v: 'and', opts: Object.entries(OPS).map(([k, v]) => [k, v[0]]) }], side: '<div class="ct-tt"></div><svg class="ct-venn" viewBox="0 0 420 200" role="img" aria-label="Venn diagram"></svg>' }, preset);
    const id = ui.id; let P = false, Q = false;
    const wire = (d, live) => `<path d="${d}" fill="none" stroke="#1b1206" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${live ? '#fbbf24' : '#b4703c'}" stroke-width="${live ? 5 : 4}" stroke-linejoin="round"/>`;
    const lever = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0b0f19" stroke-width="11" stroke-linecap="round" opacity=".35" transform="translate(2 4)"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="url(#${id}bar)" stroke-width="9" stroke-linecap="round"/>`;
    const stud = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="url(#${id}metal)" stroke="#475569"/>`;
    const base = (x, y, k, v, h = 62, nc) => `<g class="sw" data-sw="${k}" style="cursor:pointer"><rect x="${x - 14}" y="${y - h / 2 - 4}" width="128" height="${h + 34}" rx="10" fill="#31405f" stroke="#5f7199" filter="url(#${id}sh)"/>` + T(x + 50, y + h / 2 + 20, `${k} is ${v ? 'true' : 'false'}`, { s: 16, w: 700, c: v ? '#86efac' : '#fca5a5' });
    // simple switch from x to x+100; closed tells whether it conducts
    const sw = (x, y, k, v, closed, nc) => base(x, y, k, v, 62, nc) + (closed ? lever(x, y, x + 100, y) : lever(x, y, x + 88, y - 30 + (nc ? 6 : 0))) + stud(x, y) + stud(x + 100, y) + '</g>';
    const two = (x, y, k, v, flip) => { const xc = flip ? x + 100 : x, xo = flip ? x : x + 100, yy = v ? y - 30 : y + 30; return base(x, y, k, v, 96) + lever(xc, y, xo, yy) + stud(xc, y) + stud(xo, y - 30) + stud(xo, y + 30) + '</g>'; };
    const paint = () => {
      const [nm, sym, f, why] = OPS[ui.p.o], o = ui.p.o, one = o === 'not', on = !!f(P, Q), Y = 120, l = on;
      let w = '', s = '';
      // left rail x=60, lamp at x=530
      if (o === 'and') { w = wire(`M60 330 V${Y} H120`, l) + wire(`M220 ${Y} H290`, l) + wire(`M390 ${Y} H530 V170`, l); s = sw(120, Y, 'P', P, P) + sw(290, Y, 'Q', Q, Q); }
      if (o === 'not') { w = wire(`M60 330 V${Y} H200`, l) + wire(`M300 ${Y} H530 V170`, l); s = sw(200, Y, 'P', P, !P, true); }
      if (o === 'or' || o === 'imp') { const a = o === 'or' ? P : !P; w = wire(`M60 330 V${Y}`, l) + wire(`M60 ${Y} V70 H200`, a) + wire(`M300 70 H440 V${Y}`, a) + wire(`M60 ${Y} V200 H200`, Q) + wire(`M300 200 H440 V${Y}`, Q) + wire(`M440 ${Y} H530 V170`, l); s = sw(200, 70, 'P', P, a, o === 'imp') + sw(200, 200, 'Q', Q, Q); }
      if (o === 'iff' || o === 'xor') { const c = o === 'xor', u = P, v = Q; w = wire(`M60 330 V${Y} H110`, l) + wire(c ? `M210 ${Y - 30} H232 L268 ${Y + 30} H290` : `M210 ${Y - 30} H290`, l && u) + wire(c ? `M210 ${Y + 30} H232 L268 ${Y - 30} H290` : `M210 ${Y + 30} H290`, l && !u) + wire(`M390 ${Y} H530 V170`, l); s = two(110, Y, 'P', P) + two(290, Y, 'Q', Q, true); }
      w += wire('M530 235 V330 H350', l) + wire('M60 330 H190', l);
      ui.svg.innerHTML = defs(id) + `<defs><linearGradient id="${id}bar" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="400"><stop offset="0" stop-color="#f1f5f9"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>` + `<rect width="600" height="400" fill="url(#${id}wood)"/><rect x="14" y="14" width="572" height="372" rx="12" fill="#16203a"/>` + w +
        `<g filter="url(#${id}sh)"><rect x="190" y="303" width="150" height="54" rx="8" fill="#1f2937"/><rect x="190" y="303" width="104" height="54" rx="8" fill="#c2410c"/><rect x="340" y="318" width="11" height="24" rx="3" fill="url(#${id}metal)"/><rect x="190" y="309" width="150" height="9" fill="#fff" opacity=".25"/></g>` + T(242, 337, '3 V cell', { s: 15, c: '#fff', w: 700 }) +
        (on ? `<circle cx="530" cy="190" r="66" fill="url(#${id}glow)"/>` : '') + `<circle cx="530" cy="190" r="27" fill="${on ? '#fff3b0' : '#cbd5e1'}" fill-opacity="${on ? 0.95 : 0.2}" stroke="#e2e8f0" stroke-width="2"/><path d="M518 215 V196 L524 184 L530 196 L536 184 L542 196 V215" fill="none" stroke="${on ? '#f97316' : '#94a3b8'}" stroke-width="2.5"/><rect x="515" y="214" width="30" height="22" rx="4" fill="url(#${id}metal)"/>` + T(516, 285, on ? 'true' : 'false', { a: 'end', s: 18, w: 700, c: on ? '#fde047' : '#9aa4c7' }) + s;
      ui.svg.querySelectorAll('.sw').forEach(g => { g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Switch ${g.dataset.sw}`); });
      const rows = one ? [[1], [0]] : [[1, 1], [1, 0], [0, 1], [0, 0]], t = v => v ? 'True' : 'False';
      ui.$('.ct-tt').innerHTML = `<table class="mdtable"><thead><tr><th>P</th>${one ? '' : '<th>Q</th>'}<th>${esc(sym)}</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr class="${!!a === P && (one || !!b === Q) ? 'on' : ''}"><td>${t(a)}</td>${one ? '' : `<td>${t(b)}</td>`}<td><b>${t(f(!!a, !!b))}</b></td></tr>`).join('')}</tbody></table>`;
      // Venn: circles of radius 62 about x = 172 and 248; they cross at x = 210
      const hh = Math.sqrt(62 * 62 - 38 * 38), t0 = 100 - hh, t1 = 100 + hh, cen = `M210 ${t0} A62 62 0 0 1 210 ${t1} A62 62 0 0 1 210 ${t0}Z`, lp = `M210 ${t0} A62 62 0 1 0 210 ${t1} A62 62 0 0 1 210 ${t0}Z`, rq = `M210 ${t0} A62 62 0 1 1 210 ${t1} A62 62 0 0 0 210 ${t0}Z`, un = `M210 ${t0} A62 62 0 1 0 210 ${t1} A62 62 0 1 0 210 ${t0}Z`, all = 'M8 8 H412 V192 H8Z';
      const single = 'M272 100 A62 62 0 1 0 148 100 A62 62 0 1 0 272 100Z', reg = one ? [[true, false, single], [false, false, all + single]] : [[true, true, cen], [true, false, lp], [false, true, rq], [false, false, all + un]];
      ui.$('.ct-venn').innerHTML = `<rect x="4" y="4" width="412" height="192" rx="8" fill="#0b1226" stroke="#334566"/>` + reg.map(([a, b, d]) => { const here = a === P && (one || b === Q); return `<path d="${d}" fill-rule="evenodd" fill="${f(a, b) ? '#38bdf8' : '#0b1226'}" fill-opacity="${f(a, b) ? 0.45 : 1}" stroke="${here ? '#fbbf24' : 'none'}" stroke-width="4"/>`; }).join('') + (one ? `<path d="${single}" fill="none" stroke="#e8ecff" stroke-width="2"/>` + T(210, 106, 'P', { s: 20, w: 700 }) : `<circle cx="172" cy="100" r="62" fill="none" stroke="#e8ecff" stroke-width="2"/><circle cx="248" cy="100" r="62" fill="none" stroke="#e8ecff" stroke-width="2"/>` + T(140, 106, 'P', { s: 20, w: 700 }) + T(280, 106, 'Q', { s: 20, w: 700 })) + T(20, 184, 'Blue: true.  Gold line: the present case.', { a: 'start', s: 13, c: '#c7d0ee' });
      ui.ro([['P', t(P)], ...(one ? [] : [['Q', t(Q)]]), [sym, t(on)]]); ui.say(why);
      qb.style.display = one ? 'none' : '';
    };
    const flip = k => { if (k === 'P') P = !P; else Q = !Q; paint(); };
    ui.svg.addEventListener('click', e => { const g = e.target.closest('[data-sw]'); if (g) flip(g.dataset.sw); });
    ui.svg.addEventListener('keydown', e => { const g = e.target.closest('[data-sw]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const k = g.dataset.sw; flip(k); ui.$(`[data-sw="${k}"]`).focus(); } });
    ui.btn('Press P', () => flip('P'), false); const qb = ui.btn('Press Q', () => flip('Q'), false);
    ui.onChange(paint); paint();
  };

  /* ---------- 4. Order of precedence: the grading condition ---------- */
  const CONDS = {
    no: { l: '¬ score < 51 ∨ score > 80 (no brackets)', f: s => !(s < 51) || s > 80, st: (s, a, b) => ['¬ score < 51 ∨ score > 80', '(¬(score < 51)) ∨ (score > 80)', `(¬(${s} < 51)) ∨ (${s} > 80)`, `(¬ ${a}) ∨ ${b}`, `${!a} ∨ ${b}`, String(!a || b)] },
    br: { l: '¬(score < 51 ∨ score > 80) (with brackets)', f: s => !(s < 51 || s > 80), st: (s, a, b) => ['¬(score < 51 ∨ score > 80)', '¬((score < 51) ∨ (score > 80))', `¬((${s} < 51) ∨ (${s} > 80))`, `¬(${a} ∨ ${b})`, `¬ ${a || b}`, String(!(a || b))] },
    an: { l: 'score > 50 ∧ score ≤ 80 (written with AND)', f: s => s > 50 && s <= 80, st: s => ['score > 50 ∧ score ≤ 80', '(score > 50) ∧ (score ≤ 80)', `(${s} > 50) ∧ (${s} ≤ 80)`, `${s > 50} ∧ ${s <= 80}`, String(s > 50 && s <= 80)] } };
  X.ctprec = (el, preset) => {
    const ui = frame(el, { title: 'Try it: do the brackets matter?', intro: 'A computer must give an ordinary pass to scores from 51 to 80. Drag the pointer along the mark scale, and compare the three ways of writing the condition. The lower strip shows every score that the condition accepts.', vw: 600, vh: 330, monitor: 'The computer works out the condition',
      drops: [{ k: 'c', label: 'Condition', v: 'no', opts: Object.entries(CONDS).map(([k, v]) => [k, v.l]) }], sliders: [{ k: 's', label: 'Score of the student (%)', min: 0, max: 100, v: 85 }] }, preset);
    const id = ui.id, x = s => 50 + 5 * s; let drag = false;
    const paint = () => {
      const c = CONDS[ui.p.c], s = ui.p.s, want = s > 50 && s <= 80, got = c.f(s), st = c.st(s, s < 51, s > 80), wrong = [...Array(101).keys()].filter(k => c.f(k) !== (k > 50 && k <= 80)).length;
      ui.svg.innerHTML = defs(id) + bench(id, 285, 600, 330) + `<g filter="url(#${id}sh)"><rect x="25" y="70" width="550" height="195" rx="8" fill="url(#${id}board)"/></g>` + [[0, 50.5, '#ef4444', 'Fail'], [50.5, 80.5, '#0ea5e9', 'Ordinary pass'], [80.5, 100, '#8b5cf6', 'Distinguished']].map(([a, b, k, l]) => `<rect x="${x(a)}" y="105" width="${5 * (b - a)}" height="38" fill="${k}" opacity=".85"/>` + T(x((a + b) / 2), 129, l, { s: l.length > 13 ? 12.5 : 14, c: '#fff', w: 700 })).join('') + T(50, 95, 'Correct grade', { a: 'start', s: 14, c: '#334155', w: 700 }) +
        T(50, 178, 'The condition gives an ordinary pass to', { a: 'start', s: 14, c: '#334155', w: 700 }) + `<rect x="50" y="186" width="500" height="30" fill="#cbd5e1"/>` + [...Array(101).keys()].map(k => c.f(k) ? `<rect x="${x(k) - (k ? 2.5 : 0)}" y="186" width="${k && k < 100 ? 5.2 : 2.6}" height="30" fill="${k > 50 && k <= 80 ? '#16a34a' : '#f59e0b'}"/>` : '').join('') +
        [0, 20, 50, 80, 100].map(k => `<path d="M${x(k)} 216 V226" stroke="#334155" stroke-width="2"/>` + T(x(k), 244, String(k), { s: 15, c: '#334155' })).join('') +
        `<g style="cursor:ew-resize"><path d="M${x(s)} 100 V222" stroke="#111827" stroke-width="3"/><circle cx="${x(s)}" cy="52" r="27" fill="url(#${id}metal)" stroke="#334155" stroke-width="2"/><path d="M${x(s) - 9} 77 L${x(s)} 100 L${x(s) + 9} 77Z" fill="#64748b"/>${T(x(s), 58, String(s), { s: 19, c: '#0f172a', w: 700 })}</g>`;
      ui.code(st.map(z => z)); ui.line(st.length);
      ui.vars({ score: s });
      ui.ro([['Should get an ordinary pass', want ? 'yes' : 'no'], ['The condition says', got ? 'yes' : 'no'], ['Wrong scores (0 to 100)', wrong]]);
      ui.say(ui.p.c === 'no' ? (want === got ? `For ${s} the condition gives the right answer. But look at the orange part of the strip. Try a score above 80.` : `Wrong! ${s} deserves a distinguished pass, but the condition is true. NOT acted only on “score < 51”, because NOT comes before OR.`) : ui.p.c === 'br' ? 'The brackets are worked out first, so NOT acts on the whole OR. Only scores from 51 to 80 pass the test.' : 'The same rule without NOT. “Not (below 51 or above 80)” means “above 50 and not above 80”. It is easier to read.');
    };
    const mv = e => { ui.set('s', clamp(Math.round((ui.pt(e)[0] - 50) / 5), 0, 100)); paint(); };
    ui.svg.style.touchAction = 'pan-y'; ui.svg.addEventListener('pointerdown', e => { drag = true; ui.svg.setPointerCapture(e.pointerId); mv(e); }); ui.svg.addEventListener('pointermove', e => { if (drag) mv(e); }); ['pointerup', 'pointercancel'].forEach(t => ui.svg.addEventListener(t, () => { drag = false; }));
    [['Try 55', 55], ['Try 85', 85], ['Try 40', 40]].forEach(([l, v]) => ui.btn(l, () => { ui.set('s', v); paint(); }));
    ui.onChange(paint); paint();
  };

  /* ---------- 5. State: slates that hold one number each ---------- */
  const STATES = {
    da: ['Double, then add 5', ['x'], ['input x', 'x = x × 2', 'x = x + 5', 'output x']],
    ad: ['Add 5, then double', ['x'], ['input x', 'x = x + 5', 'x = x × 2', 'output x']],
    s2: ['Exchange a and b (wrong way)', ['a', 'b'], ['input a, b', 'a = b', 'b = a', 'output a, b']],
    s3: ['Exchange a and b (with a third variable)', ['a', 'b', 'temp'], ['input a, b', 'temp = a', 'a = b', 'b = temp', 'output a, b']] };
  X.ctstate = (el, preset) => {
    const ui = frame(el, { title: 'Try it: state is a series of snapshots', intro: 'Each variable is a slate that holds one value. Writing a new value rubs out the old one. The photos below show the state after each step.', vw: 600, vh: 400,
      drops: [{ k: 'm', label: 'Algorithm', v: 'da', opts: Object.entries(STATES).map(([k, v]) => [k, v[0]]) }], sliders: [{ k: 'a', label: 'First number (x or a)', min: 0, max: 20, v: 3 }, { k: 'b', label: 'Second number (b)', min: 0, max: 20, v: 8 }] }, preset);
    const id = ui.id;
    const build = () => {
      const [, names, code] = STATES[ui.p.m], v = {}, F = []; names.forEach(k => { v[k] = ''; }); ui.code(code);
      F.push({ n: 0, v: { ...v }, s: 'The slates are empty. Press Run, or take one step at a time.' });
      code.forEach((l, i) => {
        const o = { ...v }, m = /^(\w+) = (\w+)(?: ([×+]) (\d+))?$/.exec(l); let s;
        if (l.startsWith('input')) { v[names[0]] = ui.p.a; if (names[1]) v.b = ui.p.b; s = 'The input is written on ' + (names[1] ? 'two slates.' : 'the slate.'); }
        else if (m) { v[m[1]] = m[3] === '×' ? v[m[2]] * +m[4] : m[3] === '+' ? v[m[2]] + +m[4] : v[m[2]]; s = m[3] ? `The right side is worked out first: ${o[m[2]]} ${m[3]} ${m[4]} = ${v[m[1]]}. Then the result is written on slate ${m[1]}, and the old value ${o[m[1]]} is lost.` : `Slate ${m[1]} gets a copy of the value of ${m[2]}, which is ${v[m[1]]}.${o[m[1]] === '' ? '' : ` The old value ${o[m[1]]} is lost${ui.p.m === 's3' && Object.entries(o).some(([k, x]) => k !== m[1] && x === o[m[1]]) ? ' from this slate, but it is still kept on another one' : ''}.`}`; }
        else { s = ui.p.m === 's2' ? (ui.p.a === ui.p.b ? 'The numbers were equal, so the mistake cannot be seen. Choose two different numbers.' : `Output ${v.a}, ${v.b}. The value ${ui.p.a} was lost at step 2, so the exchange failed.`) : ui.p.m === 's3' ? `Output ${v.a}, ${v.b}. The numbers are exchanged. The third slate kept the value safe.` : `Output ${v.x}. ${ui.p.m === 'da' ? 'Now choose “Add 5, then double” with the same number.' : 'The same two steps in the other order give a different result.'}`; }
        F.push({ n: i + 1, v: { ...v }, s });
      });
      return F;
    };
    const slate = (x, y, w, k, val, old, hot) => `<g filter="url(#${id}sh)"><rect x="${x}" y="${y}" width="${w}" height="${w * 0.86}" rx="8" fill="url(#${id}wood)" stroke="${hot ? '#fbbf24' : '#6f4722'}" stroke-width="${hot ? 3 : 1}"/><rect x="${x + 11}" y="${y + 11}" width="${w - 22}" height="${w * 0.86 - 22}" rx="2" fill="url(#${id}slate)"/></g>` + T(x + w / 2, y + w * 0.6, val === '' ? '' : String(val), { s: 46, c: '#f8fafc', w: 600 }) + (hot && old !== '' && old !== undefined && old !== val ? T(x + w - 34, y + 38, String(old), { s: 18, c: '#94a3b8', x: ' text-decoration="line-through"' }) : '') + T(x + w / 2, y + w * 0.86 + 24, k, { s: 20, w: 700 });
    stepper(ui, build, (f, prev, i, F) => {
      const ks = Object.keys(f.v), w = 140, gap = 30, x0 = 300 - (ks.length * w + (ks.length - 1) * gap) / 2, m = F.length, pw = Math.min(100, 560 / m - 10), px = 300 - (m * (pw + 10) - 10) / 2;
      ui.svg.innerHTML = defs(id) + bench(id, 268, 600, 400) + ks.map((k, j) => slate(x0 + j * (w + gap), 40, w, k, f.v[k], prev && prev.v[k], prev && prev.v[k] !== f.v[k])).join('') +
        F.map((g, j) => j > i ? `<rect x="${px + j * (pw + 10)}" y="296" width="${pw}" height="84" rx="4" fill="#000" opacity=".18"/>` : `<g filter="url(#${id}sh)"><rect x="${px + j * (pw + 10)}" y="296" width="${pw}" height="84" rx="4" fill="#f8fafc"/><rect x="${px + j * (pw + 10) + 5}" y="301" width="${pw - 10}" height="56" fill="#28313a"/></g>` + ks.map((k, r) => T(px + j * (pw + 10) + pw / 2, 301 + 56 * (r + 1) / (ks.length + 1) + 5, `${k}: ${g.v[k] === '' ? '–' : g.v[k]}`, { s: 14 })).join('') + T(px + j * (pw + 10) + pw / 2, 374, j ? `step ${j}` : 'start', { s: 13, c: '#334155', w: 700 })).join('');
      ui.line(f.n); ui.vars(Object.fromEntries(ks.map(k => [k, f.v[k] === '' ? '–' : f.v[k]])), prev && Object.fromEntries(ks.map(k => [k, prev.v[k] === '' ? '–' : prev.v[k]]))); ui.say(f.s); ui.ro([['Step', `${i} of ${F.length - 1}`], ...ks.map(k => [k, f.v[k] === '' ? '–' : f.v[k]])]);
    });
    ui.onChange(() => ui.el._ct.api.reset());
  };

  /* ---------- 6. Iteration: bottles on a wall ---------- */
  X.ctloop = (el, preset) => {
    const ui = frame(el, { title: 'Try it: a loop and its condition', intro: 'The bottle song needs only one verse and a loop. The variable X counts the bottles. At the end of each round the computer tests the condition X > 0.', vw: 600, vh: 360,
      sliders: [{ k: 'n', label: 'Bottles at the start', min: 1, max: 12, v: 5 }], checks: [{ k: 'bad', label: 'Forget the line “X = X − 1”', v: 0 }] }, preset);
    const id = ui.id;
    const build = () => {
      const bad = ui.p.bad, F = [], n = ui.p.n; let X_ = n, r = 0; ui.code([`X = ${n}`, 'begin loop:', '  sing the verse for X bottles', bad ? '  (line forgotten)' : '  X = X − 1', 'repeat loop if X > 0', 'display “No more bottles”']);
      F.push({ l: 1, X: X_, r, c: null, s: `The variable X starts with the value ${n}.` });
      for (;;) {
        r++; F.push({ l: 3, X: X_, r, c: null, s: `Round ${r}: sing the verse with X = ${X_}.` });
        if (!bad) { X_--; F.push({ l: 4, X: X_, r, c: null, s: `One bottle is taken down. X becomes ${X_}.` }); }
        const go = X_ > 0; F.push({ l: 5, X: X_, r, c: go, s: go ? `Is ${X_} > 0? True, so go back to the start of the loop.` : `Is 0 > 0? False, so the loop ends.` });
        if (!go) { F.push({ l: 6, X: X_, r, c: false, s: `The loop ran ${r} time${r === 1 ? '' : 's'}. The verse was written only once.` }); break; }
        if (bad && r >= 6) { F.push({ l: 5, X: X_, r, c: true, s: 'X never changes, so the condition is always true. This is an infinite loop: the computer would sing for ever. The panel stops here.' }); break; }
      }
      return F;
    };
    const bottle = (x, y) => `<ellipse cx="${x + 3}" cy="${y + 1}" rx="16" ry="4" fill="#000" opacity=".45"/><path d="M${x - 13} ${y} V${y - 52} Q${x - 13} ${y - 66} ${x - 5} ${y - 74} V${y - 98} H${x + 5} V${y - 74} Q${x + 13} ${y - 66} ${x + 13} ${y - 52} V${y}Z" fill="url(#${id}glass)"/><rect x="${x - 13}" y="${y - 46}" width="26" height="26" fill="#fef3c7"/><rect x="${x - 6}" y="${y - 103}" width="12" height="7" rx="2" fill="url(#${id}metal)"/><path d="M${x - 8} ${y - 60} V${y - 6}" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`;
    stepper(ui, build, (f, prev, i) => {
      const n = ui.p.n; ui.svg.innerHTML = defs(id) + `<rect width="600" height="360" fill="#8d4a37"/>` + [...Array(12).keys()].map(r => [...Array(9).keys()].map(c => `<rect x="${c * 74 - (r % 2) * 37 + 2}" y="${r * 30 + 2}" width="70" height="26" rx="2" fill="#a3563f" opacity="${0.75 + 0.05 * ((c * 7 + r * 3) % 5)}"/>`).join('')).join('') + `<rect width="600" height="360" fill="#0b1226" opacity=".45"/>` +
        `<rect x="26" y="182" width="548" height="18" rx="3" fill="url(#${id}wood)" filter="url(#${id}sh)"/>` + [...Array(12).keys()].map(k => k < f.X ? bottle(54 + k * 44.7, 182) : k < n ? `<ellipse cx="${54 + k * 44.7}" cy="182" rx="14" ry="3" fill="#000" opacity=".25"/>` : '').join('') +
        `<rect x="150" y="238" width="300" height="86" rx="12" fill="#16203a" stroke="${f.c === null ? '#475569' : f.c ? '#34d399' : '#f87171'}" stroke-width="3" filter="url(#${id}sh)"/>` + T(300, 270, f.c === null ? 'Condition: X > 0 ?' : `${f.X} > 0 ?`, { s: 20, w: 600 }) + T(300, 304, f.c === null ? 'tested at the end of the round' : f.c ? 'true: repeat' : 'false: leave the loop', { s: 18, c: f.c === null ? '#9aa4c7' : f.c ? '#86efac' : '#fca5a5', w: 700 });
      ui.line(f.l); ui.vars({ X: f.X }, prev && { X: prev.X }); ui.say(f.s); ui.ro([['X', f.X], ['Rounds', f.r], ['Condition', f.c === null ? 'not yet tested' : f.c ? 'true' : 'false']]);
    });
    ui.onChange(() => ui.el._ct.api.reset());
  };

  /* ---------- 7. Noughts and crosses: the example algorithm of the book ---------- */
  X.ctox = (el, preset) => {
    const ui = frame(el, { title: 'Try it: play against a friend and watch the algorithm', intro: 'Tap a square. The highlighted line shows what the computer does. Tap an occupied square too, and see what the simple algorithm does with your turn.', vw: 440, vh: 440,
      checks: [{ k: 'kind', label: 'Friendly version: ask again if the square is occupied', v: 0 }] }, preset);
    const id = ui.id, WIN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; let B, who, game, line, q = [], timer = 0, note, win, moves;
    const code = () => ui.code(['game = started', 'begin loop:', '  ask the player for a square', ui.p.kind ? '  while the square is occupied, ask again' : '  if the square is not occupied, then put the symbol there', ui.p.kind ? '  put the symbol there' : '  check the board for a row', ui.p.kind ? '  check the board for a row' : '  if there is a row, then game = won', ui.p.kind ? '  if there is a row, then game = won' : '  if no row and no empty square, then game = drawn', ui.p.kind ? '  if no row and no empty square, then game = drawn' : '  switch to the other player', ui.p.kind ? '  switch to the other player' : 'exit loop if game is won or drawn', ui.p.kind ? 'exit loop if game is won or drawn' : 'display “Game over”', ...(ui.p.kind ? ['display “Game over”'] : [])]);
    const paint = () => {
      ui.svg.innerHTML = defs(id) + `<rect width="440" height="440" fill="url(#${id}wood)"/><g filter="url(#${id}sh)"><rect x="40" y="40" width="360" height="360" rx="14" fill="#c99a63"/></g>` + B.map((v, k) => { const x = 52 + (k % 3) * 114, y = 52 + Math.floor(k / 3) * 114, c = [x + 54, y + 54], w = win && win.includes(k); return `<g data-sq="${k}" tabindex="0" role="button" aria-label="Square ${k + 1}, ${v || 'empty'}" style="cursor:pointer"><rect x="${x}" y="${y}" width="108" height="108" rx="8" fill="${w ? '#fde68a' : '#e9c792'}" stroke="#8a5d2e" stroke-width="2"/>${v === 'X' ? `<path d="M${c[0] - 28} ${c[1] - 28} L${c[0] + 28} ${c[1] + 28} M${c[0] + 28} ${c[1] - 28} L${c[0] - 28} ${c[1] + 28}" stroke="#0c4a6e" stroke-width="17" stroke-linecap="round" filter="url(#${id}sh)"/><path d="M${c[0] - 29} ${c[1] - 30} L${c[0] + 26} ${c[1] + 25} M${c[0] + 27} ${c[1] - 30} L${c[0] - 29} ${c[1] + 26}" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>` : v === 'O' ? `<circle cx="${c[0]}" cy="${c[1]}" r="30" fill="none" stroke="#7f1d1d" stroke-width="17" filter="url(#${id}sh)"/><circle cx="${c[0] - 1}" cy="${c[1] - 2}" r="30" fill="none" stroke="#f87171" stroke-width="9"/>` : ''}</g>`; }).join('');
      ui.line(line); ui.vars({ game, player: who }); ui.ro([['game', game], ['Player', who], ['Empty squares', B.filter(v => !v).length], ['Rounds of the loop', moves]]); ui.say(note);
    };
    const reset = () => { clearTimeout(timer); q = []; B = Array(9).fill(''); who = 'X'; game = 'started'; line = 3; win = null; moves = 0; note = 'Player X, choose a square.'; code(); paint(); };
    const run = () => { clearTimeout(timer); const f = q.shift(); if (!f) return; f(); paint(); if (q.length) timer = setTimeout(run, still() ? 900 : 650); };
    const play = k => {
      if (q.length) { while (q.length) q.shift()(); paint(); }
      if (game !== 'started') { note = 'The game is over. Press “New game”.'; paint(); return; }
      const occ = !!B[k], kd = ui.p.kind ? 1 : 0; moves++;
      if (kd && occ) { moves--; line = 4; note = 'This square is occupied. The loop asks again, and player ' + who + ' keeps the turn.'; paint(); return; }
      if (kd) q.push(() => { line = 4; note = 'The square is free, so the inner loop is not needed.'; });
      q.push(() => { line = 4 + kd; if (!occ) B[k] = who; note = occ ? 'The condition is false: the square is occupied. Nothing is put there.' : `The condition is true, so ${who} is put in the square.`; });
      q.push(() => { line = 5 + kd; win = WIN.find(w => w.every(i => B[i] && B[i] === B[w[0]])) || null; note = 'The computer looks for a row.'; });
      q.push(() => { line = 6 + kd; if (win) game = 'won'; note = win ? 'There is a row, so game = won.' : 'No row, so this line does nothing.'; });
      q.push(() => { line = 7 + kd; if (!win && B.every(Boolean)) game = 'drawn'; note = game === 'drawn' ? 'No row and no empty square, so game = drawn.' : 'This condition is false. Nothing changes.'; });
      q.push(() => { line = 8 + kd; who = who === 'X' ? 'O' : 'X'; note = occ ? `The turn goes to ${who}. The other player lost a turn by mistake!` : `The turn goes to ${who}.`; });
      q.push(() => { line = 9 + kd; note = game === 'started' ? 'The game is still “started”, so go round the loop again.' : `game is ${game}, so leave the loop.`; });
      q.push(() => { if (game === 'started') { line = 3; note = `Player ${who}, choose a square.`; } else { line = 10 + kd; note = game === 'won' ? `Game over. ${who === 'X' ? 'O' : 'X'} won.` : 'Game over. It is a draw.'; } });
      run();
    };
    ui.svg.addEventListener('click', e => { const g = e.target.closest('[data-sq]'); if (g) play(+g.dataset.sq); });
    ui.svg.addEventListener('keydown', e => { const g = e.target.closest('[data-sq]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); play(+g.dataset.sq); ui.$(`[data-sq="${g.dataset.sq}"]`).focus(); } });
    ui.btn('New game', reset, false); ui.onChange(reset); ui.el._ct = { stop: () => clearTimeout(timer), ui, play, flush: () => { while (q.length) q.shift()(); clearTimeout(timer); paint(); }, get s() { return { B, who, game, line, moves }; } }; reset();
  };

  /* ---------- 8. The robot that follows instructions exactly ---------- */
  // floor of 6 × 5 tiles of 0.5 m; the robot moves at a steady 1 m/s and turns at a steady 180° per second
  X.ctrobot = (el, preset) => {
    const PRE = { good: ['A program that works', 'FFRFFFF'], order: ['The same steps in another order', 'RFFFFFF'], vague: ['One step is missing', 'FFFFFF'], own: ['My own program', ''] };
    const ui = frame(el, { title: 'Try it: a robot does exactly what it is told', intro: 'Bring the robot to the green square. It has no common sense: it does each instruction in the given order, even if there is a bench in the way. Build your own list with the buttons.', vw: 600, vh: 420, monitor: 'Instructions for the robot',
      drops: [{ k: 'g', label: 'Program', v: 'good', opts: Object.entries(PRE).map(([k, v]) => [k, v[0]]) }] }, preset);
    const id = ui.id, W = 6, H = 5, S = 74, ox = 78, oy = 25, WALL = ['3,3', '3,4', '1,1', '4,1'], GOAL = [4, 2], NAME = { F: 'go forward one square', L: 'turn left', R: 'turn right' }, D = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    // start at the lower left, facing up
    let prog = [], r, k, raf = 0, state, slow = false;
    const home = () => { cancelAnimationFrame(raf); r = { x: 0, y: 4, a: 3 }; k = 0; state = 'ready'; };
    const tile = (x, y) => [ox + x * S, oy + y * S];
    const paint = () => {
      const [gx, gy] = tile(...GOAL), cx = ox + (r.x + 0.5) * S, cy = oy + (r.y + 0.5) * S; let s = defs(id) + `<rect width="600" height="420" fill="#2b3550"/>`;
      for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const [a, b] = tile(x, y); s += `<rect x="${a + 1}" y="${b + 1}" width="${S - 2}" height="${S - 2}" fill="${(x + y) % 2 ? '#cfd6e2' : '#dde3ec'}"/>`; }
      s += `<rect x="${gx + 5}" y="${gy + 5}" width="${S - 10}" height="${S - 10}" rx="8" fill="#22c55e" opacity=".75"/>` + T(gx + S / 2, gy + S / 2 + 6, 'GOAL', { s: 17, c: '#052e16', w: 700 });
      WALL.forEach(w => { const [a, b] = tile(...w.split(',').map(Number)); s += `<g filter="url(#${id}sh)"><rect x="${a + 5}" y="${b + 5}" width="${S - 10}" height="${S - 10}" rx="5" fill="url(#${id}wood)"/></g>` + T(a + S / 2, b + S / 2 + 5, 'bench', { s: 14, c: '#fff3e0', w: 600 }); });
      s += `<g transform="translate(${cx} ${cy}) rotate(${r.a * 90})"><ellipse cx="3" cy="5" rx="30" ry="27" fill="#000" opacity=".3"/><rect x="-20" y="-27" width="40" height="9" rx="4" fill="#111827"/><rect x="-20" y="18" width="40" height="9" rx="4" fill="#111827"/><rect x="-25" y="-20" width="50" height="40" rx="12" fill="url(#${id}metal)" stroke="#475569"/><path d="M4 -11 L20 0 L4 11Z" fill="${state === 'crash' ? '#ef4444' : '#0284c7'}"/><circle cx="-10" cy="0" r="6" fill="${state === 'crash' ? '#ef4444' : state === 'goal' ? '#22c55e' : '#fbbf24'}"/></g>`;
      ui.svg.innerHTML = s + T(300, 412, 'Each square is 0.5 m wide. The robot moves at 1 m/s.', { s: 13, c: '#c7d0ee' });
      ui.code(prog.length ? prog.map(c => NAME[c]) : ['(empty list)']); ui.line(state === 'ready' ? 0 : Math.min(k + 1, prog.length)); ui.vars({ column: Math.round(r.x) + 1, row: Math.round(r.y) + 1, facing: ['right', 'down', 'left', 'up'][((Math.round(r.a) % 4) + 4) % 4] });
      ui.ro([['Instructions', prog.length], ['Done', k], ['Result', { ready: 'not started', run: 'running', pause: 'paused', crash: 'hit something', goal: 'goal reached', stop: 'list finished' }[state]]]);
      ui.say({ ready: prog.length ? 'Read the list. Can you tell where the robot will stop? Then press Run.' : 'Add instructions with the buttons below, then press Run.', run: 'The robot carries out one instruction at a time, in the given order.', pause: 'Paused. The state is the position and the direction of the robot.', crash: 'Crash! The robot did what the list said. The mistake is in the list, not in the robot.', goal: 'Goal reached. Every step was clear, and the order was right.', stop: 'The list is finished, but the robot is not at the goal. It will not guess the missing step.' }[state]);
      pb.textContent = state === 'run' ? '❚❚ Pause' : '▶ Run';
    };
    const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !WALL.includes(`${x},${y}`);
    const one = done => { // carries out instruction k at a steady speed
      const c = prog[k]; if (!c) { state = r.x === GOAL[0] && r.y === GOAL[1] ? 'goal' : 'stop'; paint(); return; }
      const f = { ...r }, d = D[((r.a % 4) + 4) % 4], to = c === 'F' ? { x: r.x + d[0], y: r.y + d[1], a: r.a } : { ...r, a: r.a + (c === 'R' ? 1 : -1) }, hit = c === 'F' && !free(to.x, to.y), end = hit ? 0.12 : 1, T0 = 0.5; let t = 0, last = 0;
      const go = now => { if (!el.isConnected) return; if (last) t += Math.min(0.05, (now - last) / 1000) * (slow ? 0.25 : 1); last = now; const u = Math.min(end, t / T0); r = { x: f.x + (to.x - f.x) * u, y: f.y + (to.y - f.y) * u, a: f.a + (to.a - f.a) * u };
        if (u < end) { paint(); raf = requestAnimationFrame(go); return; } if (hit) { state = 'crash'; r = { ...f, x: f.x + d[0] * 0.12, y: f.y + d[1] * 0.12 }; paint(); return; } r = to; k++; done(); }; raf = requestAnimationFrame(go);
    };
    const chain = () => { if (state !== 'run') { paint(); return; } one(chain); };
    const pb = ui.btn('▶ Run', () => { if (state === 'run') { state = 'pause'; pb.textContent = '▶ Run'; return; } if (state !== 'pause') home(); if (!prog.length) { paint(); return; } state = 'run'; paint(); chain(); }, false);
    ui.btn('Next step', () => { if (state === 'run') return; if (state !== 'pause') home(); if (!prog.length) { paint(); return; } state = 'pause'; one(() => { if (k >= prog.length) state = r.x === GOAL[0] && r.y === GOAL[1] ? 'goal' : 'stop'; paint(); }); });
    ui.btn('Start again', () => { home(); paint(); }); const sb = ui.btn('Slow motion', () => { slow = !slow; sb.classList.toggle('ghost', !slow); sb.setAttribute('aria-pressed', slow); });
    const edit = f => { home(); f(); ui.set('g', 'own'); paint(); };
    [['+ Forward', 'F'], ['+ Turn left', 'L'], ['+ Turn right', 'R']].forEach(([l, c]) => ui.btn(l, () => edit(() => { if (prog.length < 16) prog.push(c); }))); ui.btn('Remove last', () => edit(() => prog.pop())); ui.btn('Clear', () => edit(() => { prog = []; }));
    const load = () => { if (ui.p.g !== 'own') prog = [...PRE[ui.p.g][1]]; home(); paint(); };
    ui.el._ct = { stop: () => cancelAnimationFrame(raf), ui, get s() { return { ...r, state, k }; } }; ui.onChange(load); load();
  };

  /* ---------- 9. Flowchart, pseudocode and trace table of an algorithm ---------- */
  // nodes: id: [type, x, y, text, width]; type s = start/stop, i = input/output, p = process, d = decision. edges: [from, side, to, side, label, via x]
  const loopFlow = (init, test, body1, body2, out) => ({ h: 590, n: { a: ['s', 200, 32, 'Start'], b: ['i', 200, 96, 'Input n'], c: ['p', 200, 162, init], d: ['d', 200, 246, test], e: ['p', 200, 342, body1], f: ['p', 200, 412, body2], g: ['i', 355, 480, out, 170], z: ['s', 355, 548, 'Stop'] },
    e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'b', 'e', 't', 'Yes'], ['e', 'b', 'f', 't'], ['f', 'l', 'd', 't', '', 62], ['d', 'r', 'g', 't', 'No'], ['g', 'b', 'z', 't']] });
  const ALG = {
    sum: { l: 'Sum of two numbers', in: [['A', -20, 20, 7], ['B', -20, 20, 5]], code: ['start', 'input A, B', 'S = A + B', 'output S', 'stop'], flow: { h: 430, n: { a: ['s', 220, 40, 'Start'], b: ['i', 220, 125, 'Input A, B'], c: ['p', 220, 215, 'S = A + B'], d: ['i', 220, 305, 'Output S'], z: ['s', 220, 390, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'b', 'z', 't']] },
      run([A, B], go) { go(1, 'a', {}, 'The algorithm starts. No values are known yet.'); go(2, 'b', { A, B }, `A gets ${show(A)} and B gets ${show(B)}.`); const S = A + B; go(3, 'c', { A, B, S }, `The sum ${show(A)} + ${B < 0 ? `(${show(B)})` : B} = ${show(S)} is stored in S.`); go(4, 'd', { A, B, S }, `The output is ${show(S)}.`); go(5, 'z', { A, B, S }, 'The algorithm ends.'); } },
    max3: { l: 'Largest of three numbers', in: [['a', -20, 40, 12], ['b', -20, 40, 31], ['c', -20, 40, 25]], code: ['input a, b, c', 'max = a', 'if b > max, then max = b', 'if c > max, then max = c', 'output max', 'stop'], flow: { h: 610, n: { a: ['s', 160, 30, 'Start'], b: ['i', 160, 90, 'Input a, b, c'], c: ['p', 160, 152, 'max = a'], d: ['d', 160, 234, 'b > max ?'], e: ['p', 360, 234, 'max = b', 120], f: ['d', 160, 372, 'c > max ?'], g: ['p', 360, 372, 'max = c', 120], h: ['i', 160, 498, 'Output max'], z: ['s', 160, 566, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'r', 'e', 'l', 'Yes'], ['d', 'b', 'f', 't', 'No'], ['e', 'b', 'f', 't', '', 360], ['f', 'r', 'g', 'l', 'Yes'], ['f', 'b', 'h', 't', 'No'], ['g', 'b', 'h', 't', '', 360], ['h', 'b', 'z', 't']] },
      run([a, b, c], go) { const v = { a, b, c }; go(1, 'b', v, `Input: ${[a, b, c].map(show).join(', ')}.`); let max = a; go(2, 'c', { ...v, max }, `At first we take a = ${show(a)} as the largest.`); go(3, 'd', { ...v, max }, `Is ${show(b)} > ${show(max)}? ${b > max ? 'Yes' : 'No'}.`); if (b > max) { max = b; go(3, 'e', { ...v, max }, `max becomes ${show(max)}.`); } go(4, 'f', { ...v, max }, `Is ${show(c)} > ${show(max)}? ${c > max ? 'Yes' : 'No'}.`); if (c > max) { max = c; go(4, 'g', { ...v, max }, `max becomes ${show(max)}.`); } go(5, 'h', { ...v, max }, `The output is ${show(max)}.`); go(6, 'z', { ...v, max }, 'Only two comparisons were needed.'); } },
    even: { l: 'Odd or even', in: [['n', 0, 50, 17]], code: ['input n', 'r = remainder of n ÷ 2', 'if r = 0,', '  then output “even”', '  else output “odd”', 'stop'], flow: { h: 500, n: { a: ['s', 220, 32, 'Start'], b: ['i', 220, 100, 'Input n'], c: ['p', 220, 170, 'r = n mod 2'], d: ['d', 220, 262, 'r = 0 ?'], e: ['i', 95, 372, 'Output “even”', 160], f: ['i', 345, 372, 'Output “odd”', 160], z: ['s', 220, 460, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'l', 'e', 't', 'Yes'], ['d', 'r', 'f', 't', 'No'], ['e', 'b', 'z', 'l', '', 95], ['f', 'b', 'z', 'r', '', 345]] },
      run([n], go) { go(1, 'b', { n }, `Input: n = ${n}.`); const r = n % 2; go(2, 'c', { n, r }, `${n} = 2 × ${(n - r) / 2} + ${r}, so the remainder is ${r}.`); go(3, 'd', { n, r }, `Is r = 0? ${r ? 'No' : 'Yes'}.`); go(r ? 5 : 4, r ? 'f' : 'e', { n, r }, `The output is “${r ? 'odd' : 'even'}”.`); go(6, 'z', { n, r }, 'Only one of the two branches was carried out. This is selection.'); } },
    fact: { l: 'Factorial of n', in: [['n', 0, 12, 5]], code: ['input n', 'f = 1,  i = 1', 'while i ≤ n:', '  f = f × i', '  i = i + 1', 'output f', 'stop'], flow: loopFlow('f = 1, i = 1', 'i ≤ n ?', 'f = f × i', 'i = i + 1', 'Output f'),
      run([n], go) { go(1, 'b', { n }, `Input: n = ${n}.`); let f = 1, i = 1; go(2, 'c', { n, f, i }, 'f starts with 1, not 0. A product that starts with 0 stays 0.'); for (;;) { go(3, 'd', { n, f, i }, `Is ${i} ≤ ${n}? ${i <= n ? 'Yes, go into the loop' : 'No, leave the loop'}.`); if (i > n) break; const o = f; f *= i; go(4, 'e', { n, f, i }, `f = ${o} × ${i} = ${f}.`); i++; go(5, 'f', { n, f, i }, `i becomes ${i}.`); } go(6, 'g', { n, f, i }, `${n}! = ${f}.`); go(7, 'z', { n, f, i }, n ? `The loop ran ${n} time${n > 1 ? 's' : ''}.` : 'The loop did not run at all, and 0! = 1 came out correctly.'); } },
    sumn: { l: 'Sum of the first n numbers', in: [['n', 0, 12, 5]], code: ['input n', 's = 0,  i = 1', 'while i ≤ n:', '  s = s + i', '  i = i + 1', 'output s', 'stop'], flow: loopFlow('s = 0, i = 1', 'i ≤ n ?', 's = s + i', 'i = i + 1', 'Output s'),
      run([n], go) { go(1, 'b', { n }, `Input: n = ${n}.`); let s = 0, i = 1; go(2, 'c', { n, s, i }, 'A sum starts with 0.'); for (;;) { go(3, 'd', { n, s, i }, `Is ${i} ≤ ${n}? ${i <= n ? 'Yes' : 'No, leave the loop'}.`); if (i > n) break; const o = s; s += i; go(4, 'e', { n, s, i }, `s = ${o} + ${i} = ${s}.`); i++; go(5, 'f', { n, s, i }, `i becomes ${i}.`); } go(6, 'g', { n, s, i }, `The sum is ${s}. Check: n(n + 1)/2 = ${n * (n + 1) / 2}.`); go(7, 'z', { n, s, i }, 'Compare with the factorial: only the start value and the sign changed.'); } },
    fib: { l: 'First n terms of the Fibonacci series', in: [['n', 1, 12, 6]], code: ['input n', 'a = 0,  b = 1,  i = 1', 'while i ≤ n:', '  output a', '  c = a + b', '  a = b,  b = c', '  i = i + 1', 'stop'], flow: { h: 620, n: { a: ['s', 200, 30, 'Start'], b: ['i', 200, 90, 'Input n'], c: ['p', 200, 152, 'a = 0, b = 1, i = 1', 200], d: ['d', 200, 234, 'i ≤ n ?'], e: ['i', 200, 326, 'Output a'], f: ['p', 200, 392, 'c = a + b'], g: ['p', 200, 458, 'a = b, b = c', 160], h: ['p', 200, 524, 'i = i + 1'], z: ['s', 370, 580, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'b', 'e', 't', 'Yes'], ['e', 'b', 'f', 't'], ['f', 'b', 'g', 't'], ['g', 'b', 'h', 't'], ['h', 'l', 'd', 't', '', 62], ['d', 'r', 'z', 't', 'No']] },
      run([n], go) { go(1, 'b', { n }, `Input: n = ${n}.`); let a = 0, b = 1, i = 1; const o = []; go(2, 'c', { n, i, a, b, c: '–' }, 'The first two terms, 0 and 1, are given.'); let c = '–'; for (;;) { go(3, 'd', { n, i, a, b, c }, `Is ${i} ≤ ${n}? ${i <= n ? 'Yes' : 'No, leave the loop'}.`); if (i > n) break; o.push(a); go(4, 'e', { n, i, a, b, c }, `Term ${i} is ${a}. Output so far: ${o.join(', ')}.`); c = a + b; go(5, 'f', { n, i, a, b, c }, `The next term is ${a} + ${b} = ${c}.`); a = b; b = c; go(6, 'g', { n, i, a, b, c }, `Move on by one term: a = ${a}, b = ${b}.`); i++; go(7, 'h', { n, i, a, b, c }, `i becomes ${i}.`); } go(8, 'z', { n, i, a, b, c }, `Output: ${o.join(', ')}.`); } },
    prime: { l: 'Is n a prime number?', in: [['n', 0, 100, 35]], code: ['input n', 'if n < 2, then output “not prime” and stop', 'i = 2', 'while i × i ≤ n:', '  if n mod i = 0, then output “not prime” and stop', '  i = i + 1', 'output “prime”', 'stop'], flow: { h: 640, n: { a: ['s', 170, 30, 'Start'], b: ['i', 170, 88, 'Input n'], c: ['d', 170, 166, 'n < 2 ?'], d: ['p', 170, 250, 'i = 2'], e: ['d', 170, 332, 'i × i ≤ n ?', 160], f: ['d', 170, 436, 'n mod i = 0 ?', 176], g: ['p', 170, 522, 'i = i + 1'], h: ['i', 365, 520, 'Output “prime”', 160], k: ['i', 365, 250, '“not prime”', 140], z: ['s', 365, 600, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't', 'No'], ['c', 'r', 'k', 't', 'Yes'], ['d', 'b', 'e', 't'], ['e', 'b', 'f', 't', 'Yes'], ['e', 'r', 'h', 't', 'No', 330], ['f', 'b', 'g', 't', 'No'], ['f', 'r', 'k', 'b', 'Yes', 395], ['g', 'l', 'e', 't', '', 40], ['h', 'b', 'z', 't'], ['k', 'r', 'z', 'r', '', 450]] },
      run([n], go) { go(1, 'b', { n }, `Input: n = ${n}.`); go(2, 'c', { n }, `Is ${n} < 2? ${n < 2 ? 'Yes' : 'No'}.`); if (n < 2) { go(2, 'k', { n }, `${n} is not prime. Prime numbers start with 2.`); go(8, 'z', { n }, 'Stop.'); return; } let i = 2; go(3, 'd', { n, i }, 'We try the divisors 2, 3, 4, …'); for (;;) { go(4, 'e', { n, i }, `Is ${i} × ${i} = ${i * i} ≤ ${n}? ${i * i <= n ? 'Yes' : 'No. Larger divisors need not be tried'}.`); if (i * i > n) break; go(5, 'f', { n, i, 'n mod i': n % i }, `${n} mod ${i} = ${n % i}. ${n % i ? 'No divisor yet.' : 'It divides exactly.'}`); if (n % i === 0) { go(5, 'k', { n, i }, `${n} = ${i} × ${n / i}, so it is not prime.`); go(8, 'z', { n, i }, 'The loop stopped at the first divisor.'); return; } i++; go(6, 'g', { n, i }, `i becomes ${i}.`); } go(7, 'h', { n, i }, `No divisor was found. ${n} is prime.`); go(8, 'z', { n, i }, 'If n = p × q, one of the two is not larger than √n. So testing up to √n is enough.'); } },
    gcd: { l: 'Greatest common divisor (Euclid)', in: [['a', 1, 200, 84], ['b', 1, 200, 36]], code: ['input a, b', 'while b ≠ 0:', '  r = a mod b', '  a = b,  b = r', 'output a', 'stop'], flow: { h: 540, n: { a: ['s', 200, 32, 'Start'], b: ['i', 200, 98, 'Input a, b'], d: ['d', 200, 184, 'b ≠ 0 ?'], e: ['p', 200, 284, 'r = a mod b', 150], f: ['p', 200, 358, 'a = b, b = r', 150], g: ['i', 365, 420, 'Output a', 140], z: ['s', 365, 500, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'd', 't'], ['d', 'b', 'e', 't', 'Yes'], ['e', 'b', 'f', 't'], ['f', 'l', 'd', 't', '', 56], ['d', 'r', 'g', 't', 'No'], ['g', 'b', 'z', 't']] },
      run([a, b], go) { const A = a, B = b; let r = '–'; go(1, 'b', { a, b, r }, `Input: ${a} and ${b}.`); for (;;) { go(2, 'd', { a, b, r }, b ? `b = ${b} is not zero. Go into the loop.` : 'b is zero. Leave the loop.'); if (!b) break; r = a % b; go(3, 'e', { a, b, r }, `${a} = ${(a - r) / b} × ${b} + ${r}, so r = ${r}.`); a = b; b = r; go(4, 'f', { a, b, r }, `Now a = ${a} and b = ${b}.`); } go(5, 'g', { a, b, r }, `The greatest common divisor of ${A} and ${B} is ${a}.`); go(6, 'z', { a, b, r }, 'b gets smaller in every round, so the loop must end.'); } },
    fall: { l: 'Physics: table of free fall', in: [['T', 1, 8, 4]], code: ['input T', 't = 0', 'while t ≤ T:', '  s = 0.5 × 9.8 × t × t', '  output t, s', '  t = t + 1', 'stop'], flow: { h: 600, n: { a: ['s', 200, 30, 'Start'], b: ['i', 200, 92, 'Input T'], c: ['p', 200, 156, 't = 0'], d: ['d', 200, 240, 't ≤ T ?'], e: ['p', 200, 336, 's = 4.9 × t × t', 170], f: ['i', 200, 406, 'Output t, s'], g: ['p', 200, 476, 't = t + 1'], z: ['s', 365, 550, 'Stop'] }, e: [['a', 'b', 'b', 't'], ['b', 'b', 'c', 't'], ['c', 'b', 'd', 't'], ['d', 'b', 'e', 't', 'Yes'], ['e', 'b', 'f', 't'], ['f', 'b', 'g', 't'], ['g', 'l', 'd', 't', '', 58], ['d', 'r', 'z', 't', 'No']] },
      run([T_], go) { go(1, 'b', { T: T_ }, `We want the distance fallen after 0, 1, …, ${T_} seconds.`); let t = 0, s = '–'; const o = []; go(2, 'c', { T: T_, t, s }, 'The clock starts at t = 0.'); for (;;) { go(3, 'd', { T: T_, t, s }, `Is ${t} ≤ ${T_}? ${t <= T_ ? 'Yes' : 'No, leave the loop'}.`); if (t > T_) break; s = +(4.9 * t * t).toFixed(1); go(4, 'e', { T: T_, t, s }, `s = ½gt² = 4.9 × ${t}² = ${s} m.`); o.push(`${s} m`); go(5, 'f', { T: T_, t, s }, `Table so far: ${o.join(', ')}.`); t++; go(6, 'g', { T: T_, t, s }, `t becomes ${t} s.`); } go(7, 'z', { T: T_, t, s }, `Table: ${o.join(', ')}. The same loop will be used for all simulations of motion.`); } } };
  const flowSvg = (id, fl, on, from) => {
    const N = {}; Object.entries(fl.n).forEach(([k, [t, x, y, s, w]]) => { N[k] = { t, x, y, s, w: w || (t === 's' ? 96 : t === 'd' ? 136 : 140), h: t === 'd' ? 66 : t === 's' ? 36 : 40 }; });
    const side = (n, s) => s === 't' ? [n.x, n.y - n.h / 2] : s === 'b' ? [n.x, n.y + n.h / 2] : s === 'l' ? [n.x - n.w / 2 + (n.t === 'i' ? 6 : 0), n.y] : [n.x + n.w / 2 - (n.t === 'i' ? 6 : 0), n.y];
    const E = fl.e.map(([a, sa, b, sb, lab, via]) => {
      const p = side(N[a], sa), q = side(N[b], sb), hot = on === b && from === a, c = hot ? '#d97706' : '#475569', vert = sb === 't' || sb === 'b', k = sb === 't' ? -16 : 16;
      const pts = via === undefined ? (sa === 'l' || sa === 'r') && vert ? [p, [q[0], p[1]], q] : [p, q] : sa === 'b' && sb === 't' ? [p, [p[0], q[1] - 16], [q[0], q[1] - 16], q] : sa === 'b' ? [p, [p[0], q[1]], q] : vert ? [p, [via, p[1]], [via, q[1] + k], [q[0], q[1] + k], q] : [p, [via, p[1]], [via, q[1]], q];
      const l = pts[pts.length - 1], m = pts[pts.length - 2], g = Math.atan2(l[1] - m[1], l[0] - m[0]), hd = [0.45, -0.45].map(d => `${l[0] - 11 * Math.cos(g + d)},${l[1] - 11 * Math.sin(g + d)}`);
      const lx = sa === 'b' ? p[0] + 9 : sa === 'l' ? p[0] - 8 : p[0] + 8, ly = sa === 'b' ? p[1] + 17 : p[1] - 8;
      return `<polyline points="${pts.map(z => z.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${hot ? 4 : 2.2}" stroke-linejoin="round"/><polygon points="${l.join(',')} ${hd.join(' ')}" fill="${c}"/>` + (lab ? T(lx, ly, lab, { s: 15, c: '#0f766e', a: sa === 'l' ? 'end' : 'start', w: 700 }) : '');
    });
    return whiteboard(id, 470, fl.h) + E.join('') + Object.entries(N).map(([k, n]) => { const h = k === on, c = { s: '#dcfce7', i: '#dbeafe', p: '#ede9fe', d: '#fef3c7' }[n.t], st = `fill="${h ? '#fbbf24' : c}" stroke="${h ? '#92400e' : '#334155'}" stroke-width="${h ? 3.5 : 2}"`, a = n.w / 2, b = n.h / 2;
      return (n.t === 's' ? `<rect x="${n.x - a}" y="${n.y - b}" width="${n.w}" height="${n.h}" rx="${b}" ${st}/>` : n.t === 'p' ? `<rect x="${n.x - a}" y="${n.y - b}" width="${n.w}" height="${n.h}" ${st}/>` : n.t === 'i' ? `<path d="M${n.x - a + 12} ${n.y - b} H${n.x + a} L${n.x + a - 12} ${n.y + b} H${n.x - a}Z" ${st}/>` : `<path d="M${n.x} ${n.y - b} L${n.x + a} ${n.y} L${n.x} ${n.y + b} L${n.x - a} ${n.y}Z" ${st}/>`) + T(n.x, n.y + 5, n.s, { s: 15, c: '#0f172a', w: 600 }); }).join('');
  };
  X.ctrun = (el, preset = {}) => {
    const key = ALG[preset.a] ? preset.a : 'sum', only = preset.only, list = only ? [[key, ALG[key].l]] : Object.entries(ALG).map(([k, v]) => [k, v.l]);
    const mount = k => {
      const A = ALG[k], ui = frame(el, { title: `Try it: ${A.l.replace(/^./, c => c.toUpperCase())}`, intro: 'The flowchart on the board and the pseudocode on the screen show the same algorithm. Run it, or take one step at a time, and follow the variables. The table below keeps every step.', vw: 470, vh: A.flow.h,
        drops: only ? [] : [{ k: 'a', label: 'Algorithm', v: k, opts: list }], sliders: A.in.map(([n, min, max, v]) => ({ k: 'in_' + n, label: 'Input ' + n, min, max, v })) }, Object.fromEntries(A.in.map(([n]) => ['in_' + n, typeof preset[n] === 'number' ? preset[n] : undefined])));
      const tr = document.createElement('details'); tr.className = 'ct-trace'; tr.innerHTML = '<summary>Trace table</summary><div class="tablewrap"></div>'; ui.$('.ct-btns').after(tr);
      const build = () => { const F = []; A.run(A.in.map(([n]) => ui.p['in_' + n]), (l, n, v, s) => F.push({ l, n, v, s })); return F; };
      stepper(ui, () => { ui.code(A.code); return build(); }, (f, prev, i, F) => {
        ui.svg.innerHTML = defs(ui.id) + flowSvg(ui.id, A.flow, f.n, prev && prev.n); ui.line(f.l); ui.vars(f.v, prev && prev.v); ui.say(f.s); ui.ro([['Step', `${i + 1} of ${F.length}`], ['Line', f.l]]);
        const ks = Object.keys(F[F.length - 1].v); tr.lastChild.innerHTML = `<table class="mdtable"><thead><tr><th>Step</th><th>Line</th>${ks.map(z => `<th>${esc(z)}</th>`).join('')}</tr></thead><tbody>${F.slice(0, i + 1).map((g, j) => `<tr class="${j === i ? 'on' : ''}"><td>${j + 1}</td><td>${g.l}</td>${ks.map(z => `<td>${z in g.v ? esc(show(g.v[z])) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      });
      ui.onChange(q => { if (q === 'a') mount(ui.p.a); else ui.el._ct.api.reset(); });
    };
    mount(key);
  };
  window.CtAlg = ALG;

  /* ---------- 10. Bubble sort with wooden blocks ---------- */
  X.ctsort = (el, preset) => {
    const ui = frame(el, { title: 'Try it: bubble sort with wooden blocks', intro: 'The computer compares two neighbours (gold). If the left one is larger, they change places. After each pass the largest of the rest has “bubbled” to the right end (green). Drag the top of a block to change it before you start.', vw: 600, vh: 380,
      drops: [{ k: 'o', label: 'Order at the start', v: 'mix', opts: [['mix', 'Mixed'], ['rev', 'Largest first (worst case)'], ['near', 'Nearly sorted'], ['done', 'Already sorted']] }], sliders: [{ k: 'n', label: 'Number of blocks n', min: 3, max: 8, v: 5 }], checks: [{ k: 'e', label: 'Stop early if a pass has no exchange', v: 1 }] }, preset);
    const id = ui.id; let A = [], raf = 0; const order = () => { const n = ui.p.n, s = [...Array(n).keys()].map(i => i + 1 + (i > 2 ? 1 : 0)), M = [5, 1, 4, 2, 8, 3, 7, 6]; A = ui.p.o === 'done' ? s : ui.p.o === 'rev' ? s.reverse() : ui.p.o === 'near' ? (() => { const z = [...s]; [z[1], z[2]] = [z[2], z[1]]; return z; })() : M.slice(0, n); };
    const build = () => {
      const a = [...A], n = a.length, E = ui.p.e, F = []; let c = 0, s = 0; const off = E ? 1 : 0;
      ui.code([`input list A of n numbers`, 'for pass = 1 to n − 1:', ...(E ? ['  swapped = false'] : []), '  for j = 1 to n − pass:', '    if A[j] > A[j + 1],', `      then exchange them${E ? ', swapped = true' : ''}`, ...(E ? ['  if swapped = false, exit the loop'] : []), 'output A']);
      const put = (l, p, j, say, x = {}) => F.push({ l, a: [...a], p, j, c, s, say, ok: x.ok ?? (p ? p - 1 : 0), sw: !!x.sw });
      put(1, 0, 0, `The list is ${a.join(', ')}.`); let p, end = false;
      for (p = 1; p < n; p++) { let any = false; put(2, p, 0, `Pass ${p} begins. It makes ${n - p} comparison${n - p > 1 ? 's' : ''}.`);
        for (let j = 1; j <= n - p; j++) { c++; const g = a[j - 1] > a[j]; put(4 + off, p, j, `Is ${a[j - 1]} > ${a[j]}? ${g ? 'Yes, so they must change places' : 'No, so they stay'}.`); if (g) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; s++; any = true; put(5 + off, p, j, `${a[j]} moves to the right.`, { sw: true }); } }
        if (E) { put(7, p, 0, any ? `There was an exchange in pass ${p}. ${p < n - 1 ? 'Another pass is needed to be sure.' : 'This was the last pass.'}` : `No exchange in pass ${p}: every pair is in order, so the whole list is sorted.`, { ok: any ? p : n }); if (!any) { end = true; break; } } }
      put(E ? 8 : 6, Math.min(p, n - 1), 0, `Sorted: ${a.join(', ')}. ${c} comparisons and ${s} exchange${s === 1 ? '' : 's'}.${end ? ' It stopped early.' : ''}`, { ok: n }); return F;
    };
    const Y = 318, wd = () => Math.min(74, 520 / ui.p.n - 12), px = k => 300 - (ui.p.n * (wd() + 12) - 12) / 2 + k * (wd() + 12), ht = v => 34 + 24 * v;
    const block = (v, x, y, kind) => { const w = wd(), h = ht(v); return `<g filter="url(#${id}sh)"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="4" fill="url(#${id}${kind})"/><path d="M${x + 6} ${y - h + 22} V${y - 8} M${x + w * 0.62} ${y - h + 30} V${y - 14}" stroke="#7a5226" stroke-opacity=".25" stroke-width="2"/></g>` + T(x + w / 2, y - h + 28, String(v), { s: 24, c: '#3b2208', w: 700 }); };
    const scene = (f, u = 1) => { // u: part of the exchange that is done
      const n = f.a.length; ui.svg.innerHTML = defs(id) + bench(id, 300, 600, 380) + f.a.map((v, k) => { let x = px(k), y = Y, kind = k >= n - f.ok ? 'ok' : f.j && (k === f.j - 1 || k === f.j) ? 'hot' : 'block'; if (f.sw && u < 1 && (k === f.j - 1 || k === f.j)) { const from = k === f.j - 1 ? px(k + 1) : px(k - 1); x = from + (x - from) * u; y -= (k === f.j ? 22 : 0) * Math.sin(PI * u); } return `<ellipse cx="${x + wd() / 2 + 4}" cy="${Y + 2}" rx="${wd() / 2 + 3}" ry="6" fill="#000" opacity=".35"/>` + block(v, x, y, kind); }).join('') + f.a.map((_, k) => T(px(k) + wd() / 2, 352, `A[${k + 1}]`, { s: 15, c: '#fff3e0' })).join(''); };
    const S = stepper(ui, build, (f, prev, i, F) => {
      cancelAnimationFrame(raf); if (f.sw && prev && !still()) { let t0 = 0; const go = t => { t0 = t0 || t; const u = Math.min(1, (t - t0) / 320); scene(f, u); if (u < 1 && el.isConnected) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); } else scene(f);
      const n = f.a.length; ui.line(f.l); ui.vars({ pass: f.p || '–', j: f.j || '–', ...(ui.p.e ? { swapped: f.l < 3 ? '–' : F.slice(0, i + 1).some(g => g.p === f.p && g.sw) } : {}) }, prev && { pass: prev.p || '–', j: prev.j || '–', swapped: null }); ui.say(f.say); ui.ro([['Pass', f.p], ['Comparisons', f.c], ['Exchanges', f.s], ['Most comparisons possible, n(n − 1)/2', n * (n - 1) / 2]]);
    });
    let hold = -1; const pick = e => { const q = ui.pt(e), k = A.findIndex((_, i) => q[0] >= px(i) - 4 && q[0] <= px(i) + wd() + 4); return [k, q[1]]; };
    ui.svg.style.touchAction = 'pan-y'; ui.svg.addEventListener('pointerdown', e => { if (S.i) return; const [k, y] = pick(e); if (k < 0 || Math.abs(y - (Y - ht(A[k]))) > 34) return; hold = k; ui.svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    ui.svg.addEventListener('touchstart', e => { if (S.i) return; const t = e.touches[0], [k, y] = pick(t); if (k >= 0 && Math.abs(y - (Y - ht(A[k]))) <= 34) e.preventDefault(); }, { passive: false });
    ui.svg.addEventListener('pointermove', e => { if (hold < 0) return; const v = clamp(Math.round((Y - ui.pt(e)[1] - 34) / 24), 1, 10); if (v !== A[hold]) { A[hold] = v; S.reset(); } }); ['pointerup', 'pointercancel'].forEach(t => ui.svg.addEventListener(t, () => { hold = -1; }));
    ui.onChange(k => { if (k !== 'e') order(); S.reset(); }); order(); S.reset();
  };

  /* ---------- 11. Fibonacci tiles ---------- */
  X.ctfib = (el, preset) => {
    const ui = frame(el, { title: 'Try it: lay the Fibonacci tiles', intro: 'Each term is the sum of the two terms before it. The side of each new square tile is one term. It always fits exactly, because its side equals the sides of the last two tiles together.', vw: 600, vh: 420, sliders: [{ k: 'n', label: 'Number of terms n', min: 1, max: 14, v: 8 }] }, preset);
    const id = ui.id, COL = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#fb7185', '#f97316'];
    const build = () => { const n = ui.p.n, F = [], o = []; let a = 0, b = 1; ui.code(['input n', 'a = 0,  b = 1', 'repeat n times:', '  output a', '  c = a + b', '  a = b,  b = c', 'stop']);
      F.push({ l: 1, v: { n }, o: [], s: `We want the first ${n} term${n > 1 ? 's' : ''}.` }); F.push({ l: 2, v: { n, a, b }, o: [], s: 'The first two terms, 0 and 1, are given. All others are computed.' });
      for (let i = 1; i <= n; i++) { o.push(a); F.push({ l: 4, v: { n, a, b }, o: [...o], s: `Term ${i} is ${a}.${a ? ` A tile of side ${a} is laid.` : ' A side of 0 gives no tile.'}` }); const c = a + b; F.push({ l: 5, v: { n, a, b, c }, o: [...o], s: `The next term: ${a} + ${b} = ${c}.` }); a = b; b = c; F.push({ l: 6, v: { n, a, b, c }, o: [...o], s: `Move one place: now a = ${a} and b = ${b}.` }); }
      F.push({ l: 7, v: { n, a, b }, o: [...o], s: `Series: ${o.join(', ')}.` }); return F; };
    const tiles = o => { const q = []; let x0 = 0, y0 = 0, x1 = 0, y1 = 0; o.filter(v => v).forEach((v, i) => { let x, y; if (!i) { x = 0; y = 0; x1 = v; y1 = v; } else { const d = i % 4; if (d === 1) { x = x1; y = y0; x1 += v; } else if (d === 2) { x = x0; y = y0 - v; y0 -= v; } else if (d === 3) { x = x0 - v; y = y0; x0 -= v; } else { x = x0; y = y1; y1 += v; } } q.push([x, y, v]); }); return { q, x0, y0, x1, y1 }; };
    stepper(ui, build, (f, prev) => {
      const t = tiles(f.o), W = Math.max(1, t.x1 - t.x0), Hh = Math.max(1, t.y1 - t.y0), k = Math.min(540 / W, 340 / Hh, 70), sx = 300 - k * W / 2, sy = 205 - k * Hh / 2, o = f.o, m = o.length;
      ui.svg.innerHTML = defs(id) + `<rect width="600" height="420" fill="url(#${id}wood)"/><rect x="16" y="16" width="568" height="376" rx="6" fill="#e7e2d6"/>` + t.q.map(([x, y, v], i) => { const a = sx + (x - t.x0) * k, b = sy + (y - t.y0) * k, w = v * k; return `<rect x="${a}" y="${b}" width="${w}" height="${w}" fill="${COL[i % 6]}" stroke="#334155" stroke-width="${w > 12 ? 2 : 0.6}"/><path d="M${a + 2} ${b + w - 2} V${b + 2} H${a + w - 2}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${w > 12 ? 2.5 : 0}"/>` + (w > 20 ? T(a + w / 2, b + w / 2 + Math.min(12, w * 0.14), String(v), { s: Math.min(34, w * 0.42), c: '#0f172a', w: 700 }) : ''); }).join('') + T(300, 411, t.q.length ? `${W} × ${Hh} units. The scale shrinks as the floor grows.` : 'No tile yet', { s: 14, c: '#fff3e0' });
      ui.line(f.l); ui.vars(f.v, prev && prev.v); ui.say(f.s); ui.ro([['Terms so far', m], ['Last term', m ? o[m - 1] : '–'], ['Ratio of the last two terms', m > 2 ? (o[m - 1] / o[m - 2]).toFixed(4) : '–'], ['Golden ratio', '1.6180']]);
    });
    ui.onChange(() => ui.el._ct.api.reset());
  };
}
