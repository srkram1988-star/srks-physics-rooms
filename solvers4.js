// Problem solvers for PHY4CJ205 Modules 3 and 4 (Krane, Modern Physics, chapters 4 and 6). Same shape as solvers.js.
{
  const S = window.SOLVERS, n = window.SolverKit.n, PI = Math.PI, RAD = PI / 180;
  const H = 6.62607015e-34, HB = 1.054571817e-34, HBE = 6.582119569e-16, Q = 1.602176634e-19, CL = 2.99792458e8, HC = 1239.842, U = 1.66053907e-27, UM = 931.49410242e6; // HC in eV nm, UM in eV
  const KE = 1.439964, RY = 13.605693, A0 = 0.0529177, RINF = 1.0973731568e7, NA = 6.02214076e23; // KE = e²/4πε₀ in eV nm = MeV fm
  const PART = { e: ['Electron', 0.51099895e6, 1], p: ['Proton', 938.272088e6, 1], n: ['Neutron', 939.565420e6, 0], a: ['Alpha particle', 3727.3794e6, 2] }, partOpt = Object.entries(PART).map(([k, v]) => [k, v[0]]);
  const TGT = { 79: ['Gold', 197, 19.3], 47: ['Silver', 108, 10.5], 29: ['Copper', 64, 8.96], 13: ['Aluminium', 27, 2.7] };
  const pos = (v, name) => { if (!(v > 0)) throw new Error(`${name} must be greater than zero.`); };
  const nonneg = (v, name) => { if (!(v >= 0)) throw new Error(`${name} cannot be negative.`); };
  const whole = (v, name, lo = 1) => { if (!Number.isInteger(v) || v < lo) throw new Error(`${name} must be a whole number, ${lo} or more.`); };
  const ang = (v, name, hi = 180) => { if (!(v > 0 && v <= hi)) throw new Error(`${name} must be between 0 and ${hi}°.`); };
  const len = x => { const a = Math.abs(x); return a === 0 ? '0' : a >= 1 && a < 1e4 ? n(x) + ' m' : a >= 1e-3 && a < 1 ? n(x * 1e3) + ' mm' : a >= 1e-6 && a < 1e-3 ? n(x * 1e6) + ' μm' : a >= 1e-9 && a < 1e-6 ? n(x * 1e9) + ' nm' : a >= 1e-12 && a < 1e-9 ? (a >= 1e-11 ? n(x * 1e9) + ' nm' : n(x * 1e12) + ' pm') : a >= 1e-16 && a < 1e-12 ? n(x * 1e15) + ' fm' : n(x) + ' m'; };
  const eV = E => { const a = Math.abs(E); return a === 0 ? '0 eV' : a >= 1e9 && a < 1e13 ? n(E / 1e9) + ' GeV' : a >= 1e6 && a < 1e9 ? n(E / 1e6) + ' MeV' : a >= 1e3 && a < 1e6 ? n(E / 1e3) + ' keV' : a >= 0.1 && a < 1e3 ? n(E) + ' eV' : a >= 1e-3 && a < 0.1 ? n(E * 1e3) + ' meV' : n(E) + ' eV'; };
  const region = l => l < 10 ? 'X-ray range' : l < 380 ? 'ultraviolet' : l <= 750 ? 'visible' : l < 1e6 ? 'infrared' : 'radio or microwave range';
  const pcOf = (K, m) => Math.sqrt(K * K + 2 * K * m), sg = v => v < 0 ? '−' + n(-v) : n(v);
  const series = ['', 'Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund'];

  /* ===== Module 3 ===== */
  S.mpdb = { title: 'De Broglie wavelength from the kinetic energy', unit: 'Unit 16', intro: 'λ = h/p. The solver uses the relativistic momentum, so it is right for slow and for fast particles.',
    inputs: [['p', 'Particle', 'e', 'select', partOpt], ['g', 'Find', 'l', 'select', [['l', 'λ from K'], ['K', 'K from λ']]], ['x', 'K (eV), or λ (nm)', 100]],
    solve(v) {
      const [nm, m, z] = PART[v.p]; pos(v.x, 'The value');
      if (v.g === 'l') { const K = v.x, pc = pcOf(K, m), l = HC / pc, s = HC / Math.sqrt(2 * m * K); return { steps: [`Rest energy of the ${nm.toLowerCase()}: mc² = ${eV(m)}. K/mc² = ${n(K / m)}.`, `pc = √(K² + 2K mc²) = ${eV(pc)}.`, `λ = hc/pc = 1240 eV nm/${eV(pc)} = ${len(l * 1e-9)}.`, `The simple formula h/√(2mK) gives ${len(s * 1e-9)}${Math.abs(s / l - 1) < 0.005 ? ': the same, because K is much smaller than mc².' : ', which is wrong here because K is not small compared with mc².'}`, ...(z ? [`This energy needs a voltage of ${n(K / z)} V.`] : [])], results: [['λ', len(l * 1e-9)], ['p', n(pc * Q / CL) + ' kg m/s']] }; }
      const pc = HC / v.x, E = Math.hypot(pc, m), K = pc * pc / (E + m); return { steps: [`pc = hc/λ = 1240/${n(v.x)} = ${eV(pc)}.`, `K = √((pc)² + (mc²)²) − mc² with mc² = ${eV(m)}.`, `K = ${eV(K)}.`], results: [['K', eV(K)], ['p', n(pc * Q / CL) + ' kg m/s']] };
    } };
  S.mpmacro = { title: 'Can the wave of this body be seen?', unit: 'Unit 16', intro: 'λ = h/mv for a slow body, compared with the opening it passes.',
    inputs: [['m', 'Mass (kg)', 0.16], ['v', 'Speed (m/s)', 40], ['w', 'Width of the opening (m)', 1]],
    solve(v) {
      ['m', 'v', 'w'].forEach((k, i) => pos(v[k], ['Mass', 'Speed', 'Width'][i])); if (v.v > 0.1 * CL) throw new Error('Too fast for p = mv. Use the first solver.'); const p = v.m * v.v, l = H / p, r = l / v.w;
      return { steps: [`p = mv = ${n(p)} kg m/s.`, `λ = h/p = 6.63 × 10⁻³⁴/${n(p)} = ${n(l)} m.`, `λ ÷ opening = ${n(r)}. The beam would spread by about this angle in radians.`, r > 1e-6 ? 'The spreading can be measured: the wave nature can be seen.' : 'Far too small to see. Newton’s mechanics is safe.'], results: [['λ', n(l) + ' m'], ['λ/w', n(r)]] };
    } };
  S.mpdg = { title: 'Davisson–Germer: compare the two wavelengths', unit: 'Unit 17', intro: 'd sin φ = nλ for the rows of atoms on the surface, and λ = h/p.',
    inputs: [['V', 'Voltage V (volts)', 54], ['f', 'Angle of the peak φ (°)', 50], ['d', 'Spacing of the rows d (nm)', 0.215], ['n', 'Order n', 1]],
    solve(v) {
      pos(v.V, 'V'); pos(v.d, 'd'); ang(v.f, 'φ', 90); whole(v.n, 'n'); const l = HC / pcOf(v.V, PART.e[1]), x = v.d * Math.sin(v.f * RAD) / v.n, s = v.n * l / v.d;
      return { steps: [`From the peak: λ = d sin φ/n = ${n(v.d)} × ${n(Math.sin(v.f * RAD))}/${v.n} = ${n(x)} nm.`, `From de Broglie: λ = 1.226/√${n(v.V)} = ${n(l)} nm.`, `They differ by ${n(100 * Math.abs(x / l - 1), 2)} %.`, s <= 1 ? `De Broglie’s wavelength would put the peak at φ = arcsin(${n(s)}) = ${n(Math.asin(s) / RAD)}°.` : 'For this voltage nλ is larger than d, so no peak of this order exists.'], results: [['λ from the peak', n(x) + ' nm'], ['λ = h/p', n(l) + ' nm']] };
    } };
  S.mpring = { title: 'Electron rings from a thin foil', unit: 'Unit 17', intro: '2d sin θ = λ, and the ring has radius r = L tan 2θ on a screen at distance L.',
    inputs: [['V', 'Voltage (kV)', 20], ['d', 'Plane spacing d (nm)', 0.2355], ['L', 'Distance to the screen L (cm)', 20]],
    solve(v) {
      ['V', 'd', 'L'].forEach(k => pos(v[k], k)); const l = HC / pcOf(v.V * 1e3, PART.e[1]), s = l / 2 / v.d; if (s >= 0.7) throw new Error('λ is too large for a ring on the screen. Raise the voltage.'); const th = Math.asin(s), r = v.L * 10 * Math.tan(2 * th);
      return { steps: [`λ (relativistic) = ${n(l * 1000)} pm.`, `sin θ = λ/2d = ${n(s)}, so 2θ = ${n(2 * th / RAD)}°.`, `r = L tan 2θ = ${n(r)} mm.`, `Quick formula: r ≈ Lλ/d = ${n(v.L * 10 * l / v.d)} mm.`], results: [['λ', n(l * 1000) + ' pm'], ['Ring radius', n(r) + ' mm']] };
    } };
  S.mpdisc = { title: 'Size of a nucleus from proton diffraction', unit: 'Unit 17', intro: 'First minimum of a round disc: sin θ = 1.22 λ/D.',
    inputs: [['K', 'Kinetic energy of the protons (MeV)', 1000], ['g', 'Known', 'R', 'select', [['R', 'Radius of the nucleus'], ['t', 'Angle of the first minimum']]], ['x', 'Radius R (fm), or angle (°)', 3]],
    solve(v) {
      pos(v.K, 'K'); pos(v.x, 'The value'); const pc = pcOf(v.K, PART.p[1] / 1e6), l = HC / pc, a = [`pc = √(K² + 2K mc²) = ${n(pc)} MeV.`, `λ = 1240 MeV fm/${n(pc)} MeV = ${n(l)} fm.`];
      if (v.g === 'R') { const s = 1.22 * l / 2 / v.x; if (s > 1) throw new Error('λ is larger than the nucleus, so there is no minimum. Raise K.'); return { steps: [...a, `sin θ = 1.22 λ/2R = ${n(s)}.`, `θ = ${n(Math.asin(s) / RAD)}°.`], results: [['λ', n(l) + ' fm'], ['First minimum', n(Math.asin(s) / RAD) + '°']] }; }
      ang(v.x, 'The angle', 90); const D = 1.22 * l / Math.sin(v.x * RAD); return { steps: [...a, `D = 1.22 λ/sin θ = ${n(D)} fm.`, `R = D/2 = ${n(D / 2)} fm.`], results: [['λ', n(l) + ' fm'], ['Radius', n(D / 2) + ' fm']] };
    } };
  S.mpslit = { title: 'Wavelength from double-slit fringes', unit: 'Unit 17', intro: 'λ = d Δy/D from the pattern, compared with h/p.',
    inputs: [['d', 'Slit separation d (μm)', 126], ['y', 'Fringe spacing Δy (μm)', 75], ['D', 'Distance to the screen D (m)', 5], ['m', 'Mass of the particle (u)', 1.00866], ['K', 'Kinetic energy (eV)', 0.00024]],
    solve(v) {
      [['d', 'd'], ['y', 'Δy'], ['D', 'D'], ['m', 'Mass'], ['K', 'K']].forEach(([k, a]) => pos(v[k], a)); const l = v.d * v.y / v.D * 1e-12, x = HC / pcOf(v.K, v.m * UM) * 1e-9;
      return { steps: [`From the fringes: λ = dΔy/D = (${n(v.d)} × 10⁻⁶)(${n(v.y)} × 10⁻⁶)/${n(v.D)} = ${len(l)}.`, `From de Broglie: λ = h/p = ${len(x)}.`, `They differ by ${n(100 * Math.abs(l / x - 1), 2)} %.`], results: [['λ measured', len(l)], ['λ = h/p', len(x)]] };
    } };
  S.mpfringe = { title: 'Fringes of a moving atom or molecule', unit: 'Unit 17', intro: 'λ = h/Mv for the whole particle, then Δy = λD/d.',
    inputs: [['m', 'Mass (u)', 720], ['v', 'Speed (m/s)', 117], ['d', 'Slit separation d (nm)', 100], ['D', 'Distance to the screen (m)', 1.2]],
    solve(v) {
      [['m', 'Mass'], ['v', 'Speed'], ['d', 'd'], ['D', 'D']].forEach(([k, a]) => pos(v[k], a)); if (v.v > 0.1 * CL) throw new Error('Too fast for p = Mv.'); const p = v.m * U * v.v, l = H / p, y = l * v.D / v.d * 1e9;
      return { steps: [`p = Mv = ${n(v.m)} × 1.661 × 10⁻²⁷ × ${n(v.v)} = ${n(p)} kg m/s.`, `λ = h/p = ${len(l)}.`, `Δy = λD/d = ${len(y)}.`], results: [['λ', len(l)], ['Fringe spacing', len(y)]] };
    } };
  S.mpwhich = { title: 'Watching the slits: how far is the electron pushed?', unit: 'Unit 17', intro: 'A photon of wavelength λ′ can push the electron sideways by h/λ′.',
    inputs: [['l', 'Electron wavelength λ (nm)', 0.1], ['d', 'Slit separation d (nm)', 50], ['D', 'Distance to the screen (m)', 1], ['p', 'Wavelength of the light λ′ (nm)', 50]],
    solve(v) {
      [['l', 'λ'], ['d', 'd'], ['D', 'D'], ['p', 'λ′']].forEach(([k, a]) => pos(v[k], a)); const y = v.l * v.D / v.d * 1e3, s = v.l / v.p * v.D * 1e3, see = v.p <= v.d * 1.0001;
      return { steps: [`Fringe spacing: Δy = λD/d = ${n(y)} mm.`, `Push from one photon: h/λ′. Momentum of the electron: h/λ. The angle is λ/λ′ = ${n(v.l / v.p)} rad.`, `Shift on the screen: ${n(s)} mm, that is ${n(s / y)} times the fringe spacing.`, see ? 'λ′ is not larger than d, so this light can tell the slit. The fringes are washed out.' : 'λ′ is larger than d, so this light cannot tell the slit. The push is less than one fringe.', s < 0.25 * y ? 'The fringes stay visible, but the slit is unknown.' : 'The shift is a good part of a fringe, so the pattern is spoiled.'], results: [['Fringe spacing', n(y) + ' mm'], ['Shift', n(s) + ' mm'], ['Slit known?', see ? 'yes' : 'no']] };
    } };
  S.mpwave = { title: 'Uncertainty of a classical wave', unit: 'Unit 18', intro: 'Δx Δλ ~ ελ² with Δx = Nλ, from counting N waves.',
    inputs: [['L', 'Length of the wave train (cm)', 196], ['N', 'Number of waves N', 10], ['e', 'Uncertain part of a cycle ε', 0.1]],
    solve(v) {
      pos(v.L, 'Length'); pos(v.N, 'N'); pos(v.e, 'ε'); const l = v.L / v.N, d = v.e * l / v.N;
      return { steps: [`λ = ${n(v.L)}/${n(v.N)} = ${n(l)} cm.`, `Δλ ~ ελ/N = ${n(v.e)} × ${n(l)}/${n(v.N)} = ${n(d)} cm.`, `Check: Δx Δλ = ${n(v.L)} × ${n(d)} = ${n(v.L * d)} cm², and ελ² = ${n(v.e * l * l)} cm².`, `The wavelength is known to ${n(100 * d / l)} %.`], results: [['λ', n(l) + ' cm'], ['Δλ', n(d) + ' cm']] };
    } };
  S.mptime = { title: 'How long must you listen?', unit: 'Unit 18', intro: 'Δf Δt ~ ε.',
    inputs: [['g', 'Find', 'f', 'select', [['f', 'Accuracy Δf from the time'], ['t', 'Time needed for Δf']]], ['x', 'Time (s), or Δf (Hz)', 1], ['f', 'Frequency of the signal (Hz)', 60], ['e', 'ε', 0.1]],
    solve(v) {
      pos(v.x, 'The value'); pos(v.f, 'f'); pos(v.e, 'ε'); const y = v.e / v.x, t = v.g === 'f' ? v.x : y, df = v.g === 'f' ? y : v.x;
      return { steps: [v.g === 'f' ? `Δf ~ ε/Δt = ${n(v.e)}/${n(v.x)} = ${n(df)} Hz.` : `Δt ~ ε/Δf = ${n(v.e)}/${n(v.x)} = ${n(t)} s.`, `In this time ${n(t * v.f)} cycles pass.`, `Accuracy: ${n(100 * df / v.f)} % of ${n(v.f)} Hz.`, 'A better instrument does not help. Only a longer time does.'], results: [['Time', n(t) + ' s'], ['Δf', n(df) + ' Hz']] };
    } };
  S.mppulse = { title: 'Colours in a short light pulse', unit: 'Unit 18', intro: 'The best pulse has Δω Δt = 1/2, so Δf = 1/4πΔt.',
    inputs: [['t', 'Duration Δt (fs)', 10], ['l', 'Wavelength λ (nm)', 800]],
    solve(v) {
      pos(v.t, 'Δt'); pos(v.l, 'λ'); const df = 1 / (4 * PI * v.t * 1e-15), f = CL / v.l * 1e9, dl = v.l * df / f;
      return { steps: [`Δf ≥ 1/(4π × ${n(v.t)} × 10⁻¹⁵) = ${n(df)} Hz.`, `f = c/λ = ${n(f)} Hz, so Δf/f = ${n(df / f)}.`, `Δλ = λ Δf/f = ${n(dl)} nm.`, `Length of the pulse: cΔt = ${len(CL * v.t * 1e-15)}, or ${n(CL * v.t * 1e-6 / v.l)} waves.`, ...(df > 0.3 * f ? ['Careful: Δf is not small compared with f, so this estimate is rough.'] : [])], results: [['Δf', n(df) + ' Hz'], ['Δλ', n(dl) + ' nm']] };
    } };
  S.mphup = { title: 'Position from a known speed (Heisenberg)', unit: 'Unit 19', intro: 'Δx ~ ħ/Δp with p = mv for a slow body. The strict lower limit is half of this.',
    inputs: [['m', 'Mass (kg)', 9.109e-31], ['v', 'Speed (m/s)', 3.6e6], ['q', 'Speed known to (%)', 1]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.v, 'Speed'); pos(v.q, 'The percentage'); if (v.v > 0.1 * CL) throw new Error('Use a speed below 0.1c. This solver is not relativistic.'); const p = v.m * v.v, d = p * v.q / 100, x = HB / d;
      return { steps: [`p = mv = ${n(p)} kg m/s.`, `Δp = ${n(v.q)} % of p = ${n(d)} kg m/s.`, `Δx ~ ħ/Δp = 1.055 × 10⁻³⁴/${n(d)} = ${len(x)}.`, `Strict limit: Δx ≥ ħ/2Δp = ${len(x / 2)}.`, x < 1e-18 ? 'Far smaller than a nucleus: no effect for this body.' : 'This is a real limit for this particle.'], results: [['Δp', n(d) + ' kg m/s'], ['Δx', len(x)]] };
    } };
  S.mpslit1 = { title: 'Beam through a single slit', unit: 'Unit 19', intro: 'The slit fixes Δx = a, so the beam gets Δpₓ ~ ħ/a.',
    inputs: [['p', 'Particle', 'e', 'select', partOpt], ['K', 'Kinetic energy (eV)', 100], ['a', 'Slit width a (nm)', 0.5]],
    solve(v) {
      pos(v.K, 'K'); pos(v.a, 'a'); const pc = pcOf(v.K, PART[v.p][1]), l = HC / pc, dp = HB / v.a * 1e9, t = Math.atan(l / 2 / PI / v.a), s = l / v.a;
      return { steps: [`λ = h/p = ${len(l * 1e-9)} and p = ${n(pc * Q / CL)} kg m/s.`, `Δpₓ ~ ħ/a = ${n(dp)} kg m/s.`, `Angle: tan θ = Δpₓ/p = ${n(l / 2 / PI / v.a)}, θ = ${n(t / RAD)}°.`, s < 1 ? `Diffraction: first minimum at sin θ = λ/a = ${n(s)}, θ = ${n(Math.asin(s) / RAD)}°.` : 'Diffraction: λ is larger than a, so there is no minimum and the beam spreads everywhere.', 'Both angles go as 1/a.'], results: [['Δpₓ', n(dp) + ' kg m/s'], ['Spread', n(t / RAD) + '°']] };
    } };
  S.mpet = { title: 'Lifetime and energy width', unit: 'Unit 19', intro: 'ΔE ~ ħ/τ, with ħ = 6.58 × 10⁻¹⁶ eV s.',
    inputs: [['g', 'Find', 'E', 'select', [['E', 'Width from the lifetime'], ['t', 'Lifetime from the width']]], ['x', 'Lifetime (s), or width (eV)', 4.4e-24], ['m', 'Energy of the state or rest energy (eV)', 765e6]],
    solve(v) {
      pos(v.x, 'The value'); pos(v.m, 'Energy'); const y = HBE / v.x, E = v.g === 'E' ? y : v.x, t = v.g === 'E' ? v.x : y;
      return { steps: [v.g === 'E' ? `ΔE = ħ/τ = 6.58 × 10⁻¹⁶/${n(t)} = ${eV(E)}.` : `τ = ħ/ΔE = 6.58 × 10⁻¹⁶/${n(E)} = ${n(t)} s.`, `As a frequency: Δf = ΔE/h = ${n(E / HBE / 2 / PI)} Hz.`, `Compared with the energy: ${n(E / v.m)}.`, E / v.m > 1e-3 ? 'The spread is easy to see.' : 'The spread is very small.'], results: [['ΔE', eV(E)], ['τ', n(t) + ' s']] };
    } };
  S.mprange = { title: 'Range of a force from the mass of its carrier', unit: 'Unit 19', intro: 'R ~ ħc/mc², with ħc = 197.3 MeV fm.',
    inputs: [['g', 'Find', 'R', 'select', [['R', 'Range from the mass'], ['m', 'Mass from the range']]], ['x', 'mc² (MeV), or range (fm)', 139.6]],
    solve(v) {
      pos(v.x, 'The value'); const y = 197.327 / v.x; return { steps: ['The carrier may exist for Δt ~ ħ/mc². In this time it covers at most cΔt.', v.g === 'R' ? `R = 197.3/${n(v.x)} = ${n(y)} fm.` : `mc² = 197.3/${n(v.x)} = ${n(y)} MeV.`, `Δt = ${n((v.g === 'R' ? y : v.x) * 1e-15 / CL)} s.`], results: [[v.g === 'R' ? 'Range' : 'mc²', n(y) + (v.g === 'R' ? ' fm' : ' MeV')]] };
    } };
  S.mpconf = { title: 'Energy of a particle shut in a small space', unit: 'Unit 19', intro: 'Δp ~ ħ/Δx, then the relativistic kinetic energy.',
    inputs: [['p', 'Particle', 'e', 'select', partOpt], ['x', 'Size of the region Δx (m)', 1e-14]],
    solve(v) {
      const [nm, m] = PART[v.p]; pos(v.x, 'Δx'); const pc = HBE * CL / v.x, K = pc * pc / (Math.hypot(pc, m) + m);
      return { steps: [`Δp c = ħc/Δx = 197.3 eV nm/${n(v.x * 1e9)} nm = ${eV(pc)}.`, `mc² = ${eV(m)}.`, `K = √((pc)² + (mc²)²) − mc² = ${eV(K)}.`, pc < 0.1 * m ? `Slow case: ħ²/2m(Δx)² gives ${eV(pc * pc / 2 / m)}.` : `${nm}: this is a relativistic case, so p²/2m must not be used.`], results: [['K', eV(K)], ['Δp', n(HB / v.x) + ' kg m/s']] };
    } };
  S.mprms = { title: 'Δp from five measurements', unit: 'Unit 19', intro: 'Δp = √((p²)ₐᵥ − (pₐᵥ)²). Use any unit, for example 10⁻²⁵ kg m/s.',
    inputs: [['a', 'p₁', -3], ['b', 'p₂', -1], ['c', 'p₃', 0], ['d', 'p₄', 1], ['e', 'p₅', 3]],
    solve(v) {
      const L = [v.a, v.b, v.c, v.d, v.e]; if (L.some(x => !Number.isFinite(x))) throw new Error('Give five numbers.'); const m = L.reduce((s, x) => s + x, 0) / 5, q = L.reduce((s, x) => s + x * x, 0) / 5, r = Math.sqrt(Math.max(0, q - m * m));
      return { steps: [`Average: (${L.map(sg).join(' + ')})/5 = ${sg(m)}.`, `Average of the squares: ${n(q)}.`, `Δp = √(${n(q)} − ${n(m * m)}) = ${n(r)}.`, 'One measurement alone tells nothing about Δp.'], results: [['pₐᵥ', sg(m)], ['Δp', n(r)]] };
    } };
  S.mppack = { title: 'Beats of two waves', unit: 'Unit 20', intro: 'The sum is a rapid wave inside the envelope 2A cos(Δk x/2).',
    inputs: [['a', 'λ₁', 9], ['b', 'λ₂', 11]],
    solve(v) {
      pos(v.a, 'λ₁'); pos(v.b, 'λ₂'); if (v.a === v.b) throw new Error('Equal wavelengths give no beats.'); const k1 = 2 * PI / v.a, k2 = 2 * PI / v.b, d = Math.abs(k1 - k2), k = (k1 + k2) / 2;
      return { steps: [`k₁ = 2π/λ₁ = ${n(k1)}, k₂ = ${n(k2)}.`, `Δk = ${n(d)}, average k = ${n(k)}.`, `Rapid wave: λ = 2π/k = ${n(2 * PI / k)}.`, `Distance between zeros of the envelope: 2π/Δk = ${n(2 * PI / d)}. Check: λ₁λ₂/|λ₂ − λ₁| = ${n(v.a * v.b / Math.abs(v.a - v.b))}.`, `Rapid waves in one hump: ${n(k / d)}.`], results: [['Length of a beat', n(2 * PI / d)], ['Rapid wavelength', n(2 * PI / k)]] };
    } };
  S.mpgauss = { title: 'The smallest spread in a wave packet', unit: 'Unit 20', intro: 'Δx Δk = 1/2 for the best (Gaussian) packet.',
    inputs: [['x', 'Packet size Δx (nm)', 0.2], ['l', 'Middle wavelength λ₀ (nm)', 0.1]],
    solve(v) {
      pos(v.x, 'Δx'); pos(v.l, 'λ₀'); const k = 1 / 2 / v.x, dl = v.l * v.l * k / 2 / PI;
      return { steps: [`Δk = 1/(2Δx) = ${n(k)} nm⁻¹.`, `Δλ = λ₀²Δk/2π = ${n(dl)} nm, that is ${n(100 * dl / v.l)} % of λ₀.`, `For a particle: Δp = ħΔk = ${n(HB * k * 1e9)} kg m/s.`, `Check: Δx Δp = ħ/2 = ${n(HB / 2)} J s.`], results: [['Δk', n(k) + ' nm⁻¹'], ['Δλ', n(dl) + ' nm'], ['Δp', n(HB * k * 1e9) + ' kg m/s']] };
    } };
  S.mpgroup = { title: 'Group speed of two waves', unit: 'Unit 20', intro: 'v_group = Δω/Δk, with ω = kv for each wave.',
    inputs: [['a', 'λ₁', 9], ['u', 'Speed v₁', 6], ['b', 'λ₂', 11], ['w', 'Speed v₂', 4]],
    solve(v) {
      pos(v.a, 'λ₁'); pos(v.b, 'λ₂'); nonneg(v.u, 'v₁'); nonneg(v.w, 'v₂'); if (v.a === v.b) throw new Error('Choose two different wavelengths.'); const k1 = 2 * PI / v.a, k2 = 2 * PI / v.b, w1 = k1 * v.u, w2 = k2 * v.w, g = (w1 - w2) / (k1 - k2), p = (w1 + w2) / (k1 + k2);
      return { steps: [`k₁ = ${n(k1)}, ω₁ = k₁v₁ = ${n(w1)}.`, `k₂ = ${n(k2)}, ω₂ = k₂v₂ = ${n(w2)}.`, `v_group = (ω₁ − ω₂)/(k₁ − k₂) = ${sg(w1 - w2)}/${sg(k1 - k2)} = ${sg(g)}.`, `Phase speed of the rapid part: ${n(p)}.`, Math.abs(g - p) < 1e-9 ? 'No dispersion: the shape is kept.' : g > p ? 'Short waves are faster here, so the group is faster than the waves.' : 'Long waves are faster here, so the group is slower than the waves.'], results: [['v_group', sg(g)], ['v_phase', n(p)]] };
    } };
  S.mpdisp = { title: 'Water waves: phase and group speed', unit: 'Unit 20', intro: 'Deep water: v_phase = √(gλ/2π + 2πσ/ρλ). Gravity rules long waves, surface tension rules ripples.',
    inputs: [['l', 'Wavelength λ (m)', 100], ['s', 'Surface tension σ (N/m)', 0.073], ['r', 'Density ρ (kg/m³)', 1000]],
    solve(v) {
      pos(v.l, 'λ'); nonneg(v.s, 'σ'); pos(v.r, 'ρ'); const k = 2 * PI / v.l, a = 9.8 * k, b = v.s * k ** 3 / v.r, w = Math.sqrt(a + b), p = w / k, g = (a + 3 * b) / 2 / w / k;
      return { steps: [`k = 2π/λ = ${n(k)} m⁻¹.`, `ω² = gk + σk³/ρ = ${n(a)} + ${n(b)} s⁻².`, `v_phase = ω/k = ${n(p)} m/s.`, `v_group = dω/dk = ${n(g)} m/s.`, `Ratio ${n(g / p)}: 1/2 for long waves, 3/2 for small ripples.`], results: [['v_phase', n(p) + ' m/s'], ['v_group', n(g) + ' m/s'], ['Ratio', n(g / p)]] };
    } };
  S.mpvph = { title: 'Group and phase speed of a matter wave', unit: 'Unit 20', intro: 'v_group = v and v_phase = c²/v (total relativistic energy).',
    inputs: [['p', 'Particle', 'e', 'select', partOpt], ['b', 'Speed v/c', 0.6]],
    solve(v) {
      const [nm, m] = PART[v.p]; if (!(v.b > 0 && v.b < 1)) throw new Error('v/c must lie between 0 and 1.'); const g = 1 / Math.sqrt(1 - v.b ** 2), pc = g * m * v.b, E = g * m;
      return { steps: [`γ = ${n(g)}, E = γmc² = ${eV(E)}, pc = ${eV(pc)}.`, `λ = hc/pc = ${len(HC / pc * 1e-9)}.`, `v_group = dE/dp = pc²/E = ${n(v.b)} c, the speed of the ${nm.toLowerCase()}.`, `v_phase = E/p = ${n(1 / v.b)} c.`, 'v_group × v_phase = c². No energy travels faster than light.'], results: [['v_group', n(v.b) + ' c'], ['v_phase', n(1 / v.b) + ' c'], ['λ', len(HC / pc * 1e-9)]] };
    } };
  S.mpspread = { title: 'Spreading of a wave packet', unit: 'Unit 20', intro: 'Δx(t) = √(Δx₀² + (ħt/mΔx₀)²).',
    inputs: [['m', 'Mass (kg)', 9.109e-31], ['x', 'Starting width Δx₀ (nm)', 0.5], ['t', 'Time (s)', 1e-14]],
    solve(v) {
      pos(v.m, 'Mass'); pos(v.x, 'Δx₀'); nonneg(v.t, 'Time'); const x = v.x * 1e-9, dv = HB / v.m / x, d = Math.hypot(x, dv * v.t), T = Math.sqrt(3) * x / dv;
      return { steps: [`Δp₀ ~ ħ/Δx₀ = ${n(HB / x)} kg m/s.`, `Δv = Δp₀/m = ${n(dv)} m/s.`, `Extra width: Δv t = ${len(dv * v.t)}.`, `Δx = √(${n(v.x)}² + ${n(dv * v.t * 1e9)}²) nm = ${len(d)}.`, `The width doubles in √3 mΔx₀²/ħ = ${n(T)} s.`, ...(dv > 0.1 * CL ? ['Careful: Δv is near the speed of light, so this formula is not reliable.'] : [])], results: [['Δx(t)', len(d)], ['Time to double', n(T) + ' s']] };
    } };
  S.mpchance = { title: 'Expected number and its scatter', unit: 'Unit 21', intro: 'N trials with probability P: NP expected, scatter √(NP(1 − P)).',
    inputs: [['N', 'Number of trials N', 70000], ['P', 'Probability P', 0.002]],
    solve(v) {
      whole(v.N, 'N'); if (!(v.P >= 0 && v.P <= 1)) throw new Error('P must lie between 0 and 1.'); const m = v.N * v.P, s = Math.sqrt(m * (1 - v.P));
      return { steps: [`Expected: NP = ${n(m)}.`, `Scatter: √(NP(1 − P)) = ${n(s)}.`, m > 0 ? `Relative scatter: ${n(100 * s / m)} %. It falls as 1/√N.` : 'P = 0: it never happens.', `Chance that it happens at least once: ${n(1 - (1 - v.P) ** v.N)}.`], results: [['Expected', n(m)], ['Scatter', '± ' + n(s)]] };
    } };
  S.mp1s = { title: 'Finding the electron near the proton', unit: 'Unit 21', intro: 'Ground state of hydrogen: P(r < R) = 1 − (1 + 2ρ + 2ρ²)e^(−2ρ) with ρ = R/a₀.',
    inputs: [['r', 'R ÷ a₀', 1], ['N', 'Number of atoms measured', 1000]],
    solve(v) {
      nonneg(v.r, 'R'); whole(v.N, 'N'); const P = 1 - (1 + 2 * v.r + 2 * v.r ** 2) * Math.exp(-2 * v.r);
      return { steps: ['The chance of a distance between r and r + dr is (4/a₀³) r² e^(−2r/a₀) dr. Add these from 0 to R.', `ρ = ${n(v.r)}: P = 1 − ${n(1 + 2 * v.r + 2 * v.r ** 2)} × ${n(Math.exp(-2 * v.r))} = ${n(P)}.`, `Out of ${n(v.N)} atoms, about ${n(v.N * P)} show the electron inside, give or take ${n(Math.sqrt(v.N * P * (1 - P)))}.`], results: [['P(r < R)', n(P)], ['Atoms', n(v.N * P)]] };
    } };
  S.mpamp = { title: 'Two paths: add amplitudes or probabilities', unit: 'Unit 21', intro: 'P = A₁² + A₂² + 2A₁A₂ cos δ, with δ = 2π × path difference/λ.',
    inputs: [['a', 'Amplitude A₁', 3], ['b', 'Amplitude A₂', 4], ['d', 'Path difference ÷ λ', 0.5]],
    solve(v) {
      nonneg(v.a, 'A₁'); nonneg(v.b, 'A₂'); if (v.a + v.b === 0) throw new Error('One amplitude must be larger than zero.'); const c = Math.cos(2 * PI * v.d), P = Math.max(0, v.a ** 2 + v.b ** 2 + 2 * v.a * v.b * c), M = (v.a + v.b) ** 2, m = (v.a - v.b) ** 2, z = x => Math.abs(x) < 1e-12 ? '0' : sg(x);
      return { steps: [`δ = 360° × ${sg(v.d)} = ${sg(360 * v.d)}°, cos δ = ${z(c)}.`, `Path not known: P = ${n(v.a ** 2)} + ${n(v.b ** 2)} + 2 × ${n(v.a)} × ${n(v.b)} × (${z(c)}) = ${n(P)}.`, `Path known: P = ${n(v.a ** 2)} + ${n(v.b ** 2)} = ${n(v.a ** 2 + v.b ** 2)}.`, `Brightest ${n(M)}, darkest ${n(m)}. Visibility = ${n((M - m) / (M + m))}.`], results: [['Path not known', n(P)], ['Path known', n(v.a ** 2 + v.b ** 2)]] };
    } };

  /* ===== Module 4 ===== */
  S.mpsize = { title: 'Size of an atom from the density', unit: 'Unit 22', intro: 'Volume of one atom = M/ρN_A. The cube root is the diameter.',
    inputs: [['M', 'Molar mass (g/mol)', 55.85], ['r', 'Density (g/cm³)', 7.87]],
    solve(v) {
      pos(v.M, 'Molar mass'); pos(v.r, 'Density'); const a = v.M / v.r / NA, d = Math.cbrt(a) * 1e7;
      return { steps: [`One mole fills ${n(v.M)}/${n(v.r)} = ${n(v.M / v.r)} cm³.`, `One atom: ÷ 6.022 × 10²³ = ${n(a)} cm³.`, `d = cube root = ${n(d)} nm.`, `Radius about ${n(d / 2)} nm.`, `Atoms in 1 cm³: ${n(1 / a)}.`], results: [['Diameter', n(d) + ' nm'], ['Atoms per cm³', n(1 / a)]] };
    } };
  S.mpthom = { title: 'Alpha particle in a foil of Thomson atoms', unit: 'Unit 22', intro: 'One push is about zZe²/4πε₀RK. N random pushes give √N times the average push.',
    inputs: [['Z', 'Atomic number Z', 79], ['R', 'Radius of the atom (nm)', 0.18], ['K', 'Alpha energy (MeV)', 3], ['a', 'Average push θₐᵥ (°)', 0.01], ['N', 'Atoms on the path N', 10000]],
    solve(v) {
      whole(v.Z, 'Z'); [['R', 'R'], ['K', 'K'], ['a', 'θₐᵥ'], ['N', 'N']].forEach(([k, s]) => pos(v[k], s)); const t = 2 * v.Z * KE / v.R / v.K / 1e6, T = Math.sqrt(v.N) * v.a;
      return { steps: [`Size of one push: 2 × ${v.Z} × 1.44/(${n(v.R)} × ${n(v.K)} × 10⁶) = ${n(t)} rad = ${n(t / RAD)}°. The average is less than half of this.`, `Total: √${n(v.N)} × ${n(v.a)}° = ${n(T)}°.`, `To reach 90° all in one direction you need ${n(90 / v.a)} pushes. By chance (½ each) this has a probability of 10^(−${n(90 / v.a * Math.log10(2))}).`, 'Observed: about 1 alpha in 10⁴ beyond 90°. The model fails.'], results: [['One push', n(t / RAD) + '°'], ['Whole foil', n(T) + '°']] };
    } };
  S.mpimpact = { title: 'Impact parameter and scattering angle', unit: 'Unit 22', intro: 'b = (zZ/2K)(e²/4πε₀) cot(θ/2), with e²/4πε₀ = 1.44 MeV fm.',
    inputs: [['z', 'Projectile charge z', 2], ['Z', 'Target Z', 79], ['K', 'Kinetic energy K (MeV)', 8], ['g', 'Find', 'b', 'select', [['b', 'b from θ'], ['t', 'θ from b']]], ['x', 'θ (°), or b (fm)', 90]],
    solve(v) {
      whole(v.z, 'z'); whole(v.Z, 'Z'); pos(v.K, 'K'); const h = v.z * v.Z * KE / 2 / v.K, a = `(zZ/2K)(e²/4πε₀) = ${v.z} × ${v.Z} × 1.44/(2 × ${n(v.K)}) = ${n(h)} fm.`;
      if (v.g === 'b') { ang(v.x, 'θ'); const b = v.x === 180 ? 0 : h / Math.tan(v.x * RAD / 2); return { steps: [a, `cot(θ/2) = cot ${n(v.x / 2)}° = ${n(b / h)}.`, `b = ${n(b)} fm.`, 'Particles aimed closer than this are turned by more than θ.'], results: [['b', n(b) + ' fm']] }; }
      nonneg(v.x, 'b'); const t = 2 * Math.atan2(h, v.x); return { steps: [a, `tan(θ/2) = ${n(h)}/b${v.x ? ' = ' + n(h / v.x) : ', with b = 0'}.`, `θ = ${n(t / RAD)}°.`], results: [['θ', n(t / RAD) + '°']] };
    } };
  S.mpruth = { title: 'Rutherford scattering formula', unit: 'Unit 22', intro: 'N(θ) = (nt/4r²)(zZ/2K)²(e²/4πε₀)²/sin⁴(θ/2), for alpha particles.',
    inputs: [['Z', 'Foil', '79', 'select', Object.entries(TGT).map(([k, t]) => [k, `${t[0]} (Z = ${k})`])], ['t', 'Thickness t (μm)', 2], ['K', 'Alpha energy K (MeV)', 8], ['a', 'Angle θ (°)', 60], ['r', 'Distance of the detector r (cm)', 10], ['I', 'Alphas per second on the foil', 1e6]],
    solve(v) {
      const Z = +v.Z, [nm, A, d] = TGT[Z]; [['t', 't'], ['K', 'K'], ['r', 'r'], ['I', 'The beam']].forEach(([k, s]) => pos(v[k], s)); ang(v.a, 'θ'); const M = { 79: 197, 47: 107.9, 29: 63.5, 13: 27 }[Z], N = d * NA / M * 1e6, h = Z * KE / v.K * 1e-15, s4 = Math.sin(v.a * RAD / 2) ** 4, F = N * v.t * 1e-6 / 4 / (v.r / 100) ** 2 * h * h / s4;
      return { steps: [`Nuclei: n = ρN_A/M = ${n(N)} m⁻³ for ${nm.toLowerCase()}.`, `(zZ/2K)(e²/4πε₀) = ${n(h * 1e15)} fm.`, `1/sin⁴(θ/2) = ${n(1 / s4)}.`, `N(θ) = ${n(F)} per m² = ${n(F * 1e-4)} per cm² for each alpha in the beam.`, `Hits on 1 cm²: ${n(F * 1e-4 * v.I)} per second, or ${n(F * 1e-4 * v.I * 60)} per minute.`], results: [['N(θ)', n(F * 1e-4) + ' per cm²'], ['Hits per minute on 1 cm²', n(F * 6e-3 * v.I)]] };
    } };
  S.mpratio = { title: 'Compare two scattering counts', unit: 'Unit 22', intro: 'N ∝ t Z²/(K² sin⁴(θ/2)), so most factors cancel in a ratio. (Same number of nuclei per volume.)',
    inputs: [['c', 'Count in case 1', 100], ['a', 'θ₁ (°)', 90], ['b', 'θ₂ (°)', 60], ['k', 'K₂ ÷ K₁', 1], ['z', 'Z₂ ÷ Z₁', 1], ['t', 't₂ ÷ t₁', 1]],
    solve(v) {
      pos(v.c, 'The count'); ang(v.a, 'θ₁'); ang(v.b, 'θ₂'); [['k', 'K₂/K₁'], ['z', 'Z₂/Z₁'], ['t', 't₂/t₁']].forEach(([k, s]) => pos(v[k], s)); const s = (Math.sin(v.a * RAD / 2) / Math.sin(v.b * RAD / 2)) ** 4, R = s * v.z ** 2 * v.t / v.k ** 2;
      return { steps: [`Angle: sin⁴(θ₁/2)/sin⁴(θ₂/2) = ${n(s)}.`, `Energy: 1/${n(v.k)}² = ${n(1 / v.k ** 2)}. Charge: ${n(v.z)}² = ${n(v.z ** 2)}. Thickness: ${n(v.t)}.`, `N₂/N₁ = ${n(R)}.`, `N₂ = ${n(v.c * R)}.`], results: [['N₂/N₁', n(R)], ['Count in case 2', n(v.c * R)]] };
    } };
  S.mpclose = { title: 'Distance of closest approach', unit: 'Unit 22', intro: 'd = zZe²/4πε₀K for b = 0, and b² = r_min(r_min − d) for any b.',
    inputs: [['z', 'Projectile charge z', 2], ['Z', 'Target Z', 79], ['K', 'Kinetic energy K (MeV)', 8], ['b', 'Impact parameter b (fm)', 0]],
    solve(v) {
      whole(v.z, 'z'); whole(v.Z, 'Z'); pos(v.K, 'K'); nonneg(v.b, 'b'); const d = v.z * v.Z * KE / v.K, r = d / 2 * (1 + Math.sqrt(1 + 4 * v.b ** 2 / d ** 2)), T = v.K * d / r;
      return { steps: [`Head-on: all of K becomes potential energy. d = ${v.z} × ${v.Z} × 1.44/${n(v.K)} = ${n(d)} fm.`, `r_min = (d/2)(1 + √(1 + 4b²/d²)) = ${n(r)} fm.`, `Potential energy there: K d/r_min = ${n(T)} MeV.`, `Kinetic energy left: ${n(Math.max(0, v.K - T))} MeV.`, `Scattering angle: ${n(2 * Math.atan2(d / 2, v.b) / RAD)}°.`], results: [['d', n(d) + ' fm'], ['r_min', n(r) + ' fm']] };
    } };
  S.mptouch = { title: 'Energy needed to reach the nucleus', unit: 'Unit 22', intro: 'R = 1.2 A^(1/3) fm for the nucleus. The Rutherford formula fails when the two touch.',
    inputs: [['z', 'Projectile charge z', 2], ['r', 'Radius of the projectile (fm)', 1.9], ['Z', 'Target Z', 79], ['A', 'Target mass number A', 197]],
    solve(v) {
      whole(v.z, 'z'); whole(v.Z, 'Z'); whole(v.A, 'A'); nonneg(v.r, 'The radius'); if (v.A < v.Z) throw new Error('A cannot be smaller than Z.'); const R = 1.2 * Math.cbrt(v.A), K = v.z * v.Z * KE / (R + v.r);
      return { steps: [`Nuclear radius: 1.2 × ${v.A}^(1/3) = ${n(R)} fm.`, `They touch at ${n(R)} + ${n(v.r)} = ${n(R + v.r)} fm.`, `K = zZe²/4πε₀r = ${n(K)} MeV for a head-on shot.`, 'Below this energy the formula works at all angles. (The target is taken as fixed.)'], results: [['Nuclear radius', n(R) + ' fm'], ['Energy', n(K) + ' MeV']] };
    } };
  S.mpphoton = { title: 'Wavelength, frequency and energy of a line', unit: 'Unit 23', intro: 'E = hf = hc/λ with hc = 1240 eV nm.',
    inputs: [['g', 'Known', 'l', 'select', [['l', 'Wavelength (nm)'], ['E', 'Energy (eV)'], ['f', 'Frequency (10¹⁴ Hz)']]], ['x', 'Value', 589]],
    solve(v) {
      pos(v.x, 'The value'); const l = v.g === 'l' ? v.x : v.g === 'E' ? HC / v.x : CL / (v.x * 1e14) * 1e9, E = HC / l, f = CL / l * 1e9;
      return { steps: [`λ = ${n(l)} nm: ${region(l)}.`, `f = c/λ = ${n(f)} Hz.`, `E = 1240/${n(l)} = ${n(E)} eV.`, `Two energy levels of the atom differ by ${n(E)} eV.`], results: [['λ', n(l) + ' nm'], ['f', n(f) + ' Hz'], ['E', n(E) + ' eV']] };
    } };
  S.mpdoublet = { title: 'Two close lines: difference of the levels', unit: 'Unit 23', intro: 'ΔE = hc(1/λ₁ − 1/λ₂).',
    inputs: [['a', 'λ₁ (nm)', 588.995], ['b', 'λ₂ (nm)', 589.592]],
    solve(v) {
      pos(v.a, 'λ₁'); pos(v.b, 'λ₂'); if (v.a === v.b) throw new Error('The two lines are the same.'); const d = Math.abs(HC / v.a - HC / v.b), l = (v.a + v.b) / 2;
      return { steps: [`E₁ = ${(HC / v.a).toFixed(4)} eV, E₂ = ${(HC / v.b).toFixed(4)} eV.`, `ΔE = ${eV(d)}.`, `To see two lines, a spectroscope needs a resolving power λ/Δλ = ${n(l / Math.abs(v.a - v.b))}.`], results: [['ΔE', eV(d)], ['λ/Δλ', n(l / Math.abs(v.a - v.b))]] };
    } };
  S.mpseries = { title: 'Lines and limit of a hydrogen series', unit: 'Unit 23', intro: 'λ = λ_limit n²/(n² − n₀²) with λ_limit = n₀²/R∞.',
    inputs: [['a', 'Series n₀', 3], ['n', 'n of the first line to list', 4]],
    solve(v) {
      whole(v.a, 'n₀'); whole(v.n, 'n', 2); if (v.n <= v.a) throw new Error('n must be larger than n₀.'); const L = 1e9 / RINF * v.a ** 2, f = k => L * k * k / (k * k - v.a ** 2), X = [0, 1, 2].map(i => v.n + i);
      return { steps: [`Series: ${series[v.a] || 'n₀ = ' + v.a}. Limit = ${v.a}² × 91.13 nm = ${n(L)} nm.`, ...X.map(k => `n = ${k}: λ = ${n(L)} × ${k * k}/${k * k - v.a ** 2} = ${n(f(k))} nm (${region(f(k))}).`)], results: [['Limit', n(L) + ' nm'], ...X.map(k => [`${k} → ${v.a}`, n(f(k)) + ' nm'])] };
    } };
  S.mpfindn = { title: 'Does hydrogen have a line at this wavelength?', unit: 'Unit 23', intro: 'The solver looks at the series n₀ = 1 to 6 for the nearest line.',
    inputs: [['l', 'Wavelength (nm)', 434], ['q', 'Allowed error (%)', 0.2]],
    solve(v) {
      pos(v.l, 'λ'); pos(v.q, 'The error'); let best = null; for (let a = 1; a <= 6; a++) for (let k = a + 1; k <= 60; k++) { const l = 1e9 / RINF / (1 / a / a - 1 / k / k), e = Math.abs(l / v.l - 1); if (!best || e < best.e) best = { a, k, l, e }; } const ok = best.e * 100 <= v.q;
      return { steps: [`1/λ in units of R: ${n(1e9 / RINF / v.l)}. This must equal 1/n₀² − 1/n².`, `Nearest line: n = ${best.k} → ${best.a} at ${n(best.l)} nm.`, `It differs by ${n(100 * best.e, 2)} %.`, ok ? `So this is a line of the ${series[best.a] ? series[best.a] + ' series' : 'series n₀ = ' + best.a}.` : 'This is too far away. Hydrogen has no line here.'], results: [['Line?', ok ? 'yes' : 'no'], ['Nearest', `${best.k} → ${best.a}, ${n(best.l)} nm`]] };
    } };
  S.mpbohr = { title: 'Everything about a Bohr orbit', unit: 'Unit 24', intro: 'r = a₀n²/Z, v = (c/137)Z/n, E = −13.6Z²/n² eV.',
    inputs: [['n', 'Quantum number n', 2], ['Z', 'Nuclear charge Z', 1]],
    solve(v) {
      whole(v.n, 'n'); whole(v.Z, 'Z'); const r = A0 * v.n ** 2 / v.Z, sp = 2.187691e6 * v.Z / v.n, E = RY * v.Z ** 2 / v.n ** 2;
      return { steps: [`r = 0.0529 × ${v.n}²/${v.Z} = ${n(r)} nm.`, `L = nħ = ${n(v.n * HB)} J s.`, `v = 2.19 × 10⁶ × ${v.Z}/${v.n} = ${n(sp)} m/s.`, `E = −13.6 × ${v.Z}²/${v.n}² = −${n(E)} eV.`, `K = −E = ${n(E)} eV, U = 2E = −${n(2 * E)} eV.`, `Turns per second: v/2πr = ${n(sp / 2 / PI / r * 1e9)}.`, `λ = 2πr/n = ${n(2 * PI * r / v.n)} nm: ${v.n} wave${v.n > 1 ? 's' : ''} around the orbit.`, ...(sp > 0.1 * CL ? ['Careful: v is above 0.1c, so relativity matters.'] : [])], results: [['r', n(r) + ' nm'], ['v', n(sp) + ' m/s'], ['E', '−' + n(E) + ' eV']] };
    } };
  S.mpstate = { title: 'From the energy to the angular momentum', unit: 'Unit 24', intro: 'The kind of question asked in the Calicut paper of April 2026: n² = 13.6/|E|, then L = nħ.',
    inputs: [['E', 'Total energy E (eV)', -1.51], ['Z', 'Nuclear charge Z', 1]],
    solve(v) {
      whole(v.Z, 'Z'); if (!(v.E < 0)) throw new Error('A bound electron has a negative energy.'); const x = Math.sqrt(RY * v.Z ** 2 / -v.E), k = Math.max(1, Math.round(x)), ok = Math.abs(x - k) < 0.02 * k && x > 0.98;
      if (!ok) throw new Error(`n would be ${n(x)}, which is not a whole number. No state has this energy.`);
      return { steps: [`n² = 13.6 × ${v.Z}²/${n(-v.E)} = ${n(x * x)}, so n = ${k}.`, `L = nħ = ${k} × 1.055 × 10⁻³⁴ = ${n(k * HB)} J s.`, `Radius: ${n(A0 * k * k / v.Z)} nm.`, `Energy needed to free the electron: ${n(-v.E)} eV.`], results: [['n', String(k)], ['L', n(k * HB) + ' J s']] };
    } };
  S.mpjump = { title: 'Photon of a jump', unit: 'Unit 24', intro: 'hf = 13.6Z²(1/n₂² − 1/n₁²) eV and λ = hc/hf.',
    inputs: [['a', 'Upper level n₁', 3], ['b', 'Lower level n₂', 2], ['Z', 'Nuclear charge Z', 1]],
    solve(v) {
      whole(v.a, 'n₁', 2); whole(v.b, 'n₂'); whole(v.Z, 'Z'); if (v.a <= v.b) throw new Error('n₁ must be larger than n₂.'); const x = 1 / v.b ** 2 - 1 / v.a ** 2, E = RY * v.Z ** 2 * x, l = 1e9 / RINF / v.Z ** 2 / x;
      return { steps: [`E₁ = −${n(RY * v.Z ** 2 / v.a ** 2)} eV, E₂ = −${n(RY * v.Z ** 2 / v.b ** 2)} eV.`, `hf = ${n(E)} eV.`, `λ = 1240/${n(E)} = ${n(l)} nm, ${region(l)}.`, v.Z === 1 && series[v.b] ? `This line belongs to the ${series[v.b]} series.` : `The series ends on n = ${v.b}.`, `f = ${n(CL / l * 1e9)} Hz.`], results: [['hf', n(E) + ' eV'], ['λ', n(l) + ' nm']] };
    } };
  S.mpabsorb = { title: 'What happens to this photon?', unit: 'Unit 24', intro: 'A photon meets a one-electron atom in the level n.',
    inputs: [['E', 'Photon energy (eV)', 12.75], ['n', 'Level of the electron n', 1], ['Z', 'Nuclear charge Z', 1]],
    solve(v) {
      pos(v.E, 'Energy'); whole(v.n, 'n'); whole(v.Z, 'Z'); const B = RY * v.Z ** 2 / v.n ** 2, e = v.E - B, st = [`The electron is at −${n(B)} eV.`, `After the photon: ${n(v.E)} − ${n(B)} = ${sg(e)} eV.`];
      if (e >= 0) return { steps: [...st, 'The energy is not negative: the electron is set free.', `It leaves with K = ${n(e)} eV.`], results: [['Result', 'ionized'], ['K', n(e) + ' eV']] };
      const x = Math.sqrt(RY * v.Z ** 2 / -e), k = Math.round(x), d = Math.abs(RY * v.Z ** 2 * (1 / v.n ** 2 - 1 / k / k) - v.E), ok = k > v.n && d < 0.01 * v.Z ** 2;
      return { steps: [...st, `This would be a level with n = ${n(x)}.`, ok ? `Within 0.01 eV it is the level n = ${k}. The photon is absorbed.` : 'No level fits. The photon passes through.', ...(ok ? [`A gas of such atoms can then give ${k * (k - 1) / 2} different line${k > 2 ? 's' : ''}.`] : [])], results: [['Result', ok ? 'goes to n = ' + k : 'not absorbed'], ...(ok ? [['Lines', String(k * (k - 1) / 2)]] : [])] };
    } };
  S.mpion = { title: 'One-electron ions compared with hydrogen', unit: 'Unit 24', intro: 'r ∝ 1/Z, E ∝ Z², λ ∝ 1/Z².',
    inputs: [['Z', 'Nuclear charge Z', 4], ['b', 'Series ends on n₂', 2]],
    solve(v) {
      whole(v.Z, 'Z'); whole(v.b, 'n₂'); const z = v.Z ** 2, l = k => 1e9 / RINF / (1 / v.b ** 2 - 1 / k ** 2), a = v.b + 1, name = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O'][v.Z - 1];
      return { steps: [`Ion: ${name ? name + (v.Z > 1 ? (v.Z > 2 ? ['', '', '', '²⁺', '³⁺', '⁴⁺', '⁵⁺', '⁶⁺', '⁷⁺'][v.Z] : '⁺') : '') : 'Z = ' + v.Z}. Factor Z² = ${z}.`, `Ground state: −13.6 × ${z} = −${n(RY * z)} eV. First radius: ${n(A0 / v.Z)} nm.`, `${a} → ${v.b}: hydrogen ${n(l(a))} nm, here ÷ ${z} = ${n(l(a) / z)} nm.`, `${a + 1} → ${v.b}: hydrogen ${n(l(a + 1))} nm, here ${n(l(a + 1) / z)} nm.`, `Series limit: ${n(1e9 / RINF * v.b ** 2 / z)} nm.`], results: [['E₁', '−' + n(RY * z) + ' eV'], ['Longest λ', n(l(a) / z) + ' nm'], ['Next', n(l(a + 1) / z) + ' nm']] };
    } };
  S.mpfh = { title: 'Franck–Hertz tube at a given voltage', unit: 'Unit 25', intro: 'The electron gives away the excitation energy each time it has gained it.',
    inputs: [['E', 'Excitation energy of the atom (eV)', 4.9], ['V', 'Accelerating voltage V', 11], ['r', 'Retarding voltage V₀', 1.5]],
    solve(v) {
      pos(v.E, 'The excitation energy'); nonneg(v.V, 'V'); nonneg(v.r, 'V₀'); const k = Math.floor(v.V / v.E + 1e-9), e = Math.max(0, v.V - k * v.E);
      return { steps: [`${n(v.V)}/${n(v.E)} = ${n(v.V / v.E)}, so an electron can excite ${k} atom${k === 1 ? '' : 's'}.`, `Energy left at the grid: ${n(v.V)} − ${k} × ${n(v.E)} = ${n(e)} eV.`, `It needs more than ${n(v.r)} eV to reach the plate: ${e > v.r ? 'it does.' : 'it does not, so the current is low.'}`, k ? `Light from the gas: 1240/${n(v.E)} = ${n(HC / v.E)} nm.` : 'No atom is excited, so there is no light.', 'The first drops are expected at ' + [1, 2, 3].map(i => n(i * v.E)).join(', ') + ' V.'], results: [['Atoms excited', String(k)], ['Energy left', n(e) + ' eV'], ['Reaches the plate', e > v.r ? 'yes' : 'no']] };
    } };
  S.mpdrops = { title: 'Excitation energy from the current drops', unit: 'Unit 25', intro: 'Use the distance between drops. A contact voltage shifts them all by the same amount.',
    inputs: [['a', 'First drop (V)', 2.6], ['b', 'Second drop (V)', 4.7], ['c', 'Third drop (V)', 6.8]],
    solve(v) {
      ['a', 'b', 'c'].forEach(k => pos(v[k], 'Every voltage')); if (!(v.a < v.b && v.b < v.c)) throw new Error('The voltages must increase.'); const E = (v.c - v.a) / 2, s = v.a - E;
      return { steps: [`Distances: ${n(v.b - v.a)} V and ${n(v.c - v.b)} V.`, `Average: ${n(E)} V, so the excitation energy is ${n(E)} eV.`, `λ = 1240/${n(E)} = ${n(HC / E)} nm.`, Math.abs(s) < 0.02 ? 'The first drop is at the same value, so there is no contact voltage.' : `The first drop is shifted by ${sg(s)} V. This is the contact voltage of the tube.`], results: [['Excitation energy', n(E) + ' eV'], ['λ', n(HC / E) + ' nm']] };
    } };
  S.mpcorr = { title: 'Photon frequency against rotation frequency', unit: 'Unit 26', intro: 'Hydrogen, jump n → n − 1.',
    inputs: [['n', 'Quantum number n', 100]],
    solve(v) {
      whole(v.n, 'n', 2); const F = 6.579684e15, k = v.n, r = F / k ** 3, p = F / 2 * (2 * k - 1) / (k * k * (k - 1) ** 2);
      return { steps: [`Rotation: f = 6.58 × 10¹⁵/n³ = ${n(r)} Hz.`, `Photon: f = 3.29 × 10¹⁵ [1/(n − 1)² − 1/n²] = ${n(p)} Hz.`, `Ratio: ${(p / r).toFixed(4)}.`, `Rule for large n: 1 + 3/2n = ${(1 + 1.5 / k).toFixed(4)}.`, `Wavelength of the photon: ${len(CL / p)}.`], results: [['Photon', n(p) + ' Hz'], ['Rotation', n(r) + ' Hz'], ['Ratio', (p / r).toFixed(4)]] };
    } };
  S.mpbig = { title: 'Quantum number of an everyday orbit', unit: 'Unit 26', intro: 'n = L/ħ = mvr/ħ.',
    inputs: [['m', 'Mass (kg)', 1], ['v', 'Speed (m/s)', 1], ['r', 'Radius (m)', 1]],
    solve(v) {
      [['m', 'Mass'], ['v', 'Speed'], ['r', 'Radius']].forEach(([k, s]) => pos(v[k], s)); const L = v.m * v.v * v.r, k = L / HB;
      return { steps: [`L = mvr = ${n(L)} J s.`, `n = L/ħ = ${n(k)}.`, k > 10 ? `One step of n changes L by a part 1/n = ${n(1 / k)}.` : 'A small n: quantum rules decide.', k > 1e6 ? 'Nobody can notice such a step. The motion looks smooth and classical.' : 'The steps are not negligible here.'], results: [['n', n(k)], ['Part per step', n(1 / k)]] };
    } };
  S.mpred = { title: 'Two bodies: reduced mass', unit: 'Unit 27', intro: 'Replace mₑ by m = m₁M/(m₁ + M). Energies scale with m, radii and wavelengths with 1/m. Masses in units of mₑ.',
    inputs: [['m', 'Mass of the light particle (mₑ)', 1], ['M', 'Mass of the nucleus (mₑ)', 1836.15], ['a', 'Upper level n₁', 3], ['b', 'Lower level n₂', 2]],
    solve(v) {
      pos(v.m, 'm₁'); pos(v.M, 'M'); whole(v.a, 'n₁', 2); whole(v.b, 'n₂'); if (v.a <= v.b) throw new Error('n₁ must be larger than n₂.'); const mu = v.m * v.M / (v.m + v.M), l0 = 1e9 / RINF / (1 / v.b ** 2 - 1 / v.a ** 2), l = l0 / mu, f = l0 / v.m;
      return { steps: [`m = ${n(v.m)} × ${n(v.M)}/(${n(v.m)} + ${n(v.M)}) = ${mu.toPrecision(6)} mₑ.`, `Ground state: −13.606 × ${mu.toPrecision(5)} = ${eV(-RY * mu).replace('-', '−')}.`, `Radius of n = 1: ${n(A0 / mu)} nm.`, `λ (${v.a} → ${v.b}) = ${l0.toFixed(2)}/${mu.toPrecision(6)} = ${l.toPrecision(6)} nm.`, `With a fixed nucleus it would be ${f.toPrecision(6)} nm, so the motion of the nucleus adds ${n(100 * v.m / v.M)} %.`], results: [['m', mu.toPrecision(6) + ' mₑ'], ['E₁', eV(-RY * mu).replace('-', '−')], ['λ', l.toPrecision(6) + ' nm']] };
    } };
  S.mpair = { title: 'Hydrogen line as measured in air', unit: 'Unit 27', intro: 'Two repairs: reduced mass (longer) and refraction in air (shorter).',
    inputs: [['a', 'Upper level n₁', 3], ['b', 'Lower level n₂', 2], ['x', 'Refractive index of air minus 1 (10⁻⁴)', 2.8]],
    solve(v) {
      whole(v.a, 'n₁', 2); whole(v.b, 'n₂'); nonneg(v.x, 'The value'); if (v.a <= v.b) throw new Error('n₁ must be larger than n₂.'); const l = 1e9 / RINF / (1 / v.b ** 2 - 1 / v.a ** 2), w = l * (1 + 1 / 1836.153), r = w / (1 + v.x * 1e-4);
      return { steps: [`Simple Bohr theory: ${l.toFixed(2)} nm.`, `Moving nucleus: × (1 + 1/1836) = ${w.toFixed(2)} nm in vacuum.`, `In air: ÷ ${(1 + v.x * 1e-4).toFixed(5)} = ${r.toFixed(2)} nm.`, `Total change: ${sg(+(r - l).toFixed(3))} nm.`], results: [['Vacuum', w.toFixed(2) + ' nm'], ['Air', r.toFixed(2) + ' nm']] };
    } };

  const TOP = { mpdb: [1], mpmacro: [1], mpdg: [2], mpring: [2], mpdisc: [2], mpslit: [3], mpfringe: [3], mpwhich: [4], mpwave: [5], mptime: [6], mppulse: [6], mphup: [7], mpslit1: [7], mpet: [8], mprange: [8], mpconf: [9], mprms: [9], mppack: [10], mpgauss: [10], mpgroup: [11], mpdisp: [11], mpvph: [12], mpspread: [12], mpchance: [13], mp1s: [13], mpamp: [14],
    mpsize: [1], mpthom: [2], mpimpact: [3], mpruth: [4], mpratio: [4], mpclose: [5], mptouch: [5], mpphoton: [6], mpdoublet: [6], mpseries: [7], mpfindn: [7], mpbohr: [8], mpstate: [8], mpjump: [9], mpabsorb: [9], mpion: [10], mpfh: [11], mpdrops: [11], mpcorr: [12], mpbig: [12], mpred: [13], mpair: [13] };
  Object.entries(TOP).forEach(([id, t]) => { S[id].topic = t; });
}
