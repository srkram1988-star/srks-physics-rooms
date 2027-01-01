// Interactive step-by-step problem solvers. Each solver: inputs -> worked steps + results.
// Use in a chapter as {kind:'solver', id:'<id>'}; mountSolver(el, id).
{
  const K = 8.9875517923e9, EPS0 = 8.8541878128e-12, MU0 = 4e-7 * Math.PI, QE = 1.602176634e-19, ME = 9.1093837015e-31, MP = 1.67262192e-27;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Plain-text formulas: a_b, a_{bc}, x^{…} and x^(…) become real subscripts and superscripts. Input must already be escaped.
  // ẋ, θ̈ and the like: the site font has no such letters, so the dots are drawn by CSS
  const dots = h => h.replace(/ẋ/g, 'x\u0307').replace(/ẍ/g, 'x\u0308').replace(/ẏ/g, 'y\u0307').replace(/ṙ/g, 'r\u0307').replace(/ÿ/g, 'y\u0308').replace(/([a-zθξζφ])([\u0307\u0308])/g, (m, a, d) => `<span class="${d === '\u0307' ? 'dt1' : 'dt2'}${'θξζφ'.includes(a) ? '' : ' dtl'}" aria-label="${a} ${d === '\u0307' ? 'dot' : 'double dot'}">${a}</span>`);
  const subsup = h => dots(h.replace(/<[^>]*>|[^<]+/g, t => t[0] === '<' ? t : t
    .replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/\^\(((?:[^()]|\([^()]*\))+)\)/g, '<sup>$1</sup>').replace(/\^([½∞]|\p{L}(?![\p{L}\d]))/gu, '<sup>$1</sup>')
    .replace(/([\p{L}*²∮∫Σ)⊥∥])_(?:\{([^{}]+)\}|(eff_min|eff|Th(?![a-z])|[0-3]D(?![a-z])|[A-Z]?[a-z]{2,}(?![A-Za-z_])|[A-Za-z0-9α-ω]))/gu, (m, a, b, c) => `${a}<sub>${(b || c).replace('_', ' ')}</sub>`)));
  const rich = s => esc(s).split(/(```[\s\S]*?```|`[^`\n]+`)/).map((p, i) => !(i % 2) ? subsup(p) : p.startsWith('```') ? `<code class="cblk">${p.slice(3, -3).replace(/^\n|\n$/g, '')}</code>` : `<code>${p.slice(1, -1)}</code>`).join('');   // `code` and ```blocks``` as in app.js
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


  /* ================= Module 1: one or two solvers for every topic (Griffiths 1.1 – 1.4) ================= */
  const pmul = (P, Q) => tidy(P.flatMap(a => Q.map(b => ({ c: a.c * b.c, p: { x: a.p.x + b.p.x, y: a.p.y + b.p.y, z: a.p.z + b.p.z } }))));
  const intRect = (P, fixed, ranges) => P.reduce((s, t) => s + t.c * ['x', 'y', 'z'].reduce((m, v) => {
    const k = t.p[v]; if (ranges[v]) { const [lo, hi] = ranges[v]; return m * (hi ** (k + 1) - lo ** (k + 1)) / (k + 1); }
    return m * (fixed[v] || 0) ** k; }, 1), 0);
  const field = v => [parsePoly(v.Fx), parsePoly(v.Fy), parsePoly(v.Fz)];
  const at3 = (F, q) => F.map(P => evalP(P, ...q));
  const gradP = T => [d(T, 'x'), d(T, 'y'), d(T, 'z')];
  const divP = F => add(d(F[0], 'x'), d(F[1], 'y'), d(F[2], 'z'));
  const curlP = F => [add(d(F[2], 'y'), neg(d(F[1], 'z'))), add(d(F[0], 'z'), neg(d(F[2], 'x'))), add(d(F[1], 'x'), neg(d(F[0], 'y')))];
  const showV = F => F.map((c, i) => `(${show(c)}) ${['x̂', 'ŷ', 'ẑ'][i]}`).join(' + ');
  const lineSeg = (F, A, B, N = 400) => { const D = B.map((b, i) => b - A[i]); let s = 0; for (let i = 0; i <= N; i++) { const t = i / N, w = i === 0 || i === N ? 1 : i % 2 ? 4 : 2, q = A.map((a, k) => a + D[k] * t); s += w * dt(at3(F, q), D); } return s / (3 * N); };
  const stair = (F, A, B) => { const P1 = [B[0], A[1], A[2]], P2 = [B[0], B[1], A[2]]; return [lineSeg(F, A, P1), lineSeg(F, P1, P2), lineSeg(F, P2, B)]; };
  const tP = s => parsePoly(String(s).replace(/t/g, 'x'));
  const showT = P => show(P).replace(/x/g, 't');
  const integ1 = P => tidy(P.map(t => ({ c: t.c / (t.p.x + 1), p: { ...t.p, x: t.p.x + 1 } })));
  const pt = q => `(${q.map(x => n(x)).join(', ')})`;
  const P3 = (k, name, def) => [[k + 'x', name + ' x', def[0]], [k + 'y', name + ' y', def[1]], [k + 'z', name + ' z', def[2]]];
  const FIN = (def) => [['Fx', 'Fₓ =', def[0], 'text'], ['Fy', 'F_y =', def[1], 'text'], ['Fz', 'F_z =', def[2], 'text']];

  // Topic 1: vectors
  S.vcomp = { title: 'A force from its size and direction', unit: 'Unit 1 · Vectors', intro: 'A force of given magnitude points at polar angle θ (from the z axis) and azimuth φ (from the x axis). Find its components, direction cosines and unit vector.',
    inputs: [['F', 'Magnitude |F| (N)', 10], ['th', 'θ (°)', 60], ['ph', 'φ (°)', 30]],
    solve(v) {
      const t = deg(v.th), f = deg(v.ph), F = [v.F * Math.sin(t) * Math.cos(f), v.F * Math.sin(t) * Math.sin(f), v.F * Math.cos(t)], m = Math.hypot(...F);
      return { steps: [
        `Fₓ = |F| sin θ cos φ = ${n(v.F)} × sin ${n(v.th)}° × cos ${n(v.ph)}° = ${n(F[0])} N`,
        `F_y = |F| sin θ sin φ = ${n(F[1])} N,   F_z = |F| cos θ = ${n(F[2])} N`,
        `So F = ${vec(F, 'N')}`,
        `Check: √(Fₓ² + F_y² + F_z²) = ${n(m)} N, the magnitude we started with.`,
        `Direction cosines: cos α = Fₓ/|F| = ${n(F[0] / m)}, cos β = ${n(F[1] / m)}, cos γ = ${n(F[2] / m)}; their squares add to ${n((F[0] ** 2 + F[1] ** 2 + F[2] ** 2) / m / m)}.`],
        results: [['F (components)', vec(F, 'N')], ['Unit vector F̂', vec(F.map(x => x / m))], ['Angles with x, y, z', F.map(x => n(todeg(Math.acos(x / m))) + '°').join(', ')]] };
    } };
  // Topic 2: addition
  S.resultant = { title: 'Resultant of three forces on a particle', unit: 'Unit 1 · Vector addition', intro: 'Three forces act on one particle. Add them head to tail (component by component) to get the resultant, and find the force that would hold the particle in equilibrium.',
    inputs: [...V3('a', 'F₁', [3, 0, 0]), ...V3('b', 'F₂', [0, 4, 0]), ...V3('c', 'F₃', [-1, -1, 2])],
    solve(v) {
      const A = get(v, 'a'), B = get(v, 'b'), C = get(v, 'c'), R = A.map((x, i) => x + B[i] + C[i]), m = Math.hypot(...R);
      return { steps: [
        `Add x components: ${n(A[0])} + ${p(B[0])} + ${p(C[0])} = ${n(R[0])}`,
        `Add y components: ${n(A[1])} + ${p(B[1])} + ${p(C[1])} = ${n(R[1])}`,
        `Add z components: ${n(A[2])} + ${p(B[2])} + ${p(C[2])} = ${n(R[2])}`,
        `Resultant R = F₁ + F₂ + F₃ = ${vec(R, 'N')}, magnitude √(${R.map(x => p(x) + '²').join(' + ')}) = ${n(m)} N`,
        `For equilibrium the net force must be zero, so a fourth force −R = ${vec(R.map(x => -x), 'N')} is needed.`,
        'The order of adding does not matter (addition is commutative and associative).'],
        results: [['Resultant R', vec(R, 'N')], ['|R|', n(m) + ' N'], ['Equilibrant −R', vec(R.map(x => -x), 'N')]] };
    } };
  // Topic 3: scalar multiplication
  S.newton = { title: 'Newton’s second law: dividing a vector by a scalar', unit: 'Unit 1 · Multiplication by a scalar', intro: 'A constant force acts on a mass m for a time Δt. The acceleration a = F/m is the force vector multiplied by the scalar 1/m, and the change of velocity is a multiplied by the scalar Δt.',
    inputs: [...V3('f', 'F', [6, -3, 9]), ['m', 'Mass m (kg)', 3], ['t', 'Time Δt (s)', 2]],
    solve(v) {
      const F = get(v, 'f'); if (v.m <= 0) throw new Error('The mass must be positive.');
      const A = F.map(x => x / v.m), DV = A.map(x => x * v.t), J = F.map(x => x * v.t);
      return { steps: [
        `a = (1/m) F = (1/${n(v.m)}) × ${pv(F)} = ${vec(A, 'm/s²')}`,
        `Each component is divided by ${n(v.m)}, so a points the same way as F (m is positive); only the length changes: |a| = |F|/m = ${n(Math.hypot(...F))}/${n(v.m)} = ${n(Math.hypot(...A))} m/s²`,
        `Δv = a Δt = ${n(v.t)} × ${pv(A)} = ${vec(DV, 'm/s')}`,
        `Impulse J = F Δt = ${vec(J, 'N s')}, and J = m Δv = ${vec(DV.map(x => x * v.m), 'N s')} ✓`],
        results: [['Acceleration a', vec(A, 'm/s²')], ['|a|', n(Math.hypot(...A)) + ' m/s²'], ['Change of velocity Δv', vec(DV, 'm/s')], ['Impulse J', vec(J, 'N s')]] };
    } };
  // Topic 4: dot product
  S.work = { title: 'Work done by a constant force: W = F · d', unit: 'Unit 1 · Dot product', intro: 'A constant force F moves a body through a displacement d. Only the part of F along d does work.',
    inputs: [...V3('f', 'F (N)', [4, 3, 0]), ...V3('d', 'd (m)', [5, 0, 0])],
    solve(v) {
      const F = get(v, 'f'), D = get(v, 'd'), W = dt(F, D), mF = Math.hypot(...F), mD = Math.hypot(...D);
      if (!mD) throw new Error('The displacement must not be zero.');
      const th = todeg(Math.acos(Math.max(-1, Math.min(1, W / (mF * mD || 1))))), Fpar = W / mD, Fperp = D.map((x, i) => F[i] - Fpar * x / mD);
      return { steps: [
        `${dotSteps(F, D, 'W = F', 'd')} = ${n(W)} J`,
        `|F| = ${n(mF)} N, |d| = ${n(mD)} m, so cos θ = W/(|F||d|) = ${n(W / (mF * mD || 1))} ⇒ θ = ${n(th)}°`,
        `Component of F along d: F cos θ = W/|d| = ${n(Fpar)} N. This part does all the work.`,
        `Part of F perpendicular to d: ${vec(Fperp, 'N')}. It does no work (its dot product with d is ${n(dt(Fperp, D))}).`,
        W > 0 ? 'W > 0: the force speeds the body up.' : W < 0 ? 'W < 0: the force slows the body down (like friction).' : 'W = 0: the force is perpendicular to the motion (like the normal force or a centripetal force).'],
        results: [['Work W', n(W) + ' J'], ['Angle between F and d', n(th) + '°'], ['F along d', n(Fpar) + ' N']] };
    } };
  // Topic 5: cross product
  S.torque = { title: 'Torque of a force: τ = r × F', unit: 'Unit 1 · Cross product', intro: 'A force F acts at position r from a pivot. The torque r × F is perpendicular to both, and its size is |F| times the lever arm.',
    inputs: [...V3('r', 'r (m)', [0.5, 0, 0]), ...V3('f', 'F (N)', [0, 20, 0])],
    solve(v) {
      const R = get(v, 'r'), F = get(v, 'f'), T = cx(R, F), mT = Math.hypot(...T), mR = Math.hypot(...R), mF = Math.hypot(...F);
      return { steps: [crossLine(R, F, 'τ = r', 'F') + ' N m',
        `|τ| = ${n(mT)} N m. Also |τ| = |r||F| sin θ = ${n(mR)} × ${n(mF)} × ${n(mR && mF ? mT / (mR * mF) : 0)} ✓`,
        `Lever arm (perpendicular distance from the pivot to the line of F) = |τ|/|F| = ${mF ? n(mT / mF) : '—'} m`,
        `Check: τ · r = ${n(dt(T, R))} and τ · F = ${n(dt(T, F))}, so τ is perpendicular to both.`,
        mT ? `The body tends to turn about the axis ${vec(T.map(x => x / mT))} (right-hand rule).` : 'Zero torque: F points along r (through the pivot).'],
        results: [['Torque τ', vec(T, 'N m')], ['|τ|', n(mT) + ' N m'], ['Lever arm', mF ? n(mT / mF) + ' m' : '—']] };
    } };
  // Topic 7: position and separation
  S.relpos = { title: 'Two particles: separation and relative velocity', unit: 'Unit 1 · Position and separation vectors', intro: 'Particle 1 and particle 2 have positions and velocities. Find the separation vector from 1 to 2, their distance, and how fast the distance is changing.',
    inputs: [...V3('a', 'r₁ (m)', [0, 0, 0]), ...V3('b', 'r₂ (m)', [3, 4, 0]), ...V3('u', 'v₁ (m/s)', [1, 0, 0]), ...V3('w', 'v₂ (m/s)', [0, -2, 0])],
    solve(v) {
      const r1 = get(v, 'a'), r2 = get(v, 'b'), v1 = get(v, 'u'), v2 = get(v, 'w'), R = r2.map((x, i) => x - r1[i]), m = Math.hypot(...R), V = v2.map((x, i) => x - v1[i]);
      const rate = m ? dt(R, V) / m : 0;
      return { steps: [
        `Separation vector (from 1 to 2): 𝓇 = r₂ − r₁ = ${vec(R, 'm')}`,
        `Distance 𝓇 = |r₂ − r₁| = ${n(m)} m, unit vector 𝓇̂ = ${m ? vec(R.map(x => x / m)) : '—'}`,
        `Relative velocity of 2 seen from 1: v₂ − v₁ = ${vec(V, 'm/s')}`,
        `Rate of change of the distance = 𝓇̂ · (v₂ − v₁) = ${n(rate)} m/s`,
        rate < 0 ? 'Negative: the particles are approaching each other.' : rate > 0 ? 'Positive: the particles are moving apart.' : 'Zero: at this instant the distance is not changing.'],
        results: [['Separation 𝓇', vec(R, 'm')], ['Distance', n(m) + ' m'], ['Relative velocity', vec(V, 'm/s')], ['d𝓇/dt', n(rate) + ' m/s']] };
    } };
  // Topic 8: ordinary derivatives
  S.motion1d = { title: 'Velocity and acceleration from x(t)', unit: 'Unit 2 · Ordinary derivatives', intro: 'Type the position as a polynomial in t (for example 2 + 3t − 0.5t^2). The derivative dx/dt is the velocity; a small time step dt changes x by about (dx/dt) dt.',
    inputs: [['X', 'x(t) =', '2 + 3t - 0.5t^3', 'text'], ['t', 'At t =', 2], ['h', 'Small step dt =', 0.01]],
    solve(v) {
      const X = tP(v.X), V = d(X, 'x'), A = d(V, 'x'), x0 = evalP(X, v.t, 0, 0), v0 = evalP(V, v.t, 0, 0), a0 = evalP(A, v.t, 0, 0), x1 = evalP(X, v.t + v.h, 0, 0);
      return { steps: [
        `v(t) = dx/dt = ${showT(V)}`, `a(t) = dv/dt = d²x/dt² = ${showT(A)}`,
        `At t = ${n(v.t)}: x = ${n(x0)}, v = ${n(v0)}, a = ${n(a0)}`,
        `Actual change in x over dt = ${n(v.h)}: x(t + dt) − x(t) = ${n(x1 - x0)}`,
        `Estimate (dx/dt) dt = ${n(v0)} × ${n(v.h)} = ${n(v0 * v.h)}. The smaller dt, the better they agree.`,
        v0 === 0 ? 'v = 0: the particle is momentarily at rest (a turning point).' : v0 * a0 > 0 ? 'v and a have the same sign: speeding up.' : v0 * a0 < 0 ? 'v and a have opposite signs: slowing down.' : 'a = 0: moving at constant velocity this instant.'],
        results: [['x', n(x0)], ['v = dx/dt', n(v0)], ['a = d²x/dt²', n(a0)]] };
    } };
  // Topic 9: gradient
  S.hill = { title: 'Problem 1.12: the top of a hill', unit: 'Unit 2 · Gradient', intro: 'Griffiths: the height of a hill (in feet) is h(x, y) = 10(2xy − 3x² − 4y² − 18x + 28y + 12), with x east and y north in miles. Type any quadratic h in x and y. The top is where ∇h = 0; the slope at a point is |∇h|.',
    inputs: [['H', 'h(x, y) =', '20xy - 30x^2 - 40y^2 - 180x + 280y + 120', 'text'], ['x', 'Point x =', 1], ['y', 'Point y =', 1]],
    solve(v) {
      const H = parsePoly(v.H); if (H.some(t => t.p.z || t.p.x + t.p.y > 2)) throw new Error('Use a quadratic in x and y only (no z, no powers above 2).');
      const hx = d(H, 'x'), hy = d(H, 'y'), c1 = evalP(hx, 0, 0, 0), a1 = evalP(hx, 1, 0, 0) - c1, b1 = evalP(hx, 0, 1, 0) - c1, c2 = evalP(hy, 0, 0, 0), a2 = evalP(hy, 1, 0, 0) - c2, b2 = evalP(hy, 0, 1, 0) - c2;
      const D = a1 * b2 - a2 * b1; if (!D) throw new Error('This surface has no single top (the equations ∇h = 0 have no unique solution).');
      const X = (-c1 * b2 + c2 * b1) / D, Y = (-a1 * c2 + a2 * c1) / D, G = [evalP(hx, v.x, v.y, 0), evalP(hy, v.x, v.y, 0)], m = Math.hypot(...G), dir = (todeg(Math.atan2(G[1], G[0])) + 360) % 360;
      return { steps: [`∂h/∂x = ${show(hx)},   ∂h/∂y = ${show(hy)}`,
        `At the top both are zero: ${show(hx)} = 0 and ${show(hy)} = 0`,
        `Solving: x = ${n(X)}, y = ${n(Y)}`, `Height there: h = ${n(evalP(H, X, Y, 0))}`,
        `At (${n(v.x)}, ${n(v.y)}): ∇h = ${n(G[0])} x̂ + ${n(G[1])} ŷ, so the steepest slope is |∇h| = ${n(m)} (feet per mile)`,
        `It points ${n(dir)}° anticlockwise from east (x̂). A ball released there rolls the opposite way, along −∇h.`],
        results: [['Top of the hill', `(${n(X)}, ${n(Y)})`], ['Height of the top', n(evalP(H, X, Y, 0))], ['Steepest slope at the point', n(m)], ['Direction of steepest ascent', n(dir) + '° from east']] };
    } };
  // Topic 10: del operator
  S.delthree = { title: 'One operator, three jobs: ∇T, ∇ · F, ∇ × F', unit: 'Unit 2 · The del operator', intro: '∇ = x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z acts like a vector. Applied to a scalar it gives the gradient, dotted into a vector the divergence, crossed with a vector the curl.',
    inputs: [['T', 'Scalar T =', 'x^2y + z', 'text'], ...FIN(['y^2', '2xy + z^2', '2yz']), ['x', 'At x =', 1], ['y', 'y =', 1], ['z', 'z =', 1]],
    solve(v) {
      const T = parsePoly(v.T), F = field(v), q = [v.x, v.y, v.z], G = gradP(T), dv = divP(F), cu = curlP(F);
      return { steps: [`∇T ("del times a scalar") = ${showV(G)}`, `∇ · F ("del dot F") = ${show(dv)}`, `∇ × F ("del cross F") = ${showV(cu)}`,
        `At ${pt(q)}: ∇T = ${vec(at3(G, q))}, ∇ · F = ${n(evalP(dv, ...q))}, ∇ × F = ${vec(at3(cu, q))}`,
        'Note: ∇ is an operator, not a number. ∇ · F and F · ∇ are different things: the first is a number, the second is a new operator.'],
        results: [['∇T at the point', vec(at3(G, q))], ['∇ · F at the point', n(evalP(dv, ...q))], ['∇ × F at the point', vec(at3(cu, q))]] };
    } };
  // Topic 12: curl
  S.curlrot = { title: 'Curl of a rigid rotation: ∇ × (ω × r) = 2ω', unit: 'Unit 2 · Curl', intro: 'A rigid body (a turntable, a spinning wheel) rotates with angular velocity ω. The velocity of the point at r is v = ω × r. Find v and its curl.',
    inputs: [...V3('w', 'ω (rad/s)', [0, 0, 2]), ...P3('r', 'Point', [1, 2, 0])],
    solve(v) {
      const W = get(v, 'w'), R = get(v, 'r'), P = (c, k) => [{ c, p: { x: k === 'x' ? 1 : 0, y: k === 'y' ? 1 : 0, z: k === 'z' ? 1 : 0 } }];
      const Vf = [add(P(W[1], 'z'), P(-W[2], 'y')), add(P(W[2], 'x'), P(-W[0], 'z')), add(P(W[0], 'y'), P(-W[1], 'x'))], cu = curlP(Vf);
      return { steps: [`v = ω × r = ${showV(Vf)}`, `At the point ${pt(R)}: v = ${vec(at3(Vf, R), 'm/s')}, speed ${n(Math.hypot(...at3(Vf, R)))} m/s`,
        `∇ × v: x component ∂v_z/∂y − ∂v_y/∂z = ${show(cu[0])}; y: ${show(cu[1])}; z: ${show(cu[2])}`,
        `So ∇ × v = ${vec(at3(cu, R))} = 2ω, the same at every point. The curl measures twice the local rate of spin.`,
        `Divergence: ∇ · v = ${show(divP(Vf))}. A rigid rotation does not compress or stretch anything.`],
        results: [['v at the point', vec(at3(Vf, R), 'm/s')], ['∇ × v', vec(at3(cu, R), 's⁻¹')], ['∇ · v', show(divP(Vf))]] };
    } };
  // Topic 13: product rules
  S.prodrule = { title: 'Check the product rules at a point', unit: 'Unit 2 · Product rules', intro: 'Type two scalar functions f, g and a vector A (polynomials). The solver computes each side of three product rules separately and compares.',
    inputs: [['f', 'f =', 'xy', 'text'], ['g', 'g =', 'x + z^2', 'text'], ['Ax', 'Aₓ =', 'y', 'text'], ['Ay', 'A_y =', 'xz', 'text'], ['Az', 'A_z =', 'x^2', 'text'], ['x', 'At x =', 1], ['y', 'y =', 2], ['z', 'z =', 1]],
    solve(v) {
      const f = parsePoly(v.f), g = parsePoly(v.g), A = [parsePoly(v.Ax), parsePoly(v.Ay), parsePoly(v.Az)], q = [v.x, v.y, v.z], E = P => evalP(P, ...q);
      const L1 = at3(gradP(pmul(f, g)), q), R1 = at3(gradP(g), q).map((x, i) => E(f) * x + E(g) * at3(gradP(f), q)[i]);
      const fA = A.map(P => pmul(f, P)), L2 = E(divP(fA)), R2 = E(f) * E(divP(A)) + dt(at3(A, q), at3(gradP(f), q));
      const L3 = at3(curlP(fA), q), R3 = at3(curlP(A), q).map((x, i) => E(f) * x - cx(at3(A, q), at3(gradP(f), q))[i]);
      return { steps: [`fg = ${show(pmul(f, g))}`,
        `Rule (i) ∇(fg) = f∇g + g∇f:  left ${vec(L1)},  right ${vec(R1)}`,
        `Rule (v) ∇ · (fA) = f(∇ · A) + A · (∇f):  left ${n(L2)},  right ${n(R2)}`,
        `Rule (vii) ∇ × (fA) = f(∇ × A) − A × (∇f):  left ${vec(L3)},  right ${vec(R3)}`,
        'Each rule works like the ordinary product rule: differentiate one factor at a time and add.'],
        results: [['∇(fg)', vec(L1)], ['∇ · (fA)', n(L2)], ['∇ × (fA)', vec(L3)], ['All three rules hold?', same(L1, R1) && Math.abs(L2 - R2) < 1e-9 * (1 + Math.abs(L2)) && same(L3, R3) ? 'Yes ✓' : 'No']] };
    } };
  // Topic 14: second derivatives
  S.secondd = { title: 'Second derivatives: the two that are always zero', unit: 'Unit 2 · Second derivatives', intro: 'For a scalar T and a vector F, compute the Laplacian ∇²T, ∇(∇ · F), and check that ∇ × (∇T) = 0 and ∇ · (∇ × F) = 0.',
    inputs: [['T', 'T =', 'x^2 + 3xy^2z', 'text'], ...FIN(['x^2y', 'yz^3', 'xz']), ['x', 'At x =', 1], ['y', 'y =', 1], ['z', 'z =', 2]],
    solve(v) {
      const T = parsePoly(v.T), F = field(v), q = [v.x, v.y, v.z], G = gradP(T), lap = divP(G), cg = curlP(G), dc = divP(curlP(F)), gd = gradP(divP(F)), lapF = F.map(P => divP(gradP(P)));
      return { steps: [`∇T = ${showV(G)}`, `∇²T = ∇ · (∇T) = ${show(lap)} → ${n(evalP(lap, ...q))} at ${pt(q)}`,
        `∇ × (∇T) = ${showV(cg)}: always zero, because mixed partial derivatives are equal.`,
        `∇ × F = ${showV(curlP(F))}`, `∇ · (∇ × F) = ${show(dc)}: always zero.`,
        `∇(∇ · F) = ${showV(gd)} → ${vec(at3(gd, q))}`, `∇²F (Laplacian of each component) = ${showV(lapF)}`],
        results: [['∇²T at the point', n(evalP(lap, ...q))], ['∇ × (∇T)', cg.every(c => !c.length) ? '0 ✓' : showV(cg)], ['∇ · (∇ × F)', dc.length ? show(dc) : '0 ✓'], ['∇(∇ · F) at the point', vec(at3(gd, q))]] };
    } };
  // Topic 15: line, surface, volume integrals
  S.lineint = { title: 'Work done by a force along two paths', unit: 'Unit 3 · Line integrals', intro: 'Type a force field F (polynomials). The work W = ∫ F · dl is worked out along the straight line from a to b, and along a staircase path (first along x, then y, then z).',
    inputs: [...FIN(['y^2', '2xy + 2x', '0']), ...P3('a', 'Start a', [1, 1, 0]), ...P3('b', 'End b', [2, 2, 0])],
    solve(v) {
      const F = field(v), A = get(v, 'a'), B = get(v, 'b'), W1 = lineSeg(F, A, B), st = stair(F, A, B), W2 = st[0] + st[1] + st[2], cu = curlP(F);
      return { steps: [`Straight line: l(t) = a + (b − a)t, dl = (b − a) dt, W = ∫₀¹ F(l(t)) · (b − a) dt = ${n(W1)}`,
        `Staircase: along x: ${n(st[0])}, then along y: ${n(st[1])}, then along z: ${n(st[2])}; total ${n(W2)}`,
        `∇ × F = ${showV(cu)}`,
        cu.every(c => !c.length) ? 'The curl is zero everywhere: F is conservative, so every path gives the same work.' : 'The curl is not zero: the work depends on the path (like friction or a whirlpool force).'],
        results: [['W along the straight line', n(W1)], ['W along the staircase', n(W2)], ['Path-independent?', cu.every(c => !c.length) ? 'Yes (∇ × F = 0)' : 'No']] };
    } };
  S.volint = { title: 'Mass and centre of mass of a block', unit: 'Unit 3 · Volume integrals', intro: 'A rectangular block 0 ≤ x ≤ a, 0 ≤ y ≤ b, 0 ≤ z ≤ c has density ρ(x, y, z) (a polynomial, kg/m³). Mass M = ∫ ρ dτ, and the centre of mass is (1/M) ∫ r ρ dτ.',
    inputs: [['rho', 'ρ(x, y, z) =', '1 + x', 'text'], ['a', 'a (m)', 2], ['b', 'b (m)', 1], ['c', 'c (m)', 1]],
    solve(v) {
      const R = parsePoly(v.rho), box = { x: [0, v.a], y: [0, v.b], z: [0, v.c] }, M = intRect(R, {}, box);
      if (!M) throw new Error('The mass is zero; check the density.');
      const cm = ['x', 'y', 'z'].map(k => intRect(pmul(R, [{ c: 1, p: { x: +(k === 'x'), y: +(k === 'y'), z: +(k === 'z') } }]), {}, box) / M);
      return { steps: [`dτ = dx dy dz, and M = ∫₀^${n(v.c)} ∫₀^${n(v.b)} ∫₀^${n(v.a)} (${show(R)}) dx dy dz = ${n(M)} kg`,
        `x_cm = (1/M) ∫ x ρ dτ = ${n(cm[0])} m,  y_cm = ${n(cm[1])} m,  z_cm = ${n(cm[2])} m`,
        `For a uniform block the centre would be at (${n(v.a / 2)}, ${n(v.b / 2)}, ${n(v.c / 2)}). It moves towards the denser side.`],
        results: [['Mass M', n(M) + ' kg'], ['Centre of mass', `(${cm.map(x => n(x)).join(', ')}) m`]] };
    } };
  // Topic 16: fundamental theorem of calculus
  S.ftc = { title: 'Displacement from velocity: ∫ v dt = x(b) − x(a)', unit: 'Unit 3 · Fundamental theorem of calculus', intro: 'Type v(t) as a polynomial in t. The displacement between t = a and t = b is the integral of v. Compare with adding up N small steps v Δt.',
    inputs: [['V', 'v(t) =', '3 + 2t - t^2', 'text'], ['a', 'From t = a', 0], ['b', 'to t = b', 3], ['N', 'Number of steps N', 6]],
    solve(v) {
      const V = tP(v.V), X = integ1(V), exact = evalP(X, v.b, 0, 0) - evalP(X, v.a, 0, 0), N = Math.max(1, Math.round(v.N)), h = (v.b - v.a) / N;
      let s = 0; for (let i = 0; i < N; i++) s += evalP(V, v.a + i * h, 0, 0) * h;
      return { steps: [`An antiderivative is x(t) = ${showT(X)} (dx/dt = v)`,
        `x(${n(v.b)}) − x(${n(v.a)}) = ${n(evalP(X, v.b, 0, 0))} − ${p(evalP(X, v.a, 0, 0))} = ${n(exact)}`,
        `Adding N = ${N} steps v(tᵢ) Δt with Δt = ${n(h)}: ${n(s)}`,
        `Difference: ${n(s - exact)}. Increase N and the sum approaches the exact value.`],
        results: [['Displacement ∫ v dt', n(exact)], [`Sum of ${N} steps`, n(s)]] };
    } };
  // Topic 17: gradient theorem
  S.gradthm = { title: 'Problem 1.32: the gradient theorem', unit: 'Unit 3 · Fundamental theorem for gradients', intro: 'Griffiths: T = x² + 4xy + 2yz³, from a = (0, 0, 0) to b = (1, 1, 1). Think of T as minus a potential energy: the work done by F = ∇T depends only on the end points.',
    inputs: [['T', 'T =', 'x^2 + 4xy + 2yz^3', 'text'], ...P3('a', 'a', [0, 0, 0]), ...P3('b', 'b', [1, 1, 1])],
    solve(v) {
      const T = parsePoly(v.T), G = gradP(T), A = get(v, 'a'), B = get(v, 'b'), dT = evalP(T, ...B) - evalP(T, ...A), W1 = lineSeg(G, A, B), st = stair(G, A, B);
      return { steps: [`∇T = ${showV(G)}`, `T(b) − T(a) = ${n(evalP(T, ...B))} − ${p(evalP(T, ...A))} = ${n(dT)}`,
        `∫ ∇T · dl along the straight line = ${n(W1)}`, `Along x, then y, then z: ${n(st[0])} + ${n(st[1])} + ${n(st[2])} = ${n(st[0] + st[1] + st[2])}`,
        'All three agree: the integral of a gradient depends only on the end points, and around any closed loop it is zero.'],
        results: [['T(b) − T(a)', n(dT)], ['Line integral (straight)', n(W1)], ['Line integral (staircase)', n(st[0] + st[1] + st[2])]] };
    } };
  // Topic 18: divergence theorem
  S.divthm = { title: 'Example 1.10: the divergence theorem on a box', unit: 'Unit 3 · Fundamental theorem for divergences', intro: 'Griffiths: v = y² x̂ + (2xy + z²) ŷ + 2yz ẑ on the unit cube. Change v or the box 0 ≤ x ≤ a, 0 ≤ y ≤ b, 0 ≤ z ≤ c. The total source inside equals the outflow through the six faces.',
    inputs: [...FIN(['y^2', '2xy + z^2', '2yz']), ['a', 'a', 1], ['b', 'b', 1], ['c', 'c', 1]],
    solve(v) {
      const F = field(v), box = { x: [0, v.a], y: [0, v.b], z: [0, v.c] }, dv = divP(F), vol = intRect(dv, {}, box);
      const face = (k, i, val) => { const r = { ...box }; delete r[k]; return intRect(F[i], { [k]: val }, r); };
      const fl = [face('x', 0, v.a), -face('x', 0, 0), face('y', 1, v.b), -face('y', 1, 0), face('z', 2, v.c), -face('z', 2, 0)];
      return { steps: [`∇ · v = ${show(dv)}`, `∫ (∇ · v) dτ over the box = ${n(vol)}`,
        `Flux out of x = a: ${n(fl[0])},  x = 0: ${n(fl[1])}`, `y = b: ${n(fl[2])},  y = 0: ${n(fl[3])}`, `z = c: ${n(fl[4])},  z = 0: ${n(fl[5])}`,
        `Total outward flux ∮ v · da = ${n(fl.reduce((s, x) => s + x, 0))}`],
        results: [['∫ (∇ · v) dτ', n(vol)], ['∮ v · da', n(fl.reduce((s, x) => s + x, 0))]] };
    } };
  // Topic 19: Stokes
  S.stokesrect = { title: 'Example 1.11: Stokes’ theorem on a rectangle', unit: 'Unit 3 · Fundamental theorem for curls', intro: 'Griffiths: v = (2xz + 3y²) ŷ + 4yz² ẑ on the unit square in the yz plane. Choose the plane and the rectangle; the loop goes anticlockwise seen from the tip of the normal.',
    inputs: [...FIN(['0', '2xz + 3y^2', '4yz^2']), ['pl', 'Plane', 'yz', 'select', [['xy', 'xy plane (normal ẑ)'], ['yz', 'yz plane (normal x̂)'], ['zx', 'zx plane (normal ŷ)']]], ['a', 'Side along the 1st axis', 1], ['b', 'Side along the 2nd axis', 1], ['c0', 'Plane at (3rd coordinate) =', 0]],
    solve(v) {
      const F = field(v), ax = { xy: ['x', 'y', 'z'], yz: ['y', 'z', 'x'], zx: ['z', 'x', 'y'] }[v.pl], I = k => 'xyz'.indexOf(k), [u, w, nn] = ax;
      const cu = curlP(F), flux = intRect(cu[I(nn)], { [nn]: v.c0 }, { [u]: [0, v.a], [w]: [0, v.b] });
      const e1 = intRect(F[I(u)], { [nn]: v.c0, [w]: 0 }, { [u]: [0, v.a] }), e2 = intRect(F[I(w)], { [nn]: v.c0, [u]: v.a }, { [w]: [0, v.b] });
      const e3 = -intRect(F[I(u)], { [nn]: v.c0, [w]: v.b }, { [u]: [0, v.a] }), e4 = -intRect(F[I(w)], { [nn]: v.c0, [u]: 0 }, { [w]: [0, v.b] });
      return { steps: [`∇ × v = ${showV(cu)}`, `Normal is ${nn}̂: ∫ (∇ × v)_${nn} d${u} d${w} over the rectangle = ${n(flux)}`,
        `Edge 1 (${w} = 0, ${u}: 0 → ${n(v.a)}): ${n(e1)}`, `Edge 2 (${u} = ${n(v.a)}, ${w}: 0 → ${n(v.b)}): ${n(e2)}`,
        `Edge 3 (${w} = ${n(v.b)}, ${u}: ${n(v.a)} → 0): ${n(e3)}`, `Edge 4 (${u} = 0, ${w}: ${n(v.b)} → 0): ${n(e4)}`,
        `Circulation ∮ v · dl = ${n(e1 + e2 + e3 + e4)}`],
        results: [['∫ (∇ × v) · da', n(flux)], ['∮ v · dl', n(e1 + e2 + e3 + e4)]] };
    } };
  // Topic 20: integration by parts
  S.ibp = { title: 'Integration by parts: move the derivative across', unit: 'Unit 3 · Integration by parts', intro: '∫ₐᵇ f (dg/dx) dx = [f g]ₐᵇ − ∫ₐᵇ g (df/dx) dx. Type f and g as polynomials in x. The boundary term [f g] is what is left over when the derivative moves from g to f.',
    inputs: [['f', 'f(x) =', 'x', 'text'], ['g', 'g(x) =', 'x^3 - 2x', 'text'], ['a', 'From a =', 0], ['b', 'to b =', 2]],
    solve(v) {
      const f = parsePoly(v.f), g = parsePoly(v.g); if ([...f, ...g].some(t => t.p.y || t.p.z)) throw new Error('Use x only.');
      const I = P => intRect(P, {}, { x: [v.a, v.b] }), lhs = I(pmul(f, d(g, 'x'))), bnd = evalP(pmul(f, g), v.b, 0, 0) - evalP(pmul(f, g), v.a, 0, 0), rhs2 = I(pmul(g, d(f, 'x')));
      return { steps: [`dg/dx = ${show(d(g, 'x'))},   df/dx = ${show(d(f, 'x'))}`, `Left side: ∫ f (dg/dx) dx = ∫ (${show(pmul(f, d(g, 'x')))}) dx = ${n(lhs)}`,
        `Boundary term [f g] = ${n(evalP(pmul(f, g), v.b, 0, 0))} − ${p(evalP(pmul(f, g), v.a, 0, 0))} = ${n(bnd)}`,
        `∫ g (df/dx) dx = ∫ (${show(pmul(g, d(f, 'x')))}) dx = ${n(rhs2)}`, `Right side: ${n(bnd)} − ${p(rhs2)} = ${n(bnd - rhs2)}`],
        results: [['∫ f g′ dx', n(lhs)], ['[f g] − ∫ g f′ dx', n(bnd - rhs2)]] };
    } };
  // Topic 21: spherical coordinates
  S.sphball = { title: 'A planet with density ρ = ρ₀ (r/R)ⁿ', unit: 'Unit 4 · Spherical coordinates', intro: 'Use dτ = r² sin θ dr dθ dφ. Find the mass and the moment of inertia about an axis, and check the divergence theorem for v = rᵐ r̂ on the sphere (Problem 1.39).',
    inputs: [['rho', 'ρ₀ (kg/m³)', 5000], ['nn', 'Power n', 0], ['R', 'Radius R (m)', 1], ['m', 'Power m in v = rᵐ r̂', 2]],
    solve(v) {
      if (v.nn <= -3) throw new Error('n must be greater than −3 for a finite mass.');
      const R = v.R, M = 4 * Math.PI * v.rho * R ** 3 / (v.nn + 3), Iz = (8 * Math.PI / 3) * v.rho * R ** 5 / (v.nn + 5), mm = v.m;
      const volDiv = mm === -2 ? 4 * Math.PI : 4 * Math.PI * R ** (mm + 2), flux = 4 * Math.PI * R ** (mm + 2);
      return { steps: [`M = ∫ ρ dτ = ρ₀ R⁻ⁿ ∫₀^R rⁿ⁺² dr ∫₀^π sin θ dθ ∫₀^2π dφ = 4πρ₀R³/(n + 3) = ${n(M)} kg`,
        `I = ∫ (r sin θ)² ρ dτ = ρ₀ R⁻ⁿ ∫ rⁿ⁺⁴ dr ∫ sin³θ dθ ∫ dφ = (8π/3) ρ₀ R⁵/(n + 5) = ${n(Iz)} kg m²`,
        `I/(MR²) = (2/3)(n + 3)/(n + 5) = ${n(Iz / (M * R * R))}${v.nn === 0 ? ' = 2/5 for a uniform ball ✓' : ''}`,
        `For v = r^${n(mm)} r̂: ∇ · v = (1/r²) d(r^${n(mm + 2)})/dr = ${n(mm + 2)} r^${n(mm - 1)}`,
        mm === -2 ? 'For m = −2 the divergence is zero except at the origin, yet the flux is 4π: all the source sits at r = 0 (Problem 1.16).' : `∫ (∇ · v) dτ = 4π R^${n(mm + 2)} = ${n(volDiv)};  ∮ v · da = R^${n(mm)} × 4πR² = ${n(flux)} ✓`],
        results: [['Mass M', n(M) + ' kg'], ['Moment of inertia I', n(Iz) + ' kg m²'], ['I/(MR²)', n(Iz / (M * R * R))], ['Flux of rᵐ r̂', n(flux)]] };
    } };
  // Topic 22: cylindrical coordinates
  S.cylmotion = { title: 'Bead on a rotating rod: velocity and acceleration', unit: 'Unit 4 · Cylindrical coordinates', intro: 'v = (ds/dt) ŝ + s (dφ/dt) φ̂ + (dz/dt) ẑ and a = [d²s/dt² − s(dφ/dt)²] ŝ + [s d²φ/dt² + 2(ds/dt)(dφ/dt)] φ̂ + (d²z/dt²) ẑ. Enter the motion at one instant.',
    inputs: [['s', 's (m)', 0.5], ['sd', 'ds/dt (m/s)', 0.2], ['sdd', 'd²s/dt² (m/s²)', 0], ['w', 'dφ/dt = ω (rad/s)', 3], ['al', 'd²φ/dt² (rad/s²)', 0], ['vz', 'dz/dt (m/s)', 0], ['az', 'd²z/dt² (m/s²)', 0], ['mass', 'Mass (kg)', 0.1]],
    solve(v) {
      const V = [v.sd, v.s * v.w, v.vz], A = [v.sdd - v.s * v.w ** 2, v.s * v.al + 2 * v.sd * v.w, v.az], cyl = (a, u) => `${n(a[0])} ŝ + ${n(a[1])} φ̂ + ${n(a[2])} ẑ ${u}`;
      return { steps: [`v = ${n(v.sd)} ŝ + (${n(v.s)})(${n(v.w)}) φ̂ + ${n(v.vz)} ẑ = ${cyl(V, 'm/s')}`,
        `Centripetal part: −s ω² = −${n(v.s)} × ${n(v.w)}² = ${n(-v.s * v.w ** 2)} m/s² (towards the axis)`,
        `Coriolis part: 2 (ds/dt) ω = 2 × ${n(v.sd)} × ${n(v.w)} = ${n(2 * v.sd * v.w)} m/s² (along φ̂)`,
        `a = ${cyl(A, 'm/s²')}`,
        `Force the rod must supply (F = m a): ${cyl(A.map(x => x * v.mass), 'N')}. The φ̂ part is the sideways push of the rod on the bead.`],
        results: [['Velocity', cyl(V, 'm/s')], ['Speed', n(Math.hypot(...V)) + ' m/s'], ['Acceleration', cyl(A, 'm/s²')], ['|a|', n(Math.hypot(...A)) + ' m/s²']] };
    } };

  // which Module 1 topic (note order) each solver belongs to
  const TOPICS = { vcomp: [1], vectorops: [1], resultant: [2], scaleadd: [2, 3], newton: [3], cubediag: [4], work: [4], distrib: [4], torque: [5], assoc: [5], planenormal: [5], triple: [6], separation: [7], relpos: [7],
    motion1d: [8], gradient: [9, 14], hill: [9], delthree: [10], divcurl: [11, 12], curlrot: [12], prodrule: [13], secondd: [14], lineint: [15], volint: [15], ftc: [16], gradthm: [17], divthm: [18], stokesrect: [19], ibp: [20], sphball: [21], coords: [21, 22], cylmotion: [22] };
  Object.entries(TOPICS).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });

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

  /* ---- Griffiths 2.1: one or two solvers per topic ---- */
  const GN = 6.6743e-11;
  S.polygonq = { title: 'Charges on a regular polygon (Problem 2.1)', unit: 'Unit 5', intro: 'N equal charges q sit on the corners of a regular N-sided polygon, a distance a from the centre. Remove some of them and find the force on a test charge Q at the centre.',
    inputs: [['N', 'Number of corners N', 12], ['rm', 'Corners removed (numbers 1…N, e.g. 6 or 6, 7)', '6', 'text'], ['q', 'Each charge q (μC)', 1], ['Q', 'Test charge Q (μC)', 1], ['a', 'Centre-to-corner distance a (m)', 0.1]],
    solve(v) {
      const N = Math.round(v.N); if (N < 2 || N > 360) throw new Error('Choose N between 2 and 360.');
      if (v.a <= 0) throw new Error('a must be positive.');
      const gone = String(v.rm).split(/[^0-9]+/).filter(Boolean).map(Number);
      if (gone.some(k => k < 1 || k > N)) throw new Error(`Corner numbers run from 1 to ${N}.`);
      const q = v.q * 1e-6, Q = v.Q * 1e-6, f1 = K * q * Q / (v.a * v.a), st = [];
      st.push(`Number the corners 1…${N} clockwise from the top (like a clock face when N = 12). Corner k is at angle 360°·k/${N} from the top.`);
      st.push(`Each corner charge alone pushes Q with a force of size kqQ/a² = ${n(Math.abs(f1))} N, along the line from that corner to the centre.`);
      st.push(`With all ${N} charges present, the forces come in a symmetric star and add to zero: turning the whole polygon by 360°/${N} changes nothing, so the net force cannot point in any one direction.`);
      let Fx = 0, Fy = 0;
      gone.forEach(k => { const t = 2 * Math.PI * k / N; Fx += f1 * Math.sin(t); Fy += f1 * Math.cos(t); });
      if (gone.length) st.push(`Superposition: (full polygon) = (what is left) + (the removed charges). So the force now = 0 − (force of the removed charges) = the removed charges' forces reversed.`);
      gone.forEach(k => st.push(`Corner ${k} alone would push Q ${q * Q > 0 ? 'away from corner ' + k : 'towards corner ' + k}. Removing it leaves a force of ${n(Math.abs(f1))} N pointing ${q * Q > 0 ? 'towards' : 'away from'} corner ${k}.`));
      const F = Math.hypot(Fx, Fy), ang = (todeg(Math.atan2(Fx, Fy)) + 360) % 360;
      if (gone.length) st.push(`Add the reversed forces: F = ${vec([Fx, Fy, 0], 'N')} (x to the right, y up), |F| = ${n(F)} N.`);
      return { steps: st, results: [['Net force on Q', F < 1e-12 * Math.abs(f1) || !gone.length ? '0' : vec([Fx, Fy, 0], 'N')], ['|F|', `${n(gone.length ? F : 0)} N`], ...(gone.length && F > 1e-12 * Math.abs(f1) ? [['Direction', `${n(ang)}° clockwise from the top`]] : [])] };
    } };
  S.coulomb2 = { title: "Coulomb's law with position vectors", unit: 'Unit 5', intro: 'Source charge q at r′, test charge Q at r. Positions in metres, charges in μC.',
    inputs: [['q', 'Source q (μC)', 3], ['xs', 'r′: x', 1], ['ys', 'r′: y', 0], ['zs', 'r′: z', 2], ['Q', 'Test Q (μC)', -2], ['x', 'r: x', 3], ['y', 'r: y', 1], ['z', 'r: z', 0]],
    solve(v) {
      const r = [v.x - v.xs, v.y - v.ys, v.z - v.zs], d = Math.hypot(...r); if (d < 1e-12) throw new Error('The two charges are at the same point.');
      const q = v.q * 1e-6, Q = v.Q * 1e-6, F = K * q * Q / (d * d), u = r.map(c => c / d), st = [];
      st.push(`Separation vector from q to Q: 𝓇 = r − r′ = ${vec(r, 'm')}`);
      st.push(`𝓇 = √(${r.map(c => n(c) + '²').join(' + ')}) = ${n(d)} m, 𝓇̂ = 𝓇/𝓇 = ${vec(u)}`);
      st.push(`Size: kqQ/𝓇² = (8.99 × 10⁹)(${n(q)})(${n(Q)})/(${n(d)})² = ${n(F)} N. ${F > 0 ? 'Positive: like charges, so the force on Q points along +𝓇̂ (repulsion).' : F < 0 ? 'Negative: unlike charges, so the force on Q points along −𝓇̂, back towards q (attraction).' : 'Zero.'}`);
      st.push(`F on Q = ${n(F)} 𝓇̂ = ${vec(u.map(c => c * F), 'N')}. By Newton's third law the force on q is the same vector reversed.`);
      return { steps: st, results: [['𝓇 = r − r′', vec(r, 'm')], ['|F|', `${n(Math.abs(F))} N (${F > 0 ? 'repulsive' : F < 0 ? 'attractive' : 'none'})`], ['Force on Q', vec(u.map(c => c * F), 'N')], ['Force on q', vec(u.map(c => -c * F), 'N')]] };
    } };
  S.elecgrav = { title: 'Electric force against gravity', unit: 'Unit 5', intro: 'Both forces fall off as 1/𝓇², so their ratio does not depend on the distance. Pick a pair of particles or enter your own.',
    inputs: [['p', 'Pair', 'ep', 'select', [['ep', 'Electron and proton (hydrogen atom)'], ['pp', 'Two protons (inside a nucleus)'], ['ee', 'Two electrons'], ['own', 'My own charges and masses']]],
      ['q1', 'q₁ (C)', 1e-6], ['m1', 'm₁ (kg)', 0.001], ['q2', 'q₂ (C)', 1e-6], ['m2', 'm₂ (kg)', 0.001], ['r', 'Distance 𝓇 (m)', 5.29e-11]],
    show: { q1: v => v.p === 'own', m1: v => v.p === 'own', q2: v => v.p === 'own', m2: v => v.p === 'own' },
    solve(v) {
      const P = { ep: [-QE, ME, QE, MP], pp: [QE, MP, QE, MP], ee: [-QE, ME, -QE, ME], own: [v.q1, v.m1, v.q2, v.m2] }[v.p], [q1, m1, q2, m2] = P, r = v.r;
      if (r <= 0 || m1 <= 0 || m2 <= 0) throw new Error('Distance and masses must be positive.');
      const Fe = K * q1 * q2 / (r * r), Fg = GN * m1 * m2 / (r * r), st = [];
      st.push(`Coulomb: F_e = k|q₁q₂|/𝓇² = ${n(Math.abs(Fe))} N, ${Fe < 0 ? 'attractive' : Fe > 0 ? 'repulsive' : 'zero'}.`);
      st.push(`Newton's gravitation: F_g = Gm₁m₂/𝓇² = (6.674 × 10⁻¹¹)(${n(m1)})(${n(m2)})/(${n(r)})² = ${n(Fg)} N, always attractive.`);
      st.push(`Ratio F_e/F_g = k|q₁q₂|/(Gm₁m₂) = ${n(Math.abs(Fe) / Fg)}. The 𝓇² cancels, so this holds at every distance.`);
      return { steps: st, results: [['Electric force', `${n(Math.abs(Fe))} N`], ['Gravitational force', `${n(Fg)} N`], ['F_e / F_g', n(Math.abs(Fe) / Fg)]] };
    } };
  S.pairfield = { title: 'Field above the midpoint of two charges (Ex. 2.1, Prob. 2.2)', unit: 'Unit 5', intro: 'Charges on the x axis at x = −d/2 and x = +d/2; P is a height z above the midpoint.',
    inputs: [['s', 'Charges', 'same', 'select', [['same', '+q and +q (Example 2.1)'], ['opp', '+q at −d/2, −q at +d/2 (Problem 2.2)']]], ['q', 'q (nC)', 5], ['d', 'Separation d (m)', 0.2], ['z', 'Height z (m)', 0.1]],
    solve(v) {
      if (v.d <= 0 || v.z < 0) throw new Error('d must be positive and z not negative.');
      const q = v.q * 1e-9, r = Math.hypot(v.z, v.d / 2), st = [];
      st.push(`Distance from each charge to P: 𝓇 = √(z² + (d/2)²) = ${n(r)} m. Each charge alone gives a field of size kq/𝓇² = ${n(K * Math.abs(q) / (r * r))} N/C.`);
      let E;
      if (v.s === 'same') {
        st.push(`Both fields point away from their charges. Their x components are equal and opposite and cancel; their z components add. cos θ = z/𝓇 = ${n(v.z / r)}.`);
        E = 2 * K * q * v.z / r ** 3;
        st.push(`E = 2(kq/𝓇²) cos θ ẑ = 2kqz/(z² + d²/4)^{3/2} ẑ = ${n(E)} N/C ẑ`);
        st.push(`Check: if z ≫ d this tends to k(2q)/z² = ${n(2 * K * q / (v.z * v.z))} N/C, the field of a single charge 2q.`);
        return { steps: st, results: [['E at P', `${n(E)} N/C ẑ`], ['|E|', `${n(Math.abs(E))} N/C`]] };
      }
      st.push(`The field of +q points away from it, up and to the right; the field of −q points towards it, down and to the right. The z components cancel; the x components add. sin θ = (d/2)/𝓇 = ${n(v.d / 2 / r)}.`);
      E = K * q * v.d / r ** 3;
      st.push(`E = 2(kq/𝓇²)(d/2)/𝓇 x̂ = kqd/(z² + d²/4)^{3/2} x̂ = ${n(E)} N/C x̂`);
      st.push(`Check: for z ≫ d this falls as kqd/z³ = ${n(K * q * v.d / v.z ** 3)} N/C, faster than 1/z², because from far away the two charges almost cancel.`);
      return { steps: st, results: [['E at P', `${n(E)} N/C x̂`], ['|E|', `${n(Math.abs(E))} N/C`]] };
    } };
  S.linecharge = { title: 'Field of a straight line charge (Ex. 2.2, Probs. 2.3, 2.4)', unit: 'Unit 5', intro: 'Uniform line charge λ. Distances in metres, λ in nC/m.',
    inputs: [['g', 'Shape and point', 'mid', 'select', [['mid', 'Segment of length 2L, P a height z above its midpoint (Ex. 2.2)'], ['end', 'Segment of length L, P a height z above one end (Prob. 2.3)'], ['sq', 'Square loop of side a, P a height z above its centre (Prob. 2.4)'], ['inf', 'Infinitely long wire, P a distance z away (Eq. 2.9)']]],
      ['lam', 'λ (nC/m)', 2], ['L', 'L, or side a for the square (m)', 0.5], ['z', 'Height or distance z (m)', 0.3]],
    show: { L: v => v.g !== 'inf' },
    solve(v) {
      const l = v.lam * 1e-9, L = v.L, z = v.z, st = [];
      if (z <= 0 || (v.g !== 'inf' && L <= 0)) throw new Error('Lengths must be positive.');
      if (v.g === 'mid') {
        st.push('Put the segment on the x axis from −L to L and P at (0, 0, z). For the piece at x: dq = λ dx, 𝓇 = z ẑ − x x̂, 𝓇 = √(z² + x²).');
        st.push('The x̂ part integrates to zero (pieces at ±x cancel). The ẑ part: E = kλz ∫ dx/(z² + x²)^{3/2} from −L to L = 2kλL/(z√(z² + L²)).');
        const E = 2 * K * l * L / (z * Math.sqrt(z * z + L * L));
        st.push(`E = 2(8.99 × 10⁹)(${n(l)})(${n(L)})/(${n(z)} × ${n(Math.sqrt(z * z + L * L))}) = ${n(E)} N/C ẑ`);
        st.push(`Checks: far away (z ≫ L) it looks like a point charge 2λL: k(2λL)/z² = ${n(2 * K * l * L / (z * z))} N/C. Very long wire (L ≫ z): 2kλ/z = ${n(2 * K * l / z)} N/C.`);
        return { steps: st, results: [['E at P', `${n(E)} N/C ẑ`]] };
      }
      if (v.g === 'end') {
        st.push('Put the segment from x = 0 to x = L and P at (0, 0, z), above the end at the origin. 𝓇 = z ẑ − x x̂.');
        const s = Math.sqrt(z * z + L * L), Ez = K * l * L / (z * s), Ex = -K * l * (1 / z - 1 / s);
        st.push(`ẑ part: kλz ∫₀ᴸ dx/(z² + x²)^{3/2} = kλL/(z√(z² + L²)) = ${n(Ez)} N/C.`);
        st.push(`x̂ part: −kλ ∫₀ᴸ x dx/(z² + x²)^{3/2} = −kλ[1/z − 1/√(z² + L²)] = ${n(Ex)} N/C. Nothing cancels it, because all the charge is on one side: E tilts away from the segment.`);
        st.push(`Check: for z ≫ L, Ez → kλL/z² (a point charge λL) and Ex → 0. Here kλL/z² = ${n(K * l * L / (z * z))} N/C.`);
        return { steps: st, results: [['E at P', vec([Ex, 0, Ez], 'N/C')], ['|E|', `${n(Math.hypot(Ex, Ez))} N/C`]] };
      }
      if (v.g === 'sq') {
        const a = L, d = Math.sqrt(z * z + a * a / 4), Es = 2 * K * l * (a / 2) / (d * Math.sqrt(d * d + a * a / 4)), E = 4 * Es * z / d;
        st.push(`Each side is a segment of length a (half-length a/2). Its midpoint is a distance 𝓇 = √(z² + a²/4) = ${n(d)} m from P.`);
        st.push(`From Ex. 2.2 with L → a/2 and z → 𝓇, one side gives a field 2kλ(a/2)/(𝓇√(𝓇² + a²/4)) = ${n(Es)} N/C, pointing from that side's midpoint to P.`);
        st.push(`By symmetry the horizontal parts of the four sides cancel. Each vertical part is that field × z/𝓇.`);
        st.push(`E = 4kλaz/[(z² + a²/4)√(z² + a²/2)] = ${n(E)} N/C ẑ`);
        return { steps: st, results: [['E at P', `${n(E)} N/C ẑ`]] };
      }
      const E = 2 * K * l / z;
      st.push('Let L → ∞ in Ex. 2.2: 2kλL/(z√(z² + L²)) → 2kλ/z.');
      st.push(`E = 2(8.99 × 10⁹)(${n(l)})/${n(z)} = ${n(E)} N/C, pointing straight away from the wire.`);
      return { steps: st, results: [['|E|', `${n(E)} N/C, radially outward`]] };
    } };
  S.ringdisk = { title: 'Field of a ring, disk, shell or ball (Probs. 2.5 – 2.8)', unit: 'Unit 5', intro: 'P is on the symmetry axis (ring, disk) or a distance z from the centre (shell, ball). Charge in nC, distances in metres.',
    inputs: [['g', 'Charge distribution', 'ring', 'select', [['ring', 'Circular ring of radius R (Prob. 2.5)'], ['disk', 'Flat disk of radius R (Prob. 2.6)'], ['shell', 'Spherical shell of radius R (Prob. 2.7)'], ['ball', 'Solid ball of radius R (Prob. 2.8)']]],
      ['q', 'Total charge q (nC)', 10], ['R', 'Radius R (m)', 0.1], ['z', 'Distance z (m)', 0.05]],
    solve(v) {
      const q = v.q * 1e-9, R = v.R, z = v.z, st = []; if (R <= 0 || z < 0) throw new Error('R must be positive and z not negative.');
      let E;
      if (v.g === 'ring') {
        const l = q / (2 * Math.PI * R); st.push(`λ = q/(2πR) = ${n(l)} C/m. Every piece of the ring is the same distance 𝓇 = √(z² + R²) = ${n(Math.hypot(z, R))} m from P.`);
        st.push('The sideways parts of dE cancel in opposite pairs. The axial part of each piece is k dq/𝓇² · (z/𝓇), the same for every piece.');
        E = K * q * z / (z * z + R * R) ** 1.5; st.push(`E = kqz/(z² + R²)^{3/2} ẑ = ${n(E)} N/C ẑ. At the centre (z = 0) it is zero; far away (z ≫ R) it is kq/z².`);
      } else if (v.g === 'disk') {
        const s = q / (Math.PI * R * R); st.push(`σ = q/(πR²) = ${n(s)} C/m². Chop the disk into rings of radius s′ and width ds′: dq = σ 2πs′ ds′.`);
        st.push('Use the ring result for each, and add the rings: E = kσz ∫₀ᴿ 2πs′ ds′/(z² + s′²)^{3/2} = 2πkσ[1 − z/√(z² + R²)].');
        E = 2 * Math.PI * K * s * (1 - z / Math.sqrt(z * z + R * R)); st.push(`E = ${n(E)} N/C ẑ (for z > 0).`);
        st.push(`Checks: R → ∞ gives σ/(2ε₀) = ${n(s / (2 * EPS0))} N/C, the infinite sheet. z ≫ R gives kq/z² = ${n(K * q / (z * z || 1))} N/C.`);
      } else if (v.g === 'shell') {
        st.push('Chop the shell into rings at polar angle θ. The law of cosines gives each ring\'s distance from P: 𝓇² = R² + z² − 2Rz cos θ. Integrating the axial parts gives two cases.');
        E = z > R ? K * q / (z * z) : 0;
        st.push(z > R ? `Outside (z > R): E = kq/z² = ${n(E)} N/C, as if all the charge were at the centre.` : 'Inside (z < R): E = 0. The near side has less charge but is closer; the far side has more but is further. They cancel exactly.');
      } else {
        st.push('Build the ball from thin shells. A point at distance z feels only the shells inside it (Prob. 2.7: the shells outside give zero).');
        E = z >= R ? K * q / (z * z) : K * q * z / R ** 3;
        st.push(z >= R ? `Outside: all of q is inside, E = kq/z² = ${n(E)} N/C.` : `Inside: the charge inside radius z is q(z/R)³, so E = k q(z/R)³/z² = kqz/R³ = ${n(E)} N/C. It grows linearly from zero at the centre.`);
      }
      return { steps: st, results: [['|E|', `${n(Math.abs(E))} N/C`], ['Direction', v.g === 'ring' || v.g === 'disk' ? (q >= 0 ? 'along +ẑ (away from the charge)' : 'along −ẑ') : (q >= 0 ? 'radially outward' : 'radially inward')]] };
    } };
  Object.entries({ superpos: [1, 3], polygonq: [1, 2], coulomb2: [2], elecgrav: [2], pairfield: [3], linecharge: [4], ringdisk: [4] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  /* ---- Griffiths 2.2: Gauss's law and the curl of E ---- */
  S.fluxsolve = { title: 'Flux through a closed surface (Probs. 2.9, 2.10)', unit: 'Unit 6', intro: 'Pick a situation. Charges in nC.',
    inputs: [['g', 'Situation', 'cubec', 'select', [['cubec', 'Charge q at the centre of a cube: flux through one face'], ['corner', 'Charge q at a corner of a cube: flux through a far face (Prob. 2.10)'], ['any', 'Charges inside and outside any closed surface'], ['field', 'Field E = k rⁿ r̂ given: find ρ and the charge inside radius R (Prob. 2.9)']]],
      ['q', 'q (nC), or the charge inside for "any"', 5], ['qo', 'Charge outside the surface (nC)', 3], ['k', 'k (SI units)', 2], ['nn', 'Power n', 3], ['R', 'Radius R (m)', 0.5]],
    show: { qo: v => v.g === 'any', k: v => v.g === 'field', nn: v => v.g === 'field', R: v => v.g === 'field', q: v => v.g !== 'field' },
    solve(v) {
      const q = v.q * 1e-9, st = [];
      if (v.g === 'cubec') { const F = q / (6 * EPS0); st.push('Gauss: the whole cube has flux q/ε₀.', 'By symmetry the six faces share it equally.', `One face: q/(6ε₀) = ${n(F)} N m²/C`); return { steps: st, results: [['Flux through one face', `${n(F)} N m²/C`], ['Through the whole cube', `${n(q / EPS0)} N m²/C`]] }; }
      if (v.g === 'corner') { const F = q / (24 * EPS0); st.push('Place 8 cubes round the corner to make a big cube with q at its centre. Its flux is q/ε₀.', 'The big cube has 24 outer faces (3 from each small cube), all equivalent: each gets q/(24ε₀).', 'The three faces of the small cube that touch the corner get nothing: E lies in them.', `Far face: q/(24ε₀) = ${n(F)} N m²/C`); return { steps: st, results: [['Flux through one far face', `${n(F)} N m²/C`], ['Through the whole small cube', `${n(q / (8 * EPS0))} N m²/C (q/8ε₀)`]] }; }
      if (v.g === 'any') { const F = q / EPS0; st.push(`Only the enclosed charge counts: Q_enc = ${n(q)} C.`, `The ${n(v.qo)} nC outside sends as many lines in as out, so it adds nothing.`, `Φ = Q_enc/ε₀ = ${n(F)} N m²/C, whatever the shape of the surface.`); return { steps: st, results: [['Flux Φ', `${n(F)} N m²/C`]] }; }
      const k = v.k, p = v.nn, R = v.R; if (R <= 0) throw new Error('R must be positive.'); if (p <= -2) throw new Error('Choose n > −2 so the charge near the centre is finite.');
      const coef = EPS0 * k * (p + 2), Q = 4 * Math.PI * EPS0 * k * R ** (p + 2);
      st.push(`ρ = ε₀ ∇ · E = ε₀ (1/r²) d/dr (r² · k rⁿ) = ε₀ k (n + 2) r^(n−1) = ${n(coef)} r^${n(p - 1)} C/m³`);
      st.push(`Way 1: Q = ∫ ρ 4πr² dr from 0 to R = 4πε₀ k R^(n+2) = ${n(Q)} C`);
      st.push(`Way 2 (Gauss): Q = ε₀ E(R) · 4πR² = ε₀ (k R^${n(p)}) (4πR²) = ${n(Q)} C. They agree.`);
      return { steps: st, results: [['ρ(r)', `${n(coef)} r^${n(p - 1)} C/m³`], ['Charge inside R', `${n(Q)} C`]] };
    } };
  S.gaussmore = { title: "Gauss's law for less simple charges (Ex. 2.4, 2.6, Probs. 2.14 – 2.17)", unit: 'Unit 6', intro: 'Pick a distribution. SI units; k is the constant in the density.',
    inputs: [['g', 'Distribution', 'cylks', 'select', [['cylks', 'Long cylinder, ρ = ks, radius a (Ex. 2.4)'], ['sphkr', 'Sphere, ρ = kr, radius a (Prob. 2.14)'], ['thick', 'Thick shell, ρ = k/r², a ≤ r ≤ b (Prob. 2.15)'], ['coax', 'Coaxial cable: inner ρ (radius a), neutral outer shell (radius b) (Prob. 2.16)'], ['slab', 'Slab of thickness 2a, uniform ρ (Prob. 2.17)'], ['plates', 'Two planes ±σ a distance a apart (Ex. 2.6)']]],
      ['k', 'k, or ρ, or σ (SI)', 1e-6], ['a', 'a (m)', 0.1], ['b', 'b (m)', 0.2], ['r', 'Point: distance r, s or height y from the centre (m)', 0.05]],
    show: { b: v => v.g === 'thick' || v.g === 'coax' },
    solve(v) {
      const k = v.k, a = v.a, b = v.b, r = v.r, st = []; if (a <= 0 || r < 0) throw new Error('a must be positive and r not negative.');
      let E, dir = 'radially outward';
      if (v.g === 'cylks') {
        st.push('Gaussian cylinder of radius s, length l. Q_enc = ∫ks′ · s′ ds′ dφ dz = (2/3)πkl s³ (for s < a), or (2/3)πkl a³ outside.');
        E = r < a ? k * r * r / (3 * EPS0) : k * a ** 3 / (3 * EPS0 * r); st.push(`E · 2πsl = Q_enc/ε₀ ⇒ E = ${r < a ? 'ks²/(3ε₀)' : 'ka³/(3ε₀s)'} = ${n(E)} N/C`);
      } else if (v.g === 'sphkr') {
        st.push('Gaussian sphere of radius r. Q_enc = ∫kr′ · 4πr′² dr′ = πk r⁴ (r < a), or πk a⁴ outside.');
        E = r < a ? k * r * r / (4 * EPS0) : k * a ** 4 / (4 * EPS0 * r * r); st.push(`E · 4πr² = Q_enc/ε₀ ⇒ E = ${r < a ? 'kr²/(4ε₀)' : 'ka⁴/(4ε₀r²)'} = ${n(E)} N/C`);
      } else if (v.g === 'thick') {
        if (b <= a) throw new Error('Need b > a.');
        const enc = r < a ? 0 : 4 * Math.PI * k * (Math.min(r, b) - a); st.push(`Q_enc = ∫ₐ^r (k/r′²) 4πr′² dr′ = 4πk(r − a) between the radii; 0 for r < a; 4πk(b − a) beyond b. Here Q_enc = ${n(enc)} C.`);
        E = r ? enc / (4 * Math.PI * EPS0 * r * r) : 0; st.push(`E = Q_enc/(4πε₀r²) = ${n(E)} N/C`);
      } else if (v.g === 'coax') {
        if (b <= a) throw new Error('Need b > a.');
        st.push('Gaussian cylinder radius s, length l. Inside: Q_enc = ρπs²l. Between: ρπa²l. Outside: the cable is neutral, Q_enc = 0.');
        E = r < a ? k * r / (2 * EPS0) : r < b ? k * a * a / (2 * EPS0 * r) : 0; st.push(`E · 2πsl = Q_enc/ε₀ ⇒ E = ${r < a ? 'ρs/(2ε₀)' : r < b ? 'ρa²/(2ε₀s)' : '0'} = ${n(E)} N/C`);
      } else if (v.g === 'slab') {
        st.push('Pillbox from −y to +y (symmetric about the centre plane). By symmetry E points away from the centre plane, E(−y) = −E(y).');
        E = Math.abs(r) < a ? k * r / EPS0 : k * a / EPS0; dir = 'away from the centre plane'; st.push(`2EA = Q_enc/ε₀ with Q_enc = ρA · 2${Math.abs(r) < a ? 'y' : 'a'} ⇒ E = ${Math.abs(r) < a ? 'ρy/ε₀' : 'ρa/ε₀'} = ${n(E)} N/C`);
      } else {
        dir = 'from +σ towards −σ'; st.push('Each plane alone gives σ/(2ε₀). Between the planes the two fields point the same way and add; outside they cancel.');
        E = r < a ? k / EPS0 : 0; st.push(`Here y = ${n(r)} m is ${r < a ? 'between the planes: E = σ/ε₀' : 'outside: E = 0'} = ${n(E)} N/C`);
        if (r >= a) dir = 'no field';
      }
      return { steps: st, results: [['|E|', `${n(Math.abs(E))} N/C`], ['Direction', E ? dir : 'no field']] };
    } };
  S.lineE = { title: 'Line integral of E for a point charge', unit: 'Unit 6', intro: 'Charge q (nC) at the origin; points a and b in metres. The path does not matter.',
    inputs: [['q', 'q (nC)', 3], ['ax', 'a: x', 0.8], ['ay', 'a: y', 0], ['az', 'a: z', 0.3], ['bx', 'b: x', -1], ['by', 'b: y', 1.6], ['bz', 'b: z', 0.8]],
    solve(v) {
      const q = v.q * 1e-9, ra = Math.hypot(v.ax, v.ay, v.az), rb = Math.hypot(v.bx, v.by, v.bz); if (!ra || !rb) throw new Error('a and b must not be at the charge.');
      const I = K * q * (1 / ra - 1 / rb);
      return { steps: [`r_a = ${n(ra)} m, r_b = ${n(rb)} m.`, 'E · dl = (q/4πε₀r²) dr: steps round the charge (dθ, dφ) give nothing.', `∫ₐᵇ E · dl = (q/4πε₀)(1/r_a − 1/r_b) = ${n(I)} V, for every path.`, `Work done by the field on a test charge Q: W = Q × ${n(I)} J.`], results: [['∫ₐᵇ E · dl', `${n(I)} V`], ['∮ round any closed loop', '0']] };
    } };
  S.curlcheck = { title: 'Is this a possible electrostatic field? (Prob. 2.20)', unit: 'Unit 6', intro: 'Type each component of E as a polynomial in x, y, z (the constant k is left out).',
    inputs: [['Fx', 'Eₓ =', 'y^2', 'text'], ['Fy', 'E_y =', '2xy + z^2', 'text'], ['Fz', 'E_z =', '2yz', 'text']],
    solve(v) {
      const F = [parsePoly(v.Fx), parsePoly(v.Fy), parsePoly(v.Fz)];
      const cu = [add(d(F[2], 'y'), neg(d(F[1], 'z'))), add(d(F[0], 'z'), neg(d(F[2], 'x'))), add(d(F[1], 'x'), neg(d(F[0], 'y')))], div = add(d(F[0], 'x'), d(F[1], 'y'), d(F[2], 'z'));
      const ok = cu.every(c => !tidy(c).length);
      return { steps: [`(∇ × E)ₓ = ∂E_z/∂y − ∂E_y/∂z = ${show(cu[0])}`, `(∇ × E)_y = ∂Eₓ/∂z − ∂E_z/∂x = ${show(cu[1])}`, `(∇ × E)_z = ∂E_y/∂x − ∂Eₓ/∂y = ${show(cu[2])}`, ok ? 'The curl is zero everywhere, so this can be an electrostatic field.' : 'The curl is not zero, so this cannot be an electrostatic field.', ok ? `Its charge density: ρ = ε₀ ∇ · E = ε₀k(${show(div)})` : 'No charge distribution at rest can produce it.'],
        results: [['∇ × E', cu.map((c, i) => `(${show(c)}) ${['x̂', 'ŷ', 'ẑ'][i]}`).join(' + ')], ['Verdict', ok ? 'possible electrostatic field' : 'impossible'], ...(ok ? [['ρ', `ε₀k(${show(div)})`]] : [])] };
    } };
  Object.entries({ fluxsolve: [5], gausssym: [6], gaussmore: [6], lineE: [7], curlcheck: [7] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  /* ---- Griffiths 2.3: electric potential ---- */
  S.vgrad = { title: 'From V to E and ρ (E = −∇V, Poisson)', unit: 'Unit 7', intro: 'Type V as a polynomial in x, y, z (volts, metres).',
    inputs: [['V', 'V(x, y, z) =', 'x^2 - y^2 + 3z', 'text'], ['x', 'At x =', 1], ['y', 'y =', 2], ['z', 'z =', 0]],
    solve(v) {
      const P = parsePoly(v.V), G = ['x', 'y', 'z'].map(c => neg(d(P, c))), lap = add(d(d(P, 'x'), 'x'), d(d(P, 'y'), 'y'), d(d(P, 'z'), 'z'));
      const at = Q => evalP(Q, v.x, v.y, v.z), E = G.map(at), L = at(lap);
      return { steps: [`Eₓ = −∂V/∂x = ${show(G[0])}`, `E_y = −∂V/∂y = ${show(G[1])}`, `E_z = −∂V/∂z = ${show(G[2])}`, `At the point: E = ${vec(E, 'V/m')}, V = ${n(at(P))} V`, `∇²V = ${show(lap)}, so ρ = −ε₀∇²V = ${n(-EPS0 * L)} C/m³ at the point.`, tidy(lap).length ? 'ρ ≠ 0 here: V obeys Poisson\'s equation, not Laplace\'s.' : '∇²V = 0: V obeys Laplace\'s equation; the region is free of charge.'],
        results: [['E', `(${show(G[0])}) x̂ + (${show(G[1])}) ŷ + (${show(G[2])}) ẑ`], ['E at the point', vec(E, 'V/m')], ['ρ at the point', `${n(-EPS0 * L)} C/m³`]] };
    } };
  S.vsphere = { title: 'Potential of a shell, ball or long wire (Ex. 2.7, Probs. 2.21, 2.22)', unit: 'Unit 7', intro: 'Charge in nC (λ in nC/m for the wire); distances in metres.',
    inputs: [['g', 'Charge distribution', 'shell', 'select', [['shell', 'Spherical shell, radius R (Ex. 2.7)'], ['ball', 'Uniform solid ball, radius R (Prob. 2.21)'], ['wire', 'Infinite line λ, reference at distance a (Prob. 2.22)']]],
      ['q', 'q (nC), or λ (nC/m)', 3], ['R', 'Radius R, or reference distance a (m)', 1], ['r', 'Distance r or s of the point (m)', 0.5]],
    solve(v) {
      const q = v.q * 1e-9, R = v.R, r = v.r, st = []; if (R <= 0 || r < 0) throw new Error('Radii must be positive.');
      let V;
      if (v.g === 'shell') { st.push('Gauss: E = kq/r² outside, 0 inside. Reference point at infinity.'); V = K * q / Math.max(r, R); st.push(r >= R ? `Outside: V = −∫∞ʳ kq/r′² dr′ = kq/r = ${n(V)} V` : `Inside: V = −∫∞ᴿ kq/r′² dr′ − ∫ᴿʳ 0 dr′ = kq/R = ${n(V)} V. E = 0 here but V is not zero.`); }
      else if (v.g === 'ball') { st.push('Gauss: E = kq/r² outside, kqr/R³ inside. Reference point at infinity.'); V = r >= R ? K * q / r : K * q * (3 - r * r / (R * R)) / (2 * R); st.push(r >= R ? `Outside: V = kq/r = ${n(V)} V` : `Inside: V = kq/R − ∫ᴿʳ kqr′/R³ dr′ = (kq/2R)(3 − r²/R²) = ${n(V)} V`); st.push(`At the centre V = 3kq/(2R) = ${n(1.5 * K * q / R)} V.`); }
      else { if (r <= 0) throw new Error('s must be positive for the wire.'); st.push('E = λ/(2πε₀s) ŝ. Infinity cannot be the reference (the charge extends to infinity); use V = 0 at s = a.'); V = -2 * K * q * Math.log(r / R); st.push(`V(s) = −∫ₐˢ λ/(2πε₀s′) ds′ = −(λ/2πε₀) ln(s/a) = ${n(V)} V`); }
      return { steps: st, results: [['V at the point', `${n(V)} V`]] };
    } };
  S.vcont = { title: 'Potential on the axis of a ring, disk or line (Prob. 2.25)', unit: 'Unit 7', intro: 'Total charge q in nC; distances in metres. Then E = −dV/dz on the axis.',
    inputs: [['g', 'Shape', 'ring', 'select', [['ring', 'Ring of radius R'], ['disk', 'Disk of radius R, uniform σ'], ['line', 'Segment of length 2L, point above its midpoint'], ['pair', 'Two charges +q at x = ±d/2 (Prob. 2.25a), point above the midpoint']]],
      ['q', 'q (nC)', 2], ['R', 'R, L or d (m)', 1], ['z', 'Height z (m)', 1.2]],
    solve(v) {
      const q = v.q * 1e-9, R = v.R, z = v.z, st = []; if (R <= 0 || z < 0) throw new Error('Sizes must be positive.');
      const h = 1e-6 * Math.max(1, z); let Vf;
      if (v.g === 'ring') { Vf = Z => K * q / Math.hypot(Z, R); st.push('Every piece of the ring is at 𝓇 = √(z² + R²): V = kq/√(z² + R²).'); }
      else if (v.g === 'disk') { Vf = Z => 2 * K * q / (R * R) * (Math.hypot(Z, R) - Math.abs(Z)); st.push('σ = q/(πR²). Add rings: V = (σ/2ε₀)(√(z² + R²) − z) = (2kq/R²)(√(z² + R²) − z).'); }
      else if (v.g === 'line') { if (z === 0) throw new Error('z must be above the line.'); Vf = Z => K * q / (2 * R) * Math.log((R + Math.hypot(Z, R)) / (Math.hypot(Z, R) - R)); st.push('λ = q/(2L). V = (λ/4πε₀) ∫ dx/√(z² + x²) from −L to L = (λ/4πε₀) ln[(L + √(z² + L²))/(√(z² + L²) − L)].'); }
      else { Vf = Z => 2 * K * q / Math.hypot(Z, R / 2); st.push('Each charge is at 𝓇 = √(z² + d²/4); the potentials simply add: V = 2kq/√(z² + d²/4).'); }
      const Vz = Vf(z), Ez = -(Vf(z + h) - Vf(Math.max(0, z - h))) / (z - h < 0 ? h : 2 * h);
      st.push(`V = ${n(Vz)} V. On the axis, symmetry makes E point along z: E_z = −dV/dz = ${n(Ez)} V/m.`);
      return { steps: st, results: [['V', `${n(Vz)} V`], ['E on the axis', `${n(Ez)} V/m ẑ`]] };
    } };
  S.bcsolve = { title: 'Boundary conditions at a surface charge', unit: 'Unit 7', intro: 'The surface is the xy plane; "above" is +z. Fields in V/m, σ in nC/m².',
    inputs: [['g', 'Find', 'below', 'select', [['below', 'E just below, given E just above and σ'], ['sigma', 'σ, given E just above and just below']]],
      ['ax', 'E above: x', 450], ['ay', 'E above: y', 0], ['az', 'E above: z', 1101], ['s', 'σ (nC/m²)', 10], ['bx', 'E below: x', 450], ['by', 'E below: y', 0], ['bz', 'E below: z', -28]],
    show: { s: v => v.g === 'below', bx: v => v.g === 'sigma', by: v => v.g === 'sigma', bz: v => v.g === 'sigma' },
    solve(v) {
      const st = [];
      if (v.g === 'below') { const j = v.s * 1e-9 / EPS0, B = [v.ax, v.ay, v.az - j]; st.push('Tangential parts (x, y) are continuous: they are the same below.', `Normal part jumps by σ/ε₀ = ${n(j)} V/m: E⊥_below = E⊥_above − σ/ε₀ = ${n(v.az)} − ${n(j)} = ${n(B[2])} V/m.`); return { steps: st, results: [['E just below', vec(B, 'V/m')]] }; }
      const s = EPS0 * (v.az - v.bz); if (Math.abs(v.ax - v.bx) > 1e-9 * Math.max(1, Math.abs(v.ax)) || Math.abs(v.ay - v.by) > 1e-9 * Math.max(1, Math.abs(v.ay))) st.push('Warning: the tangential parts differ, which is impossible for an electrostatic field (∮E · dl = 0 across the surface).');
      st.push(`σ = ε₀(E⊥_above − E⊥_below) = ε₀(${n(v.az)} − ${n(v.bz)}) = ${n(s)} C/m².`);
      return { steps: st, results: [['σ', `${n(s)} C/m² = ${n(s * 1e9)} nC/m²`]] };
    } };
  Object.entries({ superpos: [1, 3, 11], vgrad: [8, 10], vsphere: [9], vcont: [11], bcsolve: [12] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  /* ---- Griffiths 2.4: work and energy ---- */
  S.workq = { title: 'Work to move a test charge (W = Q ΔV)', unit: 'Unit 8', intro: 'Charges in nC, distances in metres. The source is a point charge q at the origin.',
    inputs: [['g', 'Given', 'radii', 'select', [['radii', 'Source q; Q moves from distance a to distance b'], ['inf', 'Source q; Q comes in from infinity to distance b'], ['dv', 'Q moves through a potential difference V(b) − V(a)']]],
      ['q', 'Source charge q (nC)', 3], ['Q', 'Moving charge Q (nC); use −0.00000016 for an electron', 1], ['a', 'Start distance a (m)', 2], ['b', 'End distance b (m)', 0.8], ['dv', 'V(b) − V(a) (V)', 100]],
    show: { q: v => v.g !== 'dv', a: v => v.g === 'radii', b: v => v.g !== 'dv', dv: v => v.g === 'dv' },
    solve(v) {
      const Q = v.Q * 1e-9, st = []; let dV;
      if (v.g === 'dv') { dV = v.dv; st.push(`Given V(b) − V(a) = ${n(dV)} V.`); }
      else { if (v.b <= 0 || (v.g === 'radii' && v.a <= 0)) throw new Error('Distances must be positive.'); const q = v.q * 1e-9, Vb = K * q / v.b, Va = v.g === 'inf' ? 0 : K * q / v.a; dV = Vb - Va; st.push(`V = kq/r: V(b) = ${n(Vb)} V, V(a) = ${v.g === 'inf' ? '0 (at infinity)' : n(Va) + ' V'}.`); }
      const W = Q * dV; st.push(`W = Q[V(b) − V(a)] = (${n(Q)})(${n(dV)}) = ${n(W)} J, whatever the path.`);
      st.push(W > 0 ? 'Positive: you must push; the energy is stored in the system.' : W < 0 ? 'Negative: the field does the work; let go and Q gains this much kinetic energy.' : 'Zero work.');
      return { steps: st, results: [['Work W', `${n(W)} J = ${n(W / QE)} eV`], ['ΔV', `${n(dV)} V`]] };
    } };
  S.assemble4 = { title: 'Energy to assemble point charges (Prob. 2.31)', unit: 'Unit 8', intro: 'Up to four charges in the xy plane. Charges in nC, positions in metres. Leave a charge at 0 to drop it.',
    inputs: [['q1', 'q₁ (nC)', -1], ['p1', 'q₁ at (x, y)', '0, 1', 'text'], ['q2', 'q₂ (nC)', 1], ['p2', 'q₂ at (x, y)', '1, 1', 'text'], ['q3', 'q₃ (nC)', -1], ['p3', 'q₃ at (x, y)', '1, 0', 'text'], ['q4', 'q₄ (nC)', 1], ['p4', 'q₄ at (x, y)', '0, 0', 'text']],
    solve(v) {
      const C = [1, 2, 3, 4].map(i => ({ i, q: v['q' + i] * 1e-9, p: String(v['p' + i]).split(',').map(num) })).filter(c => c.q !== 0);
      C.forEach(c => { if (c.p.length !== 2 || c.p.some(x => !isFinite(x))) throw new Error(`Write the position of q${c.i} as x, y.`); });
      const st = []; let W = 0, last = 0;
      C.forEach((c, j) => { let w = 0; for (let k = 0; k < j; k++) { const d = Math.hypot(c.p[0] - C[k].p[0], c.p[1] - C[k].p[1]); if (d === 0) throw new Error('Two charges are at the same point.'); w += K * c.q * C[k].q / d; } st.push(j === 0 ? `Bring in q${c.i}: no field yet, W = 0.` : `Bring in q${c.i}: W = q${c.i} × (potential of the charges already there) = ${n(w)} J.`); W += w; last = w; });
      let half = 0; C.forEach(c => { let Vi = 0; C.forEach(o => { if (o !== c) Vi += K * o.q / Math.hypot(c.p[0] - o.p[0], c.p[1] - o.p[1]); }); half += 0.5 * c.q * Vi; });
      st.push(`Total W = Σ over pairs kqᵢqⱼ/𝓇ᵢⱼ = ${n(W)} J.`, `Check: ½ Σ qᵢV(rᵢ) = ${n(half)} J (the same).`);
      return { steps: st, results: [['Work to bring in the last charge', `${n(last)} J`], ['Total energy of the configuration', `${n(W)} J`]] };
    } };
  S.stringcut = { title: 'Two charges fly apart when the string is cut (Prob. 2.32)', unit: 'Unit 8', intro: 'Charges in μC, masses in grams, string length in metres.',
    inputs: [['qa', 'q_A (μC)', 2], ['qb', 'q_B (μC)', 3], ['ma', 'm_A (g)', 1], ['mb', 'm_B (g)', 2], ['a', 'String length a (m)', 0.1]],
    solve(v) {
      const qa = v.qa * 1e-6, qb = v.qb * 1e-6, ma = v.ma * 1e-3, mb = v.mb * 1e-3; if (ma <= 0 || mb <= 0 || v.a <= 0) throw new Error('Masses and length must be positive.'); const W = K * qa * qb / v.a;
      if (W <= 0) throw new Error('With unlike charges the particles attract and do not fly apart.');
      const va = Math.sqrt(2 * mb * W / (ma * (ma + mb))), vb = ma * va / mb;
      return { steps: [`Stored energy W = kq_Aq_B/a = ${n(W)} J.`, 'Energy: ½m_Av_A² + ½m_Bv_B² = W. Momentum (they start at rest): m_Av_A = m_Bv_B.', `v_A = √[2m_B W/(m_A(m_A + m_B))] = ${n(va)} m/s, v_B = (m_A/m_B)v_A = ${n(vb)} m/s.`],
        results: [['v_A', `${n(va)} m/s`], ['v_B', `${n(vb)} m/s`]] };
    } };
  S.fieldenergy = { title: 'Energy stored in the field (Ex. 2.9, Probs. 2.34, 2.36)', unit: 'Unit 8', intro: 'Charge in nC, radii in metres. W = (ε₀/2)∫E² dτ over all space.',
    inputs: [['g', 'Charge distribution', 'shell', 'select', [['shell', 'Spherical shell, radius R (Ex. 2.9)'], ['ball', 'Uniform solid sphere, radius R (Prob. 2.34)'], ['two', 'Shells: +q at R, −q at R₂ (Prob. 2.36)'], ['scale', 'Shell: what if every charge is multiplied by λ?']]],
      ['q', 'q (nC)', 2], ['R', 'R (m)', 0.5], ['R2', 'R₂ (m), or λ', 1], ['a', 'Energy inside radius a (m)', 1]],
    show: { R2: v => v.g === 'two' || v.g === 'scale', a: v => v.g !== 'scale' },
    solve(v) {
      const q = v.q * 1e-9, R = v.R, kq2 = K * q * q, a = v.a, st = []; if (R <= 0) throw new Error('R must be positive.'); let W, Wa;
      if (v.g === 'shell') { W = kq2 / (2 * R); Wa = a <= R ? 0 : kq2 / 2 * (1 / R - 1 / a); st.push('E = 0 inside, kq/r² outside. W = (ε₀/2)∫_R^∞ (kq/r²)² 4πr² dr = kq²/(2R).', `Check with ½∫σV da = ½ q V(R) = kq²/(2R) = ${n(W)} J.`); }
      else if (v.g === 'ball') { W = 3 * kq2 / (5 * R); Wa = a <= R ? kq2 * a ** 5 / (10 * R ** 6) : kq2 / (10 * R) + kq2 / 2 * (1 / R - 1 / a); st.push('Inside E = kqr/R³ gives kq²/(10R); outside gives kq²/(2R).', `Total W = (3/5)kq²/R = ${n(W)} J.`); }
      else if (v.g === 'two') { const b = v.R2; if (b <= R) throw new Error('R₂ must be larger than R.'); W = kq2 / 2 * (1 / R - 1 / b); Wa = a <= R ? 0 : kq2 / 2 * (1 / R - 1 / Math.min(a, b)); st.push('E = kq/r² only between the shells; zero inside R and outside R₂.', `W = (kq²/2)(1/R − 1/R₂) = ${n(W)} J.`, 'Superposition check: W₁ + W₂ + cross term = kq²/2R + kq²/2R₂ − kq²/R₂. ✓'); }
      else { const L = v.R2, W1 = kq2 / (2 * R); return { steps: [`Original shell: W = kq²/(2R) = ${n(W1)} J.`, `Charge × ${n(L)} → field × ${n(L)} → energy × ${n(L * L)} (energy is quadratic in E).`], results: [['New energy', `${n(W1 * L * L)} J`], ['Ratio', `${n(L * L)}`]] }; }
      st.push(`Energy inside radius a = ${n(a)} m: ${n(Wa)} J, which is ${n(100 * Wa / W)} % of the total.`);
      return { steps: st, results: [['Total W', `${n(W)} J`], ['Inside radius a', `${n(Wa)} J`]] };
    } };
  Object.entries({ workq: [13], assemble4: [14], stringcut: [14], fieldenergy: [15, 16] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  /* ---- Griffiths 2.5: conductors ---- */
  S.condsurf = { title: 'Conductor surface: σ, E just outside and pressure', unit: 'Unit 9', intro: 'Inside the metal E = 0, so just outside E = σ/ε₀ (normal) and the outward pressure is σ²/2ε₀.',
    inputs: [['g', 'Given', 's', 'select', [['s', 'Surface charge σ (μC/m²)'], ['E', 'Field just outside E (V/m)'], ['slab', 'A neutral slab in a field E₀ (V/m): induced σ']]], ['x', 'Value', 10]],
    solve(v) {
      let s; const st = [];
      if (v.g === 's') { s = v.x * 1e-6; st.push(`E just outside = σ/ε₀ = ${n(s / EPS0)} V/m, along the outward normal${s < 0 ? ' (pointing into the surface, since σ < 0)' : ''}.`); }
      else if (v.g === 'E') { s = EPS0 * v.x; st.push(`σ = ε₀E = ${n(s)} C/m².`); }
      else { s = EPS0 * v.x; st.push('The induced charges must cancel E₀ inside: the two faces carry ±σ with σ/ε₀ = E₀.', `σ = ε₀E₀ = ${n(s)} C/m² on the far face, −${n(s)} C/m² on the near face.`); }
      const f = s * s / (2 * EPS0); st.push(`Force per area f = σ²/(2ε₀) = ε₀E²/2 = ${n(f)} N/m², always outwards.`);
      return { steps: st, results: [['σ', `${n(s)} C/m²`], ['E just outside', `${n(s / EPS0)} V/m`], ['Outward pressure', `${n(f)} Pa`]] };
    } };
  S.shellcav = { title: 'Sphere inside a thick metal shell (Prob. 2.38)', unit: 'Unit 9', intro: 'Charge q on a metal sphere of radius R, inside a neutral metal shell (inner radius a, outer b). Charge in nC, radii in cm.',
    inputs: [['q', 'q (nC)', 2], ['R', 'R (cm)', 5], ['a', 'a (cm)', 10], ['b', 'b (cm)', 12], ['gr', 'Outer surface grounded?', 'no', 'select', [['no', 'No'], ['yes', 'Yes']]]],
    solve(v) {
      const q = v.q * 1e-9, R = v.R / 100, a = v.a / 100, b = v.b / 100; if (!(R > 0 && a > R && b > a)) throw new Error('Need 0 < R < a < b.');
      const g = v.gr === 'yes', sR = q / (4 * Math.PI * R * R), sa = -q / (4 * Math.PI * a * a), sb = g ? 0 : q / (4 * Math.PI * b * b);
      const V0 = K * q * ((g ? 0 : 1 / b) + 1 / R - 1 / a);
      return { steps: ['Charge on a conductor lives on its surface: q on the sphere.', 'A Gaussian surface inside the shell metal has E = 0, so the inner face holds −q.', g ? 'Grounded: the +q on the outer face drains away, σ_b = 0, and V = 0 at the shell.' : 'The shell is neutral, so +q appears on the outer face.',
        `V(0) = −∫ E dr from ∞: kq(${g ? '' : '1/b + '}1/R − 1/a) = ${n(V0)} V (E = 0 inside the metal and inside the sphere).`],
        results: [['σ_R, σ_a, σ_b', `${n(sR)}, ${n(sa)}, ${n(sb)} C/m²`], ['V at the centre', `${n(V0)} V`]] };
    } };
  S.hemiforce = { title: 'Force between hemispheres, or between charged plates (Probs. 2.41, 2.42)', unit: 'Unit 9', intro: 'Charge in nC; R in cm; plate area in cm².',
    inputs: [['g', 'Problem', 'hemi', 'select', [['hemi', 'Metal sphere, charge Q: force between the two halves'], ['plates', 'Two plates, each with charge Q: pressure on each']]], ['Q', 'Q (nC)', 10], ['R', 'R (cm), or plate area A (cm²)', 10]],
    solve(v) {
      const Q = v.Q * 1e-9;
      if (v.g === 'hemi') { const R = v.R / 100, s = Q / (4 * Math.PI * R * R), f = s * s / (2 * EPS0), F = Math.PI * R * R * f; return { steps: [`σ = Q/(4πR²) = ${n(s)} C/m²; pressure f = σ²/2ε₀ = ${n(f)} Pa.`, 'Add the z components over the northern half: ∫ f cos θ da = f × πR² (the shadow of the hemisphere).', `F = Q²/(32πε₀R²) = ${n(F)} N.`], results: [['Force between the halves', `${n(F)} N`]] }; }
      const A = v.R * 1e-4, E = Q / (EPS0 * A), P = EPS0 * E * E / 2;
      return { steps: ['Between the plates the two fields cancel; each charge Q sits on the outer face, σ = Q/A.', `E outside = Q/(ε₀A) = ${n(E)} V/m.`, `P = ε₀E²/2 = Q²/(2ε₀A²) = ${n(P)} Pa, pushing the plates apart.`], results: [['Pressure on each plate', `${n(P)} Pa`], ['Force on each plate', `${n(P * A)} N`]] };
    } };
  S.capenergy = { title: 'Charge and energy of a capacitor (W = ½CV²)', unit: 'Unit 9', intro: 'Given C and V, or C and Q.',
    inputs: [['g', 'Given', 'cv', 'select', [['cv', 'C and V'], ['cq', 'C and Q']]], ['C', 'C (μF)', 10], ['V', 'V (volts)', 100], ['Q', 'Q (μC)', 1000]],
    show: { V: v => v.g === 'cv', Q: v => v.g === 'cq' },
    solve(v) {
      const Cc = v.C * 1e-6; if (!(Cc > 0)) throw new Error('C must be positive.'); const Q = v.g === 'cv' ? Cc * v.V : v.Q * 1e-6, V = Q / Cc, W = Q * Q / (2 * Cc);
      return { steps: [`Q = CV: Q = ${n(Q)} C, V = ${n(V)} V.`, 'Charging: moving dq at voltage q/C costs (q/C) dq; integrating from 0 to Q gives Q²/2C.', `W = ½CV² = Q²/2C = ½QV = ${n(W)} J.`], results: [['Q', `${n(Q)} C`], ['V', `${n(V)} V`], ['Stored energy', `${n(W)} J`]] };
    } };
  Object.entries({ condsurf: [17, 19], shellcav: [18], hemiforce: [19], capacitor: [20], capenergy: [20] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  /* ---- Griffiths 5.1, 5.2: Lorentz force, currents, Biot–Savart ---- */
  S.wireforce = { title: 'Field of a long wire and the force between two wires (Eq. 5.40)', unit: 'Unit 10', intro: 'Currents in amperes (negative = opposite direction), distance in cm.',
    inputs: [['I1', 'I₁ (A)', 10], ['I2', 'I₂ (A)', 10], ['d', 'Separation d (cm)', 10], ['L', 'Length of wire 2 (m)', 1]],
    solve(v) {
      const d = v.d / 100; if (!(d > 0)) throw new Error('d must be positive.'); const B = MU0 * v.I1 / (2 * Math.PI * d), f = MU0 * v.I1 * v.I2 / (2 * Math.PI * d);
      return { steps: [`Field of wire 1 at wire 2: B = μ₀I₁/(2πd) = ${n(Math.abs(B))} T, circling wire 1.`, `Force per length: f = μ₀I₁I₂/(2πd) = ${n(Math.abs(f))} N/m.`, f > 0 ? 'Same direction: the wires attract.' : f < 0 ? 'Opposite directions: the wires repel.' : 'No force.'],
        results: [['B at wire 2', `${n(Math.abs(B))} T`], ['Force on wire 2', `${n(Math.abs(f) * v.L)} N, ${f > 0 ? 'attractive' : f < 0 ? 'repulsive' : '—'}`]] };
    } };
  S.cyclo = { title: 'Cyclotron, helix, cycloid and velocity selector (Ex. 5.1, 5.2, Prob. 5.3)', unit: 'Unit 10', intro: 'For a particle of charge q (in units of e) and mass m (in units of the proton mass).',
    inputs: [['g', 'Find', 'circle', 'select', [['circle', 'Radius, frequency and period in B'], ['helix', 'Helix: radius and pitch'], ['cycloid', 'Cycloid in crossed E and B (from rest)'], ['thomson', 'Thomson: q/m from E, B and R']]],
      ['q', 'q (units of e)', 1], ['m', 'm (proton masses; electron = 0.000544)', 1], ['B', 'B (T)', 0.1], ['v', 'Speed v (m/s)', 500000], ['a', 'Angle between v and B (°)', 60], ['E', 'E (V/m)', 50000], ['R', 'Measured radius R (cm), Thomson', 5]],
    show: { a: v => v.g === 'helix', E: v => v.g === 'cycloid' || v.g === 'thomson', R: v => v.g === 'thomson', v: v => v.g === 'circle' || v.g === 'helix', q: v => v.g !== 'thomson', m: v => v.g !== 'thomson' },
    solve(v) {
      const q = v.q * QE, m = v.m * MP, B = v.B; if (!(B > 0)) throw new Error('B must be positive.');
      if (v.g === 'thomson') { const u = v.E / B, qm = u / (B * v.R / 100); return { steps: [`No deflection with both fields: qE = quB, so u = E/B = ${n(u)} m/s.`, `With B alone: R = mu/(qB), so q/m = u/(BR) = E/(B²R) = ${n(qm)} C/kg.`, `(For the electron, e/m = 1.76 × 10¹¹ C/kg.)`], results: [['Speed', `${n(u)} m/s`], ['q/m', `${n(qm)} C/kg`]] }; }
      const w = Math.abs(q) * B / m;
      if (v.g === 'cycloid') { const R = v.E / (w * B); return { steps: [`ω = qB/m = ${n(w)} rad/s.`, `The guiding centre drifts at u = E/B = ${n(v.E / B)} m/s, perpendicular to E.`, `Wheel radius R = E/(ωB) = ${n(R)} m; the particle rises to 2R and comes to rest at cusps a distance 2πR apart.`], results: [['Drift speed', `${n(v.E / B)} m/s`], ['R', `${n(R)} m`], ['Cusp spacing', `${n(2 * Math.PI * R)} m`]] }; }
      const a = v.g === 'helix' ? v.a * Math.PI / 180 : Math.PI / 2, vp = v.v * Math.sin(a), vl = v.v * Math.cos(a), R = m * vp / (Math.abs(q) * B), T = 2 * Math.PI / w;
      return { steps: [`v⊥ = ${n(vp)} m/s${v.g === 'helix' ? `, v∥ = ${n(vl)} m/s` : ''}.`, `qv⊥B = mv⊥²/R ⇒ R = mv⊥/(qB) = ${n(R)} m.`, `ω = qB/m = ${n(w)} rad/s, period T = ${n(T)} s (independent of speed).`, ...(v.g === 'helix' ? [`Pitch = v∥T = ${n(vl * T)} m.`] : []), 'The speed never changes: the magnetic force does no work.'],
        results: [['Radius', `${n(R)} m`], ['Period', `${n(T)} s`], ...(v.g === 'helix' ? [['Pitch', `${n(vl * T)} m`]] : [['Momentum p = qBR', `${n(Math.abs(q) * B * R)} kg m/s`]])] };
    } };
  S.hangloop = { title: 'The floating loop (Ex. 5.3)', unit: 'Unit 10', intro: 'A loop of width a hangs with its lower edge in a field B and holds a mass m.',
    inputs: [['m', 'Mass m (g)', 10], ['B', 'B (T)', 0.5], ['a', 'Width a (cm)', 10], ['h', 'Height risen h (cm), if I is raised', 5]],
    solve(v) {
      const m = v.m / 1000, a = v.a / 100; if (!(v.B > 0 && a > 0)) throw new Error('B and a must be positive.'); const I = m * 9.8 / (v.B * a);
      return { steps: ['The forces on the vertical sides cancel; the lower edge feels IBa upwards (current clockwise).', `Balance: IBa = mg ⇒ I = mg/(Ba) = ${n(I)} A.`, `If the loop rises h, the work done (by the battery, not by B) is IBah = mgh = ${n(m * 9.8 * v.h / 100)} J.`], results: [['Current needed', `${n(I)} A`], ['Work to lift h', `${n(m * 9.8 * v.h / 100)} J (supplied by the battery)`]] };
    } };
  S.currdens = { title: 'Current densities (Ex. 5.4, Probs. 5.5, 5.6, 5.20)', unit: 'Unit 10', intro: 'SI units unless stated.',
    inputs: [['g', 'Problem', 'uni', 'select', [['uni', 'Uniform J in a wire of radius a'], ['ks', 'J = ks: total current'], ['disc', 'Spinning disc, σ and ω: K at radius r'], ['drift', 'Drift speed of electrons in copper']]],
      ['I', 'Current I (A), or k (A/m³), or σ (C/m²)', 1], ['a', 'Radius a or r (mm), or diameter (mm)', 1], ['w', 'ω (rad/s), disc only', 100]],
    show: { w: v => v.g === 'disc' },
    solve(v) {
      const a = v.a / 1000;
      if (v.g === 'uni') { const J = v.I / (Math.PI * a * a); return { steps: [`J = I/(πa²) = ${n(J)} A/m².`], results: [['J', `${n(J)} A/m²`]] }; }
      if (v.g === 'ks') { const I = 2 * Math.PI * v.I * a ** 3 / 3; return { steps: ['I = ∫J da = ∫₀ᵃ (ks)(2πs ds) = 2πka³/3.', `I = ${n(I)} A.`], results: [['I', `${n(I)} A`]] }; }
      if (v.g === 'disc') { const K = v.I * v.w * a; return { steps: ['The charge at radius r moves at v = ωr, so K = σv = σωr.', `K = ${n(K)} A/m.`], results: [['K', `${n(K)} A/m`]] }; }
      const nE = 8.5e28, A = Math.PI * (a / 2) ** 2, vd = v.I / (nE * QE * A);
      return { steps: ['Copper: about 8.5 × 10²⁸ free electrons per m³, so ρ = ne = 1.4 × 10¹⁰ C/m³.', `J = I/A = ${n(v.I / A)} A/m²; v = J/ρ = ${n(vd)} m/s.`, 'A snail’s pace: the signal travels fast, the electrons do not.'], results: [['Drift speed', `${n(vd)} m/s`]] };
    } };
  S.contin = { title: 'Continuity: is this a steady current? (∇ · J)', unit: 'Unit 11', intro: 'Type each component of J as a polynomial in x, y, z.',
    inputs: [['Jx', 'Jₓ =', 'x', 'text'], ['Jy', 'J_y =', '-y', 'text'], ['Jz', 'J_z =', '0', 'text']],
    solve(v) {
      const J = [parsePoly(v.Jx), parsePoly(v.Jy), parsePoly(v.Jz)], div = add(d(J[0], 'x'), d(J[1], 'y'), d(J[2], 'z')), ok = !tidy(div).length;
      return { steps: [`∇ · J = ∂Jₓ/∂x + ∂J_y/∂y + ∂J_z/∂z = ${show(div)}`, `Continuity: ∂ρ/∂t = −∇ · J = ${ok ? '0' : show(neg(div))}.`, ok ? 'No charge piles up anywhere: this can be a steady current (magnetostatics).' : 'Charge builds up or drains away, so this is not a steady current.'],
        results: [['∇ · J', show(div)], ['Steady?', ok ? 'yes' : 'no']] };
    } };
  S.bsav = { title: 'Biot–Savart: segment, loop, polygon (Ex. 5.5, 5.6, Prob. 5.8)', unit: 'Unit 11', intro: 'Current in A, lengths in cm.',
    inputs: [['g', 'Current', 'seg', 'select', [['seg', 'Straight segment: angles θ₁, θ₂ from the perpendicular'], ['loop', 'Circular loop: point on the axis at height z'], ['poly', 'Regular n-gon: field at the centre'], ['arc', 'Circular arc of angle α: field at the centre']]],
      ['I', 'I (A)', 10], ['s', 's, z or R (cm)', 5], ['R', 'Loop radius R (cm)', 10], ['t1', 'θ₁ (°)', -45], ['t2', 'θ₂ (°)', 45], ['k', 'n sides, or arc angle α (°)', 4]],
    show: { R: v => v.g === 'loop', t1: v => v.g === 'seg', t2: v => v.g === 'seg', k: v => v.g === 'poly' || v.g === 'arc' },
    solve(v) {
      const I = v.I, s = v.s / 100; let B; const st = [];
      if (v.g === 'seg') { if (!(s > 0)) throw new Error('s must be positive.'); const a = v.t1 * Math.PI / 180, b = v.t2 * Math.PI / 180; B = MU0 * I / (4 * Math.PI * s) * (Math.sin(b) - Math.sin(a)); st.push('dl′ × 𝓇̂ has size dl′ cos θ; with l′ = s tan θ and 𝓇 = s/cos θ the integral becomes ∫cos θ dθ.', `B = (μ₀I/4πs)(sin θ₂ − sin θ₁) = ${n(B)} T.`); }
      else if (v.g === 'loop') { const R = v.R / 100, z = s; B = MU0 * I * R * R / (2 * (R * R + z * z) ** 1.5); st.push('Horizontal parts cancel; each piece adds (μ₀I/4π)(dl′/𝓇²)cos θ along the axis.', `B = μ₀IR²/[2(R² + z²)^{3/2}] = ${n(B)} T.`); }
      else if (v.g === 'poly') { const k = Math.round(v.k); if (k < 3) throw new Error('n must be at least 3.'); B = MU0 * I * k * Math.sin(Math.PI / k) / (2 * Math.PI * s); st.push(`Each of the ${k} sides is a segment at distance R from the centre, running from θ = −π/n to +π/n: it gives (μ₀I/4πR) · 2 sin(π/n).`, `Add the n sides: B = nμ₀I sin(π/n)/(2πR) = ${n(B)} T (circle limit: μ₀I/2R = ${n(MU0 * I / (2 * s))} T).`); }
      else { const al = v.k * Math.PI / 180; B = MU0 * I * al / (4 * Math.PI * s); st.push('Every piece of the arc is at distance R and perpendicular to 𝓇: dB = μ₀I dl/(4πR²), and ∫dl = Rα.', `B = μ₀Iα/(4πR) = ${n(B)} T.`); }
      return { steps: st, results: [['B', `${n(B)} T = ${n(B * 1e6)} μT`]] };
    } };
  S.amperecount = { title: 'Ampère’s law: count the enclosed current (Eq. 5.44)', unit: 'Unit 12', intro: 'List the currents (A) that pierce the loop, with + for currents along your thumb when your fingers follow the loop, and those outside it.',
    inputs: [['inn', 'Currents through the loop (A, commas)', '5, -3, 2', 'text'], ['out', 'Currents outside the loop (A, commas)', '7', 'text'], ['k', 'Times the loop goes round', 1], ['s', 'If one wire at the centre of a circle: radius s (cm)', 5]],
    solve(v) {
      const list = t => String(t || '').split(/[,\s]+/).filter(Boolean).map(Number); const a = list(v.inn), b = list(v.out);
      if (a.some(isNaN) || b.some(isNaN)) throw new Error('Type the currents as numbers separated by commas.');
      const Ie = a.reduce((x, y) => x + y, 0), k = Math.round(v.k) || 1, L = MU0 * Ie * k, s = v.s / 100;
      const st = [`Each wire through the loop adds μ₀I; wires outside add nothing (dφ goes out and back, ∫dφ = 0): ${b.length ? b.join(', ') + ' A ignored.' : 'none.'}`,
        `I_enc = ${a.join(' + ').replace(/\+ -/g, '− ')} = ${n(Ie)} A.`, k !== 1 ? `The loop goes round ${k} times, so φ runs over ${k} × 2π: multiply by ${k}.` : 'The loop goes round once.', `∮B · dl = ${k !== 1 ? k + ' ' : ''}μ₀I_enc = ${n(L)} T m.`];
      if (a.length === 1 && s > 0) st.push(`For a single wire at the centre of a circle, B is the same all round: B = μ₀I/(2πs) = ${n(MU0 * Math.abs(a[0]) / (2 * Math.PI * s))} T.`);
      return { steps: st, results: [['I_enc', n(Ie) + ' A'], ['∮B · dl', n(L) + ' T m']] };
    } };
  S.divBcheck = { title: 'Is this a possible magnetic field? (∇ · B = 0, J = ∇ × B/μ₀)', unit: 'Unit 12', intro: 'Type each component of B as a polynomial in x, y, z (any units).',
    inputs: [['Bx', 'Bₓ =', 'y', 'text'], ['By', 'B_y =', '-x', 'text'], ['Bz', 'B_z =', '0', 'text']],
    solve(v) {
      const B = [parsePoly(v.Bx), parsePoly(v.By), parsePoly(v.Bz)], div = add(d(B[0], 'x'), d(B[1], 'y'), d(B[2], 'z')), ok = !tidy(div).length;
      const cu = [add(d(B[2], 'y'), neg(d(B[1], 'z'))), add(d(B[0], 'z'), neg(d(B[2], 'x'))), add(d(B[1], 'x'), neg(d(B[0], 'y')))];
      return { steps: [`∇ · B = ∂Bₓ/∂x + ∂B_y/∂y + ∂B_z/∂z = ${show(div)}`, ok ? 'The divergence is zero everywhere: B lines neither start nor end, so this can be a magnetic field (Eq. 5.50).' : 'The divergence is not zero: this would need magnetic charge (monopoles), so it cannot be a magnetostatic field.',
        `∇ × B = (${show(cu[0])}, ${show(cu[1])}, ${show(cu[2])})`, ok ? `Ampère: J = (∇ × B)/μ₀ = (${show(cu[0])}, ${show(cu[1])}, ${show(cu[2])})/μ₀. ${cu.every(c => !tidy(c).length) ? 'No current is needed here.' : ''}` : 'No current can produce it.'],
        results: [['∇ · B', show(div)], ['Possible B?', ok ? 'yes' : 'no'], ['μ₀J = ∇ × B', `(${show(cu[0])}, ${show(cu[1])}, ${show(cu[2])})`]] };
    } };
  S.ampsolve = { title: 'Ampère’s law: B for symmetric currents (Ex. 5.7–5.10, Probs. 5.14–5.16)', unit: 'Unit 12', intro: 'Current in A, lengths in cm, n in turns per cm.',
    inputs: [['g', 'Current shape', 'sol', 'select', [['wire', 'Long straight wire'], ['thick', 'Thick wire of radius a, uniform J'], ['ks', 'Thick wire of radius a, J ∝ s (Prob. 5.14b)'], ['surf', 'Thick wire, current on the surface (Prob. 5.14a)'], ['sheet', 'Infinite sheet, K = nI'], ['slab', 'Slab of half-thickness a, K = nI spread through it (Prob. 5.15)'], ['sol', 'Long solenoid, n turns per cm'], ['coax', 'Coaxial solenoids, opposite currents (Prob. 5.16)'], ['tor', 'Toroid with N turns']]],
      ['I', 'I (A)', 2], ['nn', 'n (turns per cm) or N (toroid) ', 10], ['n2', 'Outer solenoid n₂ (turns per cm)', 5], ['a', 'a or R (cm)', 2], ['b', 'Outer radius b (cm)', 4], ['s', 'Your point: s or z (cm)', 1]],
    show: { nn: v => ['sheet', 'slab', 'sol', 'coax', 'tor'].includes(v.g), n2: v => v.g === 'coax', a: v => v.g !== 'wire' && v.g !== 'sheet' && v.g !== 'tor', b: v => v.g === 'coax' },
    solve(v) {
      const I = v.I, s = Math.abs(v.s / 100), a = v.a / 100, b = v.b / 100, nn = v.nn * 100, n2 = v.n2 * 100, st = []; let B, dir = 'φ̂ (round the axis)';
      if (['wire', 'thick', 'ks', 'surf'].includes(v.g)) {
        if (!(s > 0)) throw new Error('s must be positive.');
        let Ie = I; if (s < a) Ie = v.g === 'thick' ? I * s * s / (a * a) : v.g === 'ks' ? I * s ** 3 / a ** 3 : v.g === 'surf' ? 0 : I;
        st.push('Symmetry: B circles the axis and has the same size all round a circle of radius s.', 'Amperian loop: that circle. ∮B · dl = B · 2πs.');
        if (v.g !== 'wire' && s < a) st.push(v.g === 'thick' ? `Inside, I_enc = I(s²/a²) = ${n(Ie)} A.` : v.g === 'ks' ? `J = ks with ∫₀ᵃ ks 2πs ds = I, so k = 3I/(2πa³); I_enc = I(s³/a³) = ${n(Ie)} A.` : 'Inside, the loop encloses no current: I_enc = 0.'); else st.push(`I_enc = I = ${n(I)} A.`);
        B = MU0 * Ie / (2 * Math.PI * s); st.push(`B = μ₀I_enc/(2πs) = ${n(B)} T.`);
      } else if (v.g === 'sheet') { const K = nn * I; B = MU0 * K / 2; dir = 'parallel to the sheet, ⟂ to K; opposite above and below'; st.push(`K = nI = ${n(K)} A/m.`, 'Rectangular loop through the sheet: 2Bl = μ₀Kl.', `B = μ₀K/2 = ${n(B)} T, the same at every height.`); }
      else if (v.g === 'slab') { const K = nn * I, J = K / (2 * a); B = s < a ? MU0 * J * s : MU0 * J * a; dir = 'parallel to the slab, ⟂ to J; opposite above and below'; st.push(`J = K/(2a) = ${n(J)} A/m².`, 'Rectangular loop from −z to +z: 2Bl = μ₀ J l (2z) inside, μ₀ J l (2a) outside.', `B = ${s < a ? 'μ₀Jz' : 'μ₀Ja'} = ${n(B)} T.`); }
      else if (v.g === 'sol') { B = s < a ? MU0 * nn * I : 0; dir = 'along the axis'; st.push('B runs along the axis and is zero far away; loop 1 (outside) shows B = 0 outside.', `Loop 2: BL = μ₀nIL, so B = μ₀nI = ${n(MU0 * nn * I)} T inside.`, `At s = ${n(s * 100)} cm: B = ${n(B)} T.`); }
      else if (v.g === 'coax') { if (!(a < b)) throw new Error('Need a < b.'); B = s < a ? MU0 * I * (nn - n2) : s < b ? MU0 * n2 * I : 0; dir = 'along the axis'; st.push('Each solenoid alone: μ₀nI inside, 0 outside. Add them with signs (opposite currents).', `s < a: μ₀I(n₁ − n₂) = ${n(MU0 * I * (nn - n2))} T; a < s < b: μ₀n₂I = ${n(MU0 * n2 * I)} T (the sign gives the direction); s > b: 0.`, `At your point: B = ${n(B)} T.`); }
      else { if (!(s > 0)) throw new Error('s must be positive.'); const N = v.nn; B = MU0 * N * I / (2 * Math.PI * s); st.push('B is circumferential inside the coil (the symmetry proof of Ex. 5.10).', `Circle of radius s inside the coil: B · 2πs = μ₀NI, so B = μ₀NI/(2πs) = ${n(B)} T. Outside the coil, I_enc = 0 and B = 0.`); }
      return { steps: st, results: [['B', `${n(B)} T = ${n(B * 1e3)} mT`], ['Direction', dir]] };
    } };
  S.emratio = { title: 'Electric against magnetic force (Probs. 5.13, 5.20)', unit: 'Unit 12', intro: 'Two parallel lines of charge, or two copper wires.',
    inputs: [['g', 'Case', 'lines', 'select', [['lines', 'Two line charges λ moving side by side at speed v'], ['cu', 'Two copper wires carrying I (Prob. 5.20)']]],
      ['lam', 'λ (nC/m)', 10], ['v', 'v (fraction of c)', 0.1], ['d', 'Separation d (cm)', 1], ['I', 'I (A)', 1], ['D', 'Wire diameter (mm)', 1]],
    show: { lam: v => v.g === 'lines', v: v => v.g === 'lines', I: v => v.g === 'cu', D: v => v.g === 'cu' },
    solve(v) {
      const d = v.d / 100, c = 2.998e8; if (!(d > 0)) throw new Error('d must be positive.');
      if (v.g === 'lines') { const l = v.lam * 1e-9, u = v.v * c, Fe = l * l / (2 * Math.PI * EPS0 * d), Fm = MU0 * l * l * u * u / (2 * Math.PI * d);
        return { steps: [`Electric: E = λ/(2πε₀d), so f_e = λ²/(2πε₀d) = ${n(Fe)} N/m (repulsive).`, `Magnetic: I = λv, B = μ₀λv/(2πd), so f_m = μ₀λ²v²/(2πd) = ${n(Fm)} N/m (attractive).`, `Ratio f_m/f_e = μ₀ε₀v² = v²/c² = ${n(Fm / Fe)}.`], results: [['f_e', n(Fe) + ' N/m'], ['f_m', n(Fm) + ' N/m'], ['f_m / f_e', n(Fm / Fe)]] }; }
      const r = v.D / 2000, rho = 8.5e28 * QE, lam = rho * Math.PI * r * r, u = v.I / lam, Fm = MU0 * v.I * v.I / (2 * Math.PI * d), Fe = lam * lam / (2 * Math.PI * EPS0 * d);
      return { steps: [`Copper: about 8.5 × 10²⁸ free electrons per m³, so ρ = ${n(rho)} C/m³.`, `λ = ρπr² = ${n(lam)} C/m; drift speed v = I/λ = ${n(u)} m/s (a snail’s pace).`, `Magnetic attraction: f_m = μ₀I²/(2πd) = ${n(Fm)} N/m.`, `If the positive charges were removed: f_e = λ²/(2πε₀d) = ${n(Fe)} N/m, ${n(Fe / Fm)} times larger.`],
        results: [['Drift speed', n(u) + ' m/s'], ['f_m', n(Fm) + ' N/m'], ['f_e / f_m', n(Fe / Fm)]] };
    } };
  S.Asolve = { title: 'Vector potential A (Ex. 5.11, 5.12, Probs. 5.25–5.27)', unit: 'Unit 13', intro: 'Lengths in cm.',
    inputs: [['g', 'Source', 'sol', 'select', [['sol', 'Long solenoid: n turns per cm, current I'], ['shell', 'Spinning charged shell: σ, ω'], ['uni', 'Uniform field B: A = ½ B × r'], ['sheet', 'Infinite sheet current K: A = −(μ₀K/2)|z|']]],
      ['I', 'I (A), σ (μC/m²), B (mT) or K (A/m)', 2], ['nn', 'n (turns per cm) or ω (rad/s)', 10], ['R', 'R (cm)', 3], ['s', 'Distance s, r or z (cm)', 5], ['th', 'θ (°), shell only', 90]],
    show: { nn: v => v.g === 'sol' || v.g === 'shell', R: v => v.g === 'sol' || v.g === 'shell', th: v => v.g === 'shell' },
    solve(v) {
      const R = v.R / 100, s = Math.abs(v.s / 100), st = []; let A, dir = 'φ̂';
      if (v.g === 'sol') { const B = MU0 * v.nn * 100 * v.I; A = s <= R ? B * s / 2 : B * R * R / (2 * s); st.push(`B = μ₀nI = ${n(B)} T inside, 0 outside.`, '∮A · dl = Φ: on a circle of radius s, A · 2πs = flux through the circle.', s <= R ? `Inside: A(2πs) = B(πs²), so A = Bs/2 = ${n(A)} T m.` : `Outside: A(2πs) = B(πR²), so A = BR²/(2s) = ${n(A)} T m.`); }
      else if (v.g === 'shell') { const sig = v.I * 1e-6, w = v.nn, t = v.th * Math.PI / 180; A = (s <= R ? MU0 * R * w * sig * s / 3 : MU0 * R ** 4 * w * sig / (3 * s * s)) * Math.sin(t); st.push('Eq. 5.69: A = (μ₀Rωσ/3) r sin θ inside, (μ₀R⁴ωσ/3) sin θ / r² outside, along φ̂.', `A = ${n(A)} T m.`, `Inside, B = (2/3)μ₀σRω = ${n(2 / 3 * MU0 * sig * R * w)} T, uniform and along ω.`); }
      else if (v.g === 'uni') { const B = v.I * 1e-3; A = B * s / 2; st.push('A = −½ r × B = ½ B × r. Check: ∇ · A = 0 and ∇ × A = B.', `At distance s from the axis: A = Bs/2 = ${n(A)} T m, circling the field.`); }
      else { const K = v.I; A = -MU0 * K * s / 2; dir = 'x̂ (along K)'; st.push('Prob. 5.27: A = −(μ₀K/2)|z| x̂ above and below. Then B = ∇ × A = ∓(μ₀K/2) ŷ, as in Ex. 5.8.', `At |z| = ${n(s * 100)} cm: A = ${n(A)} T m (the constant is free to choose).`); }
      return { steps: st, results: [['A', n(A) + ' T m'], ['Direction', dir]] };
    } };
  S.bcB = { title: 'Boundary conditions: B across a surface current (Eqs. 5.74–5.76)', unit: 'Unit 13', intro: 'Sheet in the xy plane, n̂ = ẑ upward. K along x (A/m). B in mT.',
    inputs: [['K', 'K (A/m, along x)', 1000], ['bx', 'B below: Bₓ (mT)', 0.5], ['by', 'B below: B_y (mT)', 0.8], ['bz', 'B below: B_z (mT)', 1]],
    solve(v) {
      const K = v.K, j = MU0 * K * 1e3, Ba = [v.bx, v.by - j, v.bz];
      return { steps: ['Pillbox (∮B · da = 0): B⊥ is continuous, so B_z above = B_z below.', 'Thin Amperian loop ⟂ to K: B∥ above − B∥ below = μ₀K for the component ⟂ to K.', `In vector form B_above − B_below = μ₀(K × n̂) = μ₀K(x̂ × ẑ) = −μ₀K ŷ = (0, ${n(-j)}, 0) mT.`, 'The component along K (here x) is continuous.'],
        results: [['B above (mT)', `(${n(Ba[0])}, ${n(Ba[1])}, ${n(Ba[2])})`], ['Jump μ₀K', n(j) + ' mT']] };
    } };
  Object.entries({ wireforce: [1, 5], lorentzsolve: [2], cyclo: [2], hangloop: [3], currdens: [3], contin: [4], bsav: [5], bsource: [5, 8], amperecount: [6], divBcheck: [7], ampsolve: [8], emratio: [9], Asolve: [10], vecpot: [10], bcB: [11] }).forEach(([id, t]) => { if (S[id]) S[id].topic = t; });
  window.SOLVERS = S; window.SolverKit = { n, subsup, dots };
  const scrH = s => s.replace(/𝓇̂/g, '<span class="scr">r̂</span>').replace(/𝓇/g, '<span class="scr">r</span>');
  window.mountSolver = function (el, id) {
    const sv = S[id]; if (!sv) { el.textContent = 'Unknown solver'; return; }
    const ins = sv.inputs.map(([k, label, val, type, opts]) => ({ k, label, val, type: type || 'num', opts }));
    el.innerHTML = scrH(`<div class="solver-head"><span class="unit">Problem solver · ${esc(sv.unit)}</span><h3>${rich(sv.title)}</h3><p class="meta">${rich(sv.intro)}</p></div>
      <form class="solver-in">${ins.map(i => `<label data-f="${i.k}" class="${i.type === 'text' || i.type === 'select' ? 'wide' : ''}"><span>${rich(i.label)}</span>${i.type === 'select'
        ? `<select name="${i.k}">${i.opts.map(([v, l]) => `<option value="${v}" ${v === i.val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`
        : `<input name="${i.k}" value="${esc(i.val)}" ${i.type === 'num' ? 'inputmode="decimal"' : 'spellcheck="false" autocomplete="off"'}>`}</label>`).join('')}
        <button class="btn">Solve</button></form>
      <div class="solver-out" aria-live="polite"></div>`);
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
        out.innerHTML = scrH(`<div class="solver-res">${r.results.map(([l, x]) => `<div><span>${rich(l)}</span><b>${rich(x)}</b></div>`).join('')}</div>
          <details class="solver-steps" open><summary>Working, step by step</summary><ol>${r.steps.map(s => `<li>${rich(s)}</li>`).join('')}</ol></details>`);
      } catch (e) { out.innerHTML = `<div class="solver-err">${esc(e.message)}</div>`; }
    };
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    form.addEventListener('input', () => { vis(); hint(); });
    form.addEventListener('change', vis);
    vis(); hint();
  };
}
