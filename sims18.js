// Magnetostatics, Griffiths 5.3 (divergence and curl of B, Ampère's law, comparison with electrostatics) and 5.4 (vector potential, boundary conditions).
{
  const { C, f2 } = window.SimKit;
  const { txt, DASH } = window.Sims9Kit;
  const { VW, dot, legend, makeProj, drag3D, glassSphere, poly, add, mul, dotp, crv, seg, vec, lab, ROSE, GREEN } = window.Sims11Kit;
  const { sub, norm, sn, SCS, RO, HINT, plane, setup } = window.Sims12Kit;
  const { inset, cube } = window.Sims13Kit;
  const { MU0, cross, unit, wire, ring } = window.Sims17Kit;
  const EPS0 = 8.854e-12, CL = 2.998e8, VIO = '#a78bfa';
  const hint = () => txt(VW - 12, 20, HINT, '#9aa4c7', 12, 'end');
  // field of a set of long straight wires along z, at (x, y) in metres, current I
  const Bwires = (W, p) => { let b = [0, 0, 0]; W.forEach(([x, y, I]) => { const r = [p[0] - x, p[1] - y, 0], s2 = r[0] ** 2 + r[1] ** 2; if (s2 > 1e-12) b = add(b, mul(cross([0, 0, 1], r), MU0 * I / (2 * Math.PI * s2))); }); return b; };
  // little arrows of B · dl along a closed curve f(u), u in [0, 1]
  const tangents = (Pj, f, Bf, k, col, len) => { let g = ''; for (let i = 0; i < k; i++) { const u = (i + 0.5) / k, p = f(u), t = unit(sub(f(u + 1e-3), f(u - 1e-3))), b = Bf(p), bt = dotp(b, t); g += vec(Pj, p, mul(t, Math.sign(bt) * len * Math.min(1, Math.abs(bt))), bt >= 0 ? GREEN : ROSE, '', 2); } return g; };
  // numerical line integral of a field round a closed curve (both in the same units)
  const circ = (f, Bf, n = 720) => { let s = 0; for (let i = 0; i < n; i++) { const a = f(i / n), b = f((i + 1) / n); s += dotp(Bf(mul(add(a, b), 0.5)), sub(b, a)); } return s; };

  /* ---------- 5.3.1 Straight-line currents: ∮B · dl = μ₀I_enc ---------- */
  const AL = { circle: 'Circle centred on the wire', odd: 'Any loop round the wire (off-centre ellipse)', out: 'A loop that misses the wire', bundle: 'A bundle of wires (Fig. 5.29)' };
  window.mountAmpereLoop = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the line integral of B round a loop',
      'Walk round a loop in the plane perpendicular to the current and add up B · dl. Green arrows are pieces where B points along your walk, red where it points against it. Round a single wire the answer is always μ₀I, whatever the size or shape of the loop: B falls off as 1/s exactly as fast as the path grows. A loop that misses the wire gives zero, and with many wires only the enclosed ones count. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Loop', value: preset.m || 'circle', options: Object.entries(AL) },
       { key: 'I', label: 'Current I (A)', min: -20, max: 20, step: 1, value: 10 },
       { key: 's', label: 'Loop size (cm)', min: 2, max: 18, step: 1, value: 8 },
       { key: 'cx', label: 'Loop centre x (cm)', min: -15, max: 15, step: 1, value: 0 }], 4, -25, 30);
    const paint = () => {
      const m = ui.p.m, I = ui.p.I, s = ui.p.s / 100, sc = 10, Pj = makeProj(V, 70);   // sc: world units per metre
      let cx = ui.p.cx / 100; if (m === 'circle') cx = 0; if (m === 'out') cx = Math.max(s + 0.02, Math.abs(cx)) * (cx < 0 ? -1 : 1);
      const W = m === 'bundle' ? [[0, 0, I], [0.07, 0.04, -I / 2], [-0.06, 0.05, I / 2], [0.12, -0.1, I], [-0.14, -0.06, -I]] : [[0, 0, I]];
      const loopF = m === 'odd' ? u => [cx + s * Math.cos(2 * Math.PI * u), 0.6 * s * Math.sin(2 * Math.PI * u) + 0.2 * s * Math.sin(4 * Math.PI * u), 0] : u => [cx + s * Math.cos(2 * Math.PI * u), s * Math.sin(2 * Math.PI * u), 0];
      const Wd = p => mul(p, sc), loopW = u => Wd(loopF(u)), BW = p => Bwires(W, mul(p, 1 / sc));
      let g = plane(Pj, 2.2);
      W.forEach(([x, y, i]) => { if (i) g += ring(Pj, x * sc, y * sc, 0.25, 1.1, i, 'rgba(56,189,248,.45)'); });
      const big = Math.max(...Array.from({ length: 48 }, (_, i) => Math.abs(dotp(BW(loopW(i / 48)), unit(sub(loopW(i / 48 + 1e-3), loopW(i / 48 - 1e-3))))))) || 1;
      g += crv(Pj, loopW, 160, VIO, 2.4);
      g += tangents(Pj, loopW, p => mul(BW(p), 1 / big), 24, null, 0.28);
      const enc = W.filter(([x, y]) => { // inside the loop? count crossings of a ray along +x
        let c = 0; for (let i = 0; i < 400; i++) { const a = loopF(i / 400), b = loopF((i + 1) / 400); if ((a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) c++; } return c % 2 === 1; });
      W.forEach(([x, y, i]) => { g += wire(Pj, x * sc, y * sc, i, 1.6); if (m === 'bundle') g += lab(Pj, [x * sc, y * sc, 1.65], (i > 0 ? '+' : '') + f2(i, 0) + ' A', enc.some(e => e[0] === x) ? C.gold : '#9aa4c7', 11, 4, -4); });
      const Ienc = enc.reduce((t, w) => t + w[2], 0), line = circ(loopF, p => Bwires(W, p), m === 'bundle' ? 6000 : 720);
      g += legend([[C.gold, 'Current', 'arrow'], [VIO, 'Amperian loop (walk anticlockwise)', 'line'], [GREEN, 'B along the walk', 'arrow'], [ROSE, 'B against the walk', 'arrow']], 8, 8, 236);
      g += hint(); ui.svg.innerHTML = SCS(g);
      const Bs = MU0 * Math.abs(I) / (2 * Math.PI * s);
      RO(ui, [['∮ B · dl (added up numerically)', sn(line) + ' T m'], ['μ₀ I_enc', sn(MU0 * Ienc) + ' T m'], ['I_enc = ∮B · dl / μ₀', f2(line / MU0, 2) + ' A'],
        m === 'circle' ? ['B on the loop, μ₀I/(2πs)', sn(Bs * 1e6) + ' μT'] : m === 'bundle' ? ['Wires inside the loop', enc.length + ' of ' + W.length] : ['Encloses the wire?', enc.length ? 'yes' : 'no'],
        m === 'circle' ? ['B × circumference', sn(Bs * 2 * Math.PI * s) + ' T m'] : ['Depends on loop shape?', 'no, only on I_enc']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.3.2 ∇ · B = 0: flux out of a closed box is zero ---------- */
  const DB = { beside: 'Box beside a long wire', through: 'Box with the wire running through it', charge: 'Compare: box round a point charge (E)' };
  window.mountDivB = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the flux of B out of a closed box',
      'Count the flux of B out of each face of a closed box: green faces have field coming out, red faces have field going in. However you place the box, the total is zero, because B lines never start or end: they only circle the current. That is ∇ · B = 0 (Eq. 5.50). For contrast, the last option puts a point charge in the box: the flux of E out of it is q/ε₀, because E lines start on charges. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'beside', options: Object.entries(DB) },
       { key: 'I', label: 'Current I (A) or charge q (nC)', min: 1, max: 20, step: 1, value: 10 },
       { key: 'a', label: 'Box half-width (cm)', min: 2, max: 8, step: 0.5, value: 4 },
       { key: 'x', label: 'Box centre x (cm)', min: -12, max: 12, step: 0.5, value: 7 }], 4, -35, 25);
    const paint = () => {
      const m = ui.p.m, I = ui.p.I, a = ui.p.a / 100, sc = 10, Pj = makeProj(V, 70);
      const x0 = m === 'beside' ? (Math.abs(ui.p.x / 100) < a + 0.01 ? Math.sign(ui.p.x || 1) * (a + 0.01) : ui.p.x / 100) : m === 'through' ? Math.max(-a * 0.8, Math.min(a * 0.8, ui.p.x / 100)) : ui.p.x / 100;
      const q = I * 1e-9, ch = [Math.max(-a * 0.7, Math.min(a * 0.7, 0)), 0, 0];   // the charge sits near the box centre
      const F = m === 'charge' ? p => { const r = sub(p, add([x0, 0, 0], ch)), d = norm(r); return mul(r, q / (4 * Math.PI * EPS0 * d ** 3)); } : p => Bwires([[0, 0, I]], p);
      // faces: normal axis k, sign; 16 × 16 midpoint grid on each
      const faces = []; let tot = 0, out = 0, inn = 0;
      for (let k = 0; k < 3; k++) for (const sg of [-1, 1]) {
        let fl = 0; const N = 16, dA = (2 * a / N) ** 2;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = -a + (i + 0.5) * 2 * a / N, v = -a + (j + 0.5) * 2 * a / N, p = [0, 0, 0]; p[k] = sg * a; p[(k + 1) % 3] = u; p[(k + 2) % 3] = v; fl += F(add(p, [x0, 0, 0]))[k] * sg * dA; }
        faces.push({ k, sg, fl }); tot += fl; if (fl > 0) out += fl; else inn -= fl;
      }
      const big = Math.max(...faces.map(f => Math.abs(f.fl))) || 1;
      let g = plane(Pj, 2.2);
      const Wc = p => mul(add(p, [x0, 0, 0]), sc), A = a * sc;
      faces.forEach(f => { if (Math.abs(f.fl) < big * 1e-3) return; const P = []; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 0, 0]; p[f.k] = f.sg * a; p[(f.k + 1) % 3] = u * a; p[(f.k + 2) % 3] = v * a; P.push(Pj(...Wc(p))); }
        g += poly(P, f.fl > 0 ? `rgba(52,211,153,${0.08 + 0.3 * Math.abs(f.fl) / big})` : `rgba(244,114,182,${0.08 + 0.3 * Math.abs(f.fl) / big})`); });
      g += cube((x, y, z) => Pj(x + x0 * sc, y, z), A, 'rgba(232,236,255,.45)');
      // field arrows on the faces
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const sg of [-1, 1]) for (let k = 0; k < 2; k++) { const p = [0, 0, 0]; p[k] = sg * a; p[1 - k] = i * a * 0.6; p[2] = j * a * 0.6; const b = F(add(p, [x0, 0, 0])), bn = norm(b); if (bn > 0) g += vec(Pj, Wc(p), mul(b, 0.3 / bn), m === 'charge' ? C.sky : 'rgba(56,189,248,.9)', '', 1.6); }
      if (m === 'charge') { const c = Pj(...Wc(ch)); g += dot(c[0], c[1], ROSE, 7) + txt(c[0] + 10, c[1] - 8, '+q', ROSE, 13, 'start'); }
      else { g += wire(Pj, 0, 0, I, 1.8); [-1.2, 1.2].forEach(z => { g += ring(Pj, 0, 0, 0.5, z, I, 'rgba(56,189,248,.45)'); }); }
      g += legend([[GREEN, 'Field coming out of a face', 'line'], [ROSE, 'Field going into a face', 'line'], [C.sky, m === 'charge' ? 'E on the faces' : 'B on the faces', 'arrow']], 8, 8, 214);
      g += hint(); ui.svg.innerHTML = SCS(g);
      const u = m === 'charge' ? ' V m' : ' T m²';
      RO(ui, [['Flux out (green faces)', sn(out) + u], ['Flux in (red faces)', sn(inn) + u], ['Net flux out of the box', sn(Math.abs(tot) < 1e-6 * (out + inn) ? 0 : tot) + u],
        m === 'charge' ? ['q/ε₀ (Gauss)', sn(q / EPS0) + u] : ['∮ B · da = 0, so', '∇ · B = 0 (Eq. 5.50)'], m === 'charge' ? ['Field lines', 'start on the charge'] : ['B lines', 'close on themselves']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.3.3 Ampère's law: the symmetric cases ---------- */
  const AA = { wire: 'Long straight wire (Ex. 5.7)', thick: 'Thick wire, uniform current (Prob. 5.14 style)', sheet: 'Infinite surface current (Ex. 5.8)', slab: 'Thick slab of current (Prob. 5.15)', sol: 'Long solenoid (Ex. 5.9)', tor: 'Toroid (Ex. 5.10)' };
  window.mountAmpereApps = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: Ampère’s law with symmetry',
      'Ampère’s law ∮B · dl = μ₀I_enc gives B in one line, once symmetry tells you which way B points and that it is constant along the loop. Pick a current shape: the violet Amperian loop is the one Griffiths uses, the blue arrows are B, and the inset graph shows B against distance with your point marked. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Current', value: preset.m || 'wire', options: Object.entries(AA) },
       { key: 'I', label: 'Current I (A)', min: 0.5, max: 10, step: 0.5, value: 2 },
       { key: 'n', label: 'Turns n (per cm), sheet and slab: wires per cm', min: 1, max: 20, step: 1, value: 10 },
       { key: 'R', label: 'Size: radius R or half-thickness a (cm)', min: 1, max: 6, step: 0.5, value: 3 },
       { key: 's', label: 'Your point: distance s or height z (cm)', min: 0, max: 12, step: 0.25, value: 4 }], 5, -30, 20);
    const paint = () => {
      const m = ui.p.m, I = ui.p.I, n = ui.p.n * 100, R = ui.p.R / 100, s = ui.p.s / 100, sc = 13, Pj = makeProj(V, 66);
      let g = '', Bf, title = 'B against s', xl = 's (cm)', rows = [], x1 = 0.12, mark = [R * 100];
      if (m === 'wire' || m === 'thick') {
        Bf = x => x <= 0 ? 0 : m === 'wire' || x >= R ? MU0 * I / (2 * Math.PI * x) : MU0 * I * x / (2 * Math.PI * R * R);
        g += plane(Pj, 2.2);
        if (m === 'thick') { const r = R * sc; [-1.6, 1.6].forEach(z => { g += crv(Pj, u => [r * Math.cos(2 * Math.PI * u), r * Math.sin(2 * Math.PI * u), z], 48, 'rgba(203,213,225,.6)', 1.4); }); [0, 1, 2, 3].forEach(k => { const a = k * Math.PI / 2 + 0.6; g += seg(Pj, [r * Math.cos(a), r * Math.sin(a), -1.6], [r * Math.cos(a), r * Math.sin(a), 1.6], 'rgba(203,213,225,.35)', 1); }); g += vec(Pj, [0, 0, 0.4], [0, 0, 0.9], C.gold, 'I', 3); }
        else g += wire(Pj, 0, 0, I, 1.6);
        const r = Math.max(s, 0.002) * sc; g += crv(Pj, u => [r * Math.cos(2 * Math.PI * u), r * Math.sin(2 * Math.PI * u), 0], 80, VIO, 2.4);
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g += vec(Pj, [r * Math.cos(a), r * Math.sin(a), 0], [-Math.sin(a) * 0.35, Math.cos(a) * 0.35, 0], C.sky, '', 2); }
        const Ie = m === 'wire' || s >= R ? I : I * s * s / (R * R); if (m === 'wire') mark = [];
        rows = [['I_enc', sn(Ie) + ' A'], ['∮B · dl = B · 2πs', sn(Bf(s) * 2 * Math.PI * s) + ' T m'], ['B at s', sn(Bf(s) * 1e6) + ' μT'], ['Formula', m === 'wire' || s >= R ? 'B = μ₀I/(2πs)' : 'B = μ₀Is/(2πR²)'], ['Direction', 'φ̂, round the axis']];
      } else if (m === 'sheet' || m === 'slab') {
        const K = n * I, J = K / (2 * R), a = R; title = 'B_y against z'; xl = 'z (cm)'; x1 = 0.12; mark = m === 'slab' ? [a * 100, -a * 100] : [0];
        Bf = z => m === 'sheet' ? (z > 0 ? -1 : z < 0 ? 1 : 0) * MU0 * K / 2 : Math.abs(z) < a ? -MU0 * J * z : -Math.sign(z) * MU0 * J * a;
        const L = 1.8, h = m === 'slab' ? a * sc : 0;
        [h, -h].slice(0, m === 'slab' ? 2 : 1).forEach(z => { g += poly([[-L, -L, z], [L, -L, z], [L, L, z], [-L, L, z]].map(p => Pj(...p)), 'rgba(253,230,138,.08)', 'rgba(253,230,138,.35)'); });
        for (let i = -2; i <= 2; i++) g += vec(Pj, [-1.2, i * 0.7, h], [0.7, 0, 0], C.gold, i === 2 ? 'K' : '', 2);
        const zz = s * sc, H = Math.max(zz, 0.15);   // rectangular loop in the yz plane, from −H to +H
        g += crv(Pj, u => { const t = u * 4, k = Math.floor(t) % 4, f = t - Math.floor(t); return k === 0 ? [0.9, -0.6 + 1.2 * f, -H] : k === 1 ? [0.9, 0.6, -H + 2 * H * f] : k === 2 ? [0.9, 0.6 - 1.2 * f, H] : [0.9, -0.6, H - 2 * H * f]; }, 80, VIO, 2.4);
        [-1, 1].forEach(sg => { const b = Bf(sg * s || sg * 1e-4); if (b) for (let i = -1; i <= 1; i++) g += vec(Pj, [-0.3 + i * 0.9, 0, sg * Math.max(zz, 0.4)], [0, Math.sign(b) * 0.5, 0], C.sky, i === 1 ? 'B' : '', 2.2); });
        rows = [['K = nI (current per metre width)', sn(K) + ' A/m'], m === 'slab' ? ['J = K/(2a)', sn(J) + ' A/m²'] : ['Loop height 2z, width l', 'I_enc = Kl'], ['B at height z', sn(Math.abs(Bf(s)) * 1e6) + ' μT'],
          ['Formula', m === 'sheet' ? 'B = μ₀K/2, any height' : Math.abs(s) < a ? 'B = μ₀Jz inside' : 'B = μ₀Ja outside'], ['Direction above', '−ŷ (opposite below)']];
      } else if (m === 'sol') {
        Bf = x => x < R ? MU0 * n * I : 0; x1 = 0.12;
        const r = R * sc, Lh = 1.7;
        g += crv(Pj, u => [r * Math.cos(2 * Math.PI * 14 * u), r * Math.sin(2 * Math.PI * 14 * u), -Lh + 2 * Lh * u], 600, 'rgba(253,230,138,.75)', 1.4);
        const xs = Math.max(s, 0.003) * sc, xo = Math.max(xs, r) + 0.5;
        g += crv(Pj, u => { const t = u * 4, k = Math.floor(t) % 4, f = t - Math.floor(t); return k === 0 ? [xs, 0, -0.7 + 1.4 * f] : k === 1 ? [xs + (xo - xs) * f, 0, 0.7] : k === 2 ? [xo, 0, 0.7 - 1.4 * f] : [xo - (xo - xs) * f, 0, -0.7]; }, 80, VIO, 2.4);
        [-0.5, 0.5].forEach(x => { g += vec(Pj, [x * r, 0, -0.9], [0, 0, 1.6], C.sky, x > 0 ? 'B' : '', 2.4); });
        rows = [['n (turns per metre)', sn(n)], ['B inside = μ₀nI', sn(MU0 * n * I * 1e3) + ' mT'], ['B at s', sn(Bf(s) * 1e3) + ' mT'], ['Outside', '0 (loop 1 of Fig. 5.37)'], ['Inside, uniform?', 'yes, same at every s < R']];
      } else {
        const Rm = 0.06, a = Math.min(R, 0.05), N = Math.round(n * 2 * Math.PI * Rm), Rt = Rm * sc, at = a * sc * 0.5; title = 'B against s'; x1 = 0.14; mark = [(Rm - a / 2) * 100, (Rm + a / 2) * 100];
        Bf = x => x > Rm - a / 2 && x < Rm + a / 2 ? MU0 * N * I / (2 * Math.PI * x) : 0;
        g += plane(Pj, 2.2);
        g += crv(Pj, u => { const ph = 2 * Math.PI * u, th = 2 * Math.PI * 40 * u; return [(Rt + at * Math.cos(th)) * Math.cos(ph), (Rt + at * Math.cos(th)) * Math.sin(ph), at * Math.sin(th)]; }, 1600, 'rgba(253,230,138,.7)', 1.2);
        const r = Math.max(s, 0.002) * sc; g += crv(Pj, u => [r * Math.cos(2 * Math.PI * u), r * Math.sin(2 * Math.PI * u), 0], 80, VIO, 2.4);
        if (Bf(s)) for (let k = 0; k < 8; k++) { const ang = k * Math.PI / 4; g += vec(Pj, [r * Math.cos(ang), r * Math.sin(ang), 0], [-Math.sin(ang) * 0.35, Math.cos(ang) * 0.35, 0], C.sky, '', 2); }
        rows = [['Total turns N (same winding density)', String(N)], ['Coil runs from s =', f2((Rm - a / 2) * 100, 1) + ' to ' + f2((Rm + a / 2) * 100, 1) + ' cm'], ['I_enc', s > Rm - a / 2 && s < Rm + a / 2 ? 'NI = ' + sn(N * I) + ' A' : '0 (in and out cancel)'], ['B at s', sn(Bf(s) * 1e3) + ' mT'], ['Formula inside the coil', 'B = μ₀NI/(2πs)']];
      }
      const signed = m === 'sheet' || m === 'slab', xa = signed ? -x1 : 0;
      g += inset(x => Bf(x / 100) * 1e3, xa * 100, x1 * 100, (signed ? s : s) * 100, title + ' (mT)', xl, signed ? {} : { mark: mark.filter(v => v > 0) });
      g += legend([[C.gold, 'Current', 'arrow'], [VIO, 'Amperian loop', 'line'], [C.sky, 'B', 'arrow']], 8, 8, 150);
      g += hint(); ui.svg.innerHTML = SCS(g); RO(ui, rows);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.3.4 Comparing electrostatics and magnetostatics ---------- */
  const EM = { fields: 'E of a charge diverges; B of a wire curls (Fig. 5.44)', ratio: 'How weak is the magnetic force? (Probs. 5.13, 5.17)' };
  window.mountEMCompare = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: electrostatics against magnetostatics',
      'Left: the electric field of a point charge points straight out: it has divergence and no curl. Right: the magnetic field of a wire circles round: it has curl and no divergence. Second option: two parallel line charges moving at speed v. Each makes an electric field and, because it moves, a magnetic field. The magnetic attraction is only v²/c² of the electric repulsion, so it matters only near light speed, or in a neutral wire where the electric forces cancel. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'fields', options: Object.entries(EM) },
       { key: 'q', label: 'Charge q (nC) or λ (nC/m)', min: 1, max: 10, step: 1, value: 5 },
       { key: 'I', label: 'Current I (A)', min: 1, max: 20, step: 1, value: 10 },
       { key: 'v', label: 'Speed v (% of c)', min: 0, max: 99, step: 1, value: 30 }], 4, -25, 25);
    const paint = () => {
      const m = ui.p.m, q = ui.p.q * 1e-9, I = ui.p.I, b = ui.p.v / 100, Pj = makeProj(V, 64);
      let g = '', rows;
      if (m === 'fields') {
        const L = [-1.3, 0, 0], Rr = [1.3, 0, 0], c = Pj(...L);
        for (let i = 0; i < 26; i++) { const th = Math.acos(1 - 2 * (i + 0.5) / 26), ph = i * 2.4, d = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]; g += vec(Pj, add(L, mul(d, 0.25)), mul(d, 0.55), C.sky, '', 1.6); }
        g += dot(c[0], c[1], ROSE, 8) + txt(c[0], c[1] - 14, '+q', ROSE, 13);
        g += wire((x, y, z) => Pj(x + Rr[0], y, z), 0, 0, I, 1.5);
        [-0.9, 0, 0.9].forEach(z => [0.35, 0.7].forEach(r => { g += ring((x, y, zz) => Pj(x + Rr[0], y, zz), 0, 0, r, z, I, 'rgba(56,189,248,.7)'); }));
        g += txt(Pj(...L)[0], 62, 'E: ∇ · E = ρ/ε₀,  ∇ × E = 0', '#e2e8f0', 12.5) + txt(Pj(...Rr)[0], 62, 'B: ∇ · B = 0,  ∇ × B = μ₀J', '#e2e8f0', 12.5);
        const E1 = q / (4 * Math.PI * EPS0 * 0.01), B1 = MU0 * I / (2 * Math.PI * 0.1);
        rows = [['E 10 cm from q', sn(E1) + ' V/m'], ['B 10 cm from the wire', sn(B1 * 1e6) + ' μT'], ['E lines', 'start on + and end on − charges'], ['B lines', 'close loops: no magnetic charge'], ['Sources', 'E: charge ρ;  B: current J']];
      } else {
        const lam = q, v = b * CL, d = 0.1, Fe = lam * lam / (2 * Math.PI * EPS0 * d), Fm = MU0 * lam * lam * v * v / (2 * Math.PI * d);
        g += plane(Pj, 2.2);
        [-0.7, 0.7].forEach((x, k) => { g += seg(Pj, [x, -1.8, 0], [x, 1.8, 0], 'rgba(244,114,182,.75)', 3); for (let i = -4; i <= 4; i++) { const p = Pj(x, i * 0.4, 0); g += dot(p[0], p[1], ROSE, 3.2); } g += vec(Pj, [x, 1.3, 0.15], [0, 0.45, 0], C.gold, k ? 'v' : '', 2.4); });
        const fe = 0.7, fm = 0.7 * (Fe ? Fm / Fe : 0);
        g += vec(Pj, [0.7, 0, 0.3], [fe, 0, 0], C.sky, 'F_e', 3) + vec(Pj, [-0.7, 0, 0.3], [-fe, 0, 0], C.sky, '', 3);
        if (fm > 0.02) g += vec(Pj, [0.7, 0, -0.3], [-fm, 0, 0], GREEN, 'F_m', 3) + vec(Pj, [-0.7, 0, -0.3], [fm, 0, 0], GREEN, '', 3);
        g += legend([[ROSE, 'Moving line charges λ', 'line'], [C.sky, 'Electric repulsion', 'arrow'], [GREEN, 'Magnetic attraction', 'arrow']], 8, 8, 200);
        rows = [['Electric force per metre (d = 10 cm)', sn(Fe) + ' N/m'], ['Magnetic force per metre', sn(Fm) + ' N/m'], ['F_m / F_e = v²/c²', sn(b * b)], ['Speed v', sn(v) + ' m/s'], ['Electron drift in copper (0.1 mm/s)', 'v²/c² ≈ 10⁻²⁵']];
      }
      g += hint(); ui.svg.innerHTML = SCS(g); RO(ui, rows);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.4.1 The vector potential ---------- */
  const VA = { sol: 'Long solenoid: ∮A · dl = Φ (Ex. 5.12)', shell: 'Spinning charged shell (Ex. 5.11)', uni: 'Uniform field: A = ½ B × r (Prob. 5.25)' };
  window.mountVecPotA = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the magnetic vector potential A',
      'B = ∇ × A. The violet arrows show A; it usually runs the same way as the current (round and round for a solenoid or a spinning shell). For the solenoid, A is found the way Ampère’s law finds B: walk round a circle of radius s and ∮A · dl equals the magnetic flux Φ through it. So A grows like s inside and falls like R²/s outside, even where B is zero. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Source', value: preset.m || 'sol', options: Object.entries(VA) },
       { key: 'S', label: 'Strength: I (A), σ (μC/m²) or B (mT)', min: 1, max: 10, step: 0.5, value: 2 },
       { key: 'R', label: 'Radius R (cm)', min: 1, max: 6, step: 0.5, value: 3 },
       { key: 's', label: 'Your point: distance s or r (cm)', min: 0.5, max: 12, step: 0.25, value: 5 },
       { key: 'th', label: 'Polar angle θ (°), shell only', min: 0, max: 180, step: 5, value: 90 }], 5, -30, 22);
    const paint = () => {
      const m = ui.p.m, S = ui.p.S, R = ui.p.R / 100, s = ui.p.s / 100, th = ui.p.th * Math.PI / 180, sc = 14, Pj = makeProj(V, 64);
      let g = '', rows, Af, title, mark = [R * 100];
      if (m === 'sol') {
        const n = 1000, I = S, B = MU0 * n * I, r = R * sc;
        Af = x => x <= R ? B * x / 2 : B * R * R / (2 * x); title = 'A against s (μT m)';
        g += crv(Pj, u => [r * Math.cos(2 * Math.PI * 12 * u), r * Math.sin(2 * Math.PI * 12 * u), -1.6 + 3.2 * u], 500, 'rgba(253,230,138,.6)', 1.2);
        g += vec(Pj, [0, 0, -0.8], [0, 0, 1.6], C.sky, 'B', 2.6);
        const rs = s * sc; g += crv(Pj, u => [rs * Math.cos(2 * Math.PI * u), rs * Math.sin(2 * Math.PI * u), 0], 80, 'rgba(167,139,250,.5)', 1.6, DASH);
        const top = Af(R);
        [0.4, 0.8, 1.2, 1.6].map(x => x * R).concat([s]).forEach(x => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + x * 9; g += vec(Pj, [x * sc * Math.cos(a), x * sc * Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0].map(c => c * 0.45 * Af(x) / top), VIO, '', x === s ? 2.6 : 1.6); } });
        const Phi = B * Math.PI * Math.min(s, R) ** 2;
        rows = [['B inside = μ₀nI (n = 1000/m)', sn(B * 1e3) + ' mT'], ['Flux Φ through the circle', sn(Phi) + ' Wb'], ['∮A · dl = A · 2πs', sn(Af(s) * 2 * Math.PI * s) + ' T m'], ['A at s', sn(Af(s)) + ' T m'], ['B at s', s < R ? sn(B * 1e3) + ' mT' : '0, yet A ≠ 0']];
      } else if (m === 'shell') {
        const sig = S * 1e-6, w = 1000, r = s, Rw = R * sc; title = 'A at θ = 90° against r (nT m)';
        Af = x => x <= R ? MU0 * R * w * sig * x / 3 : MU0 * R ** 4 * w * sig / (3 * x * x);
        g += glassSphere(Pj, Rw, 64, 'vpsh');
        g += crv(Pj, u => [Rw * Math.cos(2 * Math.PI * u), Rw * Math.sin(2 * Math.PI * u), 0], 60, 'rgba(186,230,253,.4)', 1);
        g += vec(Pj, [0, 0, Rw + 0.1], [0, 0, 0.6], C.gold, 'ω', 2.4);
        const top = Af(R);
        [0.5, 1, 1.5].map(x => x * R).forEach(x => { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g += vec(Pj, [x * sc * Math.cos(a), x * sc * Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0].map(c => c * 0.4 * Af(x) / top), VIO, '', 1.6); } });
        const P = [r * sc * Math.sin(th), 0, r * sc * Math.cos(th)], Ap = Af(r) * Math.sin(th);
        g += vec(Pj, P, [0, 0.5 * Ap / top + 0.001, 0], VIO, 'A', 2.6) + dot(...Pj(...P).slice(0, 2), C.ink, 4.5) + lab(Pj, P, 'P', C.ink, 13, 8, 14);
        if (r < R) for (let i = -1; i <= 1; i++) g += vec(Pj, [i * Rw * 0.4, 0, -Rw * 0.5], [0, 0, Rw], C.sky, i === 1 ? 'B' : '', 1.6);
        rows = [['σ, ω (ω = 1000 rad/s)', sn(sig) + ' C/m², 1000 rad/s'], ['A at P (along φ̂)', sn(Ap) + ' T m'], ['Region', r < R ? 'inside: A = (μ₀Rωσ/3) r sin θ' : 'outside: A = (μ₀R⁴ωσ/3) sin θ / r²'], ['B inside = (2/3)μ₀σRω', sn(2 / 3 * MU0 * sig * R * w * 1e9) + ' nT, uniform'], ['A is continuous at r = R?', 'yes']];
      } else {
        const B = S * 1e-3; title = 'A against s (μT m)'; mark = [];
        Af = x => B * x / 2;
        g += plane(Pj, 2.2);
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) g += vec(Pj, [i * 1.1, j * 1.1, -0.6], [0, 0, 1.2], 'rgba(56,189,248,.55)', i === 1 && j === 1 ? 'B' : '', 1.4);
        const top = Af(0.12);
        [0.04, 0.08, 0.12].forEach(x => { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g += vec(Pj, [x * sc * Math.cos(a), x * sc * Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0].map(c => c * 0.5 * Af(x) / top), VIO, '', 1.6); } });
        rows = [['B (along z)', sn(B * 1e3) + ' mT'], ['A at s = ½Bs', sn(Af(s)) + ' T m'], ['∮A · dl = A · 2πs', sn(Af(s) * 2 * Math.PI * s) + ' T m'], ['Flux B πs²', sn(B * Math.PI * s * s) + ' Wb'], ['Unique?', 'no: add any ∇λ with ∇²λ = 0']];
      }
      g += inset(x => Af(x / 100) * (m === 'shell' ? 1e9 : 1e6), 0, 12, s * 100, title, m === 'shell' ? 'r (cm)' : 's (cm)', { mark, c: VIO });
      g += legend([[VIO, 'Vector potential A', 'arrow'], [C.sky, 'Magnetic field B', 'arrow'], [C.gold, m === 'shell' ? 'Spin axis' : 'Current', 'line']], 8, 8, 186);
      g += hint(); ui.svg.innerHTML = SCS(g); RO(ui, rows);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5.4.2 Boundary conditions at a surface current ---------- */
  const BC = { B: 'B above and below a current sheet (Eqs. 5.74–5.76)', A: 'A is continuous, its slope jumps (Eqs. 5.77, 5.78)' };
  window.mountBCK = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: B across a surface current',
      'A sheet carries surface current K along x. Add any outside field B₀ you like. Just above and just below the sheet, the component of B perpendicular to the sheet is the same (the thin pillbox: no flux can start there), but the component parallel to the sheet and perpendicular to K jumps by μ₀K (the thin Amperian loop encloses current Kl). In the second option the graph shows A_x(z): it is continuous, but its slope jumps by μ₀K. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'B', options: Object.entries(BC) },
       { key: 'K', label: 'Surface current K (A/mm)', min: -3, max: 3, step: 0.25, value: 1.5 },
       { key: 'B0', label: 'Outside field B₀ (mT)', min: 0, max: 3, step: 0.1, value: 1.2 },
       { key: 'al', label: 'Tilt of B₀ from the normal (°)', min: 0, max: 180, step: 5, value: 50 },
       { key: 'ph', label: 'Direction of B₀ round z (°)', min: 0, max: 360, step: 15, value: 60 }], 5, -35, 20);
    const paint = () => {
      const m = ui.p.m, K = ui.p.K * 1e3, al = ui.p.al * Math.PI / 180, ph = ui.p.ph * Math.PI / 180, B0 = mul([Math.sin(al) * Math.cos(ph), Math.sin(al) * Math.sin(ph), Math.cos(al)], ui.p.B0 * 1e-3), Pj = makeProj(V, 66);
      const Bs = MU0 * K / 2, Ba = add(B0, [0, -Bs, 0]), Bb = add(B0, [0, Bs, 0]), L = 1.8;
      let g = poly([[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]].map(p => Pj(...p)), 'rgba(253,230,138,.07)', 'rgba(253,230,138,.35)');
      for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) g += vec(Pj, [j * 1.1 - 0.3, i * 0.7, 0], [Math.sign(K || 1) * 0.55, 0, 0], K ? C.gold : 'rgba(253,230,138,.3)', i === 2 && j === 1 ? 'K' : '', 1.8);
      const sc = 1.2 / (Math.max(norm(Ba), norm(Bb)) || 1);
      if (m === 'B') {
        // pillbox and thin Amperian loop
        g += crv(Pj, u => [0.9 + 0.35 * Math.cos(2 * Math.PI * u), -0.9 + 0.35 * Math.sin(2 * Math.PI * u), 0.12], 40, 'rgba(232,236,255,.6)', 1.2) + crv(Pj, u => [0.9 + 0.35 * Math.cos(2 * Math.PI * u), -0.9 + 0.35 * Math.sin(2 * Math.PI * u), -0.12], 40, 'rgba(232,236,255,.6)', 1.2);
        g += crv(Pj, u => { const t = u * 4, k = Math.floor(t) % 4, f = t - Math.floor(t); return k === 0 ? [-0.9, 0.2 + 1.2 * f, -0.12] : k === 1 ? [-0.9, 1.4, -0.12 + 0.24 * f] : k === 2 ? [-0.9, 1.4 - 1.2 * f, 0.12] : [-0.9, 0.2, 0.12 - 0.24 * f]; }, 60, VIO, 2);
        g += vec(Pj, [0, 0, 0.15], mul(Ba, sc), C.sky, '', 3) + vec(Pj, [0, 0, -0.15], mul(Bb, sc), GREEN, '', 3);
        g += vec(Pj, [0, 0, 0.15], [0, 0, Ba[2] * sc], 'rgba(56,189,248,.45)', '', 1.4, DASH) + vec(Pj, [0, 0, -0.15], [0, 0, Bb[2] * sc], 'rgba(52,211,153,.45)', '', 1.4);
        g += legend([[C.gold, 'Surface current K (along x)', 'arrow'], [C.sky, 'B just above', 'arrow'], [GREEN, 'B just below', 'arrow'], ['rgba(232,236,255,.7)', 'Pillbox', 'line'], [VIO, 'Amperian loop', 'line']], 8, 8, 214);
        const d = sub(Ba, Bb), Kn = cross([K, 0, 0], [0, 0, 1]);
        RO(ui, [['B⊥ above, below', sn(Ba[2] * 1e3) + ', ' + sn(Bb[2] * 1e3) + ' mT'], ['B_y above − below', sn(d[1] * 1e3) + ' mT'], ['μ₀K', sn(MU0 * Math.abs(K) * 1e3) + ' mT'], ['B_x (along K) jump', sn(d[0] * 1e3) + ' mT'], ['μ₀(K × n̂) (y part)', sn(MU0 * Kn[1] * 1e3) + ' mT']]);
      } else {
        // A of the sheet alone: A = −(μ0 K / 2)|z| x̂ (Prob. 5.27), plus the uniform part from B0 (which is smooth)
        const Ax = z => -MU0 * K * Math.abs(z) / 2 + (B0[1] * z), top = MU0 * Math.abs(K) * 0.12 / 2 + Math.abs(B0[1]) * 0.12 || 1;
        for (let i = -3; i <= 3; i++) { if (!i) continue; const z = i * 0.04, a = Ax(z); g += vec(Pj, [0.6, 0, i * 0.45], [0.9 * a / top, 0, 0], VIO, i === 3 ? 'A' : '', 2.2); }
        g += inset(z => Ax(z / 100) * 1e6, -12, 12, 4, 'A_x against z (μT m)', 'z (cm)', { mark: [0], c: VIO });
        g += legend([[C.gold, 'Surface current K', 'arrow'], [VIO, 'A (along x)', 'arrow']], 8, 8, 180);
        const sl = z => (Ax(z + 1e-6) - Ax(z - 1e-6)) / 2e-6;
        RO(ui, [['A_x above − A_x below (at the sheet)', '0: A is continuous'], ['∂A_x/∂z above', sn(sl(0.01)) + ' T'], ['∂A_x/∂z below', sn(sl(-0.01)) + ' T'], ['Jump in slope', sn(sl(0.01) - sl(-0.01)) + ' T'], ['−μ₀K (Eq. 5.78)', sn(-MU0 * K) + ' T']]);
      }
      g += hint(); ui.svg.innerHTML = SCS(g);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { ampereloop: window.mountAmpereLoop, divb: window.mountDivB, ampereapps: window.mountAmpereApps, emcompare: window.mountEMCompare, vecpota: window.mountVecPotA, bck: window.mountBCK });
}
