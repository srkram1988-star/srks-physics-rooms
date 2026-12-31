// window.SimClock: one clock for every panel that moves.
// Each step has the same length (1/60 s; 1/240 s in slow motion), so the numbers do not depend on the screen or the speed of the device.
// It adds Pause, Step, Slow motion and Start again, rests while the panel is off the screen, and starts paused if the reader prefers reduced motion.
{
  const H = 1 / 60, still = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const mk = (t, k, x) => { const n = document.createElement(t); if (k) n.className = k; if (x) n.textContent = x; return n; };
  // step(dt) moves the model by dt and draws it; active() says whether anything moves with the present choices
  const loop = (el, step, { active = () => true } = {}) => {
    if (el._clock) el._clock.stop();
    let on = !still(), run = false, seen = true, slow = false, last = 0, lag = 0, dead = false, due = false;
    const bar = mk('div', 'stm-bar clock-bar'), add = (x, f, l, k = 'btn ghost') => { const b = mk('button', k, x); b.type = 'button'; if (l) b.setAttribute('aria-label', l); b.addEventListener('click', f); bar.append(b); return b; };
    const label = () => { pb.textContent = on ? '❚❚ Pause' : '▶ Play'; bar.style.display = active() ? '' : 'none'; };
    const tick = now => { if (dead || !run) return; if (!el.isConnected || !on || !seen || !active()) { run = false; return; } lag = Math.min(lag + (now - last) / 1000, 5 * H); last = now; while (lag > H * 0.98) { step(slow ? H / 4 : H); lag = Math.max(0, lag - H); } requestAnimationFrame(tick); };
    const go = () => { label(); if (on && seen && active() && !run && !dead) { run = true; last = performance.now(); lag = 0; requestAnimationFrame(tick); } };
    const pb = add('', () => { on = !on; go(); }, '', 'btn');
    add('Step', () => { on = false; label(); step(H); }, 'Pause and move on by one sixtieth of a second');
    const sb = add('Slow motion', () => { slow = !slow; sb.classList.toggle('ghost', !slow); sb.setAttribute('aria-pressed', slow); }); sb.setAttribute('aria-pressed', false);
    if (el._mount && !el.querySelector('[data-reset]')) add('Start again', () => { const v = [...el.querySelectorAll('[data-k]:not([data-run])')].map(n => [n.dataset.k, n.type === 'checkbox' ? n.checked : n.value]); api.stop(); el._mount(); v.forEach(([k, x]) => { const n = el.querySelector(`[data-k="${k}"]`); if (!n || (n.type === 'checkbox' ? n.checked : n.value) === x) return; if (n.type === 'checkbox') n.checked = x; else n.value = x; ['input', 'change'].forEach(e => n.dispatchEvent(new Event(e, { bubbles: true }))); }); if (el._clock) el._clock.play(); });
    const at = el.querySelector('svg.graph') || el.querySelector('svg'); (at.closest('.stm-pair') || at).after(bar);
    // while the clock rests, a changed control still has to be drawn
    const poke = () => { if (dead || due) return; due = true; requestAnimationFrame(() => { due = false; if (dead) return; if (!run) step(0); go(); }); };
    if (el._poke) { el.removeEventListener('input', el._poke); el.removeEventListener('click', el._poke); } el._poke = poke; el.addEventListener('input', poke);
    let eye = null; if (window.IntersectionObserver) { eye = new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; if (seen) go(); }); eye.observe(at); }
    const api = { stop() { dead = true; run = false; if (eye) eye.disconnect(); }, play() { on = true; go(); }, pause() { on = false; label(); }, step(n) { while (n--) step(H); }, get on() { return run; } };
    el._clock = api; requestAnimationFrame(() => { if (!dead) { step(0); go(); } });
    return api;
  };
  window.SimClock = { loop, H };
}
