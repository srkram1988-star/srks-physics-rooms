// Problem solvers for PHY6EJ301 Module 1 (Introduction to Nanoscale Science). Same shape as solvers.js.
{
  const S = window.SOLVERS, n = window.SolverKit.n;
  const H = 6.62607015e-34, HB = 1.054571817e-34, M0 = 9.1093837015e-31, MP = 1.67262192e-27, MN = 1.67492750e-27, Q = 1.602176634e-19, KB = 1.380649e-23, C = 299792458;
  const A0 = 0.0529177, RY = 13.6057, KBE = 8.617333e-5, HC = 1239.842;      // nm, eV, eV/K, eV nm
  const E1 = H * H / (8 * M0) / Q * 1e18;                                    // h²/8m₀ = 0.376 eV nm²
  const HM = HB * HB / (2 * M0) / Q * 1e18;                                  // ħ²/2m₀ = 0.0381 eV nm²
  const pos = (v, name) => { if (!(v > 0)) throw new Error(`${name} must be greater than zero.`); };
  const whole = (v, name) => { if (!Number.isInteger(v) || v < 1) throw new Error(`${name} must be 1, 2, 3, …`); };
  const band = l => l < 380 ? 'ultraviolet' : l < 450 ? 'violet' : l < 495 ? 'blue' : l < 570 ? 'green' : l < 590 ? 'yellow' : l < 620 ? 'orange' : l <= 750 ? 'red' : 'infrared';
  const eV = E => Math.abs(E) < 0.1 && E !== 0 ? n(E * 1000) + ' meV' : n(E) + ' eV';
  const MAT = { CdSe: [1.74, 0.13, 0.45, 9.5], CdS: [2.42, 0.19, 0.8, 5.7], GaAs: [1.42, 0.067, 0.45, 12.9] };

  S.nmsurf = { title: 'How many atoms are on the surface?', unit: 'Unit 1', intro: 'A cube of side d built from atoms of spacing a (simple cubic model). Surface atoms = all atoms minus the inner cube.',
    inputs: [['d', 'Side d (nm)', 5], ['a', 'Atom spacing a (nm)', 0.25]],
    solve(v) {
      pos(v.d, 'd'); pos(v.a, 'a'); const N = Math.round(v.d / v.a); if (N < 1) throw new Error('d must be at least one atom spacing.');
      const all = N ** 3, inn = Math.max(N - 2, 0) ** 3, sf = all - inn;
      return { steps: [`Atoms along one edge: N = d/a = ${N}.`, `All atoms: N³ = ${n(all)}.`, `Inner atoms: (N − 2)³ = ${n(inn)}. Surface atoms = N³ − (N − 2)³ = ${n(sf)}.`, `Surface area/volume = 6d²/d³ = 6/d = ${n(6 / v.d)} per nm. It grows as 1/d when d shrinks.`],
        results: [['Fraction on the surface', n(100 * sf / all, 3) + ' %'], ['Total atoms', n(all)], ['Area/volume', n(6 / v.d) + ' nm⁻¹']] };
    } };
  S.nmscale = { title: 'Scaling laws: pendulum frequency and cooling time', unit: 'Unit 1', intro: 'Change the length and compare with a reference length.',
    inputs: [['g', 'System', 'pend', 'select', [['pend', 'Simple pendulum, f = (1/2π)√(g/L)'], ['heat', 'Heat flow, t = L²/D']]], ['L', 'Length L (m)', 1e-3], ['L0', 'Reference length L₀ (m)', 1], ['D', 'Thermal diffusivity D (m²/s)', 1e-4]],
    show: { D: v => v.g === 'heat' },
    solve(v) {
      pos(v.L, 'L'); pos(v.L0, 'L₀');
      if (v.g === 'pend') { const f = L => Math.sqrt(9.8 / L) / (2 * Math.PI);
        return { steps: ['f = (1/2π)√(g/L), so f ∝ L^(−1/2).', `f(L) = (1/2π)√(9.8/${n(v.L)}) = ${n(f(v.L))} Hz.`, `f(L₀) = ${n(f(v.L0))} Hz.`, `Ratio = √(L₀/L) = ${n(Math.sqrt(v.L0 / v.L))}.`], results: [['f at L', n(f(v.L)) + ' Hz'], ['f at L₀', n(f(v.L0)) + ' Hz'], ['Ratio', n(f(v.L) / f(v.L0))]] }; }
      pos(v.D, 'D'); const t = v.L ** 2 / v.D, t0 = v.L0 ** 2 / v.D;
      return { steps: ['Heat spreads by diffusion: t ≈ L²/D, so t ∝ L².', `t(L) = ${n(t)} s.`, `t(L₀) = ${n(t0)} s.`, `Ratio t(L)/t(L₀) = (L/L₀)² = ${n(t / t0)}.`], results: [['t at L', n(t) + ' s'], ['t at L₀', n(t0) + ' s'], ['Ratio', n(t / t0)]] };
    } };
  S.nmbohr = { title: 'Bohr orbit: radius, speed and energy', unit: 'Unit 1', intro: 'One electron round a nucleus of charge Ze.',
    inputs: [['Z', 'Atomic number Z', 1], ['q', 'Quantum number n', 1]],
    solve(v) {
      whole(v.Z, 'Z'); whole(v.q, 'n'); const r = A0 * v.q ** 2 / v.Z, u = 2.18769e6 * v.Z / v.q, E = -RY * v.Z ** 2 / v.q ** 2;
      return { steps: ['Bohr’s condition mvr = nħ with Ze²/(4πε₀r²) = mv²/r.', `r = 0.0529 n²/Z nm = ${n(r)} nm.`, `v = 2.19 × 10⁶ Z/n m/s = ${n(u)} m/s, which is c/${n(C / u, 3)}.`, `E = −13.6 Z²/n² eV = ${n(E)} eV.`, `Orbit length ÷ wavelength = 2πr/(h/mv) = ${n(2 * Math.PI * r * 1e-9 * M0 * u / H, 3)} = n: a whole number of waves fits.`],
        results: [['Radius', n(r) + ' nm'], ['Speed', n(u) + ' m/s'], ['Energy', n(E) + ' eV']] };
    } };
  S.nmjump = { title: 'Bohr model: photon given out in a jump', unit: 'Unit 1', intro: 'The electron falls from level nᵢ to level n_f.',
    inputs: [['Z', 'Atomic number Z', 1], ['i', 'From nᵢ', 3], ['f', 'To n_f', 2]],
    solve(v) {
      whole(v.Z, 'Z'); whole(v.i, 'nᵢ'); whole(v.f, 'n_f'); if (v.i <= v.f) throw new Error('To give out light the electron must fall: nᵢ > n_f.');
      const E = RY * v.Z ** 2 * (1 / v.f ** 2 - 1 / v.i ** 2), l = HC / E, s = ['', 'Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund'][v.f];
      return { steps: ['hν = Eᵢ − E_f = 13.6 Z² (1/n_f² − 1/nᵢ²) eV.', `hν = ${n(E)} eV.`, `λ = 1240 eV nm / hν = ${n(l)} nm (${band(l)}).`, ...(s && v.Z === 1 ? [`Jumps that end on n = ${v.f} form the ${s} series.`] : [])], results: [['Photon energy', n(E) + ' eV'], ['Wavelength', n(l) + ' nm']] };
    } };
  S.nmdb = { title: 'De Broglie wavelength', unit: 'Unit 1', intro: 'λ = h/p. Relativity is included, so high energies are safe too.',
    inputs: [['p', 'Particle', 'el', 'select', [['el', 'Electron'], ['pr', 'Proton'], ['ne', 'Neutron'], ['own', 'Own mass']]], ['m', 'Mass (kg)', 0.15], ['g', 'Given', 'K', 'select', [['K', 'Kinetic energy (eV)'], ['v', 'Speed (m/s)'], ['T', 'Temperature (K), K = (3/2)k_BT']]], ['x', 'Value', 54]],
    show: { m: v => v.p === 'own' },
    solve(v) {
      const m = { el: M0, pr: MP, ne: MN, own: v.m }[v.p]; pos(m, 'Mass'); pos(v.x, 'The value');
      let p, st = [];
      if (v.g === 'v') { if (v.x >= C) throw new Error('The speed must be below the speed of light.'); const g = 1 / Math.sqrt(1 - (v.x / C) ** 2); p = g * m * v.x; st.push(`p = ${g > 1.001 ? 'γmv' : 'mv'} = ${n(p)} kg m/s.`); }
      else { const K = v.g === 'K' ? v.x * Q : 1.5 * KB * v.x; if (v.g === 'T') st.push(`K = (3/2)k_BT = ${n(K / Q)} eV.`); p = Math.sqrt(2 * m * K + (K / C) ** 2); st.push(K / (m * C * C) > 1e-3 ? 'p = √(2mK + K²/c²), with the relativistic term.' : 'p = √(2mK).', `p = ${n(p)} kg m/s.`); }
      const l = H / p; st.push(`λ = h/p = 6.626 × 10⁻³⁴ / ${n(p)} = ${n(l)} m.`, l > 1e-11 ? 'This is comparable with, or larger than, atomic distances (about 0.1 nm): the wave nature can be seen.' : 'This is far smaller than an atom (about 0.1 nm).');
      return { steps: st, results: [['λ', l > 1e-13 && l < 1e-5 ? n(l * 1e9) + ' nm' : n(l) + ' m'], ['Momentum', n(p) + ' kg m/s']] };
    } };
  S.nmunc = { title: 'Uncertainty: the least momentum and energy of a trapped particle', unit: 'Unit 1', intro: 'Δx Δp ≥ ħ/2.',
    inputs: [['p', 'Particle', 'el', 'select', [['el', 'Electron'], ['pr', 'Proton'], ['own', 'Own mass']]], ['m', 'Mass (kg)', 1e-9], ['dx', 'Δx (nm)', 0.1]],
    show: { m: v => v.p === 'own' },
    solve(v) {
      const m = { el: M0, pr: MP, own: v.m }[v.p]; pos(m, 'Mass'); pos(v.dx, 'Δx'); const p = HB / (2 * v.dx * 1e-9), u = p / m, K = p * p / (2 * m) / Q;
      if (u > 0.1 * C) throw new Error('Δx is so small that the motion would be relativistic. Choose a larger Δx.');
      return { steps: [`Δp ≥ ħ/(2Δx) = 1.055 × 10⁻³⁴/(2 × ${n(v.dx)} × 10⁻⁹) = ${n(p)} kg m/s.`, `Δv = Δp/m = ${n(u)} m/s.`, `Least kinetic energy ≈ (Δp)²/2m = ${n(K)} eV.`], results: [['Δp', n(p) + ' kg m/s'], ['Δv', n(u) + ' m/s'], ['Energy', n(K) + ' eV']] };
    } };
  S.nmspread = { title: 'Spreading of a Gaussian wave packet', unit: 'Unit 1', intro: 'Free particle, starting with the smallest possible Δx Δp = ħ/2.',
    inputs: [['m', 'Mass (in electron masses)', 1], ['s', 'Starting width Δx₀ (nm)', 1], ['t', 'Time (fs)', 50]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.s, 'Δx₀'); if (v.t < 0) throw new Error('The time cannot be negative.');
      const m = v.m * M0, s = v.s * 1e-9, T = 2 * m * s * s / HB, w = v.s * Math.sqrt(1 + (v.t * 1e-15 / T) ** 2);
      return { steps: ['Δx(t) = Δx₀ √(1 + (t/τ)²), with τ = 2m(Δx₀)²/ħ.', `τ = ${n(T * 1e15)} fs.`, `Δx = ${n(v.s)} × √(1 + (${n(v.t * 1e-15 / T)})²) = ${n(w)} nm.`, 'Heavy particles and wide packets spread slowly; light, narrow ones spread fast.'], results: [['Width Δx(t)', n(w) + ' nm'], ['Spreading time τ', n(T * 1e15) + ' fs']] };
    } };
  S.nmregion = { title: 'Wave or decay? The solution in a constant potential', unit: 'Unit 1', intro: 'Solve the time-independent Schrödinger equation where V is constant.',
    inputs: [['E', 'Total energy E (eV)', 5], ['V', 'Potential energy V (eV)', 3], ['m', 'Mass (in electron masses)', 1]],
    solve(v) {
      pos(v.m, 'Mass'); const d = v.E - v.V; if (d === 0) return { steps: ['E = V, so d²ψ/dx² = 0 and ψ = A + Bx.'], results: [['ψ', 'A + Bx']] };
      const k = Math.sqrt(Math.abs(d) * v.m / HM);
      return d > 0 ? { steps: [`E − V = ${n(d)} eV is positive, so d²ψ/dx² = −k²ψ.`, `k = √(2m(E − V))/ħ = ${n(k)} nm⁻¹.`, 'ψ = A e^{ikx} + B e^{−ikx}: waves to the right and to the left.', `λ = 2π/k = ${n(2 * Math.PI / k)} nm.`], results: [['Solution', 'travelling waves'], ['k', n(k) + ' nm⁻¹'], ['λ', n(2 * Math.PI / k) + ' nm']] }
        : { steps: [`E − V = ${n(d)} eV is negative, so d²ψ/dx² = +α²ψ.`, `α = √(2m(V − E))/ħ = ${n(k)} nm⁻¹.`, 'ψ = C e^{αx} + D e^{−αx}. Keep only the part that does not blow up.', `ψ falls to 1/e in 1/α = ${n(1 / k)} nm, and |ψ|² in half that distance.`], results: [['Solution', 'exponential decay'], ['α', n(k) + ' nm⁻¹'], ['1/α', n(1 / k) + ' nm']] };
    } };
  S.nmmix = { title: 'Mixture of two states: probabilities, average energy and beat time', unit: 'Unit 1', intro: 'ψ = c₁φ₁ + c₂φ₂. The coefficients may be unnormalised.',
    inputs: [['a', 'c₁', 3], ['b', 'c₂', 4], ['E', 'E₁ (eV)', 0.376], ['F', 'E₂ (eV)', 1.504]],
    solve(v) {
      const N = v.a ** 2 + v.b ** 2; pos(N, 'c₁² + c₂²'); const p = v.a ** 2 / N, q = v.b ** 2 / N, A = p * v.E + q * v.F, sd = Math.sqrt(p * q) * Math.abs(v.F - v.E), T = H / (Math.abs(v.F - v.E) * Q);
      return { steps: [`Normalise: c₁² + c₂² = ${n(N)}, so divide by √${n(N)}.`, `P(E₁) = ${n(p)}, P(E₂) = ${n(q)}. One measurement gives E₁ or E₂, never a value between.`, `⟨E⟩ = P₁E₁ + P₂E₂ = ${n(A)} eV.`, `ΔE = √(P₁P₂) |E₂ − E₁| = ${n(sd)} eV.`, v.E === v.F ? 'Equal energies: |ψ|² does not change with time.' : `|ψ|² repeats after T = h/|E₂ − E₁| = ${n(T * 1e15)} fs.`], results: [['P(E₁), P(E₂)', `${n(p, 3)}, ${n(q, 3)}`], ['⟨E⟩', n(A) + ' eV'], ['Beat time', isFinite(T) ? n(T * 1e15) + ' fs' : '∞']] };
    } };
  S.nmwell = { title: 'Infinite well: energy levels and the photon of a jump', unit: 'Unit 2', intro: 'Eₙ = n²h²/8mL².',
    inputs: [['m', 'Effective mass m*/m₀', 1], ['L', 'Width L (nm)', 1], ['i', 'Upper level n', 2], ['f', 'Lower level n′', 1]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.L, 'L'); whole(v.i, 'n'); whole(v.f, 'n′'); if (v.i <= v.f) throw new Error('The upper level must be above the lower one.');
      const e = E1 / v.m / v.L ** 2, d = e * (v.i ** 2 - v.f ** 2);
      return { steps: [`E₁ = h²/8m*L² = 0.376/(${n(v.m)} × ${n(v.L)}²) = ${eV(e)}.`, `Upper: ${v.i}²E₁ = ${eV(e * v.i ** 2)}. Lower: ${v.f}²E₁ = ${eV(e * v.f ** 2)}.`, `Photon: hν = ${eV(d)}.`, `λ = 1240/hν = ${n(HC / d)} nm.`], results: [['E₁', eV(e)], ['Photon energy', eV(d)], ['Wavelength', n(HC / d) + ' nm']] };
    } };
  S.nmprob = { title: 'Infinite well: probability between two points', unit: 'Unit 2', intro: 'Well from 0 to L. Give the points as fractions of L.',
    inputs: [['q', 'Level n', 1], ['a', 'From x₁/L', 0.25], ['b', 'To x₂/L', 0.75]],
    solve(v) {
      whole(v.q, 'n'); if (v.a < 0 || v.b > 1 || v.a >= v.b) throw new Error('Use 0 ≤ x₁/L < x₂/L ≤ 1.');
      const w = 2 * Math.PI * v.q, P = v.b - v.a - (Math.sin(w * v.b) - Math.sin(w * v.a)) / w;
      return { steps: ['P = ∫ (2/L) sin²(nπx/L) dx from x₁ to x₂.', 'Use 2sin²θ = 1 − cos 2θ: P = [x/L − sin(2πnx/L)/(2πn)] between the limits.', `P = ${n(v.b - v.a)} − (${n(Math.sin(w * v.b) / w)} − (${n(Math.sin(w * v.a) / w)})) = ${n(P)}.`, `A classical ball would give x₂/L − x₁/L = ${n(v.b - v.a)}. For large n the two agree.`], results: [['Probability', n(P)], ['Classical', n(v.b - v.a)]] };
    } };
  S.nmstep = { title: 'Potential step: reflection and penetration', unit: 'Unit 2', intro: 'A particle meets a step of height V₀.',
    inputs: [['E', 'Energy E (eV)', 1], ['V', 'Step height V₀ (eV)', 0.75], ['m', 'Mass (in electron masses)', 1]],
    solve(v) {
      pos(v.E, 'E'); pos(v.m, 'Mass'); const k = Math.sqrt(v.E * v.m / HM);
      if (v.E > v.V) { const q = Math.sqrt((v.E - v.V) * v.m / HM), R = ((k - q) / (k + q)) ** 2; return { steps: [`k₁ = √(2mE)/ħ = ${n(k)} nm⁻¹.`, `k₂ = √(2m(E − V₀))/ħ = ${n(q)} nm⁻¹.`, `R = ((k₁ − k₂)/(k₁ + k₂))² = ${n(R)}.`, `T = 4k₁k₂/(k₁ + k₂)² = 1 − R = ${n(1 - R)}.`], results: [['R', n(R)], ['T', n(1 - R)]] }; }
      if (v.E === v.V) return { steps: ['E = V₀: k₂ = 0, so R = 1.'], results: [['R', '1'], ['T', '0']] };
      const a = Math.sqrt((v.V - v.E) * v.m / HM); return { steps: ['E < V₀: every particle is turned back, R = 1.', `Inside the step ψ ∝ e^{−αx}, α = √(2m(V₀ − E))/ħ = ${n(a)} nm⁻¹.`, `|ψ|² falls to 1/e of its value at the edge at x = 1/(2α) = ${n(1 / (2 * a))} nm.`], results: [['R', '1'], ['T', '0'], ['Depth 1/(2α)', n(1 / (2 * a)) + ' nm']] };
    } };
  S.nmtunnel = { title: 'Tunnelling through a square barrier', unit: 'Unit 2', intro: 'Exact result compared with T ≈ 16(E/V₀)(1 − E/V₀)e^{−2αa}.',
    inputs: [['E', 'Energy E (eV)', 1], ['V', 'Barrier height V₀ (eV)', 2], ['a', 'Width a (nm)', 0.5], ['m', 'Mass (in electron masses)', 1]],
    solve(v) {
      pos(v.E, 'E'); pos(v.V, 'V₀'); pos(v.a, 'a'); pos(v.m, 'Mass');
      if (v.E === v.V) { const T = 1 / (1 + v.V * v.m / HM * v.a ** 2 / 4); return { steps: ['E = V₀: T = 1/(1 + mV₀a²/2ħ²).', `T = ${n(T)}.`], results: [['T', n(T)]] }; }
      const q = Math.sqrt(Math.abs(v.V - v.E) * v.m / HM), up = v.E > v.V, sh = up ? Math.sin(q * v.a) : Math.sinh(q * v.a), T = 1 / (1 + v.V ** 2 * sh * sh / (4 * v.E * Math.abs(v.V - v.E)));
      if (up) return { steps: [`E > V₀. Inside, k₂ = ${n(q)} nm⁻¹.`, 'T = 1/[1 + V₀² sin²(k₂a)/(4E(E − V₀))].', `T = ${n(T)}. T = 1 whenever k₂a = π, 2π, …`], results: [['T', n(T)], ['R', n(1 - T)]] };
      const e = v.E / v.V, ap = 16 * e * (1 - e) * Math.exp(-2 * q * v.a);
      return { steps: [`α = √(2m(V₀ − E))/ħ = ${n(q)} nm⁻¹, so αa = ${n(q * v.a)}.`, 'Exact: T = 1/[1 + V₀² sinh²(αa)/(4E(V₀ − E))].', `T = ${n(T)}.`, `Approximate: 16(E/V₀)(1 − E/V₀)e^{−2αa} = ${n(ap)}.`, q * v.a > 1.5 ? 'αa is large enough for the approximation to be good.' : 'αa is small, so use the exact formula.'], results: [['T (exact)', n(T)], ['T (approx.)', n(ap)], ['α', n(q) + ' nm⁻¹']] };
    } };
  S.nmstmi = { title: 'STM: tunnelling current and height of a hill', unit: 'Unit 2', intro: 'One-atom estimate: I ≈ (2e²/h) V e^{−2k₃d}, with 2e²/h = 7.75 × 10⁻⁵ A/V.',
    inputs: [['w', 'Work function φ (eV)', 4.5], ['V', 'Voltage V (V)', 0.1], ['d', 'Gap d (nm)', 0.45], ['r', 'Current above an atom ÷ current between atoms', 3]],
    solve(v) {
      pos(v.w, 'φ'); pos(v.V, 'V'); pos(v.d, 'd'); pos(v.r, 'The ratio'); const k = Math.sqrt(v.w / HM), I = 2 * Q * Q / H * v.V * Math.exp(-2 * k * v.d), h = Math.log(v.r) / (2 * k);
      return { steps: [`k₃ = √(2mφ)/ħ = 5.12√${n(v.w)} = ${n(k)} nm⁻¹.`, `2k₃d = ${n(2 * k * v.d)}, so e^{−2k₃d} = ${n(Math.exp(-2 * k * v.d))}.`, `I = 7.75 × 10⁻⁵ × ${n(v.V)} × ${n(Math.exp(-2 * k * v.d))} = ${n(I)} A.`, `Electrons per second: I/e = ${n(I / Q)}.`, `Height of the hill at constant height: Δd = ln(${n(v.r)})/2k₃ = ${n(h)} nm.`], results: [['Current', n(I * 1e9) + ' nA'], ['Electrons per second', n(I / Q)], ['Height of the hill', n(h) + ' nm']] };
    } };
  S.nmstm = { title: 'STM: how the current changes with the gap', unit: 'Unit 2', intro: 'I ∝ e^{−2αd}, with α set by the work function.',
    inputs: [['w', 'Work function φ (eV)', 4.5], ['d', 'Tip moves away by Δd (nm)', 0.1]],
    solve(v) {
      pos(v.w, 'φ'); const a = Math.sqrt(v.w / HM), r = Math.exp(-2 * a * v.d);
      return { steps: [`α = √(2mφ)/ħ = ${n(a)} nm⁻¹.`, `I₂/I₁ = e^{−2αΔd} = e^{${n(-2 * a * v.d)}} = ${n(r)}.`, `The current changes ten times when the gap changes by ln 10/(2α) = ${n(Math.LN10 / (2 * a))} nm, about the size of an atom.`], results: [['I₂/I₁', n(r)], ['Gap for a factor 10', n(Math.LN10 / (2 * a)) + ' nm']] };
    } };
  const levels3 = (m, a, b, c, top) => { const L = []; for (let x = 1; x <= top; x++) for (let y = 1; y <= top; y++) for (let z = 1; z <= top; z++) L.push([E1 / m * (x * x / a / a + y * y / b / b + z * z / c / c), `(${x},${y},${z})`]);
    L.sort((p, q) => p[0] - q[0]); const G = []; L.forEach(([E, s]) => { const g = G[G.length - 1]; if (g && Math.abs(g.E - E) < 1e-9 * E) g.s.push(s); else G.push({ E, s: [s] }); }); return G; };
  S.nmdot = { title: 'Nanodot: the lowest levels of a 3D box (exercise 18)', unit: 'Unit 2', intro: 'E = (h²/8m*)(nₓ²/Lₓ² + n_y²/L_y² + n_z²/L_z²).',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['a', 'Lₓ (nm)', 7], ['b', 'L_y (nm)', 7], ['c', 'L_z (nm)', 7]],
    solve(v) {
      ['m', 'a', 'b', 'c'].forEach(k => pos(v[k], 'Every value')); const mx = Math.max(v.a, v.b, v.c), mn = Math.min(v.a, v.b, v.c); if (mx / mn > 8) throw new Error('One side is more than 8 times another. This is a wire or a sheet: use those solvers.');
      const G = levels3(v.m, v.a, v.b, v.c, 40 > 5 * mx / mn ? Math.ceil(5 * mx / mn) : 40).slice(0, 5);
      return { steps: [`h²/8m* = 0.376/${n(v.m)} = ${n(E1 / v.m)} eV nm².`, ...G.map((g, i) => `Level ${i + 1}: ${g.s.join(', ')} at ${n(g.E)} eV, degeneracy ${g.s.length} (${2 * g.s.length} with spin).`)], results: [['Ground state', eV(G[0].E)], ['Next level', eV(G[1].E)], ['Gap', eV(G[1].E - G[0].E)]] };
    } };
  S.nmdegen = { title: 'Degeneracy of a level in a cube', unit: 'Unit 2', intro: 'E = s h²/8mL² with s = nₓ² + n_y² + n_z². Enter s.',
    inputs: [['s', 's = nₓ² + n_y² + n_z²', 27]],
    solve(v) {
      whole(v.s, 's'); if (v.s > 3000) throw new Error('Use a value up to 3000.'); const F = []; let g = 0; const r = Math.ceil(Math.sqrt(v.s));
      for (let a = 1; a <= r; a++) for (let b = a; b <= r; b++) for (let c = b; c <= r; c++) if (a * a + b * b + c * c === v.s) { const w = a === b && b === c ? 1 : a === b || b === c ? 3 : 6; F.push(`${c}² + ${b}² + ${a}² = ${v.s}: ${w} arrangement${w > 1 ? 's' : ''} of (${a},${b},${c}).`); g += w; }
      return { steps: g ? [...F, `Total: ${g}. With two spins: ${2 * g}.`] : [`${v.s} is not a sum of three squares of positive whole numbers, so no level has this energy.`], results: [['Degeneracy', String(g)], ['With spin', String(2 * g)]] };
    } };
  S.nmsheet = { title: 'Nanosheet: sub-bands, and is it really 2D?', unit: 'Unit 2', intro: 'E = n²h²/8m*t² + ħ²k²/2m*.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['t', 'Thickness t (nm)', 5], ['q', 'Sub-band n', 1], ['k', 'k in the plane (nm⁻¹)', 0.3], ['T', 'Temperature (K)', 300]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.t, 't'); whole(v.q, 'n'); pos(v.T, 'T'); const e = E1 / v.m / v.t ** 2, f = HM * v.k ** 2 / v.m, kt = KBE * v.T, r = 3 * e / kt;
      return { steps: [`E₁ = h²/8m*t² = ${eV(e)}.`, `Edge of sub-band ${v.q}: ${v.q}²E₁ = ${eV(e * v.q ** 2)}.`, `Free motion in the plane: ħ²k²/2m* = ${eV(f)}.`, `Total E = ${eV(e * v.q ** 2 + f)}.`, `Gap between the first two sub-bands: 3E₁ = ${eV(3 * e)}, which is ${n(r, 3)} k_BT.`, r > 4 ? 'The gap is well above k_BT: the sheet behaves as two-dimensional.' : 'The gap is not large compared with k_BT: several sub-bands are used and the sheet is not strictly 2D.'], results: [['Total energy', eV(e * v.q ** 2 + f)], ['Sub-band gap 3E₁', eV(3 * e)], ['Gap / k_BT', n(r, 3)]] };
    } };
  S.nmwire = { title: 'Nanowire and nanobelt: sub-bands', unit: 'Unit 2', intro: 'Rectangular cross-section t_y × t_z, free along x. Equal sides give a square wire, unequal sides a belt.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['a', 't_y (nm)', 10], ['b', 't_z (nm)', 10], ['E', 'Count sub-bands below (eV)', 0.5]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.a, 't_y'); pos(v.b, 't_z'); const mx = Math.max(v.a, v.b), mn = Math.min(v.a, v.b); if (mx / mn > 20) throw new Error('The sides differ by more than 20 times. This is a sheet.');
      const Y = Math.floor(v.a * Math.sqrt(Math.max(v.E, 0) * v.m / E1)); let c = 0; for (let y = 1; y <= Math.min(Y, 5000); y++) { const r = v.E * v.m / E1 - y * y / v.a / v.a; if (r > 0) c += Math.floor(v.b * Math.sqrt(r) + 1e-9); }
      const L = [], N = Math.ceil(5 * mx / mn); for (let y = 1; y <= N; y++) for (let z = 1; z <= N; z++) L.push([E1 / v.m * (y * y / v.a / v.a + z * z / v.b / v.b), `(${y},${z})`]);
      L.sort((p, q) => p[0] - q[0]); const l = L.slice(0, 5), up = L.find(x => x[0] > L[0][0] * (1 + 1e-9));
      return { steps: ['Sub-band edges: E = (h²/8m*)(n_y²/t_y² + n_z²/t_z²).', ...l.map(x => `${x[1]}: ${eV(x[0])}`), `Sub-bands that start at or below ${n(v.E)} eV: ${c}.`], results: [['Lowest edge', eV(L[0][0])], ['Gap to the next', eV(up[0] - L[0][0])], ['Sub-bands counted', String(c)]] };
    } };
  S.nmexc = { title: 'Exciton: radius, binding energy and confinement', unit: 'Unit 3', intro: 'Hydrogen atom with reduced mass μ inside a crystal of dielectric constant ε_r.',
    inputs: [['a', 'Electron mass mₑ*/m₀', 0.13], ['b', 'Hole mass m_h*/m₀', 0.45], ['e', 'Dielectric constant ε_r', 9.5], ['R', 'Radius of the nanoparticle (nm)', 3]],
    solve(v) {
      pos(v.a, 'mₑ*'); pos(v.b, 'm_h*'); pos(v.e, 'ε_r'); pos(v.R, 'R'); const u = v.a * v.b / (v.a + v.b), r = A0 * v.e / u, E = RY * u / v.e ** 2;
      return { steps: [`μ = mₑ*m_h*/(mₑ* + m_h*) = ${n(u)} m₀.`, `a_ex = 0.0529 ε_r/μ = ${n(r)} nm.`, `E_b = 13.6 μ/ε_r² = ${eV(E)}.`, `At 300 K, k_BT = 25.9 meV: ${E > 0.02585 ? 'the exciton can survive at room temperature.' : 'heat easily breaks the exciton in the bulk crystal.'}`, `R/a_ex = ${n(v.R / r, 3)}: ${v.R < r ? 'strong confinement.' : v.R > 3 * r ? 'weak confinement, nearly bulk.' : 'in between, moderate confinement.'}`], results: [['Exciton radius', n(r) + ' nm'], ['Binding energy', eV(E)], ['R/a_ex', n(v.R / r, 3)]] };
    } };
  const brus = (M, r) => { const [g, a, b, e] = M, u = a * b / (a + b), c = E1 / u / r / r, q = 1.786 * 1.43996 / e / r, y = 0.248 * RY * u / e / e; return { g, u, c, q, y, E: g + c - q - y }; };
  const own = [['g', 'Bulk gap E_g (eV)', 1.74], ['a', 'mₑ*/m₀', 0.13], ['b', 'm_h*/m₀', 0.45], ['e', 'ε_r', 9.5]], ownShow = Object.fromEntries(own.map(([k]) => [k, v => v.s === 'own']));
  const matSel = ['s', 'Material', 'CdSe', 'select', [['CdSe', 'CdSe'], ['CdS', 'CdS'], ['GaAs', 'GaAs'], ['own', 'Own values']]];
  const pick = v => { const M = v.s === 'own' ? [v.g, v.a, v.b, v.e] : MAT[v.s]; M.forEach(x => pos(x, 'Every material value')); return M; };
  S.nmbrus = { title: 'Band gap and colour of a quantum dot (Eq. 5.88)', unit: 'Unit 3', intro: 'E_g(dot) = E_g + h²/8μr² − 1.8e²/4πε₀ε_r r − 0.248E*_R.',
    inputs: [matSel, ['r', 'Radius r (nm)', 2.5], ...own], show: ownShow,
    solve(v) {
      const M = pick(v); pos(v.r, 'r'); const b = brus(M, v.r), l = HC / b.E; if (!(b.E > 0)) throw new Error('The formula gives no positive gap for these values.');
      return { steps: [`Values: E_g = ${n(M[0])} eV, mₑ* = ${n(M[1])}, m_h* = ${n(M[2])}, ε_r = ${n(M[3])}. Reduced mass μ = ${n(b.u)} m₀.`, `Confinement: h²/8μr² = +${n(b.c)} eV.`, `Attraction: 1.8e²/4πε₀ε_r r = −${n(b.q)} eV.`, `Last term: 0.248E*_R = −${n(b.y)} eV.`, `E_g(dot) = ${n(b.E)} eV, so λ = 1240/E = ${n(l)} nm (${band(l)}).`, ...(b.E < M[0] ? ['The result is below the bulk gap: r is outside the range of the formula.'] : v.r < 2 ? ['For r below about 2 nm the formula overestimates the shift.'] : [])], results: [['Gap', n(b.E) + ' eV'], ['Shift', n(b.E - M[0]) + ' eV'], ['Wavelength', `${n(l)} nm (${band(l)})`]] };
    } };
  S.nmtune = { title: 'Design a dot: what radius gives this colour?', unit: 'Unit 3', intro: 'Solve Eq. 5.88 for r.',
    inputs: [matSel, ['l', 'Wavelength wanted (nm)', 600], ...own], show: ownShow,
    solve(v) {
      const M = pick(v); pos(v.l, 'The wavelength'); const E = HC / v.l, b = brus(M, 1), D = E - M[0] + b.y;
      if (E <= M[0]) throw new Error(`The photon energy (${n(E)} eV) must be above the bulk gap (${n(M[0])} eV). Choose a wavelength below ${n(HC / M[0], 3)} nm.`);
      const x = (b.q + Math.sqrt(b.q ** 2 + 4 * b.c * D)) / (2 * b.c), r = 1 / x;
      return { steps: [`Photon energy: 1240/${n(v.l)} = ${n(E)} eV.`, `Let x = 1/r. Then A x² − B x = D, with A = h²/8μ = ${n(b.c)} eV nm², B = ${n(b.q)} eV nm and D = E − E_g + 0.248E*_R = ${n(D)} eV.`, `x = [B + √(B² + 4AD)]/2A = ${n(x)} nm⁻¹.`, `r = 1/x = ${n(r)} nm, a dot of diameter ${n(2 * r)} nm.`], results: [['Radius', n(r) + ' nm'], ['Diameter', n(2 * r) + ' nm']] };
    } };
  S.nmfermi = { title: 'Fermi–Dirac function: is the state full?', unit: 'Unit 4', intro: 'f = 1/(1 + e^{(E − E_F)/k_BT}).',
    inputs: [['d', 'E − E_F (eV)', 0.1], ['T', 'Temperature (K)', 300]],
    solve(v) {
      if (v.T < 0) throw new Error('The temperature cannot be negative.'); if (v.T === 0) return { steps: ['At T = 0 every state below E_F is full and every state above it is empty.'], results: [['f', v.d < 0 ? '1' : v.d > 0 ? '0' : 'step']] };
      const kt = KBE * v.T, f = 1 / (1 + Math.exp(v.d / kt)); return { steps: [`k_BT = ${n(kt * 1000)} meV.`, `(E − E_F)/k_BT = ${n(v.d / kt)}.`, `f = 1/(1 + e^{${n(v.d / kt)}}) = ${n(f)}.`, `Chance that the state is empty: 1 − f = ${n(1 / (1 + Math.exp(-v.d / kt)))}.`], results: [['f', n(f)], ['1 − f', n(1 / (1 + Math.exp(-v.d / kt)))]] };
    } };
  S.nmcount0 = { title: 'Count the states of a cubic dot (0D)', unit: 'Unit 4', intro: 'ρ = Σ 2δ(E − Eᵢ), so N(E) is a staircase.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['L', 'Side L (nm)', 10], ['E', 'Count up to E (eV)', 0.6]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.L, 'L'); pos(v.E, 'E'); const e = E1 / v.m / v.L ** 2, s = v.E / e; if (s > 4000) throw new Error('Too many levels to list. Use a smaller dot or a lower energy.');
      const M = {}, r = Math.floor(Math.sqrt(s)); for (let a = 1; a <= r; a++) for (let b = 1; b <= r; b++) for (let c = 1; c <= r; c++) { const q = a * a + b * b + c * c; if (q <= s * (1 + 1e-12)) M[q] = (M[q] || 0) + 1; }
      const K = Object.keys(M).map(Number).sort((a, b) => a - b), t = K.reduce((a, k) => a + M[k], 0);
      return { steps: [`E₀ = h²/8m*L² = ${eV(e)}, so E = ${n(s)} E₀.`, ...(t ? K.slice(0, 8).map(k => `Line at ${k}E₀ = ${eV(k * e)}: ${M[k]} orbital state${M[k] > 1 ? 's' : ''}, ${2 * M[k]} with spin.`) : ['The lowest level is 3E₀, so there is no state up to this energy.']), ...(K.length > 8 ? [`… and ${K.length - 8} more lines.`] : []), `Total: ${t} orbital states, ${2 * t} with spin.`], results: [['States with spin', String(2 * t)], ['Separate lines', String(K.length)]] };
    } };
  S.nmdos2 = { title: 'DOS of a sheet, Fermi energy and filled sub-bands (2D)', unit: 'Unit 5', intro: 'ρ₂D = m*/πħ² for every open sub-band. T = 0.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['t', 'Thickness t (nm)', 10], ['s', 'Electrons per cm²', 5e11]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.t, 't'); pos(v.s, 'The number of electrons'); const D = v.m / (2 * Math.PI * HM), e = E1 / v.m / v.t ** 2; let i = 1, left = v.s * 1e-14; 
      while (left > D * i * e * (2 * i + 1) && i < 2000) { left -= D * i * e * (2 * i + 1); i++; }
      const F = i * i * e + left / (D * i);
      return { steps: [`ρ₂D = m*/πħ² = ${n(v.m)} × 4.18 = ${n(D)} per eV per nm² = ${n(D * 1e14)} per eV per cm².`, `E₁ = ${eV(e)}; the second sub-band is 3E₁ = ${eV(3 * e)} higher.`, `The first sub-band alone can hold ${n(D * 3 * e * 1e14)} electrons per cm².`, `Filling from the bottom, ${i} sub-band${i > 1 ? 's are' : ' is'} in use.`, `E_F − E₁ = ${eV(F - e)}.`], results: [['ρ₂D (one sub-band)', n(D * 1e14) + ' eV⁻¹cm⁻²'], ['E_F − E₁', eV(F - e)], ['Sub-bands in use', String(i)]] };
    } };
  S.nmcount2 = { title: 'Count states in a 2D box: grid points against the formula', unit: 'Unit 5', intro: 'States lie inside a quarter circle of radius R = √(E/E₀).',
    inputs: [['R', 'Radius R = √(E/E₀)', 20]],
    solve(v) {
      pos(v.R, 'R'); if (v.R > 5000) throw new Error('Use R up to 5000.'); let c = 0; for (let x = 1; x <= v.R; x++) c += Math.floor(Math.sqrt(Math.max(v.R * v.R - x * x, 0)) + 1e-9); const q = Math.PI * v.R ** 2 / 4;
      return { steps: ['Each state (nₓ, n_y) is one point of a square grid, both numbers from 1 up.', `Exact count of points with nₓ² + n_y² ≤ R²: ${n(c, 8)}.`, `Quarter circle: πR²/4 = ${n(q, 6)}.`, `Difference: ${n(100 * (q - c) / q, 3)} %. It shrinks as R grows, so the formula is good for a large box.`, 'Multiply by 2 for spin.'], results: [['Counted', n(c, 8)], ['Formula', n(q, 6)], ['With spin', n(2 * c, 8)]] };
    } };
  S.nmdos3 = { title: 'DOS of a bulk solid and number of states in a piece (3D)', unit: 'Unit 6', intro: 'ρ₃D = (1/2π²)(2m*/ħ²)^{3/2}√E, with E measured from the band edge (Chapter 3, exercises 5 and 6).',
    inputs: [['m', 'Effective mass m*/m₀', 1.08], ['E', 'E above the band edge (eV)', 0.1], ['a', 'Lₓ (nm)', 100], ['b', 'L_y (nm)', 100], ['c', 'L_z (nm)', 10]],
    solve(v) {
      ['m', 'E', 'a', 'b', 'c'].forEach(k => pos(v[k], 'Every value')); const D = (v.m / HM) ** 1.5 * Math.sqrt(v.E) / (2 * Math.PI ** 2), V = v.a * v.b * v.c;
      return { steps: [`ρ = 6.81 × 10²⁷ (m*/m₀)^{3/2} √E = ${n(D * 1e27)} per eV per m³ = ${n(D * 1e21)} per eV per cm³.`, `Volume = ${n(V)} nm³.`, `Number of states per eV in the piece: ${n(D * V)}.`, `States from the band edge up to E: (2/3)ρE × volume = ${n(2 / 3 * D * v.E * V)}.`], results: [['ρ₃D', n(D * 1e21) + ' eV⁻¹cm⁻³'], ['In the piece', n(D * V) + ' eV⁻¹'], ['States up to E', n(2 / 3 * D * v.E * V)]] };
    } };
  S.nmef3 = { title: 'Fermi energy, temperature and speed of a metal', unit: 'Unit 6', intro: 'E_F = (ħ²/2m)(3π²n)^{2/3}.',
    inputs: [['s', 'Free electrons per m³', 8.5e28], ['m', 'Mass (in electron masses)', 1]],
    solve(v) {
      pos(v.s, 'n'); pos(v.m, 'Mass'); const k = Math.cbrt(3 * Math.PI ** 2 * v.s * 1e-27), E = HM * k * k / v.m;
      return { steps: [`k_F = (3π²n)^{1/3} = ${n(k)} nm⁻¹.`, `E_F = ħ²k_F²/2m = ${n(E)} eV.`, `T_F = E_F/k_B = ${n(E / KBE)} K.`, `v_F = ħk_F/m = ${n(HB * k * 1e9 / (v.m * M0))} m/s.`, `λ_F = 2π/k_F = ${n(2 * Math.PI / k)} nm.`, `ρ(E_F) = 3n/2E_F = ${n(1.5 * v.s / E)} per eV per m³. Average energy = (3/5)E_F = ${n(0.6 * E)} eV.`], results: [['E_F', eV(E)], ['T_F', n(E / KBE) + ' K'], ['λ_F', n(2 * Math.PI / k) + ' nm']] };
    } };
  S.nmfilm = { title: 'Thin film or bulk? DOS of a film against the 3D curve', unit: 'Unit 6', intro: 'ρ_film = (m*/πħ²t) × number of open sub-bands.',
    inputs: [['m', 'Effective mass m*/m₀', 0.067], ['t', 'Thickness t (nm)', 20], ['E', 'Energy E (eV)', 0.2], ['T', 'Temperature (K)', 300]],
    solve(v) {
      ['m', 't', 'E', 'T'].forEach(k => pos(v[k], 'Every value')); const e = E1 / v.m / v.t ** 2, i = Math.floor(Math.sqrt(v.E / e) + 1e-9), D = v.m / (2 * Math.PI * HM) / v.t, b = (v.m / HM) ** 1.5 * Math.sqrt(v.E) / (2 * Math.PI ** 2), kt = KBE * v.T;
      return { steps: [`E₁ = h²/8m*t² = ${eV(e)}. Open sub-bands: i²E₁ ≤ E gives i = ${i}.`, `Film: ${i} × m*/(πħ²t) = ${n(D * i * 1e21)} per eV per cm³.`, `Bulk formula at the same E: ${n(b * 1e21)} per eV per cm³.`, `Film/bulk = ${n(D * i / b)}. The film never lies above the bulk curve and touches it at each step.`, `Gap between the first two sub-bands: 3E₁ = ${n(3 * e / kt, 3)} k_BT. ${3 * e > kt ? 'The steps matter: a thin film.' : 'Heat smears out the steps: nearly bulk.'}`], results: [['Open sub-bands', String(i)], ['Film DOS', n(D * i * 1e21) + ' eV⁻¹cm⁻³'], ['Film/bulk', n(D * i / b)]] };
    } };
  S.nmdos1 = { title: 'Density of states of a 1D box (Book 2, Eq. 1.43)', unit: 'Unit 4', intro: 'E = n²h²/8m*a² gives dn/dE = (a/h)√(2m*/E). Multiply by 2 for spin.',
    inputs: [['m', 'Effective mass m*/m₀', 1], ['a', 'Length of the box a (nm)', 100], ['E', 'Energy E (eV)', 0.1]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.a, 'a'); pos(v.E, 'E'); const e = E1 / v.m / v.a ** 2, q = Math.sqrt(v.E / e), D = q / (2 * v.E);
      return { steps: [`h²/8m*a² = ${eV(e)}.`, `n = √(E/${n(e)}) = ${n(q)}, so about ${Math.floor(q + 1e-9)} levels lie at or below E.`, `dn/dE = n/2E = ${n(D)} levels per eV.`, `With two spins: ${n(2 * D)} states per eV, or ${n(2 * D / v.a)} per eV per nm of length.`, 'dn/dE ∝ E^(−1/2): at four times the energy it is half as large.'], results: [['Levels per eV', n(D)], ['States per eV (spin)', n(2 * D)], ['Per eV per nm', n(2 * D / v.a)]] };
    } };
  const TOP = { nmsurf: [1], nmscale: [2], nmbohr: [3], nmjump: [3], nmdb: [4], nmunc: [5], nmspread: [5], nmregion: [6], nmmix: [6, 7], nmwell: [7], nmprob: [7], nmstep: [8], nmtunnel: [9], nmstm: [9], nmstmi: [9], nmdot: [10], nmdegen: [10], nmsheet: [11], nmwire: [12], nmexc: [13], nmbrus: [14], nmtune: [14], nmfermi: [15], nmcount0: [15], nmdos1: [15], nmdos2: [16], nmcount2: [16], nmdos3: [17], nmef3: [17], nmfilm: [17] };
  Object.entries(TOP).forEach(([id, t]) => { S[id].topic = t; });
}
