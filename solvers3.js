// Problem solvers for PHY6EJ301 Module 2 (Nanostructures). Same shape as solvers.js.
{
  const S = window.SOLVERS, n = window.SolverKit.n;
  const H = 6.62607015e-34, HB = 1.054571817e-34, M0 = 9.1093837015e-31, Q = 1.602176634e-19, HC = 1239.842, U = 1.66053907e-24; // U in grams
  const E1 = H * H / (8 * M0) / Q * 1e18, DCC = 0.142, HV = HB * 1e6 / Q * 1e9, PI = Math.PI, R3 = Math.sqrt(3); // HV = ħv_F in eV nm for v_F = 10⁶ m/s
  const pos = (v, name) => { if (!(v > 0)) throw new Error(`${name} must be greater than zero.`); };
  const nonneg = (v, name) => { if (!(v >= 0)) throw new Error(`${name} cannot be negative.`); };
  const whole = (v, name, lo = 1) => { if (!Number.isInteger(v) || v < lo) throw new Error(`${name} must be a whole number, ${lo} or more.`); };
  const eV = E => Math.abs(E) < 0.1 && E !== 0 ? n(E * 1000) + ' meV' : n(E) + ' eV';
  const deg = 180 / PI;
  const cnt = (a, b) => { const s = a * a + a * b + b * b, L = R3 * DCC * Math.sqrt(s); return { s, L, D: L / PI, th: Math.acos(Math.min(1, (2 * a + b) / (2 * Math.sqrt(s)))) * deg, type: b === 0 ? 'zigzag' : a === b ? 'armchair' : 'helical (chiral)', metal: (a - b) % 3 === 0 }; };

  S.nsclass = { title: 'Name the nanostructure: 0D, 1D, 2D or 3D', unit: 'Unit 7', intro: 'Give the three sides. A side up to 100 nm counts as nanosized.',
    inputs: [['a', 'Side 1 (nm)', 8], ['b', 'Side 2 (nm)', 8], ['c', 'Side 3 (nm)', 5000]],
    solve(v) {
      ['a', 'b', 'c'].forEach(k => pos(v[k], 'Every side')); const L = [v.a, v.b, v.c], k = L.filter(x => x > 100).length;
      return { steps: [...L.map((x, i) => `Side ${i + 1} = ${n(x)} nm: ${x > 100 ? 'long, the electron is free along it' : 'nanosized, the electron is confined'}.`), `Long directions: ${k}. So it is ${k}D.`, ['Example: nanoparticle or quantum dot.', 'Example: nanowire, nanorod or nanotube.', 'Example: nanosheet or thin film.', 'This is a bulk solid. It is a 3D nanostructure only if it is built from nanosized grains or units.'][k]], results: [['Dimension', k + 'D'], ['Nanosized directions', String(3 - k)], ['ρ(E)', ['sharp lines', '1/√E spikes', 'steps', '√E curve'][k]]] };
    } };
  S.nsconf = { title: 'Confinement energy of a sheet, a wire and a dot', unit: 'Unit 7', intro: 'E = c h²/8m*d², with c = number of nanosized directions.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['d', 'Width d (nm)', 5], ['T', 'Temperature (K)', 300]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.d, 'd'); pos(v.T, 'T'); const e = E1 / v.m / v.d ** 2, kt = 8.617333e-5 * v.T;
      return { steps: [`h²/8m*d² = 0.376/(${n(v.m)} × ${n(v.d)}²) = ${eV(e)}.`, `Sheet (1 nanosized direction): ${eV(e)}.`, `Wire (2): ${eV(2 * e)}.`, `Dot (3): ${eV(3 * e)}.`, `k_BT = ${eV(kt)}, so the sheet value is ${n(e / kt, 3)} k_BT.`], results: [['Sheet', eV(e)], ['Wire', eV(2 * e)], ['Dot', eV(3 * e)]] };
    } };
  S.nsssa = { title: 'Area of one gram (specific surface area)', unit: 'Unit 7', intro: 'S = q/ρd with q = 6 (particle), 4 (long wire), 2 (large sheet).',
    inputs: [['s', 'Shape', '6', 'select', [['6', 'Particle (sphere or cube)'], ['4', 'Long wire'], ['2', 'Large sheet']]], ['g', 'Find', 'S', 'select', [['S', 'Area from the width'], ['d', 'Width from the area']]], ['r', 'Density ρ (g/cm³)', 3.9], ['x', 'Width d (nm), or area S (m²/g)', 10]],
    solve(v) {
      pos(v.r, 'ρ'); pos(v.x, 'The value'); const q = +v.s, y = q * 1000 / v.r / v.x;
      return v.g === 'S' ? { steps: [`Area ÷ volume = ${q}/d = ${n(q / v.x)} nm⁻¹.`, 'Divide by the density to get area per mass: S = ' + q + '/ρd.', `S = ${q}/(${n(v.r)} × 10⁶ g m⁻³ × ${n(v.x)} × 10⁻⁹ m) = ${n(y)} m²/g.`], results: [['S', n(y) + ' m²/g']] }
        : { steps: [`S = ${q}/ρd gives d = ${q}/ρS.`, `d = ${q}/(${n(v.r)} × 10⁶ × ${n(v.x)}) m = ${n(y)} nm.`], results: [['d', n(y) + ' nm']] };
    } };
  S.nsgrain = { title: 'Nanosized grains: boundary share and strength', unit: 'Unit 7', intro: 'f = 1 − ((d − δ)/d)³ and Hall–Petch σ_y = σ₀ + k/√d.',
    inputs: [['d', 'Grain size d (nm)', 100], ['w', 'Boundary thickness δ (nm)', 1], ['s', 'σ₀ (MPa)', 25], ['k', 'k (MPa m^½)', 0.11]],
    solve(v) {
      pos(v.d, 'd'); pos(v.w, 'δ'); nonneg(v.s, 'σ₀'); nonneg(v.k, 'k'); if (v.w >= v.d) throw new Error('δ must be smaller than d.'); const f = 1 - ((v.d - v.w) / v.d) ** 3, y = v.s + v.k / Math.sqrt(v.d * 1e-9);
      return { steps: [`Crystal part: ((${n(v.d)} − ${n(v.w)})/${n(v.d)})³ = ${n(1 - f)}.`, `Boundary part: f = ${n(100 * f)} %.`, `1/√d = ${n(1 / Math.sqrt(v.d * 1e-9))} m^(−½).`, `σ_y = ${n(v.s)} + ${n(v.k)} × ${n(1 / Math.sqrt(v.d * 1e-9))} = ${n(y)} MPa.`, v.d < 20 ? 'Careful: below about 10 to 20 nm the grains slide, and the Hall–Petch relation no longer holds.' : 'The relation is valid for this grain size.'], results: [['Boundary share', n(100 * f) + ' %'], ['Yield stress', n(y) + ' MPa']] };
    } };
  S.nsdens = { title: 'Density of a crystal from its cell', unit: 'Unit 8', intro: 'ρ = N M/(N_A V). The starting values are for diamond.',
    inputs: [['N', 'Atoms (or molecules) in the cell', 8], ['M', 'Mass of each (g/mol)', 12], ['g', 'Cell', 'cube', 'select', [['cube', 'Cube of side a'], ['layer', 'Graphite-like: hexagon area × layer distance']]], ['a', 'Side a (nm)', 0.357], ['b', 'Bond length (nm)', 0.142], ['c', 'Layer distance (nm)', 0.335]],
    show: { a: v => v.g === 'cube', b: v => v.g !== 'cube', c: v => v.g !== 'cube' },
    solve(v) {
      pos(v.N, 'N'); pos(v.M, 'M'); let V, st; if (v.g === 'cube') { pos(v.a, 'a'); V = v.a ** 3; st = `V = a³ = ${n(V)} nm³.`; } else { pos(v.b, 'Bond length'); pos(v.c, 'Layer distance'); V = 1.5 * R3 * v.b ** 2 * v.c; st = `V = (3√3/2)d² × c = ${n(1.5 * R3 * v.b ** 2)} × ${n(v.c)} = ${n(V)} nm³. (One hexagon holds 2 atoms.)`; }
      const r = v.N * v.M * U / (V * 1e-21); return { steps: [st, `Mass in the cell = ${n(v.N)} × ${n(v.M)} × 1.66 × 10⁻²⁴ g = ${n(v.N * v.M * U)} g.`, `ρ = mass/V = ${n(r)} g/cm³.`], results: [['Density', n(r) + ' g/cm³']] };
    } };
  S.nslayer = { title: 'How many graphene layers?', unit: 'Unit 8', intro: 'Layers in graphite are 0.335 nm apart. Each square metre of one layer weighs 0.76 mg.',
    inputs: [['t', 'Thickness of the flake (nm)', 10], ['A', 'Area of the flake (μm²)', 100]],
    solve(v) {
      pos(v.t, 'Thickness'); pos(v.A, 'Area'); const N = Math.max(1, Math.round(v.t / 0.335)), at = 2 / (1.5 * R3 * DCC ** 2), m = N * v.A * 1e6 * at * 12 * U;
      return { steps: [`N = t/0.335 = ${n(v.t / 0.335)}, so about ${N} layer${N > 1 ? 's' : ''}.`, `Atoms per nm² in one layer: 2/((3√3/2) × 0.142²) = ${n(at)}.`, `Atoms in the flake: ${n(N * v.A * 1e6 * at)}.`, `Mass = ${n(m)} g.`], results: [['Layers', String(N)], ['Mass', n(m) + ' g']] };
    } };
  S.nseuler = { title: 'Fullerene C_V: pentagons, hexagons and bonds', unit: 'Unit 8', intro: 'Euler: V − E + F = 2, three bonds at every atom.',
    inputs: [['V', 'Number of atoms V', 70]],
    solve(v) {
      whole(v.V, 'V', 20); if (v.V % 2) throw new Error('V must be even, because E = 3V/2 must be a whole number.'); if (v.V === 22) throw new Error('No cage with 22 atoms exists: one hexagon and 12 pentagons cannot be joined to close.');
      const h = v.V / 2 - 10, E = 1.5 * v.V; return { steps: [`Bonds: E = 3V/2 = ${E}.`, `Faces: F = 2 − V + E = ${2 - v.V + E}.`, `Edges counted face by face: 5p + 6h = 2E = ${2 * E}, with p + h = ${2 - v.V + E}.`, `Solving: p = 12, h = V/2 − 10 = ${h}.`, v.V < 60 ? 'Below 60 atoms some pentagons must touch, so the cage is strained.' : v.V === 60 ? 'This is the smallest cage in which no two pentagons touch.' : 'This cage is larger than C₆₀.'], results: [['Pentagons', '12'], ['Hexagons', String(h)], ['Bonds', String(E)]] };
    } };
  S.nsfcc = { title: 'Crystal of fullerene molecules (FCC)', unit: 'Unit 8', intro: 'Four molecules in each cubic cell of side a.',
    inputs: [['V', 'Carbon atoms in a molecule', 60], ['a', 'Cube side a (nm)', 1.42], ['D', 'Diameter of the cage (nm)', 0.71]],
    solve(v) {
      whole(v.V, 'The number of atoms', 20); pos(v.a, 'a'); pos(v.D, 'Diameter'); const r = 4 * v.V * 12 * U / (v.a ** 3 * 1e-21), d = v.a / Math.SQRT2; if (v.D >= d) throw new Error('The cages would overlap. Use a larger cell.');
      return { steps: ['Molecules in the cell: 8 × 1/8 + 6 × 1/2 = 4.', `Mass = 4 × ${v.V} × 12 × 1.66 × 10⁻²⁴ g = ${n(4 * v.V * 12 * U)} g.`, `ρ = ${n(4 * v.V * 12 * U)}/(${n(v.a)} × 10⁻⁷ cm)³ = ${n(r)} g/cm³.`, `Nearest centres: a/√2 = ${n(d)} nm.`, `Space between two cages: ${n(d)} − ${n(v.D)} = ${n(d - v.D)} nm.`], results: [['Density', n(r) + ' g/cm³'], ['Centre to centre', n(d) + ' nm'], ['Space', n(d - v.D) + ' nm']] };
    } };
  S.nscnt = { title: 'Nanotube (a, b): diameter, angle, type and gap', unit: 'Unit 8', intro: 'D = (√3 d/π)√(a² + ab + b²), with d = 0.142 nm.',
    inputs: [['a', 'a', 10], ['b', 'b', 5]],
    solve(v) {
      whole(v.a, 'a', 0); whole(v.b, 'b', 0); const a = Math.max(v.a, v.b), b = Math.min(v.a, v.b); if (a < 3) throw new Error('The larger number must be at least 3: a thinner tube is not stable.'); const c = cnt(a, b), g = 0.8 / c.D;
      return { steps: [...(v.b > v.a ? [`(${v.a}, ${v.b}) is the mirror image of (${a}, ${b}). Use a ≥ b.`] : []), `a² + ab + b² = ${c.s}.`, `|R| = √3 × 0.142 × √${c.s} = ${n(c.L)} nm.`, `D = |R|/π = ${n(c.D)} nm.`, `cos θ = (2a + b)/(2√${c.s}) = ${n((2 * a + b) / 2 / Math.sqrt(c.s))}, so θ = ${n(c.th)}°: ${c.type}.`, `a − b = ${a - b} is ${c.metal ? '' : 'not '}a multiple of 3: ${c.metal ? (a === b ? 'metallic.' : 'metallic, apart from a very tiny gap.') : `semiconductor, E_g ≈ 0.8/D = ${n(g)} eV (λ ≈ ${n(HC / g)} nm).`}`], results: [['Diameter', n(c.D) + ' nm'], ['Chiral angle', n(c.th) + '°'], ['Type', c.type], ['Gap', c.metal ? 'about 0' : n(g) + ' eV']] };
    } };
  S.nsfind = { title: 'Which tubes have this diameter?', unit: 'Unit 8', intro: 'Lists the (a, b) nearest to a wanted diameter.',
    inputs: [['D', 'Diameter wanted (nm)', 1], ['t', 'Kind', 'any', 'select', [['any', 'Any'], ['m', 'Metallic'], ['s', 'Semiconducting'], ['z', 'Zigzag'], ['r', 'Armchair']]]],
    solve(v) {
      if (!(v.D >= 0.3 && v.D <= 5)) throw new Error('Choose a diameter from 0.3 to 5 nm.'); const s = (v.D * PI / R3 / DCC) ** 2, L = [], M = Math.ceil(Math.sqrt(s)) + 3; for (let a = 3; a <= M; a++) for (let b = 0; b <= a; b++) { const c = cnt(a, b); if (v.t === 'any' || (v.t === 'm' && c.metal) || (v.t === 's' && !c.metal) || (v.t === 'z' && b === 0) || (v.t === 'r' && a === b)) L.push([Math.abs(c.D - v.D), a, b, c]); }
      L.sort((p, q) => p[0] - q[0]); const b = L[0]; return { steps: [`We need a² + ab + b² = (πD/√3 d)² = ${n(s)}.`, ...L.slice(0, 5).map(([, x, y, c]) => `(${x}, ${y}): D = ${n(c.D)} nm, ${c.type}, ${c.metal ? 'metallic' : 'semiconductor'}.`)], results: [['Nearest', `(${b[1]}, ${b[2]})`], ['Its diameter', n(b[3].D) + ' nm']] };
    } };
  S.nsmulti = { title: 'Multi-wall tube: number of walls', unit: 'Unit 8', intro: 'Walls are 0.334 nm apart.',
    inputs: [['i', 'Inner diameter (nm)', 2], ['o', 'Outer diameter (nm)', 10]],
    solve(v) {
      pos(v.i, 'Inner diameter'); pos(v.o, 'Outer diameter'); if (v.o < v.i) throw new Error('The outer diameter must not be smaller than the inner one.'); const x = (v.o - v.i) / 0.668, N = Math.round(x) + 1;
      return { steps: ['Each extra wall adds 2 × 0.334 = 0.668 nm to the diameter.', `Extra walls: (${n(v.o)} − ${n(v.i)})/0.668 = ${n(x)}.`, `Walls = extra walls + 1 ≈ ${N}.`], results: [['Walls', String(N)]] };
    } };
  S.nspull = { title: 'Pulling a nanotube: load and stretch', unit: 'Unit 8', intro: 'A mechanics problem: stress = Y × strain. The wall is taken as 0.34 nm thick.',
    inputs: [['D', 'Tube diameter (nm)', 1.4], ['Y', 'Young’s modulus (TPa)', 1], ['e', 'Strain (%)', 1], ['N', 'Number of tubes side by side', 1e9]],
    solve(v) {
      pos(v.D, 'D'); pos(v.Y, 'Y'); pos(v.e, 'Strain'); pos(v.N, 'The number'); if (v.e > 20) throw new Error('A nanotube breaks before this strain. Use a value up to 20 %.'); const A = PI * v.D * 0.34 * 1e-18, s = v.Y * 1e12 * v.e / 100, F = s * A;
      return { steps: [`Wall area: A = πD × 0.34 nm = ${n(A * 1e18)} nm².`, `Stress = Y × strain = ${n(s / 1e9)} GPa.`, `Force on one tube = ${n(F * 1e9)} nN.`, `${n(v.N)} tubes carry ${n(F * v.N)} N, the weight of ${n(F * v.N / 9.8)} kg.`], results: [['Force on one tube', n(F * 1e9) + ' nN'], ['All tubes', n(F * v.N) + ' N'], ['Load', n(F * v.N / 9.8) + ' kg']] };
    } };
  S.nsgraph = { title: 'Graphene: Fermi energy and electron density', unit: 'Unit 8', intro: 'E_F = ħv_F √(πn), v_F = 10⁶ m/s.',
    inputs: [['g', 'Given', 'n', 'select', [['n', 'Electrons per cm²'], ['E', 'Fermi energy (eV)']]], ['x', 'Value', 1e12]],
    solve(v) {
      pos(v.x, 'The value'); const N = v.g === 'n' ? v.x * 1e-14 : v.x ** 2 / PI / HV ** 2, k = Math.sqrt(PI * N), E = HV * k; if (E > 1.5) throw new Error('E = ħv_F k holds only up to about 1 eV. Use a smaller value.');
      return { steps: [`ħv_F = ${n(HV)} eV nm.`, ...(v.g === 'n' ? [`k_F = √(πn) = √(π × ${n(N)}) = ${n(k)} nm⁻¹.`, `E_F = ħv_F k_F = ${eV(E)}.`] : [`k_F = E_F/ħv_F = ${n(k)} nm⁻¹.`, `n = k_F²/π = ${n(N)} nm⁻² = ${n(N * 1e14)} cm⁻².`]), `ρ(E_F) = 2E_F/π(ħv_F)² = ${n(2 * E / PI / HV ** 2)} per eV per nm².`], results: [['E_F', eV(E)], ['n', n(N * 1e14) + ' cm⁻²'], ['k_F', n(k) + ' nm⁻¹']] };
    } };
  S.nssheet = { title: 'Graphene strip: mass and breaking load', unit: 'Unit 8', intro: 'A mechanics problem. Graphene breaks at about 42 N per metre of width.',
    inputs: [['w', 'Width (cm)', 1], ['l', 'Length (cm)', 10], ['s', 'Strength (N/m)', 42]],
    solve(v) {
      ['w', 'l', 's'].forEach(k => pos(v[k], 'Every value')); const m = v.w * v.l * 1e-4 * 0.761e-3, F = v.s * v.w / 100; // m in grams
      return { steps: [`Area = ${n(v.w * v.l)} cm². Mass = area × 0.76 mg/m² = ${n(m * 1e6)} μg.`, `Breaking force = strength × width = ${n(v.s)} × ${n(v.w / 100)} = ${n(F)} N.`, `This is the weight of ${n(F / 9.8 * 1000)} g.`, `Load ÷ own mass = ${n(F / 9.8 * 1000 / m)}.`], results: [['Load', n(F / 9.8 * 1000) + ' g'], ['Own mass', n(m * 1e6) + ' μg']] };
    } };
  S.nslandau = { title: 'Magnetic levels: graphene and an ordinary sheet', unit: 'Unit 8', intro: 'Graphene: E_N = v_F√(2eħBN). Ordinary sheet: spacing ħeB/m*.',
    inputs: [['B', 'Magnetic field (T)', 10], ['N', 'Level N', 1], ['m', 'm*/m₀ of the ordinary sheet', 0.067], ['T', 'Temperature (K)', 300]],
    solve(v) {
      pos(v.B, 'B'); whole(v.N, 'N'); pos(v.m, 'Mass'); pos(v.T, 'T'); const E = N => 1e6 * Math.sqrt(2 * Q * HB * v.B * N) / Q, c = HB * v.B / (v.m * M0), kt = 8.617333e-5 * v.T;
      return { steps: [`Graphene: E_${v.N} = 10⁶ × √(2eħ × ${n(v.B)} × ${v.N}) = ${n(E(v.N) * 1000)} meV.`, `First gap, N = 0 to 1: ${n(E(1) * 1000)} meV = ${n(E(1) / kt, 3)} k_BT.`, `Ordinary sheet: ħeB/m* = ${n(c * 1000)} meV = ${n(c / kt, 3)} k_BT.`, E(1) > 3 * kt ? 'The gap of graphene is well above k_BT, so the quantum Hall effect can be seen.' : 'Heat smears out the levels at this temperature.'], results: [['Graphene E_N', n(E(v.N) * 1000) + ' meV'], ['Ordinary spacing', n(c * 1000) + ' meV'], ['k_BT', n(kt * 1000) + ' meV']] };
    } };
  S.nsmof = { title: 'Density and empty space of a cubic MOF', unit: 'Unit 9', intro: 'One node and three linkers belong to each cube of side L.',
    inputs: [['m', 'Framework', '1', 'select', [['1', 'One ring (MOF-5)'], ['2', 'Two rings'], ['3', 'Three rings'], ['own', 'Own values']]], ['M', 'Mass of one node + 3 linkers (g/mol)', 770], ['L', 'Node to node L (nm)', 1.29]],
    show: { M: v => v.m === 'own', L: v => v.m === 'own' },
    solve(v) {
      const [L, M] = { 1: [1.29, 769.9], 2: [1.71, 998.2], 3: [2.15, 1226.5], own: [v.L, v.M] }[v.m]; pos(L, 'L'); pos(M, 'Mass'); const r = M * U / (L ** 3 * 1e-21);
      return { steps: [`Mass in one cube = ${n(M)} × 1.66 × 10⁻²⁴ g = ${n(M * U)} g.`, `Volume = L³ = ${n(L ** 3)} nm³ = ${n(L ** 3 * 1e-21)} cm³.`, `ρ = ${n(r)} g/cm³.`, `One gram fills ${n(1 / r)} cm³.`, r < 1 ? 'Lighter than water.' : 'Heavier than water.'], results: [['Density', n(r) + ' g/cm³'], ['Volume of 1 g', n(1 / r) + ' cm³']] };
    } };
  S.nsgas = { title: 'Gas held on an inner surface', unit: 'Unit 9', intro: 'One layer of molecules on a large inner area.',
    inputs: [['S', 'Inner area (m²/g)', 3000], ['a', 'Area of one molecule (nm²)', 0.13], ['M', 'Molar mass of the gas (g/mol)', 2], ['f', 'Share of the area covered (%)', 50], ['m', 'Mass of MOF (kg)', 1]],
    solve(v) {
      ['S', 'a', 'M', 'f', 'm'].forEach(k => pos(v[k], 'Every value')); if (v.f > 100) throw new Error('The share cannot be more than 100 %.'); const N = v.S * 1e18 * v.f / 100 / v.a, g = N * v.M * U;
      return { steps: [`Molecules on one gram: ${n(v.S)} × 10¹⁸ nm² × ${n(v.f / 100)}/${n(v.a)} = ${n(N)}.`, `Their mass: ${n(N)} × ${n(v.M)} × 1.66 × 10⁻²⁴ g = ${n(g)} g for each gram of MOF.`, `On ${n(v.m)} kg: ${n(g * v.m * 1000)} g of gas.`], results: [['Gas per gram', n(g) + ' g'], ['Weight per cent (gas/MOF)', n(100 * g) + ' %'], ['Total', n(g * v.m * 1000) + ' g']] };
    } };
  S.nscore = { title: 'Core–shell particle: volume, mass and density', unit: 'Unit 9', intro: 'Shell share f = 1 − (r/(r + t))³. For a hollow particle set the core density to 0.',
    inputs: [['r', 'Core radius r (nm)', 50], ['t', 'Shell thickness t (nm)', 5], ['c', 'Core density (g/cm³)', 2], ['s', 'Shell density (g/cm³)', 19.3]],
    solve(v) {
      pos(v.r, 'r'); pos(v.t, 't'); nonneg(v.c, 'Core density'); pos(v.s, 'Shell density'); const R = v.r + v.t, x = (v.r / R) ** 3, V = 4 / 3 * PI * R ** 3, d = x * v.c + (1 - x) * v.s, m = V * 1e-21 * d;
      return { steps: [`Whole radius R = ${n(R)} nm.`, `Core share: (r/R)³ = ${n(x)}.`, `Shell share: f = ${n(100 * (1 - x))} %.`, `Average density = ${n(x)} × ${n(v.c)} + ${n(1 - x)} × ${n(v.s)} = ${n(d)} g/cm³.`, `Mass of one particle = ${n(m)} g.`, `Mass share of the shell = ${n(100 * (1 - x) * v.s / d)} %.`], results: [['Shell, volume share', n(100 * (1 - x)) + ' %'], ['Average density', n(d) + ' g/cm³'], ['Mass', n(m) + ' g']] };
    } };
  S.nsshell = { title: 'Gold shell on silica: colour of the plasmon', unit: 'Unit 9', intro: 'Simple model for particles much smaller than the wavelength: free electrons in gold, silica core (ε = 2.04), water outside (ε = 1.77).',
    inputs: [['r', 'Core radius (nm)', 20], ['t', 'Shell thickness (nm)', 4]],
    solve(v) {
      pos(v.r, 'Core radius'); pos(v.t, 'Shell thickness'); const x = v.r / (v.r + v.t); if (x > 0.97) throw new Error('The shell is too thin for this model. Make it thicker.'); const l = window.NanoShell.shellRes(x, 2.04), s = window.NanoShell.shellRes(0, 2.04);
      return { steps: [`Core ÷ whole radius x = ${n(x)}.`, `The electrons of the inner and outer faces of the shell pull on each other. The thinner the shell, the stronger this is and the lower the frequency.`, `The model gives resonance at λ ≈ ${n(l, 3)} nm (${l < 780 ? 'visible' : 'near infrared'}).`, `A solid gold ball in the same model: ${n(s, 3)} nm.`, 'Real particles larger than about 50 nm lie further to the red.'], results: [['Resonance', n(l, 3) + ' nm'], ['Shift from a solid ball', n(l - s, 3) + ' nm']] };
    } };
  S.nsneg = { title: 'Refraction with any sign of ε and μ', unit: 'Unit 9', intro: 'Light comes from air. sin θ₁ = n sin θ₂.',
    inputs: [['e', 'ε_r', -2], ['u', 'μ_r', -1.125], ['i', 'Angle of incidence (°)', 45]],
    solve(v) {
      if (v.e === 0 || v.u === 0) throw new Error('ε_r and μ_r must not be zero.'); if (v.i < 0 || v.i >= 90) throw new Error('The angle must be from 0° to below 90°.'); const p = v.e * v.u;
      if (p < 0) return { steps: [`ε_r μ_r = ${n(p)} is negative, so n is imaginary.`, `Only ${v.e < 0 ? 'ε' : 'μ'} is negative (${v.e < 0 ? 'ENG' : 'MNG'}): no wave travels inside. It dies away and the light is reflected.`], results: [['n', 'imaginary'], ['Refracted ray', 'none']] };
      const N = Math.sign(v.e) * Math.sqrt(p), s = Math.sin(v.i / deg) / N; const st = [`ε_r μ_r = ${n(p)}.`, `Both are ${N < 0 ? 'negative, so take the negative root' : 'positive'}: n = ${n(N)}.`, `sin θ₂ = sin ${n(v.i)}°/n = ${n(s)}.`];
      if (Math.abs(s) > 1) return { steps: [...st, 'This is larger than 1 in size: total reflection.'], results: [['n', n(N)], ['Refracted ray', 'none']] };
      const b = Math.asin(s) * deg; return { steps: [...st, `θ₂ = ${n(b)}°.`, N < 0 ? 'Negative angle: the ray is on the same side of the normal as the incoming ray.' : 'Positive angle: the ray is on the other side of the normal, as in glass.'], results: [['n', n(N)], ['θ₂', n(b) + '°']] };
    } };
  S.nslens = { title: 'Flat lens with n = −1', unit: 'Unit 9', intro: 'Object distance + image distance = thickness of the slab.',
    inputs: [['d', 'Thickness of the slab (cm)', 6], ['a', 'Object distance (cm)', 2]],
    solve(v) {
      pos(v.d, 'Thickness'); pos(v.a, 'Object distance'); const b = v.d - v.a; if (b <= 0) return { steps: ['With n = −1 every ray turns back at the same angle, θ₂ = −θ₁.', `The rays would meet ${n(v.a)} cm behind the first face, but the slab is only ${n(v.d)} cm thick.`, 'So they do not meet inside, and no real image forms behind the slab.'], results: [['Real image', 'none']] };
      return { steps: ['With n = −1 every ray turns back at the same angle, θ₂ = −θ₁.', `First image: ${n(v.a)} cm behind the first face, inside the slab.`, `From there to the second face: ${n(v.d)} − ${n(v.a)} = ${n(b)} cm.`, `Second image: ${n(b)} cm behind the slab.`], results: [['Image inside', n(v.a) + ' cm'], ['Image behind the slab', n(b) + ' cm']] };
    } };
  S.nssrr = { title: 'Split-ring resonator: frequency', unit: 'Unit 9', intro: 'f₀ = 1/(2π√(LC)).',
    inputs: [['L', 'Inductance L (nH)', 0.1], ['C', 'Capacitance C (fF)', 10], ['a', 'Size of one unit (mm)', 0.2]],
    solve(v) {
      ['L', 'C', 'a'].forEach(k => pos(v[k], 'Every value')); const f = 1 / (2 * PI * Math.sqrt(v.L * 1e-9 * v.C * 1e-15)), l = 299792458 / f * 1000;
      return { steps: [`LC = ${n(v.L * v.C * 1e-24)} s².`, `f₀ = ${n(f / 1e9)} GHz.`, `λ = c/f₀ = ${n(l)} mm.`, `λ ÷ unit size = ${n(l / v.a)}. ${l / v.a >= 5 ? 'The unit is much smaller than the wavelength, so the wave sees a smooth material.' : 'The unit is not small compared with the wavelength: this is not a good metamaterial.'}`], results: [['f₀', n(f / 1e9) + ' GHz'], ['λ', n(l) + ' mm'], ['λ ÷ unit', n(l / v.a)]] };
    } };
  const wet = a => a > 150 ? 'superhydrophobic' : a > 90 ? 'hydrophobic' : a >= 20 ? 'hydrophilic' : 'superhydrophilic';
  S.nsyoung = { title: 'Young’s equation: contact angle', unit: 'Unit 9', intro: 'cos θ = (γ_SA − γ_SL)/γ.',
    inputs: [['a', 'γ_SA, solid–air (mN/m)', 25], ['l', 'γ_SL, solid–liquid (mN/m)', 43.6], ['g', 'γ, liquid–air (mN/m)', 72]],
    solve(v) {
      nonneg(v.a, 'γ_SA'); nonneg(v.l, 'γ_SL'); pos(v.g, 'γ'); const c = (v.a - v.l) / v.g; if (c >= 1) return { steps: [`(γ_SA − γ_SL)/γ = ${n(c)}, which is 1 or more.`, 'The forces cannot balance: the liquid spreads over the whole surface.'], results: [['θ', '0° (complete wetting)']] }; if (c <= -1) return { steps: [`(γ_SA − γ_SL)/γ = ${n(c)}, which is −1 or less.`, 'The drop does not stick at all.'], results: [['θ', '180°']] };
      const t = Math.acos(c) * deg; return { steps: ['Balance the pulls along the surface: γ_SA = γ_SL + γ cos θ.', `cos θ = (${n(v.a)} − ${n(v.l)})/${n(v.g)} = ${n(c)}.`, `θ = ${n(t)}°: ${wet(t)}.`], results: [['θ', n(t) + '°'], ['Surface', wet(t)]] };
    } };
  S.nscassie = { title: 'Rough surface: Wenzel and Cassie', unit: 'Unit 9', intro: 'Start from the angle on the smooth material.',
    inputs: [['t', 'Angle on the smooth material (°)', 105], ['m', 'State', 'c', 'select', [['c', 'Air stays in the gaps (Cassie)'], ['w', 'Water fills the gaps (Wenzel)']]], ['f', 'Solid touched, f (%)', 5], ['r', 'Roughness r', 1.5]],
    show: { f: v => v.m === 'c', r: v => v.m === 'w' },
    solve(v) {
      if (!(v.t > 0 && v.t < 180)) throw new Error('The angle must be between 0° and 180°.'); const c = Math.cos(v.t / deg); let x, st;
      if (v.m === 'c') { if (!(v.f > 0 && v.f <= 100)) throw new Error('f must be from 0 to 100 %.'); x = v.f / 100 * (c + 1) - 1; st = `cos θ* = f(cos θ + 1) − 1 = ${n(v.f / 100)} × (${n(c)} + 1) − 1 = ${n(x)}.`; } else { if (v.r < 1) throw new Error('r cannot be less than 1.'); x = v.r * c; st = `cos θ* = r cos θ = ${n(v.r)} × ${n(c)} = ${n(x)}.`; }
      const T = Math.acos(Math.max(-1, Math.min(1, x))) * deg; return { steps: [`cos ${n(v.t)}° = ${n(c)}.`, st, ...(Math.abs(x) >= 1 ? [x > 0 ? 'The value is 1 or more: the liquid spreads completely.' : 'The value is −1 or less: the formula has reached its limit, 180°.'] : []), `θ* = ${n(T)}°: ${wet(T)}.`], results: [['θ*', n(T) + '°'], ['Surface', wet(T)]] };
    } };
  S.nsgecko = { title: 'Gecko or climbing robot: hairs and pad area', unit: 'Unit 9', intro: 'N F = safety factor × Mg.',
    inputs: [['M', 'Mass (kg)', 0.05], ['F', 'Force of one hair (μN)', 200], ['s', 'Safety factor', 1], ['d', 'Hairs per mm²', 5000]],
    solve(v) {
      ['M', 'F', 's', 'd'].forEach(k => pos(v[k], 'Every value')); const W = v.M * 9.8, N = Math.ceil(v.s * W / (v.F * 1e-6) - 1e-9);
      return { steps: [`Weight = ${n(v.M)} × 9.8 = ${n(W)} N.`, `Grip needed = ${n(v.s)} × ${n(W)} = ${n(v.s * W)} N.`, `Hairs: N = ${n(v.s * W)}/(${n(v.F)} × 10⁻⁶) = ${n(N)}.`, `Pad area = N/${n(v.d)} = ${n(N / v.d)} mm².`], results: [['Hairs', n(N)], ['Pad area', n(N / v.d) + ' mm²']] };
    } };
  S.nsvdw = { title: 'Tiny tips: pull-off force and splitting', unit: 'Unit 9', intro: 'F = (3/2)πRW for one round tip. Splitting into n tips of the same total area gives √n F.',
    inputs: [['R', 'Radius of the single tip (μm)', 1], ['W', 'Energy of adhesion W (mJ/m²)', 50], ['k', 'Split into n tips', 100]],
    solve(v) {
      pos(v.R, 'R'); pos(v.W, 'W'); whole(v.k, 'n'); const F = 1.5 * PI * v.R * 1e-6 * v.W * 1e-3, r = v.R / Math.sqrt(v.k);
      return { steps: [`One tip: F = 1.5π × ${n(v.R)} × 10⁻⁶ × ${n(v.W)} × 10⁻³ = ${n(F * 1e6)} μN.`, `Small tips: radius R/√n = ${n(r)} μm, force ${n(F / Math.sqrt(v.k) * 1e6)} μN each.`, `All ${n(v.k)} together: √n × F = ${n(Math.sqrt(v.k))} × ${n(F * 1e6)} = ${n(F * Math.sqrt(v.k) * 1e6)} μN.`], results: [['One tip', n(F * 1e6) + ' μN'], ['After splitting', n(F * Math.sqrt(v.k) * 1e6) + ' μN'], ['Gain', n(Math.sqrt(v.k)) + ' times']] };
    } };
  const TOP = { nsclass: [1], nsconf: [1], nsssa: [2], nsgrain: [2], nsdens: [3], nslayer: [3], nseuler: [4], nsfcc: [4], nscnt: [5, 6], nsfind: [6], nsmulti: [5], nspull: [5], nsgraph: [7], nssheet: [7], nslandau: [7], nsmof: [8], nsgas: [8], nscore: [9], nsshell: [9], nsneg: [10], nslens: [10], nssrr: [10], nsyoung: [11], nscassie: [11], nsgecko: [12], nsvdw: [12] };
  Object.entries(TOP).forEach(([id, t]) => { S[id].topic = t; });
}
