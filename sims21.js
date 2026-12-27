// Nanoscience Module 2, Units 7-8 (Kulkarni 11.2 to 11.2.6): nanostructures by dimension, surface and grains, carbon forms, fullerenes, nanotubes, graphene.
{
  const { C, f2, arrow } = window.SimKit;
  const { txt, ln, DASH } = window.Sims9Kit;
  const { VW, VH, dot, legend, makeProj, drag3D, poly, hull, crv, seg, vec, lab, ROSE, GREEN } = window.Sims11Kit;
  const { sn } = window.Sims12Kit;
  const { SB, RO, setup, E0, DIM, INK, VIO, hint, box, rect, graph, second, player, eV } = window.NanoKit;
  const DCC = 0.142, A0 = Math.sqrt(3) * DCC, GOLD = C.gold, SKY = C.sky, PI = Math.PI;
  const shift = (Pj, dx, dy = 0) => (x, y, z) => { const p = Pj(x, y, z); return [p[0] + dx, p[1] + dy, p[2]]; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  let gid = 0;
  // Atoms and bonds in 3D, painted from back to front. atoms: [[x,y,z], colour?, radius?]; bonds: [i, j, colour?, width?]
  const model = (Pj, atoms, bonds, { r = 5, col = SKY, bond = '#94a3b8', w = 2.2, fade = true } = {}) => {
    const id = 'nb' + (++gid), P = atoms.map(a => Pj(...a[0])), zs = P.map(p => p[2]), z0 = Math.min(...zs), z1 = Math.max(...zs), op = z => fade && z1 > z0 ? 1 - 0.68 * (z - z0) / (z1 - z0) : 1, cols = [...new Set(atoms.map(a => a[1] || col))], L = [];
    bonds.forEach(([i, j, c, bw]) => { const z = (P[i][2] + P[j][2]) / 2; L.push([z + 0.001, `<line x1="${P[i][0].toFixed(1)}" y1="${P[i][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="${c || bond}" stroke-width="${bw || w}" stroke-linecap="round" opacity="${op(z).toFixed(2)}"/>`]); });
    atoms.forEach((a, i) => L.push([P[i][2], `<circle cx="${P[i][0].toFixed(1)}" cy="${P[i][1].toFixed(1)}" r="${a[2] || r}" fill="url(#${id}${cols.indexOf(a[1] || col)})" opacity="${op(P[i][2]).toFixed(2)}"/>`]));
    return '<defs>' + cols.map((c, i) => `<radialGradient id="${id}${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".7"/></radialGradient>`).join('') + '</defs>' + L.sort((a, b) => b[0] - a[0]).map(l => l[1]).join('');
  };
  const near = (pts, d, tol = 0.08) => { const B = []; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.abs(dist(pts[i], pts[j]) - d) < d * tol) B.push([i, j]); return B; };

  /* ---------- geometry of the carbon forms (nm) ---------- */
  const PHI = (1 + Math.sqrt(5)) / 2;
  const cyc = L => L.flatMap(([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]]);
  const signs = ([a, b, c]) => { const o = []; for (const i of a ? [1, -1] : [0]) for (const j of b ? [1, -1] : [0]) for (const k of c ? [1, -1] : [0]) o.push([i * a, j * b, k * c]); return o; };
  const C60 = cyc([[0, 1, 3 * PHI], [1, 2 + PHI, 2 * PHI], [PHI, 2, 2 * PHI + 1]].flatMap(signs)).map(p => p.map(v => v * 0.0716));
  const ICO = cyc(signs([0, 1, PHI])), DOD = signs([1, 1, 1]).concat(cyc(signs([0, 1 / PHI, PHI])));
  const swap = L => L.map(([a, b, c]) => [b, a, c]), level = (pts, d, k) => { const s = pts.map(p => p[0] * d[0] + p[1] * d[1] + p[2] * d[2]).sort((a, b) => b - a); return s[0] - s[k - 1] < 1e-9; };
  const faces = (pts, dirs, k) => (level(pts, dirs[0], k) ? dirs : swap(dirs)).map(d => face(pts, d, k));   // the 3-fold and 5-fold axes come in two settings
  const face = (pts, dir, k) => { // the k atoms that lie furthest along dir, in order round the face
    const s = pts.map((p, i) => [p[0] * dir[0] + p[1] * dir[1] + p[2] * dir[2], i]).sort((a, b) => b[0] - a[0]).slice(0, k).map(q => q[1]), out = [s.shift()];
    while (s.length) { const l = pts[out[out.length - 1]]; s.sort((a, b) => dist(pts[a], l) - dist(pts[b], l)); out.push(s.shift()); } return out; };
  // graphene atoms: cell vectors x = A0(1,0), y = A0(1/2, √3/2) (60° apart); R = a x + b y
  const chir = (a, b) => { const N = a * a + a * b + b * b, L = A0 * Math.sqrt(N); return { N, L, D: L / PI, th: Math.acos((2 * a + b) / (2 * Math.sqrt(N))) * 180 / PI, metal: (a - b) % 3 === 0 }; };
  const strip = (a, b, len) => { // atoms with 0 <= u < |R| and 0 <= v < len, as [u, v]
    const { L } = chir(a, b), rx = A0 * (a + b / 2) / L, ry = A0 * b * Math.sqrt(3) / 2 / L, out = [], M = Math.ceil((L + len) / A0) + 4;
    for (let i = -M; i <= M; i++) for (let j = -M; j <= M; j++) for (const s of [0, 1]) { const x = A0 * (i + j / 2) + (s ? A0 / 2 : 0), y = A0 * j * Math.sqrt(3) / 2 + (s ? DCC / 2 : 0), u = x * rx + y * ry, v = -x * ry + y * rx; if (u > -1e-6 && u < L - 1e-6 && v > -1e-6 && v < len) out.push([u, v]); }
    return { pts: out, L };
  };
  const flatBonds = (pts, L) => { const B = []; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { let du = Math.abs(pts[i][0] - pts[j][0]); const wrap = du > L / 2; if (wrap) du = L - du; if (Math.hypot(du, pts[i][1] - pts[j][1]) < DCC * 1.1) B.push([i, j, wrap]); } return B; };
  const tube = (a, b, len) => { const { pts, L } = strip(a, b, len), R = L / 2 / PI; return { p: pts.map(([u, v]) => [R * Math.cos(u / R), R * Math.sin(u / R), v - len / 2]), b: flatBonds(pts, L).map(q => q.slice(0, 2)), R }; };
  const disc = (R, z = 0, sh = 0) => { const o = []; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) for (const s of [0, 1]) { const x = A0 * (i + j / 2) + (s ? A0 / 2 : 0), y = A0 * j * Math.sqrt(3) / 2 + (s ? DCC / 2 : 0) + sh; if (Math.hypot(x, y - DCC / 2) < R) o.push([x, y - DCC / 2, z]); } return o; };
  const diamond = () => { const a = 0.357, o = []; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) for (const f of [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]]) for (const s of [0, .25]) { const p = [i + f[0] + s, j + f[1] + s, k + f[2] + s]; if (p.every(v => v >= -1e-9 && v <= 1.5 + 1e-9)) o.push(p.map(v => (v - 0.75) * a)); } return o; };

  /* ---------- 1. Nanostructures by dimension ---------- */
  const DIMS = { 0: '0D: nanoparticle, quantum dot', 1: '1D: nanowire, nanotube', 2: '2D: nanosheet, thin film', 3: '3D: solid built from nanoparticles' };
  window.mountNanoDims = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: count the long directions',
      'Each ball is a block of atoms. A direction is nanosized when the object is only d wide along it. The dimension of the nanostructure is the number of long directions, and an electron can run freely only along those. The small graph shows its density of states. The 3D nanostructure is a large solid made of many nanoparticles pressed together. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Structure', value: String(preset.m ?? 0), options: Object.entries(DIMS) }, { key: 'd', label: 'Nanosized width d (nm)', min: 1, max: 100, step: 1, value: 5 }], 1, -30, 22);
    const paint = () => {
      const m = +ui.p.m, d = ui.p.d, Pj = shift(makeProj(V, 62), -85), at = [], n = [1, 1, 1].map((_, i) => i < (m === 3 ? 0 : m) ? (m === 2 ? 4 : 6) : 1); let g = '';
      if (m < 3) { for (let i = -n[0]; i <= n[0]; i++) for (let j = -n[1]; j <= n[1]; j++) for (let k = -n[2]; k <= n[2]; k++) at.push([[i * 0.36, j * 0.36, k * 0.36]]); }
      else for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const c = [SKY, VIO, GOLD, GREEN, ROSE][(i * 5 + j * 3 + k * 7 + 45) % 5], t = i * 2.1 + j * 1.3 + k * 3.7; for (const u of [-1, 1]) for (const v of [-1, 1]) for (const w of [-1, 1]) { const x = 0.2 * (u * Math.cos(t) - v * Math.sin(t)), y = 0.2 * (u * Math.sin(t) + v * Math.cos(t)); at.push([[i * 1.05 + x, j * 1.05 + y, k * 1.05 + 0.2 * w], c]); } }
      g += model(Pj, at, [], { r: m === 3 ? 9 : 11.5 });
      if (m < 3) { ['x', 'y', 'z'].slice(0, m).forEach((t, i) => { for (const s of [-1, 1]) { const q = [0, 0, 0]; q[i] = s * 0.6; const o = [0, 0, 0]; o[i] = s * (m === 2 ? 1.65 : 2.35); g += vec(Pj, o, q, GREEN, s > 0 ? t : '', 3); } }); }
      const G = graph(425, 70, 150, 110, 0, 1, 0, 1.15); g += box(405, 40, 188, 190) + txt(499, 60, 'Density of states ρ(E)', DIM, 12);
      if (m === 0) [0.2, 0.45, 0.6, 0.85].forEach(e => { g += ln(G.px(e), G.py(0), G.px(e), G.py(1), GOLD, 2.6); });
      else g += G.path(m === 1 ? e => [0.12, 0.5].reduce((s, q) => s + (e > q ? Math.min(1, 0.13 / Math.sqrt(e - q)) : 0), 0) : m === 2 ? e => (e > 0.12 ? 0.36 : 0) + (e > 0.5 ? 0.36 : 0) : e => Math.sqrt(e), GOLD, 2.6);
      g += G.frame('energy E →', '', 20) + txt(499, 262, m === 3 ? 'Long directions: 3' : `Long directions: ${m}`, GREEN, 14) + txt(499, 284, m === 3 ? 'Grains are nanosized' : `Nanosized directions: ${3 - m}`, SKY, 14) + txt(499, 312, 'Carbon example:', DIM, 12) + txt(499, 332, ['fullerene C₆₀', 'carbon nanotube', 'graphene', 'packed C₆₀ (fullerite)'][m], INK, 14);
      ui.svg.innerHTML = SB(g + hint()); const e1 = E0 / 0.067 / d / d, c = 3 - m;
      RO(ui, [['Dimension', m + 'D'], ['Free directions', ['none', '1', '2', '3, if grains join well'][m]], [m === 3 ? 'Confinement in one grain (GaAs)' : 'Confinement energy (GaAs)', eV((m === 3 ? 3 : c) * e1)], ['Compare: k_BT at 300 K', '25.9 meV'], ['Quantum effects', (m === 3 ? 3 : c) * e1 > 0.0259 ? 'clear' : 'weak']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 2. Surface area and grains ---------- */
  const SG = { grain: '3D nanostructure: grains and boundaries', dot: 'Particle (0D): area per gram', wire: 'Wire (1D): area per gram', sheet: 'Sheet (2D): area per gram' };
  const MATS = { au: ['Gold', 19.3], tio2: ['TiO₂ (anatase)', 3.9], si: ['Silicon', 2.33], c: ['Carbon (graphite)', 2.27] };
  window.mountNanoGrain = function (el, preset = {}) {
    const { ui } = setup(el, 'Try it: how much of it is surface?',
      'Grains: each coloured cell is a small crystal with its own direction, and the pink layer between the cells is the grain boundary, about 1 nm thick, drawn to scale. Make the grains smaller and the boundary takes over. Area per gram: the graph shows how the surface of one gram grows when the width d shrinks. At equal d, a particle has three times the area of a sheet.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'grain', options: Object.entries(SG) }, { type: 'select', key: 's', label: 'Material', value: 'au', options: Object.entries(MATS).map(([k, v]) => [k, v[0]]) }, { key: 'd', label: 'Width d (nm)', min: 2, max: 60, step: 1, value: 10 }], 1, 0, 0);
    second(el);
    const paint = () => {
      const { m, d } = ui.p, [name, rho] = MATS[ui.p.s]; let g = '';
      if (m === 'grain') {
        const s = 66, w = s * Math.sqrt(3), id = 'gr' + (++gid), cols = ['#38bdf8', '#a78bfa', '#4ade80', '#fbbf24', '#60a5fa']; g += `<defs><clipPath id="${id}"><rect x="10" y="34" width="580" height="350" rx="10"/></clipPath></defs><g clip-path="url(#${id})">` + rect(10, 34, 580, 350, '#f472b6');
        const k = Math.max(0, 1 - 1 / d); let q = 0;
        for (let r = -1; r < 5; r++) for (let c = -1; c < 6; c++) { const cx = 40 + c * w + (r & 1 ? w / 2 : 0), cy = 60 + r * 1.5 * s, H = Array.from({ length: 6 }, (_, i) => [cx + k * s * Math.sin(i * PI / 3), cy + k * s * Math.cos(i * PI / 3)]), t = (q * 47 % 60) * PI / 180, cid = id + 'h' + q; q++;
          g += `<clipPath id="${cid}">${poly(H, '#fff')}</clipPath>` + poly(H, '#0b1330', cols[q % 5], 1) + `<g clip-path="url(#${cid})">`; const st = Math.max(5, 0.25 * w / d * 1.6);
          for (let v = -s; v <= s; v += st) g += ln(cx + v * Math.cos(t) - s * Math.sin(t), cy + v * Math.sin(t) + s * Math.cos(t), cx + v * Math.cos(t) + s * Math.sin(t), cy + v * Math.sin(t) - s * Math.cos(t), cols[q % 5], 1.2, 'opacity=".55"'); g += '</g>'; }
        g += '</g>' + legend([['#38bdf8', 'Small crystal (grain)', 'line'], ['#f472b6', 'Grain boundary, 1 nm', 'line']], 16, 42, 190); const f = 1 - k ** 3;
        ui.svg.innerHTML = SB(g); RO(ui, [['Grain size d', d + ' nm'], ['Volume in the boundaries', f2(100 * f, 1) + ' %'], ['Volume in the crystals', f2(100 - 100 * f, 1) + ' %'], ['Boundary area per volume, 3/d', sn(3e9 / d) + ' m²/m³'], ['Compare: grains of 10 μm', '0.03 %']]); return;
      }
      const q = { dot: 6, wire: 4, sheet: 2 }[m], S = x => q * 1000 / rho / x, G = graph(330, 50, 250, 280, 2, 60, 0, S(3)), z = 30 + d * 1.6;
      g += G.path(x => Math.min(S(x), S(3)), SKY, 2.8) + G.frame('width d (nm) →', 'area of 1 gram (m²)') + dot(G.px(Math.max(3, d)), G.py(Math.min(S(3), S(d))), GOLD, 7); [10, 30, 50].forEach(v => { g += txt(G.px(v), 346, v, DIM, 11); }); [0.25, 0.5, 0.75, 1].forEach(v => { g += txt(324, G.py(v * S(3)) + 4, f2(v * S(3), 0), DIM, 11, 'end'); });
      if (m === 'dot') g += `<circle cx="145" cy="200" r="${z / 1.4}" fill="rgba(56,189,248,.35)" stroke="#7dd3fc" stroke-width="2"/>`;
      if (m === 'wire') g += rect(20, 200 - z / 2, 230, z, 'rgba(56,189,248,.35)', '#7dd3fc') + `<ellipse cx="250" cy="200" rx="${z / 5}" ry="${z / 2}" fill="rgba(125,211,252,.6)" stroke="#7dd3fc"/>`;
      if (m === 'sheet') g += poly([[20, 230], [90, 150], [270, 150], [200, 230]], 'rgba(56,189,248,.4)', '#7dd3fc') + poly([[20, 230], [200, 230], [200, 230 + z / 3], [20, 230 + z / 3]], 'rgba(56,189,248,.25)', '#7dd3fc') + poly([[200, 230], [270, 150], [270, 150 + z / 3], [200, 230 + z / 3]], 'rgba(56,189,248,.18)', '#7dd3fc');
      g += txt(145, 355, `d = ${d} nm`, GOLD, 15) + txt(145, 30, `area ÷ volume = ${q}/d`, INK, 15); ui.svg.innerHTML = SB(g);
      RO(ui, [['Material', name], ['Density', rho + ' g/cm³'], ['Area ÷ volume', f2(q / d, 3) + ' nm⁻¹'], ['Area of 1 gram, ' + q + '/ρd', f2(S(d), 1) + ' m²'], ['Compare: a badminton court', '82 m²']]);
    };
    ui.onChange(paint); paint();
  };

  /* ---------- 3. Forms of carbon ---------- */
  const CF = { diamond: 'Diamond (3D)', graphite: 'Graphite (3D, layers)', graphene: 'Graphene (2D)', tube: 'Carbon nanotube (1D)', c60: 'Fullerene C₆₀ (0D)' };
  const CI = { diamond: ['sp³', 4, '109.5°', '0.154 nm', 'insulator', 'very hard'], graphite: ['sp²', 3, '120°', '0.142 nm', 'conducts in the layers', 'soft: layers slide'], graphene: ['sp²', 3, '120°', '0.142 nm', 'conducts, no gap', 'very strong'], tube: ['sp², bent', 3, 'close to 120°', '0.142 nm', 'metal or with a gap', 'very strong along it'], c60: ['sp², more bent', 3, '108° and 120°', '0.140 and 0.145 nm', 'crystal has a gap', 'soft crystal'] };
  window.mountCarbonForms = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: one element, five structures',
      'All five are pure carbon. Gold marks one atom and the atoms it is bonded to. Count them: four in diamond, three in all the others. That single difference decides whether the material is a hard insulator or a conductor. Drag the picture to turn it.',
      [{ type: 'select', key: 'm', label: 'Form of carbon', value: preset.m || 'graphene', options: Object.entries(CF) }, { key: 'z', label: 'Zoom', min: 0.7, max: 1.6, step: 0.05, value: 1 }], 1, -25, 24);
    const paint = () => {
      const m = ui.p.m; let p, b, sc = 300;
      if (m === 'diamond') { p = diamond(); b = near(p, 0.1546); sc = 430; } else if (m === 'graphite') { p = [-0.335, 0, 0.335].flatMap((z, i) => disc(0.52, z, i === 1 ? DCC : 0)); b = near(p, DCC); sc = 260; }
      else if (m === 'graphene') { p = disc(0.95); b = near(p, DCC); sc = 200; } else if (m === 'tube') { const t = tube(6, 6, 1.7); p = t.p.map(([x, y, z]) => [z, x, y]); b = t.b; sc = 210; } else { p = C60; b = near(p, 0.1432); sc = 400; }
      const Pj = makeProj(V, sc * ui.p.z), deg = p.map(() => 0); b.forEach(([i, j]) => { deg[i]++; deg[j]++; }); const full = Math.max(...deg); let c = -1, best = 1e9;
      p.forEach((q, i) => { if (deg[i] < full) return; const P = Pj(...q), s = Math.hypot(P[0] - 300, P[1] - 210) + 60 * P[2] / (m === 'graphene' ? 1e9 : 0.35); if (s < best) { best = s; c = i; } });
      const nb = new Set([c]); b.forEach(([i, j]) => { if (i === c) nb.add(j); if (j === c) nb.add(i); });
      let g = model(Pj, p.map((q, i) => [q, nb.has(i) ? GOLD : SKY, nb.has(i) ? 8.5 : 6]), b.map(([i, j]) => [i, j, i === c || j === c ? GOLD : null, i === c || j === c ? 4 : null]), { w: 2.4 });
      if (m === 'graphite') g += seg(Pj, [0.62, 0, 0], [0.62, 0, 0.335], ROSE, 2, DASH) + lab(Pj, [0.62, 0, 0.17], '0.335 nm', ROSE, 13, 40);
      ui.svg.innerHTML = SB(g + hint()); const i = CI[m]; RO(ui, [['Bonding', i[0]], ['Bonds of each atom', i[1]], ['Bond angle', i[2]], ['Bond length', i[3]], ['Behaviour', i[4] + '; ' + i[5]]]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 4. Fullerenes ---------- */
  const FM = { faces: 'C₆₀: pentagons and hexagons', bonds: 'C₆₀: short and long bonds', c20: 'C₂₀: pentagons only', crystal: 'Crystal of C₆₀ (FCC)' };
  window.mountFullerene = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: the football molecule',
      'Turn the cage and count: C₆₀ has 12 pentagons (gold) and 20 hexagons (blue), and no two pentagons touch. In C₂₀ all twelve pentagons touch, so the bonds are strained and the cage is not stable. In the crystal every ball is a whole C₆₀ molecule at the corners and face centres of a cube. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'faces', options: Object.entries(FM) }, { key: 's', label: 'See-through', min: 0, max: 0.9, step: 0.05, value: 0.25 }], 1, 20, 18);
    const paint = () => {
      const { m, s } = ui.p; let g = '', ro;
      if (m === 'crystal') {
        const a = 1.417, Pj = makeProj(V, 150), S = [], id = 'fu' + (++gid); for (let i = 0; i <= 1; i++) for (let j = 0; j <= 1; j++) for (let k = 0; k <= 1; k++) S.push([[i, j, k], SKY]); for (const h of [0, 1]) S.push([[.5, .5, h], GOLD], [[.5, h, .5], GOLD], [[h, .5, .5], GOLD]);
        const Q = S.map(([p, c]) => [Pj(...p.map(v => (v - .5) * a)), c]).sort((x, y) => y[0][2] - x[0][2]); [[SKY, 0], [GOLD, 1]].forEach(([c, i]) => { g += `<defs><radialGradient id="${id}${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${c}"/><stop offset="1" stop-color="#0b1330"/></radialGradient></defs>`; });
        for (const u of [0, 1]) for (const v of [0, 1]) for (const f of [t => [t, u, v], t => [u, t, v], t => [u, v, t]]) g += seg(Pj, f(0).map(q => (q - .5) * a), f(1).map(q => (q - .5) * a), 'rgba(232,236,255,.5)', 1.3);
        Q.forEach(([p, c]) => { g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(150 * 0.355 * (1 - 0.6 * s)).toFixed(1)}" fill="url(#${id}${c === SKY ? 0 : 1})" opacity="${(1 - 0.6 * s).toFixed(2)}"/>`; });
        g += legend([[SKY, 'Molecule at a corner', 'dot'], [GOLD, 'Molecule at a face centre', 'dot']]); ro = [['Structure', 'face centred cubic'], ['Molecules in one cell', '8 × ⅛ + 6 × ½ = 4'], ['Cube edge', '1.42 nm'], ['Distance between centres, a/√2', '1.00 nm'], ['Density', '1.68 g/cm³']];
      } else {
        const sm = m === 'c20', p = sm ? DOD.map(q => q.map(v => v * 0.118)) : C60, Pj = makeProj(V, sm ? 640 : 420), F = faces(p, ICO, 5).map(f => [f, GOLD]).concat(sm ? [] : faces(p, DOD.slice().reverse(), 6).map(f => [f, SKY])), pent = new Set(); F.slice(0, 12).forEach(([f]) => f.forEach((v, i) => pent.add([v, f[(i + 1) % 5]].sort((x, y) => x - y).join())));
        if (m !== 'bonds') F.map(([f, c]) => [f.map(i => Pj(...p[i])), c]).sort((x, y) => y[0].reduce((t, q) => t + q[2], 0) / y[0].length - x[0].reduce((t, q) => t + q[2], 0) / x[0].length).forEach(([q, c]) => { g += poly(q, c === GOLD ? `rgba(253,230,138,${0.95 - s})` : `rgba(56,189,248,${0.75 - 0.75 * s})`, '#070b1a', 1.5); });
        const E = near(p, sm ? 0.1459 : 0.1432, 0.05); g += m === 'bonds' ? model(Pj, p.map(q => [q]), E.map(([i, j]) => [i, j, pent.has(i + ',' + j) ? SKY : ROSE, pent.has(i + ',' + j) ? 2.4 : 5]), { r: 6 }) : '';
        if (m === 'bonds') g += legend([[ROSE, 'Short, 0.140 nm (30 bonds)', 'line'], [SKY, 'Long, 0.145 nm (60 bonds)', 'line']], 8, 8, 220);
        const n = p.length; ro = [['Atoms V', n], ['Bonds E = 3V/2', 3 * n / 2], ['Pentagons', 12], ['Hexagons', n / 2 - 10], ['V − E + F', `${n} − ${3 * n / 2} + ${n / 2 + 2} = 2`]];
      }
      ui.svg.innerHTML = SB(g + hint()); RO(ui, ro);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 5. Rolling a sheet into a tube ---------- */
  window.mountCntRoll = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: roll graphene into a nanotube',
      'The gold arrow is the chiral vector R = ax + by. It joins two atoms that will become the same atom, so its length is the circumference of the tube. Set a and b, then press Play or move the Roll slider. If b is larger than a, the panel uses b = a. Drag the picture to turn it.',
      [{ key: 'a', label: 'a', min: 3, max: 12, step: 1, value: preset.a || 6 }, { key: 'b', label: 'b (not more than a)', min: 0, max: 12, step: 1, value: preset.b ?? 3 }, { key: 's', label: 'Roll', min: 0, max: 1, step: 0.01, value: preset.s ?? 0 }], 3, 0, 62);
    const paint = () => {
      const a = ui.p.a, b = Math.min(ui.p.b, a), s = ui.p.s, x = chir(a, b), len = Math.max(1.3, Math.min(2, x.L * 0.55)), { pts, L } = strip(a, b, len), B = flatBonds(pts, L), R = s > 0.01 ? L / (2 * PI * s) : 1e6, zc = s > 0.01 ? Math.min(R, L / 2) * s : 0;
      const at = (u, v) => { const t = (u - L / 2) / R; return [R * Math.sin(t), v - len / 2, R * (1 - Math.cos(t)) - zc]; }, Pj = shift(makeProj(V, Math.min(330, 500 / L * (1 + 0.6 * s), 250 / len)), 0, -14), P = pts.map(([u, v]) => [at(u, v), u < 0.02 || u > L - 0.02 ? ROSE : SKY]);
      let g = model(Pj, P, B.filter(q => !q[2] || s > 0.97).map(q => q.slice(0, 2)), { r: 4.6, w: 2 });
      const N = 40, y0 = at(0, 0)[1], pth = Array.from({ length: N + 1 }, (_, i) => Pj(...at(L * i / N, 0))); g += `<polyline points="${pth.slice(0, -1).map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${GOLD}" stroke-width="3.4"/>` + arrow(pth[N - 2][0], pth[N - 2][1], pth[N][0], pth[N][1], GOLD, 1, 3.4);
      if (s < 0.3) { const o = Pj(...at(0, 0)), t = -x.th * PI / 180, e = Pj(...at(L * 0.22 * Math.cos(t), L * 0.22 * Math.sin(t))); if (b > 0) g += ln(o[0], o[1], e[0], e[1], GREEN, 2, DASH) + txt(e[0] + 10, e[1] + 14, 'x axis (zigzag)', GREEN, 12.5, 'start'); g += txt(pth[N][0] - 14, pth[N][1] - 12, 'R', GOLD, 17); for (const u of [0, L]) g += seg(Pj, at(u, 0), at(u, len), 'rgba(253,230,138,.6)', 1.6, DASH); }
      ui.svg.innerHTML = SB(g + hint()); const ty = b === 0 ? 'zigzag' : a === b ? 'armchair' : 'helical (chiral)';
      RO(ui, [['Tube (a, b)', `(${a}, ${b}), ${ty}`], ['Length |R|', f2(x.L, 3) + ' nm'], ['Diameter D = |R|/π', f2(x.D, 3) + ' nm'], ['Chiral angle θ', f2(x.th, 1) + '°'], ['a − b', (a - b) + (x.metal ? ': multiple of 3, metallic' : ': semiconducting')]]);
    };
    drag3D(ui, V, home, paint); player(el, ui, 's', 5, paint); ui.onChange(paint); paint();
  };

  /* ---------- 6. Types of nanotube ---------- */
  const TT = { arm: 'Armchair (n, n)', zig: 'Zigzag (n, 0)', hel: 'Helical (n, n/2)', multi: 'Multi-wall tube: n walls' };
  window.mountCntTypes = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: armchair, zigzag, helical and multi-wall tubes',
      'The gold bonds run round the edge of the tube: look at them to see the armchair or zigzag shape that gives the tube its name. The energy picture on the right shows whether electrons find a gap. Every armchair tube is metallic; a zigzag tube is metallic only when n is a multiple of 3. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Type', value: preset.m || 'arm', options: Object.entries(TT) }, { key: 'n', label: 'n', min: 2, max: 14, step: 1, value: preset.n || 6 }], 1, -52, 14);
    const paint = () => {
      const { m, n } = ui.p, Pt = [0, 0]; let g = '', ro;
      if (m === 'multi') {
        const w = Math.min(n, 8), D0 = 1.0, Do = D0 + 2 * 0.334 * (w - 1), Pj = makeProj(V, 330 / (Do + 1.2)), id = 'mw' + (++gid);
        for (let i = w - 1; i >= 0; i--) { const R = D0 / 2 + 0.334 * i, L = Do * 0.75 + 0.8 + (w - i) * 0.22, ring = x => Array.from({ length: 49 }, (_, k) => Pj(x, R * Math.cos(k * PI / 24), R * Math.sin(k * PI / 24))), e1 = ring(-L / 2), e2 = ring(L / 2), front = e1[0][2] < e2[0][2] ? e1 : e2; g += poly(hull(e1.concat(e2)), ['#0e2f4f', '#2a1f55'][i % 2], i % 2 ? '#a78bfa' : '#38bdf8', 1.5) + poly(front, 'rgba(7,11,26,.8)', i % 2 ? '#a78bfa' : '#38bdf8', 2); }
        ro = [['Walls', w], ['Inner diameter', '1.0 nm'], ['Distance between walls', '0.334 nm'], ['Outer diameter', f2(Do, 2) + ' nm'], ['Book’s range for the outer diameter', '2 to 25 nm']]; g += txt(300, 385, n > 8 ? 'The picture stops at 8 walls' : '', DIM, 12);
      } else {
        const a = m === 'hel' ? Math.max(3, n) : Math.max(3, n), b = m === 'arm' ? a : m === 'zig' ? 0 : Math.max(1, Math.floor(a / 2)), x = chir(a, b), len = Math.max(1.5, x.D * 1.9), t = tube(a, b, len), Pj = shift(makeProj(V, Math.min(190, 330 / len)), -90), p = t.p.map(([u, v, z]) => [z, u, v]);
        const lo = -len / 2, edge = q => q[0] < lo + (m === 'arm' ? 0.13 : m === 'zig' ? 0.09 : 0.2); g += model(Pj, p.map(q => [q, edge(q) ? GOLD : SKY]), t.b.map(([i, j]) => [i, j, edge(p[i]) && edge(p[j]) ? GOLD : null, edge(p[i]) && edge(p[j]) ? 4.4 : null]), { r: 4.4, w: 2 });
        const Eg = x.metal ? 0 : 0.8 / x.D, h = Math.min(62, Eg * 48); g += box(415, 60, 178, 280) + txt(504, 82, x.metal ? 'No gap: metallic' : 'Gap: semiconducting', INK, 13) + rect(440, 105, 128, 100 - h, 'rgba(56,189,248,.35)', '#38bdf8') + rect(440, 205 + h, 128, 100 - h, 'rgba(253,230,138,.55)', '#fde68a') + txt(504, 125, 'empty states', INK, 12) + txt(504, 294, 'full states', '#070b1a', 12) + (Eg ? txt(504, 210, 'E_g ≈ ' + f2(Eg) + ' eV', ROSE, 14) : '') + txt(504, 328, 'energy ↑', DIM, 12);
        ro = [['Tube', `(${a}, ${b})`], ['Diameter', f2(x.D, 2) + ' nm'], ['Chiral angle', f2(x.th, 1) + '°'], ['Mirror image', m === 'hel' ? 'different: chiral' : 'the same: achiral'], ['Band gap', x.metal ? (m === 'arm' ? 'zero' : 'about zero') : '≈ ' + f2(Eg) + ' eV']];
      }
      ui.svg.innerHTML = SB(g + hint()); RO(ui, ro);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  /* ---------- 7. Graphene: linear bands ---------- */
  const HV = 0.6582, GM = { cone: 'Graphene: energy cones', bowl: 'Ordinary 2D sheet: energy bowl (m* = 0.067 m₀)', dos: 'Density of states: compare both' };
  window.mountGrapheneCone = function (el, preset = {}) {
    const { ui, V, home } = setup(el, 'Try it: electrons in graphene',
      'Height is energy, and the flat directions are k_x and k_y. In graphene the energy grows in proportion to k, which makes two cones that touch at one point: there is no gap and every electron has the same speed. In an ordinary sheet E goes as k², a bowl. Move the Fermi level to fill the states (gold). A negative value means holes. Drag to turn.',
      [{ type: 'select', key: 'm', label: 'Show', value: preset.m || 'cone', options: Object.entries(GM) }, { key: 'E', label: 'Fermi level E_F (eV)', min: -0.5, max: 0.5, step: 0.01, value: 0.2 }], 1, -25, 14);
    const paint = () => {
      const { m, E } = ui.p, HB2 = 0.0380998 / 0.067, n = E * E / PI / HV / HV * 1e14; let g = '';
      if (m === 'dos') {
        const G = graph(60, 45, 480, 290, -0.5, 0.5, 0, 0.8), dg = e => 2 * Math.abs(e) / PI / HV / HV, d2 = 0.067 / (2 * PI * 0.0380998), ds = e => e >= 0 ? d2 : 0, lo = -0.5;
        g += G.fill(dg, 'rgba(253,230,138,.3)', lo, Math.max(E, lo + 0.001)) + G.path(dg, SKY, 3) + G.path(ds, VIO, 2.4, -0.5, 0.5, '', 1000) + G.frame('energy E (eV) →', 'ρ(E), states per eV per nm²') + ln(G.px(E), 45, G.px(E), 335, GOLD, 1.6, DASH) + txt(G.px(E), 38, 'E_F', GOLD, 13); [-0.4, -0.2, 0, 0.2, 0.4].forEach(v => { g += txt(G.px(v), 351, String(v).replace('-', '−'), DIM, 11); });
        g += legend([[SKY, 'Graphene: ρ ∝ |E|', 'line'], [VIO, 'Ordinary sheet: constant', 'line']], 205, 50, 185); ui.svg.innerHTML = SB(g);
      } else {
        const Pj = makeProj(V, 100), km = 0.6 / HV, K = 1.55 / km, H = 1.55 / 0.6, e = m === 'cone' ? k => HV * k : k => HB2 * k * k, kE = q => m === 'cone' ? q / HV : Math.sqrt(q / HB2), top = 0.6, P = (k, t, E1) => Pj(k * K * Math.cos(t), k * K * Math.sin(t), E1 * H - (m === 'cone' ? 0 : 0.8)), L = [];
        const sheet = (sg, q0, q1, c, op) => { const N = 28; for (let i = 0; i < N; i++) { const t0 = 2 * PI * i / N, t1 = 2 * PI * (i + 1) / N, M = m === 'cone' ? 1 : 6; for (let j = 0; j < M; j++) { const a = q0 + (q1 - q0) * j / M, b = q0 + (q1 - q0) * (j + 1) / M, Q = [P(kE(a), t0, sg * a), P(kE(a), t1, sg * a), P(kE(b), t1, sg * b), P(kE(b), t0, sg * b)]; L.push([Q.reduce((s, x) => s + x[2], 0) / 4, poly(Q, c, 'rgba(7,11,26,.35)', 0.6), op]); } } };
        const F = 'rgba(253,230,138,.75)', U = 'rgba(56,189,248,.28)', ring = (q, sg, c) => { const r = kE(q); return `<polyline points="${Array.from({ length: 61 }, (_, i) => P(r, i * PI / 30, sg * q)).map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
        if (E > 0) { sheet(1, 0, E, F); sheet(1, E, top, U); } else sheet(1, 0, top, U); if (m === 'cone') { if (E < 0) { sheet(-1, 0, -E, U); sheet(-1, -E, top, F); } else sheet(-1, 0, top, F); }
        g += L.sort((x, y) => y[0] - x[0]).map(x => x[1]).join(''); if (m === 'cone' ? E !== 0 : E > 0) g += ring(Math.abs(E), Math.sign(E), ROSE);
        const o = Pj(0, 0, -1.72), ax = (u, t) => { const q = Pj(...u); return arrow(o[0], o[1], q[0], q[1], 'rgba(232,236,255,.6)', 1, 1.6) + txt(q[0] + 12, q[1] + 6, t, INK, 13); }; g += ax([1.4, 0, -1.72], 'k_x') + ax([0, 1.4, -1.72], 'k_y') + legend([[GOLD, 'Full states', 'line'], ['#38bdf8', 'Empty states', 'line'], [ROSE, 'Fermi level', 'line']], 8, 8, 130); ui.svg.innerHTML = SB(g + hint());
      }
      const sheetN = E > 0 ? E * 0.067 / (2 * PI * 0.0380998) * 1e14 : 0, kF = Math.abs(E) / HV;
      if (m === 'bowl') RO(ui, [['Law', 'E = ħ²k²/2m*'], ['Electrons', sn(sheetN) + ' cm⁻²'], ['Speed at E_F', E > 0 ? sn(Math.sqrt(2 * E * 1.602e-19 / 0.067 / 9.109e-31)) + ' m/s' : '0'], ['Speed near k = 0', 'zero'], ['Gap', 'yes, below the bowl']]);
      else RO(ui, [['Law', 'E = ±ħv_F k'], [E < 0 ? 'Holes' : 'Electrons', sn(n) + ' cm⁻²'], ['k_F = √(πn)', f2(kF, 3) + ' nm⁻¹'], ['Speed, at every k', '1.0 × 10⁶ m/s'], ['ρ(E_F)', f2(2 * Math.abs(E) / PI / HV / HV, 3) + ' /eV nm²']]);
    };
    drag3D(ui, V, home, paint); ui.onChange(paint); paint();
  };

  window.CarbonKit = { model, shift, near, chir, tube, C60 };
  window.EXTRA_SIMS = Object.assign(window.EXTRA_SIMS || {}, { nanodims: window.mountNanoDims, nanograin: window.mountNanoGrain, carbonforms: window.mountCarbonForms, fullerene: window.mountFullerene, cntroll: window.mountCntRoll, cnttypes: window.mountCntTypes, graphenecone: window.mountGrapheneCone });
}
