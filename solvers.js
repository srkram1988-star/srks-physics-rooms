// Interactive step-by-step problem solvers. Each solver: inputs -> worked steps + results.
// Use in a chapter as {kind:'solver', id:'<id>'}; mountSolver(el, id).
{
  const K = 8.9875517923e9, EPS0 = 8.8541878128e-12, MU0 = 4e-7 * Math.PI, QE = 1.602176634e-19, ME = 9.1093837015e-31, MP = 1.67262192e-27;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function n(v, sig = 4) {   // pretty number: 3.14, 2.50 × 10⁻⁶
    if (!isFinite(v)) return v > 0 ? '∞' : v < 0 ? '−∞' : '—';
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1e-3 && a < 1e5) return String(Number(v.toPrecision(sig))).replace('-', '−');
    const e = Math.floor(Math.log10(a)), m = v / 10 ** e;
    return `${trim(m.toPrecision(sig)).replace('-', '−')} × 10${String(e).split('').map(c => SUP[c]).join('')}`;
  }
  const trim = s => s.includes('e') ? s : s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  const num = s => { const t = String(s).trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(/(?:×|\*)10\^?/i, 'e'); return t === '' ? NaN : Number(t); };
  const deg = d => d * Math.PI / 180, todeg = r => r * 180 / Math.PI;
  const vec = (a, u = '') => {   // component form: 2x̂ − 3ŷ + 1ẑ
    const H = ['x̂', 'ŷ', 'ẑ'], t = a.map((x, i) => [x, H[i]]).filter(([x]) => Math.abs(x) > 1e-12);
    const s = t.length ? t.map(([x, h], i) => { const m = n(Math.abs(x)) + h; return x < 0 ? (i ? ' − ' : '−') + m : (i ? ' + ' : '') + m; }).join('') : '0';
    return u ? (t.length > 1 ? `(${s}) ${u}` : `${s} ${u}`) : s;
  };

  /* ---- tiny polynomial algebra in x, y, z ---- */
  function parsePoly(src) {
    const s = String(src).replace(/\s|\*/g, '').replace(/[−–]/g, '-');
    if (!s) return [];
    if (!/^[-+0-9.xyz^]+$/.test(s)) throw new Error(`Use only numbers, x, y, z, ^ and + −: "${src}"`);
    const terms = s.replace(/-/g, '+-').split('+').filter(t => t !== '');
    return terms.map(t => {
      const m = /^(-?)([0-9.]*)((?:[xyz](?:\^\d+)?)*)$/.exec(t);
      if (!m || (m[2] === '' && m[3] === '' )) throw new Error(`Can't read the term "${t}"`);
      const c = (m[1] ? -1 : 1) * (m[2] === '' ? 1 : Number(m[2]));
      if (!isFinite(c)) throw new Error(`Can't read the number in "${t}"`);
      const p = { x: 0, y: 0, z: 0 };
      (m[3].match(/[xyz](?:\^\d+)?/g) || []).forEach(v => { p[v[0]] += v.length > 1 ? +v.slice(2) : 1; });
      return { c, p };
    });
  }
  const tidy = P => { const map = {}; P.forEach(t => { const k = `${t.p.x},${t.p.y},${t.p.z}`; map[k] = (map[k] || 0) + t.c; }); return Object.entries(map).filter(([, c]) => Math.abs(c) > 1e-12).map(([k, c]) => { const [x, y, z] = k.split(',').map(Number); return { c, p: { x, y, z } }; }); };
  const d = (P, v) => tidy(P.filter(t => t.p[v] > 0).map(t => ({ c: t.c * t.p[v], p: { ...t.p, [v]: t.p[v] - 1 } })));
  const add = (...Ps) => tidy(Ps.flat());
  const neg = P => P.map(t => ({ c: -t.c, p: t.p }));
  const evalP = (P, x, y, z) => P.reduce((s, t) => s + t.c * x ** t.p.x * y ** t.p.y * z ** t.p.z, 0);
  function show(P) {
    P = tidy(P);
    if (!P.length) return '0';
    P.sort((a, b) => (b.p.x + b.p.y + b.p.z) - (a.p.x + a.p.y + a.p.z));
    return P.map((t, i) => {
      const vars = ['x', 'y', 'z'].map(v => t.p[v] ? v + (t.p[v] > 1 ? String(t.p[v]).split('').map(c => SUP[c]).join('') : '') : '').join('');
      const a = Math.abs(t.c), coef = vars && a === 1 ? '' : trim(a.toPrecision(6));
      return (t.c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + coef + vars;
    }).join('');
  }

  const S = {};
  /* ================= Module 1: vector analysis ================= */
  S.vectorops = { title: 'Vector calculator', unit: 'Unit 1', intro: 'Enter the components of two vectors.',
    inputs: [['ax', 'Aₓ', 3], ['ay', 'A_y', -1], ['az', 'A_z', 2], ['bx', 'Bₓ', 1], ['by', 'B_y', 4], ['bz', 'B_z', -2]],
    solve(v) {
      const A = [v.ax, v.ay, v.az], B = [v.bx, v.by, v.bz], mA = Math.hypot(...A), mB = Math.hypot(...B);
      const dot = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
      const cr = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
      const th = mA && mB ? todeg(Math.acos(Math.max(-1, Math.min(1, dot / (mA * mB))))) : NaN;
      return { steps: [
        `|A| = √(${A.map(x => x < 0 ? `(${n(x)})` : n(x)).join('² + ')}²) = ${n(mA)}`, `|B| = √(${B.map(x => x < 0 ? `(${n(x)})` : n(x)).join('² + ')}²) = ${n(mB)}`,
        `A · B = AₓBₓ + A_yB_y + A_zB_z = (${n(A[0])})(${n(B[0])}) + (${n(A[1])})(${n(B[1])}) + (${n(A[2])})(${n(B[2])}) = ${n(dot)}`,
        `cos θ = A·B / (|A||B|) = ${n(dot)} / (${n(mA)} × ${n(mB)}) ⇒ θ = ${n(th)}°`,
        `A × B = (A_yB_z − A_zB_y) x̂ + (A_zBₓ − AₓB_z) ŷ + (AₓB_y − A_yBₓ) ẑ`,
        `= (${n(A[1] * B[2])} − ${n(A[2] * B[1])}) x̂ + (${n(A[2] * B[0])} − ${n(A[0] * B[2])}) ŷ + (${n(A[0] * B[1])} − ${n(A[1] * B[0])}) ẑ`,
        `Check: (A × B) · A = ${n(cr[0] * A[0] + cr[1] * A[1] + cr[2] * A[2])}, so A × B is perpendicular to A (and to B).`],
        results: [['A · B', n(dot)], ['A × B', vec(cr)], ['|A × B| = |A||B| sin θ', n(Math.hypot(...cr))], ['Angle θ', `${n(th)}°`], ['A + B', vec(A.map((a, i) => a + B[i]))]] };
    } };

  /* ---- one solver per Module 1 topic, from Griffiths section 1.1 problems ---- */
  const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cx = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const p = x => x < 0 ? `(${n(x)})` : n(x);
  const pv = a => `(${vec(a)})`;
  const comp = parts => parts.map((t, i) => `(${t}) ${['x̂', 'ŷ', 'ẑ'][i]}`).join(' + ');
  const V3 = (k, name, def) => [[k + 'x', name + 'ₓ', def[0]], [k + 'y', name + '_y', def[1]], [k + 'z', name + '_z', def[2]]];
  const get = (v, k) => [v[k + 'x'], v[k + 'y'], v[k + 'z']];
  const same = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9 * (1 + Math.abs(x)));
  const prods = (a, b) => [0, 1, 2].map(i => `(${n(a[i])})(${n(b[i])})`).join(' + ');
  const dotSteps = (a, b, an, bn) => `${an} · ${bn} = ${prods(a, b)}`;
  const crossLine = (a, b, an, bn) => `${an} × ${bn} = (${p(a[1])}·${p(b[2])} − ${p(a[2])}·${p(b[1])}) x̂ + (${p(a[2])}·${p(b[0])} − ${p(a[0])}·${p(b[2])}) ŷ + (${p(a[0])}·${p(b[1])} − ${p(a[1])}·${p(b[0])}) ẑ = ${vec(cx(a, b))}`;

  S.scaleadd = { title: 'Adding vectors and multiplying by a scalar', unit: 'Unit 1 · Vector addition and scalar multiplication', intro: 'Griffiths has no numbered problem on these two operations, so here is a practice problem: find aA + bB, its length and its direction. Change any value.',
    inputs: [...V3('a', 'A', [2, -1, 3]), ...V3('b', 'B', [1, 4, -2]), ['s', 'Scalar a', 2], ['t', 'Scalar b', -1]],
    solve(v) {
      const A = get(v, 'a'), B = get(v, 'b'), sA = A.map(x => v.s * x), tB = B.map(x => v.t * x), R = sA.map((x, i) => x + tB[i]), m = Math.hypot(...R);
      return { steps: [
        `Multiply each component of A by a = ${n(v.s)}: aA = ${comp(A.map(x => `${n(v.s)}·${p(x)}`))} = ${vec(sA)}`,
        `Multiply each component of B by b = ${n(v.t)}: bB = ${comp(B.map(x => `${n(v.t)}·${p(x)}`))} = ${vec(tB)}`,
        `Add matching components: aA + bB = ${comp(sA.map((x, i) => `${n(x)} + ${p(tB[i])}`))} = ${vec(R)}`,
        `Length: |aA + bB| = √(${R.map(x => p(x) + '²').join(' + ')}) = ${n(m)}`,
        m ? `Direction (unit vector): (aA + bB) / ${n(m)} = ${vec(R.map(x => x / m))}` : 'The sum is the zero vector, so it has no direction.',
        `Scaling check: |aA| = |a| |A| = ${n(Math.abs(v.s))} × ${n(Math.hypot(...A))} = ${n(Math.hypot(...sA))}. A scalar changes the length, not the line.`],
        results: [['aA', vec(sA)], ['bB', vec(tB)], ['aA + bB', vec(R)], ['|aA + bB|', n(m)]] };
    } };

  S.distrib = { title: 'Problem 1.1: are the dot and cross products distributive?', unit: 'Unit 1 · Dot and cross product', intro: 'Griffiths asks you to prove A · (B + C) = A · B + A · C and A × (B + C) = A × B + A × C. Check both with any three vectors.',
    inputs: [...V3('a', 'A', [1, 2, 3]), ...V3('b', 'B', [2, 0, -1]), ...V3('c', 'C', [-1, 3, 1])],
    solve(v) {
      const A = get(v, 'a'), B = get(v, 'b'), C = get(v, 'c'), BC = B.map((x, i) => x + C[i]);
      const l1 = dt(A, BC), r1 = dt(A, B) + dt(A, C), l2 = cx(A, BC), r2 = cx(A, B).map((x, i) => x + cx(A, C)[i]);
      return { steps: [
        `B + C = ${vec(BC)}`,
        `${dotSteps(A, BC, 'A', '(B + C)')} = ${n(l1)}`,
        `A · B = ${n(dt(A, B))} and A · C = ${n(dt(A, C))}, so A · B + A · C = ${n(r1)}`,
        `Both sides are ${n(l1)}: the dot product is distributive. ✓`,
        crossLine(A, BC, 'A', '(B + C)'),
        `A × B = ${vec(cx(A, B))}, A × C = ${vec(cx(A, C))}, so A × B + A × C = ${vec(r2)}`,
        same(l2, r2) ? 'Both sides agree: the cross product is distributive too. ✓' : 'The two sides differ (check the inputs).',
        'Griffiths wants a proof from the diagrams; this check shows it works for any numbers you choose.'],
        results: [['A · (B + C)', n(l1)], ['A · B + A · C', n(r1)], ['A × (B + C)', vec(l2)], ['A × B + A × C', vec(r2)]] };
    } };

  S.assoc = { title: 'Problem 1.2: is the cross product associative?', unit: 'Unit 1 · Cross product', intro: 'Compare (A × B) × C with A × (B × C). The default vectors are the simplest counterexample; try your own.',
    inputs: [...V3('a', 'A', [1, 0, 0]), ...V3('b', 'B', [1, 0, 0]), ...V3('c', 'C', [0, 1, 0])],
    solve(v) {
      const A = get(v, 'a'), B = get(v, 'b'), C = get(v, 'c'), AB = cx(A, B), BC = cx(B, C), L = cx(AB, C), R = cx(A, BC), eq = same(L, R);
      return { steps: [
        crossLine(A, B, 'A', 'B'), `(A × B) × C = ${pv(AB)} × ${pv(C)} = ${vec(L)}`,
        crossLine(B, C, 'B', 'C'), `A × (B × C) = ${pv(A)} × ${pv(BC)} = ${vec(R)}`,
        eq ? 'For these vectors the two happen to be equal. That does not prove associativity: try A = x̂, B = x̂, C = ŷ.' : `The results differ: ${pv(L)} ≠ ${pv(R)}. One counterexample is enough, so the cross product is NOT associative.`,
        `Why: by the BAC-CAB rule, A × (B × C) − (A × B) × C = A(B · C) − C(A · B) = B × (A × C). Here B × (A × C) = ${vec(cx(B, cx(A, C)))}, so the two are equal only when this is zero.`],
        results: [['(A × B) × C', vec(L)], ['A × (B × C)', vec(R)], ['Associative here?', eq ? 'Equal for these vectors' : 'No: counterexample']] };
    } };

  S.cubediag = { title: 'Problem 1.3: angle between the body diagonals', unit: 'Unit 1 · Dot product', intro: 'Griffiths uses a cube. Set the three edge lengths equal for a cube, or make them different for any rectangular box.',
    inputs: [['a', 'Edge along x', 1], ['b', 'Edge along y', 1], ['c', 'Edge along z', 1]],
    solve(v) {
      const D1 = [v.a, v.b, v.c], D2 = [-v.a, v.b, v.c], m1 = Math.hypot(...D1), m2 = Math.hypot(...D2), d = dt(D1, D2), th = todeg(Math.acos(d / (m1 * m2)));
      return { steps: [
        `Put one corner at the origin. One body diagonal runs from (0, 0, 0) to (${n(v.a)}, ${n(v.b)}, ${n(v.c)}): D₁ = ${vec(D1)}`,
        `Another runs from (${n(v.a)}, 0, 0) to (0, ${n(v.b)}, ${n(v.c)}): D₂ = ${vec(D2)}`,
        `${dotSteps(D1, D2, 'D₁', 'D₂')} = ${n(d)}`,
        `|D₁| = |D₂| = √(${n(v.a)}² + ${n(v.b)}² + ${n(v.c)}²) = ${n(m1)}`,
        `cos θ = D₁ · D₂ / (|D₁||D₂|) = ${n(d)} / ${n(m1 * m2)} = ${n(d / (m1 * m2))}`,
        `θ = ${n(th)}° (the diagonals also make the supplementary angle ${n(180 - th)}°).`,
        v.a === v.b && v.b === v.c ? 'For a cube cos θ = 1/3, so θ = cos⁻¹(1/3) ≈ 70.53°.' : 'For a box that is not a cube, other pairs of diagonals give different angles.'],
        results: [['D₁ · D₂', n(d)], ['cos θ', n(d / (m1 * m2))], ['Angle θ', `${n(th)}°`]] };
    } };

  S.planenormal = { title: 'Problem 1.4: unit vector normal to a plane', unit: 'Unit 1 · Cross product', intro: 'The plane of Griffiths Fig. 1.11 cuts the axes at x = 1, y = 2, z = 3. Change the intercepts for any plane.',
    inputs: [['a', 'x-intercept', 1], ['b', 'y-intercept', 2], ['c', 'z-intercept', 3]],
    solve(v) {
      const P1 = [v.a, 0, 0], P2 = [0, v.b, 0], P3 = [0, 0, v.c], U = P2.map((x, i) => x - P1[i]), W = P3.map((x, i) => x - P1[i]), N = cx(U, W), m = Math.hypot(...N);
      if (!m) throw new Error('The intercepts must all be non-zero.');
      return { steps: [
        `Three points on the plane: P₁ = (${n(v.a)}, 0, 0), P₂ = (0, ${n(v.b)}, 0), P₃ = (0, 0, ${n(v.c)}).`,
        `Two vectors lying in the plane: U = P₂ − P₁ = ${vec(U)} and W = P₃ − P₁ = ${vec(W)}`,
        `The cross product is perpendicular to both, so it is normal to the plane: ${crossLine(U, W, 'U', 'W')}`,
        `|U × W| = √(${N.map(x => p(x) + '²').join(' + ')}) = ${n(m)}`,
        `n̂ = (U × W) / |U × W| = ${vec(N.map(x => x / m))}`,
        `Check: n̂ · U = ${n(dt(N, U) / m)} and n̂ · W = ${n(dt(N, W) / m)}.`],
        results: [['U × W', vec(N)], ['|U × W|', n(m)], ['n̂', vec(N.map(x => x / m))]] };
    } };

  S.triple = { title: 'Problems 1.5 and 1.6: triple products', unit: 'Unit 1 · Triple products', intro: 'Check the BAC-CAB rule (Problem 1.5) and the identity A × (B × C) + B × (C × A) + C × (A × B) = 0 (Problem 1.6), and find the box volume A · (B × C).',
    inputs: [...V3('a', 'A', [1, 2, 0]), ...V3('b', 'B', [0, 1, 3]), ...V3('c', 'C', [2, 0, 1])],
    solve(v) {
      const A = get(v, 'a'), B = get(v, 'b'), C = get(v, 'c'), BC = cx(B, C), vol = dt(A, BC);
      const L = cx(A, BC), R = B.map((x, i) => x * dt(A, C) - C[i] * dt(A, B));
      const J = [cx(A, cx(B, C)), cx(B, cx(C, A)), cx(C, cx(A, B))], Js = [0, 1, 2].map(i => J[0][i] + J[1][i] + J[2][i]);
      return { steps: [
        crossLine(B, C, 'B', 'C'),
        `Scalar triple product: A · (B × C) = ${prods(A, BC)} = ${n(vol)}, so the box on A, B, C has volume ${n(Math.abs(vol))}${Math.abs(vol) < 1e-12 ? ' (the vectors are coplanar)' : ''}.`,
        `Problem 1.5, left side: A × (B × C) = ${pv(A)} × ${pv(BC)} = ${vec(L)}`,
        `Right side: A · C = ${n(dt(A, C))}, A · B = ${n(dt(A, B))}, so B(A · C) − C(A · B) = ${vec(R)}`,
        same(L, R) ? 'Both sides agree: BAC-CAB holds. ✓' : 'The sides differ (check the inputs).',
        `Problem 1.6: A × (B × C) = ${vec(J[0])}, B × (C × A) = ${vec(J[1])}, C × (A × B) = ${vec(J[2])}`,
        `Sum = ${vec(Js)}. ✓ (BAC-CAB on each term makes every piece cancel.)`],
        results: [['A · (B × C)', n(vol)], ['A × (B × C)', vec(L)], ['B(A·C) − C(A·B)', vec(R)], ['Problem 1.6 sum', vec(Js)]] };
    } };

  S.separation = { title: 'Problem 1.7: separation vector', unit: 'Unit 1 · Position and separation vectors', intro: 'Griffiths: source point (2, 8, 7), field point (4, 6, 8). Change either point, then press Solve.',
    inputs: [['sx', 'Source x′', 2], ['sy', 'Source y′', 8], ['sz', 'Source z′', 7], ['fx', 'Field x', 4], ['fy', 'Field y', 6], ['fz', 'Field z', 8]],
    solve(v) {
      const S0 = get(v, 's'), F = get(v, 'f'), R = F.map((x, i) => x - S0[i]), m = Math.hypot(...R);
      return { steps: [
        `Separation vector (script r) = r − r′, from the source to the field point.`,
        `= (${n(F[0])} − ${p(S0[0])}) x̂ + (${n(F[1])} − ${p(S0[1])}) ŷ + (${n(F[2])} − ${p(S0[2])}) ẑ = ${vec(R)}`,
        `Magnitude = √(${R.map(x => p(x) + '²').join(' + ')}) = ${n(m)}`,
        m ? `Unit vector = ${pv(R)} / ${n(m)} = ${vec(R.map(x => x / m))}` : 'The points coincide, so there is no direction.'],
        results: [['Separation vector', vec(R)], ['Magnitude', n(m)], ['Unit vector', m ? vec(R.map(x => x / m)) : '—']] };
    } };

  S.gradient = { title: 'Gradient and Laplacian of T(x, y, z)', unit: 'Unit 2', intro: 'Type a polynomial, for example x^2y + 3z or x^2 + y^2 + z^2.',
    inputs: [['T', 'T(x, y, z) =', 'x^2y + 3yz^2', 'text'], ['x', 'At x =', 1], ['y', 'y =', 2], ['z', 'z =', -1]],
    solve(v) {
      const T = parsePoly(v.T), gx = d(T, 'x'), gy = d(T, 'y'), gz = d(T, 'z');
      const G = [gx, gy, gz].map(P => evalP(P, v.x, v.y, v.z)), lap = add(d(gx, 'x'), d(gy, 'y'), d(gz, 'z')), m = Math.hypot(...G);
      return { steps: [
        `∂T/∂x = ${show(gx)},   ∂T/∂y = ${show(gy)},   ∂T/∂z = ${show(gz)}`,
        `∇T = (${show(gx)}) x̂ + (${show(gy)}) ŷ + (${show(gz)}) ẑ`,
        `At (${n(v.x)}, ${n(v.y)}, ${n(v.z)}): ∇T = ${vec(G)}`,
        `|∇T| = ${n(m)}: the steepest rate of increase of T. It happens along ∇T/|∇T| = ${m ? vec(G.map(g => g / m)) : '—'}`,
        `∇²T = ∂²T/∂x² + ∂²T/∂y² + ∂²T/∂z² = ${show(lap)}`],
        results: [['∇T at the point', vec(G)], ['|∇T|', n(m)], ['∇²T', `${show(lap)} = ${n(evalP(lap, v.x, v.y, v.z))} at the point`], ['T at the point', n(evalP(T, v.x, v.y, v.z))]] };
    } };

  S.divcurl = { title: 'Divergence and curl of F', unit: 'Unit 2', intro: 'Type each component as a polynomial in x, y, z.',
    inputs: [['Fx', 'Fₓ =', 'xy', 'text'], ['Fy', 'F_y =', '2yz', 'text'], ['Fz', 'F_z =', '3xz', 'text'], ['x', 'At x =', 2], ['y', 'y =', 1], ['z', 'z =', 0]],
    solve(v) {
      const F = [parsePoly(v.Fx), parsePoly(v.Fy), parsePoly(v.Fz)];
      const div = add(d(F[0], 'x'), d(F[1], 'y'), d(F[2], 'z'));
      const cu = [add(d(F[2], 'y'), neg(d(F[1], 'z'))), add(d(F[0], 'z'), neg(d(F[2], 'x'))), add(d(F[1], 'x'), neg(d(F[0], 'y')))];
      const at = P => evalP(P, v.x, v.y, v.z), divcurl = add(d(cu[0], 'x'), d(cu[1], 'y'), d(cu[2], 'z'));
      return { steps: [
        `∇ · F = ∂Fₓ/∂x + ∂F_y/∂y + ∂F_z/∂z = (${show(d(F[0], 'x'))}) + (${show(d(F[1], 'y'))}) + (${show(d(F[2], 'z'))}) = ${show(div)}`,
        `(∇ × F)ₓ = ∂F_z/∂y − ∂F_y/∂z = (${show(d(F[2], 'y'))}) − (${show(d(F[1], 'z'))}) = ${show(cu[0])}`,
        `(∇ × F)_y = ∂Fₓ/∂z − ∂F_z/∂x = (${show(d(F[0], 'z'))}) − (${show(d(F[2], 'x'))}) = ${show(cu[1])}`,
        `(∇ × F)_z = ∂F_y/∂x − ∂Fₓ/∂y = (${show(d(F[1], 'x'))}) − (${show(d(F[0], 'y'))}) = ${show(cu[2])}`,
        `At (${n(v.x)}, ${n(v.y)}, ${n(v.z)}): ∇ · F = ${n(at(div))}, ∇ × F = ${vec(cu.map(at))}`,
        `Check: ∇ · (∇ × F) = ${show(divcurl)}, as it must be for any field.`],
        results: [['∇ · F', show(div)], ['∇ × F', cu.map((c, i) => `(${show(c)}) ${['x̂', 'ŷ', 'ẑ'][i]}`).join(' + ')], ['∇ · F at the point', n(at(div))], ['∇ × F at the point', vec(cu.map(at))],
          ['Verdict', !div.length && !cu.some(c => c.length) ? 'Divergenceless and curl-free' : !cu.some(c => c.length) ? 'Curl-free: F can be written as −∇V' : !div.length ? 'Divergenceless: F can be written as ∇ × A' : 'Has both divergence and curl']] };
    } };

  S.coords = { title: 'Coordinate converter', unit: 'Unit 4', intro: 'Angles in degrees. θ is measured from the z axis; φ from the x axis.',
    inputs: [['from', 'Convert from', 'cart', 'select', [['cart', 'Cartesian (x, y, z)'], ['sph', 'Spherical (r, θ, φ)'], ['cyl', 'Cylindrical (s, φ, z)']]],
      ['a', 'x, r or s', 1], ['b', 'y, θ or φ', 1], ['c', 'z, φ or z', 1.4142]],
    solve(v) {
      let x, y, z; const st = [];
      if (v.from === 'cart') { [x, y, z] = [v.a, v.b, v.c]; st.push(`Start from x = ${n(x)}, y = ${n(y)}, z = ${n(z)}`); }
      else if (v.from === 'sph') { const [r, t, p] = [v.a, deg(v.b), deg(v.c)]; x = r * Math.sin(t) * Math.cos(p); y = r * Math.sin(t) * Math.sin(p); z = r * Math.cos(t);
        st.push(`x = r sin θ cos φ = ${n(x)}`, `y = r sin θ sin φ = ${n(y)}`, `z = r cos θ = ${n(z)}`); }
      else { const [s, p, zz] = [v.a, deg(v.b), v.c]; x = s * Math.cos(p); y = s * Math.sin(p); z = zz; st.push(`x = s cos φ = ${n(x)}`, `y = s sin φ = ${n(y)}`, `z = z = ${n(z)}`); }
      const r = Math.hypot(x, y, z), s = Math.hypot(x, y), th = r ? todeg(Math.acos(z / r)) : 0, ph = (todeg(Math.atan2(y, x)) + 360) % 360;
      st.push(`r = √(x² + y² + z²) = ${n(r)}`, `θ = cos⁻¹(z/r) = ${n(th)}°`, `s = √(x² + y²) = ${n(s)}`, `φ = tan⁻¹(y/x), in the right quadrant = ${n(ph)}°`,
        `Volume element here: spherical dτ = r² sin θ dr dθ dφ = ${n(r * r * Math.sin(deg(th)))} dr dθ dφ; cylindrical dτ = s ds dφ dz = ${n(s)} ds dφ dz`);
      return { steps: st, results: [['Cartesian (x, y, z)', `(${n(x)}, ${n(y)}, ${n(z)})`], ['Spherical (r, θ, φ)', `(${n(r)}, ${n(th)}°, ${n(ph)}°)`], ['Cylindrical (s, φ, z)', `(${n(s)}, ${n(ph)}°, ${n(z)})`]] };
    } };

  /* ================= Module 2: electrostatics ================= */
  S.superpos = { title: 'Field, potential and energy of point charges', unit: 'Units 5, 7, 8', intro: 'Charges in μC, positions in metres. Leave a charge at 0 to ignore it.',
    inputs: [['q1', 'q₁ (μC)', 2], ['x1', 'x₁', 0], ['y1', 'y₁', 0], ['q2', 'q₂ (μC)', -3], ['x2', 'x₂', 0.3], ['y2', 'y₂', 0], ['q3', 'q₃ (μC)', 0], ['x3', 'x₃', 0], ['y3', 'y₃', 0.4], ['px', 'Point P: x', 0.15], ['py', 'P: y', 0.2]],
    solve(v) {
      const Q = [1, 2, 3].map(i => ({ i, q: v['q' + i] * 1e-6, x: v['x' + i], y: v['y' + i] })).filter(c => c.q);
      if (!Q.length) throw new Error('Give at least one charge a value.');
      let Ex = 0, Ey = 0, V = 0; const st = [];
      for (const c of Q) {
        const dx = v.px - c.x, dy = v.py - c.y, r = Math.hypot(dx, dy);
        if (r < 1e-9) throw new Error(`P sits on q${c.i}: the field there is infinite.`);
        const e = K * c.q / (r * r); Ex += e * dx / r; Ey += e * dy / r; V += K * c.q / r;
        st.push(`q${c.i}: separation vector 𝓇 = P − r${c.i} = ${vec([dx, dy, 0], 'm')}, 𝓇 = ${n(r)} m. E${c.i} = k|q|/𝓇² = ${n(Math.abs(e))} N/C along ${q2s(c.q)}𝓇̂ ⇒ ${vec([e * dx / r, e * dy / r, 0], 'N/C')};  V${c.i} = kq/𝓇 = ${n(K * c.q / r)} V`);
      }
      st.push(`Add the vectors: E = ${vec([Ex, Ey, 0], 'N/C')}. Add the numbers: V = ${n(V)} V.`);
      let W = 0; const pairs = [];
      for (let a = 0; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const r = Math.hypot(Q[a].x - Q[b].x, Q[a].y - Q[b].y); if (r < 1e-12) throw new Error('Two charges are at the same place.'); const w = K * Q[a].q * Q[b].q / r; W += w; pairs.push(`kq${Q[a].i}q${Q[b].i}/𝓇 = ${n(w)} J`); }
      if (pairs.length) st.push(`Energy to assemble the charges: W = Σ over pairs kqᵢqⱼ/𝓇ᵢⱼ = ${pairs.join(' + ')} = ${n(W)} J`);
      const ang = (todeg(Math.atan2(Ey, Ex)) + 360) % 360;
      return { steps: st, results: [['E at P', vec([Ex, Ey, 0], 'N/C')], ['|E|', `${n(Math.hypot(Ex, Ey))} N/C at ${n(ang)}° from +x`], ['V at P', `${n(V)} V`], ...(pairs.length ? [['Assembly energy W', `${n(W)} J`]] : [])] };
    } };
  const q2s = q => q > 0 ? '+' : '−';

  S.gausssym = { title: "Gauss's law for symmetric charges", unit: 'Unit 6', intro: 'Pick a shape. The solver picks the Gaussian surface and works out E at distance r.',
    inputs: [['g', 'Charge distribution', 'sphere', 'select', [['sphere', 'Uniformly charged solid sphere (Q, radius a)'], ['shell', 'Thin spherical shell (Q, radius a)'], ['line', 'Infinite line (λ)'], ['cyl', 'Long solid cylinder (ρ, radius a)'], ['plane', 'Infinite plane (σ)']]],
      ['Q', 'Q (μC), or λ (μC/m), ρ (μC/m³), σ (μC/m²)', 5], ['a', 'Radius a (m)', 0.1], ['r', 'Distance r or s from centre/axis/plane (m)', 0.05]],
    show: { a: v => v.g !== 'line' && v.g !== 'plane' },
    solve(v) {
      const q = v.Q * 1e-6, a = v.a, r = v.r, st = [];
      if (r < 0) throw new Error('Distance must be positive.');
      let E;
      if (v.g === 'sphere' || v.g === 'shell') {
        st.push('Symmetry: E points radially and depends only on r. Gaussian surface: a sphere of radius r, so ∮ E · da = E(4πr²).');
        let enc;
        if (r >= a) { enc = q; st.push(`r ≥ a: the whole charge is inside, Q_enc = ${n(q)} C.`); }
        else if (v.g === 'shell') { enc = 0; st.push('r < a: inside a thin shell no charge is enclosed, Q_enc = 0.'); }
        else { enc = q * (r / a) ** 3; st.push(`r < a: only the fraction (r/a)³ = ${n((r / a) ** 3)} is inside, Q_enc = ${n(enc)} C.`); }
        E = r ? enc / (4 * Math.PI * EPS0 * r * r) : 0;
        st.push(`E(4πr²) = Q_enc/ε₀ ⇒ E = Q_enc/(4πε₀r²) = ${n(E)} N/C`);
        if (v.g === 'sphere' && r < a) st.push(`Inside, this is E = Qr/(4πε₀a³): it grows linearly from zero at the centre.`);
      } else if (v.g === 'line' || v.g === 'cyl') {
        st.push('Symmetry: E points straight away from the axis. Gaussian surface: a coaxial cylinder of radius s and length L. Only the curved side has flux: E(2πsL).');
        let encL;
        if (v.g === 'line' || r >= a) { encL = v.g === 'line' ? q : q * Math.PI * a * a; st.push(`Charge per unit length enclosed: ${v.g === 'line' ? 'λ' : 'ρπa²'} = ${n(encL)} C/m`); }
        else { encL = q * Math.PI * r * r; st.push(`s < a: enclosed charge per length is ρπs² = ${n(encL)} C/m`); }
        if (!r) throw new Error('Pick s > 0 for a line charge.');
        E = encL / (2 * Math.PI * EPS0 * r); st.push(`E(2πsL) = (charge per length)L/ε₀ ⇒ E = ${n(encL)}/(2πε₀ × ${n(r)}) = ${n(E)} N/C`);
      } else {
        st.push('Symmetry: E is perpendicular to the plane, equal in size on both sides. Gaussian surface: a "pillbox" of face area A through the plane. Flux = 2EA, enclosed charge σA.');
        E = q / (2 * EPS0); st.push(`2EA = σA/ε₀ ⇒ E = σ/2ε₀ = ${n(E)} N/C, the same at every distance.`);
      }
      return { steps: st, results: [['|E|', `${n(Math.abs(E))} N/C`], ['Direction', E === 0 ? 'No field' : E > 0 ? 'Away from the charge' : 'Towards the charge']] };
    } };

  S.capacitor = { title: 'Capacitor solver', unit: 'Unit 9', intro: 'Pick a geometry. Vacuum between the plates.',
    inputs: [['t', 'Type', 'plate', 'select', [['plate', 'Parallel plates (area A, gap d)'], ['sph', 'Concentric spheres (radii a < b)'], ['cyl', 'Coaxial cylinders (radii a < b, length L)']]],
      ['A', 'Plate area A (cm²)', 100], ['d', 'Gap d (mm)', 1], ['a', 'Inner radius a (cm)', 1], ['b', 'Outer radius b (cm)', 2], ['L', 'Length L (cm)', 50], ['V', 'Potential difference V (volts)', 12]],
    show: { A: v => v.t === 'plate', d: v => v.t === 'plate', a: v => v.t !== 'plate', b: v => v.t !== 'plate', L: v => v.t === 'cyl' },
    solve(v) {
      let C; const st = [];
      if (v.t === 'plate') {
        const A = v.A * 1e-4, dd = v.d * 1e-3; C = EPS0 * A / dd;
        st.push('Put +Q and −Q on the plates. Between them E = σ/ε₀ = Q/(ε₀A), uniform.', `V = Ed = Qd/(ε₀A) ⇒ C = Q/V = ε₀A/d = (8.854 × 10⁻¹²)(${n(A)})/(${n(dd)}) = ${n(C)} F`,
          `Field between the plates: E = V/d = ${n(v.V / dd)} V/m`);
      } else {
        const a = v.a / 100, b = v.b / 100; if (!(b > a && a > 0)) throw new Error('Need 0 < a < b.');
        if (v.t === 'sph') { C = 4 * Math.PI * EPS0 * a * b / (b - a); st.push('Between the spheres E = Q/(4πε₀r²).', `V = ∫ₐᵇ E dr = (Q/4πε₀)(1/a − 1/b) ⇒ C = 4πε₀ab/(b − a) = ${n(C)} F`); }
        else { const L = v.L / 100; C = 2 * Math.PI * EPS0 * L / Math.log(b / a); st.push('Between the cylinders E = λ/(2πε₀s), with λ = Q/L.', `V = ∫ₐᵇ E ds = (λ/2πε₀) ln(b/a) ⇒ C = 2πε₀L/ln(b/a) = ${n(C)} F`); }
      }
      const Q = C * v.V, U = 0.5 * C * v.V ** 2;
      st.push(`Charge: Q = CV = ${n(C)} × ${n(v.V)} = ${n(Q)} C`, `Stored energy: W = ½CV² = ${n(U)} J`);
      return { steps: st, results: [['Capacitance C', `${n(C)} F`], ['Charge Q', `${n(Q)} C`], ['Energy W', `${n(U)} J`]] };
    } };

  /* ================= Module 3: magnetostatics ================= */
  S.lorentzsolve = { title: 'Charged particle in a magnetic field', unit: 'Unit 10', intro: 'Choose a particle, its speed and the field.',
    inputs: [['p', 'Particle', 'e', 'select', [['e', 'Electron'], ['p', 'Proton'], ['a', 'Alpha particle'], ['c', 'Custom']]], ['q', 'Charge (C), custom only', 1.6e-19], ['m', 'Mass (kg), custom only', 1.67e-27],
      ['v', 'Speed v (m/s)', 2e6], ['B', 'Field B (T)', 0.01], ['th', 'Angle between v and B (degrees)', 90]],
    show: { q: v => v.p === 'c', m: v => v.p === 'c' },
    solve(v) {
      const P = { e: [-QE, ME, 'electron'], p: [QE, MP, 'proton'], a: [2 * QE, 6.6446573e-27, 'alpha particle'], c: [v.q, v.m, 'particle'] }[v.p];
      const [q, m] = P, aq = Math.abs(q), th = deg(v.th), vp = v.v * Math.sin(th), vl = v.v * Math.cos(th);
      if (!(m > 0)) throw new Error('Mass must be positive.');
      const F = aq * v.v * v.B * Math.abs(Math.sin(th)), r = m * Math.abs(vp) / (aq * v.B), T = 2 * Math.PI * m / (aq * v.B);
      const st = [`F = |q|vB sin θ = (${n(aq)})(${n(v.v)})(${n(v.B)})(${n(Math.sin(th))}) = ${n(F)} N, perpendicular to both v and B, so it does no work: the speed never changes.`,
        `Split v: perpendicular to B, v⊥ = v sin θ = ${n(vp)} m/s; along B, v∥ = v cos θ = ${n(vl)} m/s.`,
        `Circular part: |q|v⊥B = mv⊥²/r ⇒ r = mv⊥/(|q|B) = ${n(r)} m`,
        `Period T = 2πr/v⊥ = 2πm/(|q|B) = ${n(T)} s, independent of the speed (this is why a cyclotron works). Cyclotron frequency f = 1/T = ${n(1 / T)} Hz`];
      if (Math.abs(vl) > 1e-9 * v.v && Math.abs(vp) > 1e-9 * v.v) st.push(`v∥ carries it along B while it circles: a helix with pitch v∥T = ${n(vl * T)} m`);
      return { steps: st, results: [['Force', `${n(F)} N`], ['Radius', `${n(r)} m`], ['Period', `${n(T)} s`], ['Frequency', `${n(1 / T)} Hz`], ['Path', Math.abs(vp) < 1e-9 * v.v ? 'Straight line along B' : Math.abs(vl) < 1e-9 * v.v ? 'Circle' : 'Helix']] };
    } };

  S.bsource = { title: 'Magnetic field of a current', unit: 'Units 11, 12', intro: 'Biot–Savart and Ampère results, with the working.',
    inputs: [['g', 'Current shape', 'wire', 'select', [['wire', 'Long straight wire (I, s)'], ['seg', 'Straight segment (I, s, angles θ₁, θ₂)'], ['loop', 'Circular loop, on its axis (I, R, z)'], ['sol', 'Long solenoid (n turns per metre, I)'], ['tor', 'Toroid (N turns, I, s)'], ['pair', 'Force between two parallel wires (I₁, I₂, d)']]],
      ['I', 'Current I or I₁ (A)', 5], ['I2', 'Second current I₂ (A)', 5], ['s', 'Distance s or d (cm)', 2], ['t1', 'θ₁ (degrees)', -30], ['t2', 'θ₂ (degrees)', 45], ['R', 'Loop radius R (cm)', 5], ['z', 'Distance along the axis z (cm)', 0], ['nn', 'Turns per metre n, or total turns N', 1000]],
    show: { I2: v => v.g === 'pair', s: v => ['wire', 'seg', 'tor', 'pair'].includes(v.g), t1: v => v.g === 'seg', t2: v => v.g === 'seg', R: v => v.g === 'loop', z: v => v.g === 'loop', nn: v => v.g === 'sol' || v.g === 'tor' },
    solve(v) {
      const I = v.I, s = v.s / 100, st = []; let B, res;
      if (v.g === 'wire') { B = MU0 * I / (2 * Math.PI * s); st.push('Ampère: take a circle of radius s around the wire. By symmetry B is constant on it and points along it: ∮ B · dl = B(2πs) = μ₀I.', `B = μ₀I/(2πs) = (4π × 10⁻⁷)(${n(I)})/(2π × ${n(s)}) = ${n(B)} T`, 'Direction: curl your right-hand fingers with the thumb along I.'); }
      else if (v.g === 'seg') { const a = deg(v.t1), b = deg(v.t2); B = MU0 * I / (4 * Math.PI * s) * (Math.sin(b) - Math.sin(a)); st.push('Biot–Savart for a straight piece, with θ measured from the perpendicular dropped from the point to the wire:', 'B = (μ₀I/4πs)(sin θ₂ − sin θ₁)', `= (10⁻⁷ × ${n(I)}/${n(s)})(${n(Math.sin(b))} − ${n(Math.sin(a))}) = ${n(B)} T`, 'Check: θ₁ → −90°, θ₂ → +90° gives the infinite wire, μ₀I/2πs.'); }
      else if (v.g === 'loop') { const R = v.R / 100, z = v.z / 100; B = MU0 * I * R * R / (2 * (R * R + z * z) ** 1.5); st.push('Biot–Savart: every element dl is at distance √(R² + z²). Sideways parts cancel round the loop; the parts along the axis add.', 'B = μ₀IR² / [2(R² + z²)^(3/2)]', `= (4π × 10⁻⁷)(${n(I)})(${n(R)})² / [2(${n(R * R + z * z)})^(3/2)] = ${n(B)} T`, `At the centre (z = 0) this is μ₀I/2R = ${n(MU0 * I / (2 * R))} T`); }
      else if (v.g === 'sol') { B = MU0 * v.nn * I; st.push('Ampère: a rectangular loop with one side inside (length L) and one far outside. Only the inside side contributes: BL = μ₀(nL)I.', `B = μ₀nI = (4π × 10⁻⁷)(${n(v.nn)})(${n(I)}) = ${n(B)} T, uniform inside and zero outside.`); }
      else if (v.g === 'tor') { B = MU0 * v.nn * I / (2 * Math.PI * s); st.push('Ampère: a circle of radius s inside the toroid encloses N turns, each carrying I: B(2πs) = μ₀NI.', `B = μ₀NI/(2πs) = ${n(B)} T inside; zero outside.`); }
      else { const F = MU0 * I * v.I2 / (2 * Math.PI * s); B = MU0 * I / (2 * Math.PI * s); st.push(`Wire 1 makes B₁ = μ₀I₁/(2πd) = ${n(B)} T at wire 2.`, `Force on a length of wire 2: F/L = I₂B₁ = μ₀I₁I₂/(2πd) = ${n(F)} N/m`, 'Currents in the same direction attract; opposite directions repel.'); res = [['Force per metre', `${n(F)} N/m`], ['B₁ at wire 2', `${n(B)} T`]]; }
      return { steps: st, results: res || [['B', `${n(Math.abs(B))} T`], ['In gauss', `${n(Math.abs(B) * 1e4)} G`], ['Compared with Earth’s field (≈ 5 × 10⁻⁵ T)', `${n(Math.abs(B) / 5e-5)} times`]] };
    } };

  S.vecpot = { title: 'Vector potential of a long solenoid', unit: 'Unit 13', intro: 'A for an ideal solenoid of radius R with n turns per metre carrying current I.',
    inputs: [['nn', 'Turns per metre n', 1000], ['I', 'Current I (A)', 2], ['R', 'Radius R (cm)', 2], ['s', 'Distance from axis s (cm)', 3]],
    solve(v) {
      const R = v.R / 100, s = v.s / 100, B = MU0 * v.nn * v.I, flux = B * Math.PI * R * R;
      const A = s <= R ? B * s / 2 : B * R * R / (2 * s);
      return { steps: [`Inside, B = μ₀nI = ${n(B)} T along the axis; outside B = 0.`,
        'A circles the axis (like the current). Use ∮ A · dl = Φ, the magnetic flux through the loop, on a circle of radius s.',
        s <= R ? `s ≤ R: A(2πs) = B(πs²) ⇒ A = Bs/2 = μ₀nIs/2 = ${n(A)} T m` : `s > R: A(2πs) = B(πR²) = ${n(flux)} Wb ⇒ A = μ₀nIR²/(2s) = ${n(A)} T m`,
        s > R ? 'B is zero out here, but A is not: the vector potential still "knows" about the flux inside.' : 'Check: the curl of A = (Bs/2) φ̂ is B ẑ.'],
        results: [['A at s', `${n(A)} T m`], ['Direction', 'φ̂, circling the axis'], ['Flux inside', `${n(flux)} Wb`]] };
    } };

  window.SOLVERS = S;
  window.mountSolver = function (el, id) {
    const sv = S[id]; if (!sv) { el.textContent = 'Unknown solver'; return; }
    const ins = sv.inputs.map(([k, label, val, type, opts]) => ({ k, label, val, type: type || 'num', opts }));
    el.innerHTML = `<div class="solver-head"><span class="unit">Problem solver · ${esc(sv.unit)}</span><h3>${esc(sv.title)}</h3><p class="meta">${esc(sv.intro)}</p></div>
      <form class="solver-in">${ins.map(i => `<label data-f="${i.k}" class="${i.type === 'text' || i.type === 'select' ? 'wide' : ''}">${esc(i.label)}${i.type === 'select'
        ? `<select name="${i.k}">${i.opts.map(([v, l]) => `<option value="${v}" ${v === i.val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`
        : `<input name="${i.k}" value="${esc(i.val)}" ${i.type === 'num' ? 'inputmode="decimal"' : 'spellcheck="false" autocomplete="off"'}>`}</label>`).join('')}
        <button class="btn">Solve</button></form>
      <div class="solver-out" aria-live="polite"></div>`;
    const form = el.querySelector('form'), out = el.querySelector('.solver-out');
    const read = () => { const v = {}; ins.forEach(i => { const raw = form[i.k].value; v[i.k] = i.type === 'num' ? num(raw) : raw; }); return v; };
    const vis = () => { const v = read(); Object.entries(sv.show || {}).forEach(([k, f]) => { el.querySelector(`[data-f="${k}"]`).hidden = !f(v); }); };
    const hint = () => { out.innerHTML = '<p class="solver-hint">Enter the values, then press <b>Solve</b> to see the answer and the working.</p>'; };
    const run = () => {
      const v = read(); vis();
      const bad = ins.find(i => i.type === 'num' && !(sv.show && sv.show[i.k] && !sv.show[i.k](v)) && !isFinite(v[i.k]));
      if (bad) { out.innerHTML = `<div class="solver-err">Check “${esc(bad.label)}”: type a number such as 2.5 or 3e-6.</div>`; return; }
      try {
        const r = sv.solve(v);
        out.innerHTML = `<div class="solver-res">${r.results.map(([l, x]) => `<div><span>${esc(l)}</span><b>${esc(x)}</b></div>`).join('')}</div>
          <details class="solver-steps" open><summary>Working, step by step</summary><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>`;
      } catch (e) { out.innerHTML = `<div class="solver-err">${esc(e.message)}</div>`; }
    };
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    form.addEventListener('input', () => { vis(); hint(); });
    form.addEventListener('change', vis);
    vis(); hint();
  };
}
