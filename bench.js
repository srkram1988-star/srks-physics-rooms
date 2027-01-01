// window.Bench: working models of laboratory apparatus, drawn on a canvas beside a graph.
// Bench.mount(el, o, preset): o = { title, note, ctrls, init(p) -> s, step(s, p, dt), scene(D, p, s), graph(p, s, G) -> SVG, read(p, s), say(p, s), ... }
//   change(s, p, key): a control was moved.   hide: { key: p => true }   buttons: [[text, (s, p) => {}]]   warm: seconds run before the first picture
//   drag(s, p, x, y, set): the picture was dragged to (x, y); set(key, value) moves a slider.   active(p, s): does anything move?
// The scene is 600 × 440 units. D holds the drawing tools (one light source, from the upper left). The clock is clock.js: fixed steps, pause, step, slow motion.
// Used by nanomake.js (PHY6EJ301 Module 3) and nanosee.js (Module 4).
{
  const { txt } = window.Sims9Kit, { SB, RO, setup, graph, DIM, INK } = window.NanoKit, W = 600, H = 440;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rgb = h => { const v = parseInt(h.slice(1), 16); return [v >> 16, v >> 8 & 255, v & 255]; };
  const shade = (h, f) => { const t = f < 0 ? 0 : 255, a = Math.abs(f); return `rgb(${rgb(h).map(v => Math.round(v + (t - v) * a)).join(',')})`; }, alpha = (h, a) => `rgba(${rgb(h).join(',')},${a})`;
  const mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * clamp(t, 0, 1)).toString(16).padStart(2, '0')).join(''); };
  const rng = (s = 7) => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  // colour of a hot body, from dull metal to white
  const hot = T => T < 750 ? '#6b7280' : T < 1100 ? mix('#6b2f2f', '#c2331d', (T - 750) / 350) : T < 1700 ? mix('#c2331d', '#ff9a2e', (T - 1100) / 600) : mix('#ff9a2e', '#fff3d0', (T - 1700) / 1100);

  const tools = (c, fs) => {
    const D = {
      c, fs,
      rect(x, y, w, h, f, r = 0, st, lw = 1) { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } },
      poly(p, f, st, lw = 1, open) { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (!open) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } },
      line(x, y, u, v, st, lw = 1.5, dash) { c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.strokeStyle = st; c.lineWidth = lw; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); },
      ring(x, y, r, st, lw = 2, f) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } },
      // a ball lit from the upper left
      ball(x, y, r, col, a = 1) { if (r < 0.2) return; c.globalAlpha = a; if (r < 2.2) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); } else { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, shade(col, 0.75)); g.addColorStop(0.35, col); g.addColorStop(1, shade(col, -0.5)); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = g; c.fill(); } c.globalAlpha = 1; },
      glow(x, y, r, col, a = 0.6) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, alpha(col, a)); g.addColorStop(1, alpha(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); },
      // a round metal bar; side = true if it lies on its side
      bar(x, y, w, h, col = '#aeb8c4', side, r = 2) { const g = side ? c.createLinearGradient(0, y, 0, y + h) : c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, shade(col, -0.25)); g.addColorStop(0.3, shade(col, 0.6)); g.addColorStop(0.6, col); g.addColorStop(1, shade(col, -0.5)); D.rect(x, y, w, h, g, r); },
      slab(x, y, w, h, col, r = 2) { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, shade(col, 0.35)); g.addColorStop(0.2, col); g.addColorStop(1, shade(col, -0.35)); D.rect(x, y, w, h, g, r); },
      shadow(x, y, w, a = 0.28) { c.save(); c.translate(x, y); c.scale(1, 0.13); const g = c.createRadialGradient(0, 0, w * 0.15, 0, 0, w); g.addColorStop(0, `rgba(15,23,42,${a})`); g.addColorStop(1, 'rgba(15,23,42,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, 7); c.fill(); c.restore(); },
      room(wall = '#dfe7ee', bench = '#b9c2cc', y = 372) { const g = c.createLinearGradient(0, 0, W, y); g.addColorStop(0, shade(wall, 0.5)); g.addColorStop(1, shade(wall, -0.08)); c.fillStyle = g; c.fillRect(0, 0, W, H); const b = c.createLinearGradient(0, y, 0, H); b.addColorStop(0, shade(bench, 0.3)); b.addColorStop(0.1, bench); b.addColorStop(1, shade(bench, -0.25)); c.fillStyle = b; c.fillRect(0, y, W, H - y); },
      // a steel chamber cut open, with a dark inside
      chamber(x, y, w, h, t = 9, inside = '#131b2e', r = 16) { D.shadow(x + w / 2, y + h + 6, w * 0.62); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#8d99a8'); g.addColorStop(0.12, '#f1f5f9'); g.addColorStop(0.5, '#b6c0cc'); g.addColorStop(1, '#67748a'); D.rect(x, y, w, h, g, r, '#475569', 1); const k = c.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, shade(inside, 0.1)); k.addColorStop(1, shade(inside, -0.25)); D.rect(x + t, y + t, w - 2 * t, h - 2 * t, k, Math.max(2, r - t * 0.6), '#334155', 1); },
      text(s, x, y, o = {}) { c.font = `${o.b ? 600 : 500} ${(o.s || 13) * fs}px Sora, system-ui, sans-serif`; c.textAlign = o.a || 'center'; c.textBaseline = 'middle'; c.fillStyle = o.c || '#0f172a'; c.fillText(s, x, y); },
      // a name on a white plate, with a line to the part
      tag(s, x, y, tx, ty, o = {}) { const z = (o.s || 12) * fs; c.font = `600 ${z}px Sora, system-ui, sans-serif`; const w = c.measureText(s).width + z * 0.9, h = z * 1.55; x = clamp(x, w / 2 + 3, W - w / 2 - 3); y = clamp(y, h / 2 + 3, H - h / 2 - 3); if (tx !== undefined) { D.line(x, y, tx, ty, o.l || '#334155', 1.4); c.beginPath(); c.arc(tx, ty, 2.6, 0, 7); c.fillStyle = o.l || '#334155'; c.fill(); } D.rect(x - w / 2, y - h / 2, w, h, o.f || 'rgba(255,255,255,.94)', 5, 'rgba(15,23,42,.25)', 0.8); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.c || '#0f172a'; c.fillText(s, x, y + z * 0.04); },
      arrow(x, y, u, v, col, w = 3) { const L = Math.hypot(u - x, v - y); if (L < 2) return; const a = (u - x) / L, b = (v - y) / L, k = Math.min(L, 4 + 2.6 * w); D.line(x, y, u - a * k * 0.8, v - b * k * 0.8, col, w); D.poly([[u, v], [u - a * k - b * k * 0.5, v - b * k + a * k * 0.5], [u - a * k + b * k * 0.5, v - b * k - a * k * 0.5]], col); },
      // a wavy ray from (x, y) to (u, v)
      wave(x, y, u, v, col, amp = 5, len = 14, ph = 0, w = 2) { const L = Math.hypot(u - x, v - y); if (L < 1) return; const a = (u - x) / L, b = (v - y) / L; c.beginPath(); for (let q = 0; q <= L; q += 1.5) { const k = amp * Math.sin(2 * Math.PI * q / len - ph) * Math.min(1, q / 10, (L - q) / 10); c.lineTo(x + a * q - b * k, y + b * q + a * k); } c.strokeStyle = col; c.lineWidth = w; c.stroke(); },
      clip(x, y, w, h, f) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); f(); c.restore(); },
    };
    return D;
  };

  const mount = (el, o, preset = {}) => {
    const ctrls = o.ctrls.map(q => ({ ...q, value: preset[q.key] === undefined ? q.value : q.type === 'select' ? String(preset[q.key]) : preset[q.key] })), ns = ctrls.filter(q => q.type !== 'select').length;
    const { ui } = setup(el, o.title, o.note, ctrls, o.cols || clamp(ns, 1, 4), 0, 0), svg = ui.svg, p = ui.p; el.classList.add('uv', 'stm');
    const drops = el.querySelector('.dp-drops'); [...el.querySelectorAll('.dp-sliders label')].filter(n => n.querySelector('select')).forEach(n => drops.append(n));
    const mk = (t, k) => { const n = document.createElement(t); if (k) n.className = k; return n; }, pair = mk('div', 'stm-pair'), box = mk('div', 'stm-3d'), cv = mk('canvas', o.drag ? '' : 'still'), say = mk('p', 'nd-say'), ctx = cv.getContext('2d');
    svg.before(say, pair); box.append(cv); pair.append(box, svg); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.aspectRatio = `${W} / ${H}`; cv.style.touchAction = 'pan-y'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', o.title.replace(/^Try it: /, '') + ': working model');
    let s = o.init(p), due = false, told = -1, force = true;
    const set = (k, v) => { const n = el.querySelector(`[data-k="${k}"]`); if (!n || String(n.value) === String(v)) return; n.value = v; ['input', 'change'].forEach(e => n.dispatchEvent(new Event(e, { bubbles: true }))); };
    const draw = () => {
      due = false; if (!el.isConnected) return; const w = cv.clientWidth; if (!w) return; const dpr = Math.min(2, window.devicePixelRatio || 1), a = Math.round(w * dpr), b = Math.round(a * H / W); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; force = true; }
      ctx.setTransform(a / W, 0, 0, a / W, 0, 0); ctx.clearRect(0, 0, W, H); o.scene(tools(ctx, clamp(480 / w, 1, 1.45)), p, s);
      const now = performance.now(); if (force || now - told > 110) { told = now; force = false; const k = clamp(500 / (svg.clientWidth || 500), 1, 1.45); svg.innerHTML = SB(o.graph(p, s, { graph, t: (x, y, v, c = DIM, z = 12, an = 'middle', e) => txt(x, y, v, c, z * k, an, e) })); RO(ui, o.read(p, s)); const q = o.say ? o.say(p, s) : ''; if (say.textContent !== q) say.textContent = q; say.style.display = q ? '' : 'none'; }
    };
    const soon = () => { if (!due) { due = true; requestAnimationFrame(draw); } };
    const hide = () => { for (const k in o.hide || {}) { const n = el.querySelector(`[data-k="${k}"]`); if (n) n.closest('label').style.display = o.hide[k](p) ? 'none' : ''; } };
    let old = { ...p }; ui.onChange(() => { for (const k in p) if (p[k] !== old[k]) { if (o.change) { const r = o.change(s, p, k); if (r) s = r; } } old = { ...p }; hide(); force = true; soon(); }); hide();
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, run = t => { for (let i = 0; i < t * 60; i++) o.step(s, p, 1 / 60); };
    if (o.step) { if (o.warm && (calm || o.warmAlways)) run(o.warm); window.SimClock.loop(el, dt => { if (dt) o.step(s, p, dt); soon(); }, { active: () => !o.active || o.active(p, s) }); }
    if (o.buttons) { let bar = el.querySelector('.clock-bar'); if (!bar) { bar = mk('div', 'stm-bar'); pair.after(bar); } o.buttons.forEach(([t, f]) => { const b = mk('button', 'btn ghost'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { const r = f(s, p, set); if (r) s = r; force = true; soon(); if (el._clock && !calm) el._clock.play(); }); bar.append(b); }); }
    if (o.drag) { let on = false; const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }; cv.addEventListener('pointerdown', e => { on = true; try { cv.setPointerCapture(e.pointerId); } catch {} o.drag(s, p, ...at(e), set, true); force = true; soon(); }); cv.addEventListener('pointermove', e => { if (on) { o.drag(s, p, ...at(e), set, false); force = true; soon(); } }); ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { on = false; })); }
    if (window.ResizeObserver) new ResizeObserver(() => { force = true; soon(); }).observe(box);
    el.bench = { get s() { return s; }, p, run(t) { run(t); force = true; draw(); }, set }; draw(); soon();
  };
  window.Bench = { mount, clamp, shade, alpha, mix, rng, gauss, hot, W, H, DIM, INK };
}
