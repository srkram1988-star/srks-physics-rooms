// window.Grab: lets the reader take hold of the objects in the flat panels with mouse or finger.
// The sliders stay the masters: a drag only moves the sliders that belong to the object.
// A handle is { at(p, box) -> [x, y] in the picture or null, to(x, y, p, box) -> { slider: value }, edge: true for "anywhere on this circle" [cx, cy, r] }
{
  const wrap = (names, handles, box) => { let old = null; for (const [o, k] of names) old = old || (o && o[k]); if (!old) return; const f = function (el, pr) { const r = old(el, pr); attach(el, handles, box); return r; }; names.forEach(([o, k]) => { if (o && o[k]) o[k] = f; }); };
  const attach = (el, handles, box) => {
    const svg = el.querySelector('svg'); if (!svg) return; const key = k => el.querySelector(`[data-k="${k}"]`);
    const P = () => { const p = {}; el.querySelectorAll('[data-k]').forEach(n => { p[n.dataset.k] = n.type === 'range' ? +n.value : n.value; }); return p; };
    const at = e => { const b = svg.getBoundingClientRect(), v = svg.viewBox.baseVal; return v && v.width ? [(e.clientX - b.left) * v.width / b.width, (e.clientY - b.top) * v.height / b.height] : [e.clientX - b.left, e.clientY - b.top]; };
    const find = (q, touch) => { const p = P(), v = svg.viewBox.baseVal, z = v && v.width ? v.width / (svg.clientWidth || v.width) : 1, R = touch ? Math.max(20, 26 * z) : 13; let best = null; for (const h of handles) { const a = h.at(p); if (!a) continue; const d = h.edge ? Math.abs(Math.hypot(q[0] - a[0], q[1] - a[1]) - a[2]) : h.line ? Math.abs(q[0] - a[0]) : h.row ? (q[0] < a[0] || q[0] > a[2] ? 1e9 : Math.abs(q[1] - a[1])) : Math.hypot(q[0] - a[0], q[1] - a[1]) - (a[2] || 0); if (d < R && (!best || d < best.d)) { const c = h.edge || h.line || h.row ? q : a; best = { h, d, dx: h.edge || h.line || h.row ? 0 : c[0] - q[0], dy: h.edge || h.line || h.row ? 0 : c[1] - q[1], p }; } } return best; };
    const put = o => { for (const k in o) { const n = key(k); if (!n || !isFinite(o[k])) continue; const s = +n.step || 1, v = Math.max(+n.min, Math.min(+n.max, +n.min + Math.round((o[k] - n.min) / s) * s)); if (Math.abs(v - n.value) < s / 1e3) continue; n.value = String(+v.toFixed(6)); n.dispatchEvent(new Event('input', { bubbles: true })); } };
    el.grab = { handles, P }; let on = null; svg.style.touchAction = 'pan-y';
    svg.addEventListener('pointerdown', e => { const q = at(e); on = find(q, e.pointerType === 'touch'); if (!on) return; e.preventDefault(); on.id = e.pointerId; svg.setPointerCapture(e.pointerId); svg.style.cursor = 'grabbing'; });
    svg.addEventListener('pointermove', e => { const q = at(e); if (on) { if (on.id === e.pointerId) put(on.h.to(q[0] + on.dx, q[1] + on.dy, P(), on.p)); } else if (e.pointerType === 'mouse') svg.style.cursor = find(q) ? 'grab' : ''; });
    ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { on = null; svg.style.cursor = ''; }));
    svg.addEventListener('touchmove', e => { if (on) e.preventDefault(); }, { passive: false });
    const m = el.querySelector('.meta'); if (m && !/\b[Dd]rag\b/.test(m.textContent)) m.append(' ' + (box || 'You can also drag the objects in the picture.'));
  };
  const D = Math.PI / 180, X = x => 300 + 75 * x, Y = y => 150 - 75 * y, ux = x => (x - 300) / 75, uy = y => (150 - y) / 75, deg = (x, y) => (Math.atan2(y, x) / D + 360) % 360, W = window, E = W.EXTRA_SIMS || {}, polar = (a, t, x, y) => ({ [a]: Math.hypot(x, y), [t]: deg(x, y) });
  const vec = (r, t) => [r * Math.cos(t * D), r * Math.sin(t * D)];
  // a vector drawn from (ox, oy) with s px for one unit; k(p) is the factor by which the picture is shrunk to fit
  const tip = (a, t, ox, oy, s, k = () => 1, when = () => true) => ({ at: p => { if (!when(p)) return null; const v = vec(p[a], p[t]), f = s * k(p); return [ox + v[0] * f, oy - v[1] * f]; }, to: (x, y, p, p0) => { const f = s * k(p0); return polar(a, t, (x - ox) / f, (oy - y) / f); } });
  const fit = (q, rx, ry) => 1 / Math.max(...q.map(c => Math.max(Math.abs(c[0]) / rx, Math.abs(c[1]) / ry)), 0.6), sum = (a, b, s = 1) => [a[0] + s * b[0], a[1] + s * b[1]];
  const kAdd = p => { const A = vec(p.a, p.ta), B = vec(p.b, p.tb), c = p.mode === 'comp'; return fit([A, B, sum(A, B), sum(A, B, -1), [-B[0], -B[1]]].slice(0, 5).filter((_, i) => i !== 3 || p.mode === 'sub'), c ? 4.6 : 6, c ? 2.2 : 2.8); };

  wrap([[W, 'mountAmpere'], [E, 'ampere']], [{ edge: true, at: p => [X(p.cx), 150, p.R * 75], to: (x, y, p) => ({ R: Math.hypot(x - X(p.cx), y - 150) / 75 }) }, { at: p => [X(p.cx), 150, 26], to: x => ({ cx: ux(x) }) }], 'Drag the middle of the loop to move it and its edge to change its size.');
  wrap([[W, 'mountGauss'], [E, 'gauss']], [{ at: p => [X(p.x1), 150], to: x => ({ x1: ux(x) }) }, { edge: true, at: p => [300, 150, p.R * 75], to: (x, y) => ({ R: Math.hypot(x - 300, y - 150) / 75 }) }], 'You can also drag q₁ and the edge of the sphere.');
  wrap([[W, 'mountPotential'], [E, 'potential']], [{ at: p => [X(p.px), Y(p.py), 6], to: (x, y) => ({ px: ux(x), py: uy(y) }) }], 'You can also drag the probe.');
  wrap([[W, 'mountVecField'], [E, 'divcurl']], [{ at: p => [X(p.px), Y(p.py), 16], to: (x, y) => ({ px: ux(x), py: uy(y) }) }], 'You can also drag the probe.');
  wrap([[W, 'mountConductor'], [E, 'conductor']], [{ edge: true, at: p => p.on === 'yes' ? [300, 150, p.R * 75] : null, to: (x, y) => ({ R: Math.hypot(x - 300, y - 150) / 75 }) }], 'You can also drag the edge of the sphere.');
  wrap([[W, 'mountVecPot'], [E, 'vecpot']], [{ edge: true, at: p => [165, 150, p.s * 75], to: (x, y) => ({ s: Math.hypot(x - 165, y - 150) / 75 }) }, { edge: true, at: p => [165, 150, p.R * 75], to: (x, y) => ({ R: Math.hypot(x - 165, y - 150) / 75 }) }], 'You can also drag the green loop and the edge of the solenoid.');
  wrap([[W, 'mountEnergy'], [E, 'energy']], [-1, 1].map(s => ({ at: p => [165 + s * p.d * 3.25, 150], to: x => ({ d: s * (x - 165) / 3.25 }) })), 'You can also drag the charges.');
  wrap([[W, 'mountPotentiometer'], [E, 'potentiometer']], [{ at: p => [70 + 4.6 * p.J, 178, 8], to: x => ({ J: (x - 70) / 4.6 }) }], 'You can also drag the jockey along the wire.');
  wrap([[W, 'mountEffPot'], [E, 'effpot']], [{ row: true, at: p => [20, 16 + 268 * (0.5 - Math.max(p.E, -1 / (2 * p.L * p.L))) / 1.4, 350], to: (x, y) => ({ E: 0.5 - (y - 16) / 268 * 1.4 }) }], 'You can also drag the energy line up and down.');
  wrap([[W, 'mountPlumb'], [E, 'plumb']], [{ at: p => [190 + 115 * Math.cos(p.lat * D), 150 - 115 * Math.sin(p.lat * D), 4], to: (x, y) => ({ lat: Math.max(0, Math.min(90, Math.atan2(150 - y, Math.max(x - 190, 0)) / D)) }) }], 'You can also drag the place on the Earth.');
  wrap([[W, 'mountVecAlg'], [E, 'vecalg']], [tip('a', 'ta', X(-0.5), Y(-0.3), 75), tip('b', 'tb', X(-0.5), Y(-0.3), 75)], 'You can also drag the tips of A and B.');
  wrap([[W, 'mountVecRot'], [E, 'vecrot']], [tip('A', 'th', 260, 170, 62)], 'You can also drag the tip of A.');
  wrap([[W, 'mountVecAdd'], [E, 'vecadd']], [tip('a', 'ta', 300, 160, 46, kAdd), { at: p => { if (p.mode !== 'ht' && p.mode !== 'comm') return null; const q = sum(vec(p.a, p.ta), vec(p.b, p.tb)), f = 46 * kAdd(p); return [300 + q[0] * f, 160 - q[1] * f]; }, to: (x, y, p, p0) => { const f = 46 * kAdd(p0), A = vec(p.a, p.ta); return polar('b', 'tb', (x - 300) / f - A[0], (160 - y) / f - A[1]); } }], 'You can also drag the head of A, and the head of B in the first two views.');
  wrap([[W, 'mountVecScale'], [E, 'vecscale']], [tip('a', 'ta', 300, 160, 46, p => { const A = vec(p.a, p.ta); return fit([A, [p.k * A[0], p.k * A[1]]], 6, 2.8); }, p => p.mode !== 'dist')], 'You can also drag the tip of A in the first two views.');
  wrap([[W, 'mountDeriv'], [E, 'deriv']], [{ line: true, at: p => [56 + p.u / 100 * 524, 0], to: x => ({ u: (x - 56) / 5.24 }) }], 'You can also drag the point along the graph.');
  wrap([[W, 'mountCavity'], [E, 'cavity']], [{ at: p => { if (p.m !== 'charge' && p.m !== 'ground') return null; const l = Math.max(1, Math.hypot(p.sx, p.sy) / 0.45); return [300 + 100 * (-0.45 + p.sx / l), 200 - 100 * p.sy / l]; }, to: (x, y) => { let a = (x - 255) / 100, b = (200 - y) / 100; const l = Math.max(1, Math.hypot(a, b) / 0.45); return { sx: a / l, sy: b / l }; } }], 'You can also drag the charge.');
  wrap([[W, 'mountVRef'], [E, 'vref']], [{ line: true, at: p => [70 + 500 * p.r / 3.6, 0], to: x => ({ r: (x - 70) / 500 * 3.6 }) }], 'You can also drag the marker along the graph.');
  wrap([[W, 'mountEDensity'], [E, 'edensity']], [{ line: true, at: p => [70 + 500 * p.a / 4.2, 0], to: x => ({ a: (x - 70) / 500 * 4.2 }) }], 'You can also drag the edge of the shaded area.');
}
