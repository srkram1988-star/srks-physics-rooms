// Mass-on-a-spring simulator: m ẍ = −k x − b ẋ + F₀ cos(ωt)
// Usage: mountOscillator(element, preset, {hero: true|false})
{
  const NS = 'http://www.w3.org/2000/svg';
  const WINDOW = 8;

  function analyse(p) {
    const w0 = Math.sqrt(p.k / p.m), gamma = p.b / p.m, ratio = gamma / (2 * w0);
    let regime = 'Undamped';
    if (p.b > 0) regime = Math.abs(ratio - 1) < 0.03 ? 'Critically damped' : ratio < 1 ? 'Underdamped' : 'Overdamped';
    const w1 = ratio < 1 ? Math.sqrt(w0 * w0 - gamma * gamma / 4) : 0;
    const Q = gamma > 0 ? w0 / gamma : Infinity;
    const amp = p.drive ? (p.F0 / p.m) / Math.sqrt((w0 * w0 - p.wd * p.wd) ** 2 + (gamma * p.wd) ** 2) : 0;
    return { w0, gamma, regime, w1, Q, amp, T: 2 * Math.PI / w0 };
  }

  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.mountOscillator = function (el, preset, opts = {}) {
    const locked = preset.locked || [];
    const p = { m: preset.m ?? 1, k: preset.k ?? 20, b: preset.b ?? 0, drive: !!preset.drive, F0: preset.F0 ?? 2, wd: preset.wd ?? 3 };
    const s = { x: p.drive ? 0 : 1, v: 0, t: 0 };
    let hist = [], running = !reduced || opts.hero === false, lastSample = -1;

    const ctrl = (key, label, min, max, step) => locked.includes(key) ? '' :
      `<label>${label} <b data-v="${key}"></b><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${p[key]}"></label>`;

    el.innerHTML = opts.hero
      ? `<svg class="spring" height="110"></svg><svg class="graph" height="120"></svg>`
      : `<h3>Try it: mass on a spring</h3>
      <svg class="spring" height="80"></svg>
      <div class="meta">Displacement x against time (last ${WINDOW} s). Dashed line: the e<sup>−γt/2</sup> envelope.</div>
      <svg class="graph" height="130"></svg>
      <div class="readouts"></div>
      <div class="controls">
        ${ctrl('m', 'Mass m (kg)', 0.2, 5, 0.1)}
        ${ctrl('k', 'Spring constant k (N/m)', 1, 50, 0.5)}
        ${ctrl('b', 'Damping b (kg/s)', 0, 20, 0.1)}
        ${locked.includes('drive') ? '' : `<label class="row" style="margin-top:12px"><input type="checkbox" data-drive ${p.drive ? 'checked' : ''} style="width:22px;height:22px"> Driving force F₀ cos ωt</label>`}
        <div data-drivebox>${ctrl('wd', 'Drive frequency ω (rad/s)', 0.5, 10, 0.05)}${ctrl('F0', 'Drive strength F₀ (N)', 0, 5, 0.1)}</div>
      </div>
      <div class="row"><button class="btn" data-play>${running ? 'Pause' : 'Play'}</button><button class="btn ghost" data-reset>Reset</button></div>`;

    const spring = el.querySelector('.spring'), graph = el.querySelector('.graph');
    const readouts = el.querySelector('.readouts'), driveBox = el.querySelector('[data-drivebox]');
    const reset = () => { s.x = p.drive ? 0 : 1; s.v = 0; s.t = 0; hist = []; lastSample = -1; };

    el.querySelectorAll('input[type=range]').forEach(inp => inp.addEventListener('input', () => { p[inp.dataset.k] = +inp.value; labels(); }));
    const dr = el.querySelector('[data-drive]');
    if (dr) dr.addEventListener('change', () => { p.drive = dr.checked; reset(); labels(); });
    const play = el.querySelector('[data-play]');
    if (play) play.addEventListener('click', () => { running = !running; play.textContent = running ? 'Pause' : 'Play'; if (running) start(); });
    const rs = el.querySelector('[data-reset]');
    if (rs) rs.addEventListener('click', () => { reset(); if (!running) draw(); });

    function labels() {
      el.querySelectorAll('[data-v]').forEach(b => { b.textContent = '= ' + p[b.dataset.v]; });
      if (driveBox) driveBox.hidden = !p.drive;
      if (!readouts) return;
      const a = analyse(p);
      const items = [['Regime', a.regime], ['ω₀', a.w0.toFixed(2) + ' rad/s'], ['Period T', a.T.toFixed(2) + ' s'],
        ['γ = b/m', a.gamma.toFixed(2) + ' s⁻¹'], ['Q', isFinite(a.Q) ? a.Q.toFixed(1) : '∞'],
        ['Critical b', (2 * Math.sqrt(p.k * p.m)).toFixed(1) + ' kg/s']];
      if (a.w1 && p.b > 0) items.push(['ω₁', a.w1.toFixed(2) + ' rad/s']);
      if (p.drive) items.push(['Steady amplitude', a.amp.toFixed(2)]);
      readouts.innerHTML = items.map(([l, v]) => `<div>${l}<b>${v}</b></div>`).join('');
    }

    function draw() {
      const W = spring.clientWidth || 300, H = +spring.getAttribute('height'), gH = +graph.getAttribute('height');
      const a = analyse(p);
      const scale = Math.max(1.2, Math.min(a.amp * 1.3, 6));
      const ink = opts.hero ? '#ffffff' : 'var(--ink)';
      const blue = opts.hero ? '#ffffff' : 'var(--blue)';
      const eq = W * 0.58, px = W * 0.3 / scale, bw = 34 + p.m * 6;
      const bx = eq + s.x * px - bw / 2, end = Math.max(bx, 30);
      let d = `M12 ${H / 2}`;
      for (let i = 1; i <= 12; i++) d += ` L${(12 + (end - 12) * (i - .5) / 12).toFixed(1)} ${H / 2 + (i % 2 ? -14 : 14)}`;
      d += ` L${end} ${H / 2}`;
      spring.innerHTML = `<rect x="0" y="0" width="10" height="${H}" style="fill:${ink}" opacity=".45"/>
        <line x1="${eq}" y1="0" x2="${eq}" y2="${H}" style="stroke:${ink}" stroke-dasharray="4 4" opacity=".35"/>
        <path d="${d}" style="fill:none;stroke:${ink}" stroke-width="2.2" opacity=".8"/>
        <rect x="${bx}" y="${H / 2 - 20}" width="${bw}" height="40" rx="7" style="fill:${opts.hero ? '#f0563a' : blue}"/>`;
      const y = v => (gH / 2 - v / scale * (gH / 2 - 6)).toFixed(1);
      const gx = t => (W - (s.t - t) / WINDOW * W).toFixed(1);
      let g = `<line x1="0" y1="${gH / 2}" x2="${W}" y2="${gH / 2}" style="stroke:${ink}" opacity=".25"/>`;
      if (!p.drive && p.b > 0 && a.regime === 'Underdamped') {
        const pts = [];
        for (let i = 0; i <= 40; i++) { const t = s.t - WINDOW + WINDOW * i / 40; if (t >= 0) pts.push(`${gx(t)},${y(Math.exp(-a.gamma * t / 2))}`); }
        g += `<polyline points="${pts.join(' ')}" fill="none" stroke="#f0563a" stroke-dasharray="5 4"/>`;
      }
      if (hist.length > 1) g += `<polyline points="${hist.map(h => gx(h.t) + ',' + y(h.x)).join(' ')}" style="fill:none;stroke:${blue}" stroke-width="2.4"/>`;
      graph.innerHTML = g;
    }

    let raf = 0, last = null;
    function frame(now) {
      if (!el.isConnected) return;
      if (last === null) last = now;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const n = Math.ceil(dt / 0.001), h = dt / Math.max(n, 1);
      for (let i = 0; i < n; i++) {
        const F = -p.k * s.x - p.b * s.v + (p.drive ? p.F0 * Math.cos(p.wd * s.t) : 0);
        s.v += F / p.m * h; s.x += s.v * h; s.t += h; // semi-implicit Euler
      }
      if (opts.hero && s.t > 30) reset();
      if (s.t - lastSample >= 1 / 30) { lastSample = s.t; hist.push({ t: s.t, x: s.x }); while (hist.length && hist[0].t < s.t - WINDOW) hist.shift(); }
      draw();
      if (running) raf = requestAnimationFrame(frame);
    }
    function start() { last = null; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }

    labels(); draw();
    const ro = new ResizeObserver(draw); ro.observe(spring);
    if (running) start();
  };
}
