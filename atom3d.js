// 3D animated atom for the home page hero (canvas, no libraries).
// A nucleus of protons and neutrons, three tilted orbits with glowing electrons and trails,
// everything depth-sorted so electrons pass behind and in front of the nucleus. Drag to turn it.
(function () {
  const TAU = Math.PI * 2;
  const rotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
  const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
  const rotZ = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]; };
  const hex = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  // nucleons: a tight cluster (golden-spiral shells), alternating protons and neutrons
  const NUC = [];
  [[1, 0], [6, 0.085], [12, 0.15]].forEach(([n, r]) => { for (let i = 0; i < n; i++) { const y = n === 1 ? 0 : 1 - 2 * (i + 0.5) / n, rr = Math.sqrt(1 - y * y), th = i * 2.39996; NUC.push([r * rr * Math.cos(th), r * y, r * rr * Math.sin(th)]); } });
  const ORBITS = [
    { tilt: [1.15, 0, 0.45], speed: 1.25, col: '#38bdf8', size: 0.05, ph: 0 },
    { tilt: [1.15, 0, -0.65], speed: 0.95, col: '#a78bfa', size: 0.045, ph: 2.1 },
    { tilt: [0.25, 0, 1.57], speed: 0.75, col: '#e8ecff', size: 0.04, ph: 4.2 }
  ];
  const R = 0.82;

  window.mountAtom3D = function (host) {
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
    host.innerHTML = ''; host.appendChild(cv);
    const g = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, yaw = 0, pitch = 0.32, dragYaw = 0, dragPitch = 0, drag = null, t0 = performance.now(), alive = true;
    const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = host.clientWidth; H = host.clientHeight || W; cv.width = W * dpr; cv.height = H * dpr; };
    size(); window.addEventListener('resize', size);
    cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, dragYaw, dragPitch]; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', e => { if (!drag) return; dragYaw = drag[2] + (e.clientX - drag[0]) * 0.01; dragPitch = Math.max(-1.2, Math.min(1.2, drag[3] + (e.clientY - drag[1]) * 0.01)); });
    const up = () => { drag = null; cv.style.cursor = 'grab'; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('dblclick', () => { dragYaw = 0; dragPitch = 0; });

    const frame = now => {
      if (!alive) return;
      if (!document.body.contains(cv)) { alive = false; window.removeEventListener('resize', size); return; }
      const t = (now - t0) / 1000;
      yaw = t * 0.22 + dragYaw; const pit = pitch + dragPitch + 0.06 * Math.sin(t * 0.4);
      const S = Math.min(W, H) * 0.46, cx = W / 2, cy = H / 2;
      const view = p => rotX(rotY(p, yaw), pit);
      const proj = p => { const f = 3.2 / (3.2 + p[2]); return [cx + S * p[0] * f, cy - S * p[1] * f, f]; };
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      // soft glow behind the nucleus
      const pulse = 1 + 0.06 * Math.sin(t * 2.1);
      let gl = g.createRadialGradient(cx, cy, 0, cx, cy, S * 0.55 * pulse);
      gl.addColorStop(0, 'rgba(167,139,250,.8)'); gl.addColorStop(0.4, 'rgba(129,140,248,.3)'); gl.addColorStop(1, 'rgba(56,189,248,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, S * 0.55 * pulse, 0, TAU); g.fill();

      const items = [];   // [depth, draw]
      ORBITS.forEach((o, k) => {
        const wob = 0.12 * Math.sin(t * 0.3 + k * 2);
        const place = a => { let p = [R * Math.cos(a), 0, R * Math.sin(a)]; p = rotX(p, o.tilt[0] + wob); p = rotZ(p, o.tilt[2]); return view(p); };
        // orbit ring, in short pieces so it can pass behind the nucleus
        const N = 96;
        for (let i = 0; i < N; i++) {
          const a = place(i / N * TAU), b = place((i + 1) / N * TAU), z = (a[2] + b[2]) / 2, A = proj(a), B = proj(b);
          items.push([z, () => { g.strokeStyle = hex(o.col, z > 0 ? 0.22 : 0.55); g.lineWidth = 1.4 * (A[2] + B[2]) / 2; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); }]);
        }
        // electron with a fading trail
        const ang = o.ph + t * o.speed * 1.6;
        for (let j = 40; j >= 1; j--) {
          const p = place(ang - j * 0.02), P = proj(p), al = 0.45 * (1 - j / 41);
          items.push([p[2] + 0.001, () => { g.fillStyle = hex(o.col, al); g.beginPath(); g.arc(P[0], P[1], S * o.size * 0.55 * P[2] * (1 - j / 55), 0, TAU); g.fill(); }]);
        }
        const e = place(ang), E = proj(e);
        items.push([e[2], () => {
          const r = S * o.size * E[2];
          const h = g.createRadialGradient(E[0], E[1], 0, E[0], E[1], r * 3.2); h.addColorStop(0, hex(o.col, 0.55)); h.addColorStop(1, hex(o.col, 0));
          g.fillStyle = h; g.beginPath(); g.arc(E[0], E[1], r * 3.2, 0, TAU); g.fill();
          const b = g.createRadialGradient(E[0] - r * 0.35, E[1] - r * 0.35, r * 0.1, E[0], E[1], r); b.addColorStop(0, '#ffffff'); b.addColorStop(0.5, o.col); b.addColorStop(1, hex(o.col, 0.85));
          g.fillStyle = b; g.beginPath(); g.arc(E[0], E[1], r, 0, TAU); g.fill();
        }]);
      });
      // nucleus: spin the cluster a little on its own
      NUC.forEach((q, i) => {
        const breathe = 1 + 0.04 * Math.sin(t * 3 + i);
        const p = view(rotY(q.map(v => v * breathe), t * 0.5)), P = proj(p), col = i % 2 ? '#38bdf8' : '#a78bfa';
        items.push([p[2], () => {
          const r = S * 0.062 * P[2], b = g.createRadialGradient(P[0] - r * 0.4, P[1] - r * 0.4, r * 0.08, P[0], P[1], r);
          b.addColorStop(0, '#ffffff'); b.addColorStop(0.35, col); b.addColorStop(1, hex(col === '#38bdf8' ? '#0c4a6e' : '#4c1d95', 1));
          g.fillStyle = b; g.beginPath(); g.arc(P[0], P[1], r, 0, TAU); g.fill();
        }]);
      });
      items.sort((a, b) => b[0] - a[0]).forEach(it => it[1]());
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
})();
