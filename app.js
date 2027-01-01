{
  // Modules with full concept lessons. Add data/<CODE>-<moduleIndex>.json and list it here.
  const CHAPTERS = ['PHY3CJ202-0', 'PHY3CJ202-1', 'PHY3CJ202-2', 'PHY3CJ202-3', 'PHY4CJ203-0', 'PHY4CJ203-1', 'PHY4CJ203-2', 'PHY4CJ203-3', 'PHY4CJ204-0', 'PHY4CJ204-1', 'PHY4CJ204-2', 'PHY4CJ204-3', 'PHY4CJ205-0', 'PHY4CJ205-1', 'PHY4CJ205-2', 'PHY4CJ205-3', 'PHY6EJ301-0', 'PHY6EJ301-1', 'PHY6EJ301-2', 'PHY6EJ301-3'];
  const SEMS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const CFG = window.PHYSICS_ROOMS || {};
  const REPO = CFG.repo || 'srkram1988-star/srks-physics-rooms', BRANCH = CFG.branch || 'main';
  const view = document.getElementById('view');
  const semSel = document.getElementById('sem');
  let courses = [];
  const chapterCache = {};

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  let done = store.get('bscphys-progress', {});
  let mySem = store.get('bscphys-semester', 'IV');
  const key = (code, i) => `${code}-${i}`;
  const isDone = k => !!done[k];
  const toggle = k => { if (done[k]) delete done[k]; else done[k] = true; store.set('bscphys-progress', done); };
  const courseDone = c => c.modules.filter((_, i) => isDone(key(c.code, i))).length;
  const bySem = s => courses.filter(c => c.semester === s).sort((a, b) => !!a.elective - !!b.elective);
  const electives = () => courses.filter(c => c.elective);
  const bar = f => `<div class="bar"><i style="width:${Math.round(f * 100)}%"></i></div>`;
  const splitKey = k => { const m = /^(.+)-(\d+)$/.exec(k); return m ? { code: m[1], idx: +m[2] } : null; };
  const modOf = k => { const s = splitKey(k); const c = s && courses.find(x => x.code === s.code); return c && c.modules[s.idx] ? { c, m: c.modules[s.idx], idx: s.idx } : null; };
  const DATA_V = ((document.currentScript && /[?&]v=(\d+)/.exec(document.currentScript.src)) || [, Date.now()])[1];
  let uqCache = null;
  const getUQ = async () => uqCache || (uqCache = await fetch(`data/univq.json?v=${DATA_V}`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})));
  const UQEMPTY = `<div class="glass pad empty"><h3>University questions for this module are coming</h3><p class="meta">Questions from University of Calicut examinations will appear here, grouped by syllabus unit, each with its exam, year and marks.</p></div>`;
  const CODE = /(```[\s\S]+?```|`[^`]+`)/;   // program text between backticks stays exactly as typed
  const rich = s => esc(s).split(CODE).map((p, i) => !(i % 2) ? window.SolverKit.subsup(p) : p.startsWith('```') ? `<code class="cblk">${p.slice(3, -3).replace(/^\n|\n$/g, '')}</code>` : `<code>${p.slice(1, -1)}</code>`).join('');   // a_b and x^{…} as real subscripts and superscripts
  const UQCARD = q => `<div class="problem uq"><div class="unit"><span class="pyq${/^model/i.test(q.exam || '') ? ' model' : ''}">${esc(q.exam)}</span>${q.marks ? ` · ${esc(q.marks)} mark${+q.marks === 1 ? '' : 's'}` : ''}</div><p>${rich(q.question)}</p>${q.hint ? `<details class="uqhint"><summary>Answer</summary><p>${rich(q.hint)}</p></details>` : ''}</div>`;
  const getChapter = async k => chapterCache[k] || (chapterCache[k] = await fetch(`data/${k}.json?v=${DATA_V}`, { cache: 'no-cache' }).then(r => r.json()));

  /* ---------- simulation lab ---------- */
  const T = {
    wave: `<path d="M0 55 C 10 10,20 10,30 55 S50 100,60 55 S80 25,90 55 S110 80,120 55 S140 40,150 55 S170 65,180 55 S195 52,200 55" fill="none" stroke="#38bdf8" stroke-width="2.5"/><path d="M0 12 Q100 45 200 52" fill="none" stroke="#a78bfa" stroke-dasharray="4 4"/>`,
    drive: `<path d="M0 55 C 12 45,22 45,30 55 S48 70,60 55 S78 25,90 55 S108 95,120 55 S138 10,150 55 S168 100,180 55 S195 15,200 30" fill="none" stroke="#38bdf8" stroke-width="2.5"/><text x="118" y="104" fill="#a78bfa" font-size="12">resonance</text>`,
    orbit: `<ellipse cx="110" cy="55" rx="70" ry="38" fill="none" stroke="#38bdf8" stroke-opacity=".7"/><circle cx="80" cy="55" r="7" fill="#fde68a"/><circle cx="180" cy="55" r="5" fill="#38bdf8"/><path d="M80 55 L170 40 L178 52Z" fill="#a78bfa" fill-opacity=".35"/>`,
    string: `<path d="M20 55 Q 45 15 70 55 T 120 55 T 170 55" fill="none" stroke="#38bdf8" stroke-width="2.5"/><path d="M20 55 Q 45 95 70 55 T 120 55 T 170 55" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="20" cy="55" r="3" fill="#e8ecff"/><circle cx="170" cy="55" r="3" fill="#e8ecff"/>`,
    frame: `<circle cx="100" cy="55" r="42" fill="none" stroke="#9aa4c7" stroke-opacity=".6"/><path d="M100 55 C 115 40,130 45,135 30" fill="none" stroke="#38bdf8" stroke-width="2.5"/><path d="M100 55 L140 55" stroke="#a78bfa" stroke-dasharray="4 4"/><path d="M60 20 A 50 50 0 0 1 96 8" fill="none" stroke="#e8ecff" stroke-opacity=".6" marker-end=""/>`,
    field: `<path d="M70 55 C 90 20,110 20,130 55" fill="none" stroke="#a78bfa"/><path d="M70 55 C 90 90,110 90,130 55" fill="none" stroke="#a78bfa"/><path d="M70 55 C 85 5,115 5,130 55" fill="none" stroke="#a78bfa" stroke-opacity=".5"/><path d="M70 55 H130" stroke="#a78bfa"/><circle cx="70" cy="55" r="10" fill="#38bdf8"/><circle cx="130" cy="55" r="10" fill="#a78bfa"/>`,
    bridge: `<path d="M40 55 L100 20 L160 55 L100 90 Z" fill="none" stroke="#9aa4c7"/><line x1="100" y1="20" x2="100" y2="90" stroke="#38bdf8" stroke-width="2"/><circle cx="100" cy="55" r="9" fill="#070b1a" stroke="#38bdf8"/><text x="96" y="59" fill="#38bdf8" font-size="10">G</text>`,
    clock: `<circle cx="60" cy="55" r="30" fill="none" stroke="#38bdf8"/><line x1="60" y1="55" x2="60" y2="32" stroke="#38bdf8" stroke-width="2"/><circle cx="140" cy="55" r="30" fill="none" stroke="#a78bfa"/><line x1="140" y1="55" x2="156" y2="42" stroke="#a78bfa" stroke-width="2"/>`,
    photo: `<rect x="120" y="20" width="12" height="70" fill="#9aa4c7"/><path d="M20 30 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#a78bfa" stroke-width="2"/><circle cx="160" cy="40" r="4" fill="#38bdf8"/><circle cx="175" cy="65" r="4" fill="#38bdf8"/><path d="M134 40 H150 M134 65 H165" stroke="#38bdf8" stroke-dasharray="3 3"/>`,
    bohr: `<line x1="40" y1="95" x2="160" y2="95" stroke="#9aa4c7"/><line x1="40" y1="45" x2="160" y2="45" stroke="#9aa4c7"/><line x1="40" y1="30" x2="160" y2="30" stroke="#9aa4c7"/><line x1="40" y1="22" x2="160" y2="22" stroke="#9aa4c7" stroke-opacity=".6"/><line x1="100" y1="45" x2="100" y2="88" stroke="#38bdf8" stroke-width="2"/><rect x="172" y="25" width="14" height="70" rx="4" fill="#ef4444"/>`,
    vec: `${[[-70,-30],[-35,-30],[0,-30],[35,-30],[70,-30],[-70,0],[-35,0],[35,0],[70,0],[-70,30],[-35,30],[0,30],[35,30],[70,30]].map(([x,y]) => { const m = Math.hypot(x,y), ux = x/m*12, uy = y/m*12; return `<line x1="${100+x-ux/2}" y1="${55+y-uy/2}" x2="${100+x+ux/2}" y2="${55+y+uy/2}" stroke="#a78bfa" stroke-width="2"/>`; }).join('')}<rect x="82" y="37" width="36" height="36" fill="rgba(248,113,113,.25)" stroke="#e8ecff"/>`,
    gauss: `<circle cx="100" cy="55" r="38" fill="rgba(56,189,248,.08)" stroke="#e8ecff" stroke-dasharray="5 4"/>${[0,1,2,3,4,5,6,7].map(k => { const a = k*Math.PI/4; return `<line x1="${100+38*Math.cos(a)}" y1="${55+38*Math.sin(a)}" x2="${100+50*Math.cos(a)}" y2="${55+50*Math.sin(a)}" stroke="#f87171" stroke-width="2.5"/>`; }).join('')}<circle cx="96" cy="55" r="9" fill="#f87171"/>`,
    pot: `<rect width="200" height="110" fill="#050816"/><circle cx="65" cy="55" r="40" fill="rgba(248,113,113,.18)"/><circle cx="135" cy="55" r="34" fill="rgba(56,189,248,.18)"/>${[14,24,34].map(r => `<circle cx="65" cy="55" r="${r}" fill="none" stroke="rgba(232,236,255,.4)"/><circle cx="135" cy="55" r="${r*0.8}" fill="none" stroke="rgba(232,236,255,.4)"/>`).join('')}<line x1="100" y1="5" x2="100" y2="105" stroke="#e8ecff"/><circle cx="65" cy="55" r="7" fill="#f87171"/><circle cx="135" cy="55" r="7" fill="#38bdf8"/>`,
    lorentz: `${[20,50,80,110,140,170].map(x => [20,55,90].map(y => `<circle cx="${x}" cy="${y}" r="1.5" fill="rgba(232,236,255,.3)"/>`).join('')).join('')}<path d="M20 80 C 40 80,50 30,70 30 S 90 80,110 80 S 140 30,160 30 S 185 70,195 78" fill="none" stroke="#38bdf8" stroke-width="2.5"/><circle cx="195" cy="78" r="6" fill="#f87171"/>`,
    wires: `${[14,26,40].map(r => `<circle cx="70" cy="55" r="${r}" fill="none" stroke="rgba(56,189,248,.5)"/><circle cx="130" cy="55" r="${r}" fill="none" stroke="rgba(56,189,248,.5)"/>`).join('')}<circle cx="70" cy="55" r="8" fill="#070b1a" stroke="#fde68a" stroke-width="2"/><circle cx="70" cy="55" r="2.5" fill="#fde68a"/><circle cx="130" cy="55" r="8" fill="#070b1a" stroke="#fde68a" stroke-width="2"/><path d="M125 50L135 60M135 50L125 60" stroke="#fde68a" stroke-width="2"/>`,
    well: `<path d="M50 10 V95 H150 V10" fill="none" stroke="#9aa4c7" stroke-width="2.5"/><path d="M50 82 Q100 58 150 82" fill="none" stroke="#38bdf8" stroke-width="2.5"/><path d="M50 52 C 67 28,83 28,100 52 S 133 76,150 52" fill="none" stroke="#a78bfa" stroke-width="2.5"/>`,
    tunnel: `<rect x="90" y="25" width="24" height="65" fill="rgba(167,139,250,.35)" stroke="#a78bfa"/><path d="M8 57 q10 -32 20 0 t20 0 t20 0 t20 0 C 98 40,106 52,116 57 q9 -10 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`,
    dot: `<path d="M75 40 L105 28 L130 40 V72 L100 86 L75 72 Z M75 40 L100 53 L130 40 M100 53 V86" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2"/><circle cx="100" cy="58" r="10" fill="#fde68a" fill-opacity=".8"/>`,
    sets: `<circle cx="110" cy="55" r="44" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2"/><circle cx="96" cy="60" r="22" fill="rgba(167,139,250,.25)" stroke="#a78bfa" stroke-width="2"/><circle cx="96" cy="60" r="5" fill="#f87171"/>`,
    logic: `<path d="M20 55 H50 M50 55 L82 36 M84 55 H104 M104 55 L136 36 M138 55 H160" fill="none" stroke="#9aa4c7" stroke-width="3"/><circle cx="174" cy="55" r="14" fill="#fde68a"/><circle cx="50" cy="55" r="4" fill="#38bdf8"/><circle cx="104" cy="55" r="4" fill="#38bdf8"/>`,
    flow: `<rect x="75" y="8" width="50" height="18" rx="9" fill="none" stroke="#38bdf8" stroke-width="2"/><path d="M100 26 V38 L128 55 L100 72 L72 55 L100 38 M100 72 V84 M128 55 H160 V84" fill="none" stroke="#a78bfa" stroke-width="2"/><rect x="75" y="84" width="50" height="18" fill="none" stroke="#38bdf8" stroke-width="2"/><rect x="138" y="84" width="44" height="18" fill="none" stroke="#38bdf8" stroke-width="2"/>`,
    sort: `${[60, 26, 74, 44, 88].map((h, i) => `<rect x="${38 + i * 26}" y="${100 - h}" width="20" height="${h}" rx="3" fill="${i === 1 || i === 2 ? '#fbbf24' : '#38bdf8'}"/>`).join('')}`,
    fib: `<path d="M50 10 H115 V75 H50Z M115 10 H155 V50 H115Z M130 50 H155 V75 H130Z M115 50 H130 V65 H115Z M115 65 H130 V75 H115Z" fill="none" stroke="#38bdf8" stroke-width="2"/><path d="M50 75 A65 65 0 0 1 115 10 A40 40 0 0 1 155 50 A25 25 0 0 1 130 75" fill="none" stroke="#a78bfa" stroke-width="2"/>`,
    dos: `<path d="M25 95 H185 M25 95 V12" stroke="#9aa4c7" stroke-width="2"/><path d="M25 95 Q60 45 180 22" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 4"/><path d="M42 95 V73 H84 V50 H150 V28 H180" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`,
  };
  const SIMS = [
    ...(window.PY_SIMS || []),
    // PHY3CJ202 Modules 3 and 4 (begin)
    {"id": "cpsample", "title": "Readings of a cup of tea", "type": "n3sample", "preset": {}, "k": "PHY3CJ202-2", "lesson": 0, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M28 20 Q70 84 178 88\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M28 20 L66 61 L104 79 L142 86 L178 88\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.5\"/><circle cx=\"28\" cy=\"20\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"66\" cy=\"61\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"104\" cy=\"79\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"142\" cy=\"86\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"178\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Tea cools all the time, but the instrument stores only some readings. See what the computer knows and what it misses.", "tries": ["Take a reading every 30 min, then every 2 min. Compare the largest gap", "Use a display step of 5 °C. Do more readings help?"]},
    {"id": "cptaylorsim", "title": "Taylor series with truncation and rounding errors", "type": "n3taylor", "preset": {}, "k": "PHY3CJ202-2", "lesson": 0, "pic": "<path d=\"M24 80 H184\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M50 96 Q120 86 170 12\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M168 14 L116 92\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"168\" cy=\"14\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"124\" cy=\"80\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Add the terms of cos x one by one and watch two kinds of errors.", "tries": ["Find cos 50° with 4 terms, as in the model paper", "Keep only 4 digits and add more terms. What limits the accuracy now?"]},
    {"id": "cptablesim", "title": "Forward difference table", "type": "n3table", "preset": {}, "k": "PHY3CJ202-2", "lesson": 1, "pic": "<rect x=\"30\" y=\"14\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#fbbf24\" opacity=\"1\"/><rect x=\"30\" y=\"34\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"30\" y=\"54\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"30\" y=\"74\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"68\" y=\"24\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#fbbf24\" opacity=\"1\"/><rect x=\"68\" y=\"44\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"68\" y=\"64\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"106\" y=\"34\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#fbbf24\" opacity=\"1\"/><rect x=\"106\" y=\"54\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#38bdf8\" opacity=\"0.55\"/><rect x=\"144\" y=\"44\" width=\"32\" height=\"15\" rx=\"3\" fill=\"#fbbf24\" opacity=\"1\"/>", "blurb": "Build a difference table number by number and find the degree of the data.", "tries": ["Which differences are constant for the falling ball?", "Find the wrong reading in the table of x³"]},
    {"id": "cpinterp", "title": "Newton’s forward interpolation", "type": "n3newton", "preset": {}, "k": "PHY3CJ202-2", "lesson": 1, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M36 88 Q100 82 172 20\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"78\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"126\" cy=\"58\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"172\" cy=\"20\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"104\" cy=\"70\" r=\"5\" fill=\"#f472b6\"/>", "blurb": "Add one difference after the other and watch the curve pass through one more point each time.", "tries": ["Find the vapour pressure at 25 °C with one, two and four differences", "Move x outside the table. What happens?"]},
    {"id": "cpinterpgas", "title": "Interpolation with gas data", "type": "n3newton", "preset": {"d": "gas"}, "k": "PHY3CJ202-2", "lesson": 2, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M36 88 Q100 82 172 20\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"78\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"126\" cy=\"58\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"172\" cy=\"20\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"104\" cy=\"70\" r=\"5\" fill=\"#f472b6\"/>", "blurb": "The pressure of a gas at a volume that was not measured, from five readings.", "tries": ["Estimate the pressure at 1.5 L and compare with pV = constant"]},
    {"id": "cpfit", "title": "Least squares with a real spring", "type": "n3fit", "preset": {}, "k": "PHY3CJ202-2", "lesson": 3, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M34 84 L174 26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"46\" cy=\"72\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"72\" cy=\"74\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"98\" cy=\"52\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"124\" cy=\"52\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"150\" cy=\"30\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"168\" cy=\"34\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Hang loads on a spring and lay the best line through the readings by hand. The squares show how good it is.", "tries": ["Make the sum of the squares as small as you can, then show the best line", "Find the spring constant from the slope"]},
    {"id": "cplinearsim", "title": "Make a curve straight", "type": "n3linear", "preset": {}, "k": "PHY3CJ202-2", "lesson": 3, "pic": "<path d=\"M24 20 Q44 84 92 88\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2.5\"/><path d=\"M98 54 H112 M107 49 L112 54 L107 59\" stroke=\"#9aa4c7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M118 22 L184 88\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M22 94 H92 M118 94 H186\" stroke=\"#9aa4c7\" stroke-width=\"2\"/>", "blurb": "Choose new variables until the readings lie on a straight line. Then read the law from slope and intercept.", "tries": ["Find the time constant of the capacitor", "Which plot makes the pendulum data straight?"]},
    {"id": "cppendfit", "title": "Pendulum: find g with a log-log plot", "type": "n3linear", "preset": {"d": "pen", "m": "log"}, "k": "PHY3CJ202-2", "lesson": 4, "pic": "<path d=\"M24 20 Q44 84 92 88\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2.5\"/><path d=\"M98 54 H112 M107 49 L112 54 L107 59\" stroke=\"#9aa4c7\" stroke-width=\"2\" fill=\"none\"/><path d=\"M118 22 L184 88\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M22 94 H92 M118 94 H186\" stroke=\"#9aa4c7\" stroke-width=\"2\"/>", "blurb": "ln T against ln L is a straight line of slope one half.", "tries": ["Read the power from the slope", "Compare with the plots that do not give a straight line"]},
    {"id": "cpdiffsim", "title": "Numerical differentiation", "type": "n3diff", "preset": {}, "k": "PHY3CJ202-2", "lesson": 5, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M34 90 Q110 84 172 18\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M66 94 L166 34\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"82\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"144\" cy=\"47\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Forward, backward and central difference, and the best step h.", "tries": ["Make h smaller and smaller. When does the error grow again?", "Compare the central difference with the forward difference for the same h"]},
    {"id": "cptrapsim", "title": "The trapezoidal rule", "type": "n3area", "preset": {"m": "trap"}, "k": "PHY3CJ202-2", "lesson": 5, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M34 96 V74 L68 46 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M68 96 V46 L102 30 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M102 96 V30 L136 36 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M136 96 V36 L170 62 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M34 74 Q90 -4 170 62\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>", "blurb": "Cut the cross-section of a river or the area under a curve into strips with straight tops.", "tries": ["Double the number of strips and watch the error", "For which curve is the area too large?"]},
    {"id": "cpsimpsim", "title": "Simpson’s 1/3 rule", "type": "n3area", "preset": {"m": "simp", "f": "exp", "n": 4}, "k": "PHY3CJ202-2", "lesson": 5, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M34 96 V74 L68 46 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M68 96 V46 L102 30 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M102 96 V30 L136 36 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M136 96 V36 L170 62 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M34 74 Q90 -4 170 62\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>", "blurb": "Parabolas over pairs of strips. The same readings give a much better area.", "tries": ["Use 4 strips for the integral of eˣ and compare with the trapezoidal rule", "Why must the number of strips be even?"]},
    {"id": "cpbisectsim", "title": "Bisection: how deep does a ball sink?", "type": "n3bisect", "preset": {}, "k": "PHY3CJ202-2", "lesson": 6, "pic": "<path d=\"M24 56 H184\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 92 Q100 84 176 14\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M60 48 V64 M104 48 V64 M148 48 V64\" stroke=\"#fbbf24\" stroke-width=\"3\"/><circle cx=\"125\" cy=\"56\" r=\"5\" fill=\"#f472b6\"/>", "blurb": "Halve the interval again and again. The root is always inside.", "tries": ["Find the depth of the floating ball", "How many steps give three correct decimals?"]},
    {"id": "cpnrsim", "title": "Newton-Raphson: follow the tangent", "type": "n3newtonr", "preset": {}, "k": "PHY3CJ202-2", "lesson": 6, "pic": "<path d=\"M24 80 H184\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M50 96 Q120 86 170 12\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M168 14 L116 92\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"168\" cy=\"14\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"124\" cy=\"80\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Draw the tangent at the guess. Where it cuts the axis is the next guess.", "tries": ["Find √7 from the first guess 1, as in the model paper", "Choose the example with a cycle and see how the method can fail"]},
    {"id": "cpwhysim", "title": "Why simulate? A pendulum with a large swing", "type": "n4why", "preset": {}, "k": "PHY3CJ202-3", "lesson": 0, "pic": "<path d=\"M100 10 L54 72\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M100 10 L146 72\" stroke=\"#9aa4c7\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"54\" cy=\"74\" r=\"11\" fill=\"#38bdf8\"/><circle cx=\"146\" cy=\"74\" r=\"11\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2\"/><path d=\"M62 88 Q100 104 138 88\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/>", "blurb": "The real pendulum and the small angle formula side by side.", "tries": ["At which angle do you see the difference?", "Compare the two periods at 10°, 90° and 170°"]},
    {"id": "cpeulersim", "title": "Euler’s method, step by step", "type": "n4step", "preset": {"m": "euler"}, "k": "PHY3CJ202-3", "lesson": 0, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 88 Q120 82 172 14\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M30 88 L78 88 L126 72 L172 40\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"30\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"78\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"126\" cy=\"72\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"172\" cy=\"40\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Walk along the tangent with a fixed step and see how the error grows.", "tries": ["Solve dy/dx = −2y with h = 0.1", "Halve the step. What happens to the error?"]},
    {"id": "cprksim", "title": "Runge-Kutta looks at two slopes", "type": "n4step", "preset": {"m": "rk2"}, "k": "PHY3CJ202-3", "lesson": 0, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 88 Q120 82 172 14\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M30 88 L78 88 L126 72 L172 40\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"30\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"78\" cy=\"88\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"126\" cy=\"72\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"172\" cy=\"40\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "The mean of the slopes at the beginning and at the estimated end of the step.", "tries": ["Compare with Euler’s method for the same step", "Halve the step. The error should fall to one quarter"]},
    {"id": "cpdecaysim", "title": "Radioactive decay with Euler’s method", "type": "n4decay", "preset": {}, "k": "PHY3CJ202-3", "lesson": 1, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 18 Q62 88 178 92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"30\" cy=\"18\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"54\" cy=\"52\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"78\" cy=\"72\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"102\" cy=\"82\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"126\" cy=\"87\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"150\" cy=\"90\" r=\"4\" fill=\"#a78bfa\"/>", "blurb": "Real isotopes, calculated in steps and compared with the exact law.", "tries": ["Make the step as long as the half-life", "Which step gives an error below 1 %?"]},
    {"id": "cpcoolsim", "title": "Newton’s law of cooling", "type": "n4cool", "preset": {}, "k": "PHY3CJ202-3", "lesson": 1, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 18 Q62 88 178 92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"30\" cy=\"18\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"54\" cy=\"52\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"78\" cy=\"72\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"102\" cy=\"82\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"126\" cy=\"87\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"150\" cy=\"90\" r=\"4\" fill=\"#a78bfa\"/>", "blurb": "A cup of tea on the table and the computer that follows it.", "tries": ["Find the step that gives tea colder than the room", "How does the cooling constant change the curve?"]},
    {"id": "cpprojsim", "title": "A cricket ball with Euler’s method", "type": "n4proj", "preset": {}, "k": "PHY3CJ202-3", "lesson": 2, "pic": "<path d=\"M20 94 H186\" stroke=\"#34d399\" stroke-width=\"3\"/><path d=\"M30 92 Q96 -24 164 92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M30 92 Q92 2 138 92\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"2\"/><circle cx=\"97\" cy=\"34\" r=\"6\" fill=\"#f87171\"/>", "blurb": "The path of a ball, step by step, with and without air resistance.", "tries": ["Compare the range with v₀² sin 2θ/g", "Switch the air on and look for the best angle"]},
    {"id": "cpnumerovsim", "title": "Numerov’s method: a particle in a box", "type": "n4numerov", "preset": {}, "k": "PHY3CJ202-3", "lesson": 2, "pic": "<path d=\"M34 12 V96 M168 12 V96\" stroke=\"#9aa4c7\" stroke-width=\"3\"/><path d=\"M34 54 C56 2 78 2 101 54 S146 106 168 54\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"23\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"78\" cy=\"23\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"124\" cy=\"85\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"146\" cy=\"85\" r=\"4\" fill=\"#fbbf24\"/>", "blurb": "Calculate the wave function from wall to wall and find the allowed energies.", "tries": ["Find the energies at which the wave ends at zero", "Compare Numerov with Euler for 10 steps"]},
    {"id": "cposcsim", "title": "Oscillator in configuration and phase space", "type": "n4osc", "preset": {"m": "rk2", "b": 0}, "k": "PHY3CJ202-3", "lesson": 3, "pic": "<path d=\"M100 10 V98 M30 54 H170\" stroke=\"#9aa4c7\" stroke-width=\"1.5\"/><ellipse cx=\"100\" cy=\"54\" rx=\"58\" ry=\"36\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"141\" cy=\"29\" r=\"5\" fill=\"#fbbf24\"/>", "blurb": "A mass on a spring, its graph x(t) and its path in phase space at the same time.", "tries": ["Change to Euler’s method. Why does the ellipse open?", "Use the Euler-Cromer method with the same step"]},
    {"id": "cpdampsim", "title": "Damped oscillator in phase space", "type": "n4osc", "preset": {"m": "rk2", "b": 0.6}, "k": "PHY3CJ202-3", "lesson": 3, "pic": "<path d=\"M100 10 V98 M30 54 H170\" stroke=\"#9aa4c7\" stroke-width=\"1.5\"/><path d=\"M162 54 C162 96 48 98 48 54 C48 20 142 20 142 54 C142 80 68 82 68 54 C68 34 122 36 122 54 C122 66 88 66 88 54\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>", "blurb": "The energy falls, and the path runs as a spiral into the origin.", "tries": ["Find the critical damping", "Use Euler’s method with little damping and a long step"]},
    {"id": "cpmcsim", "title": "Monte Carlo: hit or miss", "type": "n4mc", "preset": {"m": "hit"}, "k": "PHY3CJ202-3", "lesson": 4, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M28 96 Q120 90 176 16\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"74\" r=\"4\" fill=\"#34d399\"/><circle cx=\"122\" cy=\"88\" r=\"4\" fill=\"#34d399\"/><circle cx=\"160\" cy=\"54\" r=\"4\" fill=\"#34d399\"/><circle cx=\"168\" cy=\"84\" r=\"4\" fill=\"#34d399\"/><circle cx=\"104\" cy=\"92\" r=\"4\" fill=\"#34d399\"/><circle cx=\"50\" cy=\"40\" r=\"4\" fill=\"#f87171\"/><circle cx=\"82\" cy=\"62\" r=\"4\" fill=\"#f87171\"/><circle cx=\"70\" cy=\"22\" r=\"4\" fill=\"#f87171\"/><circle cx=\"112\" cy=\"34\" r=\"4\" fill=\"#f87171\"/><circle cx=\"40\" cy=\"74\" r=\"4\" fill=\"#f87171\"/><circle cx=\"136\" cy=\"28\" r=\"4\" fill=\"#f87171\"/>", "blurb": "Throw random points into a box and count those under the curve.", "tries": ["Watch how slowly the error falls", "Take 100 times as many points"]},
    {"id": "cpmeansim", "title": "Monte Carlo: the mean-value method", "type": "n4mc", "preset": {"m": "mean"}, "k": "PHY3CJ202-3", "lesson": 4, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M34 96 V74 L68 46 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M68 96 V46 L102 30 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M102 96 V30 L136 36 V96Z\" fill=\"#38bdf8\" opacity=\"0.35\"/><path d=\"M136 96 V36 L170 62 V96Z\" fill=\"#38bdf8\" opacity=\"0.6\"/><path d=\"M34 74 Q90 -4 170 62\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>", "blurb": "Random heights of a curve, their mean and a rectangle with the same area.", "tries": ["Compare the expected error with hit or miss"]},
    {"id": "cppisim", "title": "The value of π from rain drops", "type": "n4pi", "preset": {}, "k": "PHY3CJ202-3", "lesson": 5, "pic": "<rect x=\"58\" y=\"12\" width=\"84\" height=\"84\" fill=\"none\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"54\" r=\"42\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"88\" cy=\"40\" r=\"4\" fill=\"#34d399\"/><circle cx=\"112\" cy=\"62\" r=\"4\" fill=\"#34d399\"/><circle cx=\"100\" cy=\"80\" r=\"4\" fill=\"#34d399\"/><circle cx=\"122\" cy=\"38\" r=\"4\" fill=\"#34d399\"/><circle cx=\"78\" cy=\"62\" r=\"4\" fill=\"#34d399\"/><circle cx=\"64\" cy=\"18\" r=\"4\" fill=\"#f87171\"/><circle cx=\"137\" cy=\"90\" r=\"4\" fill=\"#f87171\"/><circle cx=\"64\" cy=\"89\" r=\"4\" fill=\"#f87171\"/>", "blurb": "Random drops on a round dish in a square tray.", "tries": ["How many drops give π = 3.14?", "Compare your error with the expected error"]},
    {"id": "cpmcdecaysim", "title": "Radioactive decay with random numbers", "type": "n4mcdecay", "preset": {}, "k": "PHY3CJ202-3", "lesson": 5, "pic": "<path d=\"M28 96 H180 M28 96 V12\" stroke=\"#9aa4c7\" stroke-width=\"2\"/><path d=\"M30 18 Q62 88 178 92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><circle cx=\"30\" cy=\"18\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"54\" cy=\"52\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"78\" cy=\"72\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"102\" cy=\"82\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"126\" cy=\"87\" r=\"4\" fill=\"#a78bfa\"/><circle cx=\"150\" cy=\"90\" r=\"4\" fill=\"#a78bfa\"/>", "blurb": "Each nucleus gets a random number in each step. Chance alone makes the exponential law.", "tries": ["Start with few and with many nuclei", "Take a large decay probability. Why does the curve leave the exact law?"]},
    // (end)
    { id: 'ctargument', title: 'Test an argument with circles', type: 'ctsets', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.sets,
      blurb: 'Is the conclusion certain? Drag a magnet over two circles and look for a counterexample.', tries: ['Socrates: try every point of the small circle.', 'The Earth is a tennis ball: find the place that breaks the argument.', 'Missie: which premise is false?'] },
    { id: 'ctjar', title: 'Inductive argument: balls from a jar', type: 'ctjar', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.dot,
      blurb: 'With 99 red balls and 1 black ball the conclusion is probable, but never certain.', tries: ['Draw 100 balls a few times. How often does black appear?', 'Make all 100 balls red. The conclusion becomes certain.'] },
    { id: 'ctlogic', title: 'Logical operators as switches', type: 'ctlogic', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.logic,
      blurb: 'AND, OR, NOT, IMPLIES and IF AND ONLY IF as real switch circuits, with the truth table and the Venn diagram.', tries: ['AND: go through all four rows of the table.', 'IMPLIES: find the only case in which the lamp is off.', 'Compare OR with “either, but not both”.'] },
    { id: 'ctrobot', title: 'A robot does what it is told', type: 'ctrobot', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.flow,
      blurb: 'Give a robot a list of steps and see why the order and the precision matter.', tries: ['Run the working program, then the same steps in another order.', 'Write your own program with another path.'] },
    { id: 'ctstate', title: 'State: variables as slates', type: 'ctstate', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.flow,
      blurb: 'See the values after each step, like a series of photographs.', tries: ['Compare “double, then add 5” with the other order.', 'Exchange a and b without a third variable. What is lost?'] },
    { id: 'ctloop', title: 'Iteration: bottles on a wall', type: 'ctloop', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.flow,
      blurb: 'One verse, one variable and one condition sing the whole song.', tries: ['Count the rounds for 5 and for 12 bottles.', 'Forget the line X = X − 1 and see what happens.'] },
    { id: 'ctox', title: 'Noughts and crosses: follow the algorithm', type: 'ctox', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.flow,
      blurb: 'Play the game and watch sequence, iteration and selection at work.', tries: ['Tap an occupied square: who has the next turn?', 'Switch on the friendly version and try again.'] },
    { id: 'ctprec', title: 'Brackets and precedence', type: 'ctprec', preset: {}, k: 'PHY3CJ202-0', lesson: 0, pic: T.logic,
      blurb: 'A grading rule goes wrong because NOT is worked out before OR.', tries: ['Try a score of 85 without and with brackets.', 'Count the wrong scores for each condition.'] },
    { id: 'ctalgorithms', title: 'Flowchart, pseudocode and trace table', type: 'ctrun', preset: { a: 'sum' }, k: 'PHY3CJ202-0', lesson: 1, pic: T.flow,
      blurb: 'Nine algorithms that you can run step by step: sum, largest, odd or even, factorial, Fibonacci, prime, common divisor and more.', tries: ['Run the sum of two numbers first.', 'Factorial: choose n = 0. Why is the answer 1?', 'Prime: compare 97 with 91.'] },
    { id: 'ctsort', title: 'Bubble sort with wooden blocks', type: 'ctsort', preset: {}, k: 'PHY3CJ202-0', lesson: 1, pic: T.sort,
      blurb: 'Compare neighbours, exchange them if needed, and watch the largest move to the end.', tries: ['Largest first: count the comparisons and the exchanges.', 'Already sorted: how many passes are needed?', 'Drag a block to change its number.'] },
    { id: 'ctfib', title: 'Fibonacci tiles', type: 'ctfib', preset: {}, k: 'PHY3CJ202-0', lesson: 1, pic: T.fib,
      blurb: 'Each new square is as long as the last two together.', tries: ['Watch how a, b and c move along.', 'Take 14 terms and compare the ratio with 1.618.'] },
    { id: 'lagrangespring', title: 'The Lagrangian of a mass on a spring', type: 'hmlag', preset: {}, k: 'PHY4CJ204-1', lesson: 0, pic: T.wave,
      blurb: 'T, V and L = T − V of a glider, and a live test of Lagrange’s equation.', tries: ['Find where L is zero. T and V are equal there.', 'Change m and k. The two lower curves stay together.'] },
    { id: 'lagrangependulum', title: 'The Lagrangian of a pendulum', type: 'hmlagp', preset: {}, k: 'PHY4CJ204-1', lesson: 0, pic: T.wave,
      blurb: 'The energies of a swinging bob, and its angular momentum against the torque.', tries: ['Double the mass: the energies change, the period does not.', 'Compare 15° with 80°.'] },
    { id: 'massspring', title: 'A mass on a spring', type: 'hmspring', preset: {}, k: 'PHY4CJ204-1', lesson: 0, pic: T.wave,
      blurb: 'A glider on an air track, with its force, position and period.', tries: ['Pull further: the period does not change.', 'Make the mass four times larger and watch the period double.'] },
    { id: 'pendulum', title: 'The simple pendulum', type: 'hmpend', preset: {}, k: 'PHY4CJ204-1', lesson: 0, pic: T.wave,
      blurb: 'The real pendulum against the small-angle formula, on the Earth and on other worlds.', tries: ['Start at 60° and see the two curves part.', 'Take the pendulum to the Moon.'] },
    { id: 'turningarrows', title: 'Two turning arrows make one vibration', type: 'hmarrows', preset: {}, k: 'PHY4CJ204-1', lesson: 1, pic: T.vec,
      blurb: 'Why two complex solutions give a real motion.', tries: ['Show one arrow alone, then add the other.', 'Change the phase.'] },
    { id: 'undamped', title: 'The start decides amplitude and phase', type: 'hmsho', preset: {}, k: 'PHY4CJ204-1', lesson: 1, pic: T.wave,
      blurb: 'Position, velocity and acceleration of an undamped oscillator.', tries: ['Release from rest, then push at the centre.', 'Find a start that gives a phase of 45°.'] },
    { id: 'oscenergy', title: 'Energy goes back and forth', type: 'hmenergy', preset: {}, k: 'PHY4CJ204-1', lesson: 1, pic: T.pot,
      blurb: 'Kinetic and potential energy of the glider at every moment.', tries: ['Pause where both bars are equal. Is it at half the amplitude?', 'Halve the amplitude: the energy falls to a quarter.'] },
    { id: 'damping', title: 'Damped oscillator: from ringing to creeping', type: 'hmdamp', preset: {}, k: 'PHY4CJ204-1', lesson: 2, pic: T.wave,
      blurb: 'A brass mass in water, oil or honey, with the roots of the auxiliary equation.', tries: ['Raise b slowly and find where the swinging stops.', 'Watch the two roots meet.'] },
    { id: 'underdamped', title: 'Underdamped: count the swings', type: 'hmunder', preset: {}, k: 'PHY4CJ204-1', lesson: 2, pic: T.wave,
      blurb: 'The envelope, the peaks and the number of oscillations.', tries: ['Set the values of the April 2026 question and count 4.5 swings.', 'Double the damping.'] },
    { id: 'overdamped', title: 'Overdamped: a hospital swing door', type: 'hmover', preset: {}, k: 'PHY4CJ204-1', lesson: 2, pic: T.drive,
      blurb: 'Two falling exponentials bring the door back.', tries: ['Push it hard inwards: it crosses once, never twice.', 'Add oil and see it close more slowly.'] },
    { id: 'critical', title: 'Critical damping: tune a car', type: 'hmcrit', preset: {}, k: 'PHY4CJ204-1', lesson: 2, pic: T.drive,
      blurb: 'Find the shock absorber that brings the car to rest soonest.', tries: ['Compare worn-out, critical and too stiff.', 'Fill the car with people: is it still critical?'] },
    { id: 'swing', title: 'Pushing a swing', type: 'hmswing', preset: {}, k: 'PHY4CJ204-1', lesson: 3, pic: T.drive,
      blurb: 'A small push at the right moments makes a big swing.', tries: ['Push in step, then too slowly and too fast.', 'Stop pushing.'] },
    { id: 'twosolutions', title: 'Two solutions, one motion', type: 'hmparts', preset: {}, k: 'PHY4CJ204-1', lesson: 3, pic: T.wave,
      blurb: 'The free motion dies out and the forced motion stays.', tries: ['Hang a mass on the spring.', 'Shake it below and above its own frequency.'] },
    { id: 'beats', title: 'Forced without damping: beats', type: 'hmdriven0', preset: {}, k: 'PHY4CJ204-1', lesson: 3, pic: T.wave,
      blurb: 'A motor shakes a spring. See beats, and growth without limit.', tries: ['Drive exactly at ω₀.', 'Go from below to above ω₀: the sign changes.'] },
    { id: 'drivendamped', title: 'Forced with damping: amplitude and lag', type: 'hmdriven', preset: {}, k: 'PHY4CJ204-1', lesson: 3, pic: T.drive,
      blurb: 'The start dies away and a steady motion remains, behind the force.', tries: ['Find the lag of 90°.', 'Use thick oil at resonance.'] },
    { id: 'resonance', title: 'Resonance: a reed meter', type: 'hmres', preset: {}, k: 'PHY4CJ204-1', lesson: 3, pic: T.drive,
      blurb: 'Thirteen steel reeds find the speed of an engine. Amplitude, phase and power curves.', tries: ['Bring the engine to 50 Hz.', 'Add damping: the meter becomes useless.'] },
    { id: 'qfactor', title: 'Q factor: sing to a wine glass', type: 'hmq', preset: {}, k: 'PHY4CJ204-1', lesson: 4, pic: T.drive,
      blurb: 'Read Q from the width of the resonance curve.', tries: ['Find the right note.', 'Compare Q = 50 with Q = 300.'] },
    { id: 'ringdown', title: 'Q factor: energy lost in each swing', type: 'hmring', preset: {}, k: 'PHY4CJ204-1', lesson: 4, pic: T.wave,
      blurb: 'The energy is multiplied by the same number in every swing.', tries: ['Compare Q = 3 with Q = 60.', 'Count the swings until the energy falls to 1/e.'] },
    { id: 'lcr', title: 'Resonance in an RLC circuit and a radio', type: 'hmlcr', preset: {}, k: 'PHY4CJ204-1', lesson: 5, pic: T.drive,
      blurb: 'A bench with generator and oscilloscope, and a radio with three stations.', tries: ['Tune the bench to 159 Hz.', 'Find all three stations. Then raise R.'] },
    { id: 'kepler', title: 'Kepler orbits', type: 'orbit', preset: { f: 1.2 }, k: 'PHY4CJ204-0', lesson: 0, pic: T.orbit,
      blurb: 'Launch a planet with different speeds. Equal-time wedges show Kepler’s second law.', tries: ['Set the launch speed to exactly circular, then to 1.41 times it (escape).', 'Check that the shaded wedges have equal areas.'] },
    { id: 'radialmotion', title: 'How r changes with time', type: 'mcradial', preset: {}, k: 'PHY4CJ204-0', lesson: 4, pic: T.orbit,
      blurb: 'The planet on its orbit and, next to it, the graph of r against t. It hurries through the perihelion and lingers at the aphelion.', tries: ['Make e zero. What does the graph look like?', 'Raise e to 0.8. For how much of the period is r larger than a?', 'Find the place where ṙ is largest.'] },
    { id: 'tacks', title: 'Two tacks and a string make an ellipse', type: 'mcellipse', preset: {}, k: 'PHY4CJ204-0', lesson: 6, pic: T.orbit,
      blurb: 'Drag the pencil. The string keeps r + r′ = 2a, and the point goes on an ellipse.', tries: ['Move the tacks together. Which curve do you get?', 'Put the pencil at the end of the minor axis and read r and r′.', 'Make the string only a little longer than the distance of the tacks.'] },
    { id: 'stringelement', title: 'The forces on a piece of string', type: 'mwelement', preset: {}, k: 'PHY4CJ204-2', lesson: 0, pic: T.string,
      blurb: 'A pulse runs along a string. The magnifying glass shows one element and the tension at its two ends. The net force follows the curvature.', tries: ['Where is the net force zero although the string is tilted?', 'Make the tension four times larger and measure the speed.', 'Watch the element at the top of the pulse.'] },
    { id: 'plucked', title: 'The plucked string', type: 'mwpluck', preset: {}, k: 'PHY4CJ204-2', lesson: 3, pic: T.string,
      blurb: 'Pull the string up, let go, and see the kink split and run to the ends. The bars show how strong each harmonic is.', tries: ['Pluck in the middle. Which harmonics are missing?', 'Pluck at one third of the length.', 'Pluck close to the end: many high harmonics.'] },
    { id: 'travelling', title: 'A travelling wave and one particle of it', type: 'mwtravel', preset: {}, k: 'PHY4CJ204-2', lesson: 3, pic: T.string,
      blurb: 'The shape moves along with v, and a marked point only goes up and down. Compare the two speeds.', tries: ['Double the frequency. What happens to the wavelength?', 'Where is the marked point fastest?', 'Turn the direction round and look at the sign in the equation.'] },
    { id: 'junction', title: 'Two strings tied together', type: 'mwjunction', preset: {}, k: 'PHY4CJ204-2', lesson: 5, pic: T.string,
      blurb: 'A wave meets a string of another density. Part of it comes back and part goes on. The bars show that no energy is lost.', tries: ['Make the second string heavier. Is the reflected wave upside down?', 'Make both densities equal.', 'Find a density where a quarter of the energy comes back.'] },
    { id: 'lift', title: 'Scales in a lift', type: 'malift', preset: {}, k: 'PHY4CJ204-3', lesson: 0, pic: T.frame,
      blurb: 'A box on scales rides in a lift. The scales show m(g + r̈), and the graph follows the trip.', tries: ['When does the box weigh more: starting up or stopping on the way up?', 'Let the lift fall freely.', 'Read the scales while the lift moves with constant velocity.'] },
    { id: 'bug', title: 'A bug on a record', type: 'mabug', preset: {}, k: 'PHY4CJ204-3', lesson: 2, pic: T.frame,
      blurb: 'Worked Example 15.1 of the book. See the bug from the room and from the record, with the centrifugal and the Coriolis part.', tries: ['Let the bug run against the turning until it stands still in the room.', 'Change to the view of the record. Which forces are there?', 'Double the speed of the record.'] },
    { id: 'cannon', title: 'The cannon on the rotating Earth', type: 'maproj', preset: {}, k: 'PHY4CJ204-3', lesson: 4, pic: T.frame,
      blurb: 'Fire a shell from any latitude and see how far it lands from the aimed point. The start values are the question of April 2026.', tries: ['Fire north from the equator: to which side does it go?', 'Go to 45° N and fire again.', 'Fire straight up, 90°.'] },
    { id: 'standing', title: 'Standing waves on a string', type: 'wave', preset: { n: 3, T: 100, mu: 10, parts: true }, k: 'PHY4CJ204-2', lesson: 4, pic: T.string,
      blurb: 'Two travelling waves add up to a standing wave with fixed nodes.', tries: ['Turn on the two travelling parts and watch them pass through each other.', 'Change the tension and see the frequency change.'] },
    { id: 'rotating', title: 'Rotating frame (Coriolis)', type: 'frame', preset: { w: 1.2, v: 0.6 }, k: 'PHY4CJ204-3', lesson: 2, pic: T.frame,
      blurb: 'A ball rolled across a merry-go-round, seen from the ground and from the turning platform.', tries: ['Set the rotation to zero: both views agree.', 'Speed up the rotation and watch the curved path in the rotating view.'] },
    { id: 'vecalg', title: 'Vector addition, dot and cross products', type: 'vecalg', preset: { mode: 'sum' }, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Two vectors you can turn and stretch: see their sum, the projection behind the dot product and the area behind the cross product.', tries: ['Make A and B perpendicular: the dot product is zero and the cross product is largest.', 'Swap their angles: A × B flips from out of the screen to into it.'] },
    { id: 'dotproj', title: 'Dot product as a projection (3D)', type: 'dotproj', preset: { mode: '3d', ax: 'z' }, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Turn a 3D vector and watch v · î, v · ĵ and v · k̂ cut off its components, or see the shadow of A on B.', tries: ['Set v = (2, 3, 6): |v| = 7 and the z-angle is 31.0°.', 'In the 2D view, take θ past 90°: the shadow falls behind B and A · B turns negative.'] },
    { id: 'vecrot', title: 'What makes a vector: turning the axes', type: 'vecrot', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'One fixed arrow seen from turned axes: its components change, its length and direction do not.', tries: ['Turn the axes by φ = 37°: A lies along x′, so A_y′ = 0.', 'Whatever φ you pick, |A| in the readout stays the same.'] },
    { id: 'veccomp', title: 'A vector in component form (3D)', type: 'veccomp', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Build A = A_x x̂ + A_y ŷ + A_z ẑ step by step along the axes, or see it as the diagonal of a box.', tries: ['Set A = 3x̂ + 4ŷ + 0ẑ: |A| = 5, the 3-4-5 triangle.', 'Make one component negative: that step points back along its axis.'] },
    { id: 'unitvec', title: 'The unit vector of A (3D)', type: 'unitvec', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Â = A/|A| points along A with length 1, its tip on the unit sphere. Stretch A and Â does not change.', tries: ['Scale A by 2: |A| doubles, Â stays put.', 'Choose "Â and its components": they are the cosines of the angles A makes with the axes.'] },
    { id: 'vecadd', title: 'Adding vectors: head to tail', type: 'vecadd', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Join B to the head of A to get A + B. See why B + A gives the same arrow, and how A − B = A + (−B).', tries: ['Point B opposite to A: |A + B| is smaller than either one.', 'Point them the same way: |A + B| = |A| + |B|, the only case where lengths simply add.'] },
    { id: 'vecscale', title: 'Multiplying a vector by a scalar', type: 'vecscale', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Stretch, shrink and reverse A by multiplying it with a number a, and check that a(A + B) = aA + aB.', tries: ['Set a = −1: you get −A, same length, opposite way.', 'Set a = 0.5: A keeps its direction and halves its length.'] },
    { id: 'crossprod', title: 'Cross product in 3D', type: 'crossprod', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'A × B stands perpendicular to A and B, with length equal to the area of their parallelogram. Flip the order and it points the other way.', tries: ['Set θ = 90°: the area, and |A × B|, is largest.', 'Set θ = 0° or 180°: parallel vectors have zero cross product.'] },
    { id: 'triplescalar', title: 'Scalar triple product: volume of a box', type: 'triplescalar', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'A · (B × C) is the volume of the parallelepiped built on A, B and C: base area |B × C| times height |A| cos θ.', tries: ['Set θ = 90°: A lies in the base plane and the volume drops to 0.', 'Compare the readouts: A · (B × C) = B · (C × A), but A · (C × B) has the opposite sign.'] },
    { id: 'triplevec', title: 'Vector triple product: the BAC-CAB rule', type: 'triplevec', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'A × (B × C) always lies in the plane of B and C, and equals B(A · C) − C(A · B).', tries: ['Watch the z readout: it stays 0, so the result is always in the plane of B and C.', 'Choose the comparison view: (A × B) × C is a different vector.'] },
    { id: 'posvec', title: 'Position vector r and its unit vector', type: 'posvec', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'r = x x̂ + y ŷ + z ẑ points from the origin to the point P. Its length is the distance from O, and r̂ points radially outward.', tries: ['Choose the unit vector view: r̂ always has length 1.', 'Choose the small step: dl joins the tips of r and r + dl.'] },
    { id: 'sepvec', title: 'Separation vector from source to field point', type: 'sepvec', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'The separation vector runs from the source point r′ to the field point r, and equals r − r′.', tries: ['Move the source point: the separation vector changes even though r stays put.', 'Choose head to tail: r′ plus the separation vector lands on r.'] },
    { id: 'prob17', title: 'Problem 1.7 solver (separation vector)', type: 'prob17', preset: {}, k: 'PHY4CJ203-0', lesson: 0, pic: T.vec,
      blurb: 'Type in any source and field point and get the separation vector, its magnitude and its unit vector, with full working.', tries: ['Start with Griffiths: source (2, 8, 7), field (4, 6, 8).', 'Try your own points and check that the unit vector has length 1.'] },
    { id: 'lineint', title: 'Line integrals and path independence', type: 'lineint', preset: { f: 'grad' }, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'Add up F · dl along three different paths between the same two points.', tries: ['For a gradient field, all three paths give the same number.', 'Switch to the swirling field: now the answer depends on the path.'] },
    { id: 'coords3d', title: 'Spherical and cylindrical coordinates', type: 'coords3d', preset: { sys: 'sph' }, k: 'PHY4CJ203-0', lesson: 3, pic: T.orbit,
      blurb: 'Move a point in 3D and watch r, θ, φ (or s, φ, z) and the volume element change.', tries: ['Set θ = 90°: the point lies in the xy plane.', 'Notice r² sin θ shrink to zero on the z axis (θ = 0).'] },
    { id: 'energy', title: 'Energy in the electric field', type: 'energy', preset: { q1: 2, q2: 1 }, k: 'PHY4CJ203-1', lesson: 3, pic: T.field,
      blurb: 'Energy density around two charges, and the work needed to bring them together.', tries: ['Like charges: W is positive and grows as d shrinks.', 'Opposite charges: W is negative; energy is released.'] },
    { id: 'conductor', title: 'Conductor in an electric field', type: 'conductor', preset: {}, k: 'PHY4CJ203-1', lesson: 4, pic: T.gauss,
      blurb: 'A neutral conducting sphere in a uniform field: induced charge, zero field inside, lines meeting the surface at right angles.', tries: ['Remove the sphere and put it back: see how the field lines bend.', 'Look where the induced charge is largest: at the poles facing the field.'] },
    { id: 'ampere', title: "Ampère's law", type: 'ampere', preset: { cx: 0, R: 1.2 }, k: 'PHY4CJ203-2', lesson: 2, pic: T.wires,
      blurb: 'Move an Amperian loop around two currents and compare ∮ B · dl with μ₀ I_enc.', tries: ['Shrink the loop to enclose only I₁.', 'Enclose neither wire: B is not zero on the loop, but the circulation is.'] },
    { id: 'vecpot', title: 'Vector potential of a solenoid', type: 'vecpot', preset: {}, k: 'PHY4CJ203-2', lesson: 3, pic: T.wires,
      blurb: 'B lives only inside a solenoid, but A circles it everywhere. ∮ A · dl equals the flux.', tries: ['Put the green loop outside: B on it is zero but A is not.', 'Check ∮ A · dl against the flux for loops inside and outside.'] },
    { id: 'potentiometer', title: 'Potentiometer', type: 'potentiometer', preset: {}, k: 'PHY4CJ203-3', lesson: 2, pic: T.bridge,
      blurb: 'Slide the jockey to the null point and measure an emf without drawing current from the cell.', tries: ['Find the balance length for a 1.08 V cell.', 'Raise the driver voltage: the balance point moves towards A.'] },
    { id: 'thevenin', title: 'Thevenin and maximum power', type: 'thevenin', preset: {}, k: 'PHY4CJ203-3', lesson: 4, pic: T.bridge,
      blurb: 'A circuit and its Thevenin equivalent give the same load current; power peaks when R_L = R_Th.', tries: ['Change R_L: both circuits always give the same current.', 'Set R_L equal to R_Th and read the maximum power.'] },
    { id: 'galvo', title: 'Moving-coil and ballistic galvanometer', type: 'galvo', preset: { mode: 'steady' }, k: 'PHY4CJ203-3', lesson: 8, pic: T.drive,
      blurb: 'Torque on a coil in a radial field, steady deflection, and the ballistic throw from a pulse of charge.', tries: ['Double the current: the deflection doubles.', 'Switch to ballistic mode and fire pulses of different size.'] },
    { id: 'kirch', title: 'Kirchhoff’s laws in a two-loop circuit', type: 'kirch', preset: {}, k: 'PHY4CJ203-3', lesson: 0, pic: T.bridge,
      blurb: 'Walk round a loop of a real circuit and watch the potential rise and fall, while the currents at a junction add up to zero.', tries: ['Lower E₂ until the current in R₂ is zero. What is special about the potential of A?', 'Turn E₂ round (make it negative) and compare the currents.'] },
    { id: 'wheat', title: 'Wheatstone bridge with a real galvanometer', type: 'wheat', preset: {}, k: 'PHY4CJ203-3', lesson: 0, pic: T.bridge,
      blurb: 'Adjust R until the needle stands at zero, with any ratio arms.', tries: ['Balance the bridge, then change the cell: the balance stays.', 'Use P = 1000 Ω and Q = 10 Ω: R can now be read more finely.'] },
    { id: 'carey', title: 'Carey Foster bridge', type: 'carey', preset: {}, k: 'PHY4CJ203-3', lesson: 1, pic: T.bridge,
      blurb: 'Balance, interchange X and Y, balance again, and get X − Y without end corrections.', tries: ['Find X with both balance points.', 'Add an end correction: both lengths shift, but X does not change.'] },
    { id: 'potcmp', title: 'Ten-wire potentiometer: compare two cells', type: 'potcmp', preset: {}, k: 'PHY4CJ203-3', lesson: 2, pic: T.bridge,
      blurb: 'Slide the jockey on a 10 m wire and balance each cell in turn.', tries: ['Balance E₁, turn the key to E₂ and balance again.', 'Raise the rheostat until E₁ cannot be balanced any more.'] },
    { id: 'potint', title: 'Potentiometer: internal resistance of a cell', type: 'potint', preset: {}, k: 'PHY4CJ203-3', lesson: 2, pic: T.bridge,
      blurb: 'Balance a cell alone and then with a resistance across it.', tries: ['Close the shunt key: the balance length becomes shorter.', 'Make the shunt large: the two lengths come close together.'] },
    { id: 'superp', title: 'Superposition theorem', type: 'superp', preset: {}, k: 'PHY4CJ203-3', lesson: 3, pic: T.bridge,
      blurb: 'Use each cell alone and then both, and add the currents in R₃.', tries: ['Compare the bars for E₁ alone, E₂ alone and both.', 'Make E₂ negative: now the two parts are subtracted.'] },
    { id: 'thev', title: 'Thevenin’s theorem, step by step', type: 'thev', preset: {}, k: 'PHY4CJ203-3', lesson: 4, pic: T.bridge,
      blurb: 'A network and its Thevenin equivalent side by side, with the measurements that give V_Th and R_Th.', tries: ['Go through the steps: open circuit, cell out, load.', 'Change the load: both boxes always give the same current.'] },
    { id: 'norton', title: 'Norton’s theorem, step by step', type: 'norton', preset: {}, k: 'PHY4CJ203-3', lesson: 4, pic: T.bridge,
      blurb: 'The same network replaced by a current source with a resistance in parallel.', tries: ['Short the terminals and read the Norton current.', 'Compare the power lost inside the two boxes.'] },
    { id: 'maxpow', title: 'Maximum power transfer', type: 'maxpow', preset: {}, k: 'PHY4CJ203-3', lesson: 5, pic: T.bridge,
      blurb: 'A heater wire as the load of a source: where is the glow brightest?', tries: ['Move the load to r and read the efficiency.', 'Find two loads that take the same power. Their product is r².'] },
    { id: 'mesh', title: 'Maxwell’s loop currents', type: 'mesh', preset: {}, k: 'PHY4CJ203-3', lesson: 6, pic: T.bridge,
      blurb: 'Loop currents in a two-loop circuit and in the Wheatstone bridge, with their equations.', tries: ['Make both cells equal and R₁ = R₂: what does R₃ carry?', 'In the bridge choose R₁R₅ = R₃R₄: the current in R₂ vanishes.'] },
    { id: 'looptq', title: 'Torque on a current loop', type: 'looptq', preset: {}, k: 'PHY4CJ203-3', lesson: 7, pic: T.drive,
      blurb: 'A rectangular loop between two poles: forces, magnetic moment, torque and swing.', tries: ['Hold the loop at 90° and at 0° and compare the torques.', 'Reverse the current: the loop turns right round.'] },
    { id: 'bgthrow', title: 'Measure a charge with the ballistic galvanometer', type: 'bgthrow', preset: {}, k: 'PHY4CJ203-3', lesson: 8, pic: T.drive,
      blurb: 'Discharge a capacitor through the galvanometer, read the throws on the scale and correct for damping.', tries: ['Compare the charge from the throws with CV.', 'Raise the damping and watch λ.'] },
    { id: 'central', title: 'Central forces and angular momentum', type: 'central', preset: { law: 'lin' }, k: 'PHY4CJ204-0', lesson: 1, pic: T.orbit,
      blurb: 'Orbits under different central forces. Whatever the force law, l stays constant.', tries: ['Try the inverse-cube force: the orbit spirals, but l still does not change.', 'Spring force: the orbit is an ellipse centred on the origin, not with the origin at a focus.'] },
    { id: 'twobody', title: 'Two bodies and the reduced mass', type: 'twobody', preset: { m2: 0.4 }, k: 'PHY4CJ204-0', lesson: 2, pic: T.orbit,
      blurb: 'Both bodies orbit the centre of mass; their separation behaves like one body of reduced mass.', tries: ['Make the masses equal: both move on identical orbits.', 'Make m₂ small: the heavy body hardly moves.'] },
    { id: 'effpot', title: 'The effective potential', type: 'effpot', preset: { L: 1, E: -0.3 }, k: 'PHY4CJ204-0', lesson: 3, pic: T.drive,
      blurb: 'Energy diagrams for orbits: turning points, circular orbits and escape.', tries: ['Lower E to the bottom of the well: a circular orbit.', 'Raise E above 0: the orbit opens into a hyperbola.'] },
    { id: 'conic', title: 'The orbit equation: conic sections', type: 'conic', preset: { e: 0.5 }, k: 'PHY4CJ204-0', lesson: 5, pic: T.orbit,
      blurb: 'r = p/(1 + e cos θ): circle, ellipse, parabola or hyperbola, all from one formula.', tries: ['Slide e from 0 to 1.8 and watch the orbit open up.', 'At e = 1 the semimajor axis becomes infinite.'] },
    { id: 'kepler3', title: "Kepler's third law", type: 'kepler3', preset: { a: 1.2 }, k: 'PHY4CJ204-0', lesson: 7, pic: T.orbit,
      blurb: 'Planets on different ellipses: τ² ∝ a³, independent of the eccentricity.', tries: ['Set the green orbit to a = 1.2 with any e: it keeps pace with the blue circle.', 'Double a: the period grows by 2^1.5 ≈ 2.8.'] },
    { id: 'pulses', title: "D'Alembert's solution: two pulses", type: 'pulses', preset: { a2: 0.7 }, k: 'PHY4CJ204-2', lesson: 1, pic: T.string,
      blurb: 'Two pulses travel in opposite directions and pass through each other.', tries: ['Make the pulses opposite in sign: at the crossing the string is momentarily flat.'] },
    { id: 'fourier', title: 'Fourier series', type: 'fourier', preset: { w: 'square' }, k: 'PHY4CJ204-2', lesson: 2, pic: T.wave,
      blurb: 'Build square, sawtooth and triangle waves from sines.', tries: ['Square wave: add harmonics and watch the overshoot near the jumps stay.', 'Triangle wave: 3 harmonics already look close.'] },
    { id: 'waveenergy', title: 'Energy in a travelling wave', type: 'waveenergy', preset: {}, k: 'PHY4CJ204-2', lesson: 5, pic: T.string,
      blurb: 'Where the energy sits on a wave, and how much power it carries.', tries: ['Notice the crests carry no energy at that instant.', 'Double the amplitude: the shading is four times brighter in power.'] },
    { id: 'accframe', title: 'Accelerating frame', type: 'accframe', preset: { a: 3 }, k: 'PHY4CJ204-3', lesson: 0, pic: T.frame,
      blurb: 'A pendulum in an accelerating van and the fictitious force against the acceleration.', tries: ['Brake (negative a): the bob swings forward.'] },
    { id: 'rotframe', title: 'Rotating coordinate frame', type: 'frame', preset: { w: 0.8, v: 0.4 }, k: 'PHY4CJ204-3', lesson: 1, pic: T.frame,
      blurb: 'The same motion described from the ground and from a turning platform.', tries: ['Slow the rotation and watch the two descriptions agree.'] },
    { id: 'plumb', title: 'Centrifugal force and the plumb bob', type: 'plumb', preset: { lat: 45 }, k: 'PHY4CJ204-3', lesson: 3, pic: T.frame,
      blurb: 'Why a plumb line does not point exactly at Earth\u2019s centre.', tries: ['Move to the equator or the pole: the tilt is zero.', 'At 45° the tilt is largest.'] },
    { id: 'coriolisfall', title: 'Coriolis: falling bodies', type: 'coriolisfall', preset: { h: 100 }, k: 'PHY4CJ204-3', lesson: 4, pic: T.frame,
      blurb: 'A stone dropped from a tower lands east of its foot.', tries: ['Compare a 100 m and a 400 m tower: the deflection grows as h^1.5.'] },
    { id: 'foucault', title: 'The Foucault pendulum', type: 'foucault', preset: { lat: 11 }, k: 'PHY4CJ204-3', lesson: 5, pic: T.frame,
      blurb: 'The swing plane turns with Ω cos λ, λ the colatitude. Try your own latitude.', tries: ['Kerala is near 10° N: one turn takes about 5½ days.', 'At the pole it takes one sidereal day.'] },
    { id: 'swimmers', title: 'Two swimmers in a river', type: 'mrswim', preset: {}, k: 'PHY4CJ205-0', lesson: 0, pic: T.wave,
      blurb: 'One swims along the river and back, the other across it and back. Who returns first?', tries: ['Set the current to zero: both return together.', 'At u = 0.6c the swimmer along the river needs 1.25 times as long.'] },
    { id: 'michelson', title: 'Michelson–Morley experiment', type: 'mrmich', preset: {}, k: 'PHY4CJ205-0', lesson: 1, pic: T.drive,
      blurb: 'The interferometer that found no ether wind.', tries: ['Turn the slab to 90° in the ether theory and count the fringes.', 'Switch to what was observed: nothing moves.'] },
    { id: 'dilation', title: 'Time dilation: the light clock', type: 'mrclock', preset: { b: 0.6 }, k: 'PHY4CJ205-0', lesson: 2, pic: T.clock,
      blurb: 'Light goes up and down in a clock. In the moving clock its path is longer.', tries: ['At 0.6c the factor is exactly 1.25.', 'Find the speed at which the moving clock runs at half rate.'] },
    { id: 'contraction', title: 'Length contraction', type: 'mrlen', preset: {}, k: 'PHY4CJ205-0', lesson: 2, pic: T.drive,
      blurb: 'A rocket passes a platform. Platform and crew measure different lengths.', tries: ['Rocket 108 m, platform 65 m, 0.80c: for the platform it just fits.', 'Change to the view of the crew.'] },
    { id: 'veladd', title: 'Adding velocities', type: 'mrvadd', preset: {}, k: 'PHY4CJ205-0', lesson: 2, pic: T.vec,
      blurb: 'A ship fires a missile forward. The speeds do not simply add.', tries: ['0.80c and 0.60c give 0.95c.', 'Replace the missile by light: the answer is always c.'] },
    { id: 'reldoppler', title: 'Relativistic Doppler effect', type: 'mrdop', preset: {}, k: 'PHY4CJ205-0', lesson: 2, pic: T.photo,
      blurb: 'The colour of light changes when the source moves.', tries: ['Hydrogen light of 434 nm arrives at 600 nm when the galaxy moves away at 0.31c.', 'Let the source come closer.'] },
    { id: 'lorentzclocks', title: 'Lorentz transformation with clocks', type: 'mrlt', preset: {}, k: 'PHY4CJ205-0', lesson: 3, pic: T.clock,
      blurb: 'Two rows of clocks pass each other. Read the place and time of one event in both.', tries: ['Compare the clocks of O′ at one moment of O: they do not agree.', 'Move the flash and read its new coordinates.'] },
    { id: 'velrocket', title: 'Velocity seen from a rocket', type: 'mrvel', preset: {}, k: 'PHY4CJ205-0', lesson: 3, pic: T.vec,
      blurb: 'Two rockets leave a station in different directions. What does one measure for the other?', tries: ['Let rocket 2 move at right angles: v_y becomes smaller.'] },
    { id: 'simultaneity', title: 'Simultaneity and two clocks', type: 'mrsim', preset: {}, k: 'PHY4CJ205-0', lesson: 3, pic: T.clock,
      blurb: 'One flash starts two clocks. For a moving observer they do not start together.', tries: ['Change the observer and see which clock starts first.', 'Double the distance: the difference doubles.'] },
    { id: 'twins', title: 'The twin paradox', type: 'mrtwin', preset: {}, k: 'PHY4CJ205-0', lesson: 4, pic: T.clock,
      blurb: 'Amelia flies to a planet and returns. The world lines count the birthdays of both twins.', tries: ['At 0.6c and 6 light-years: 20 years against 16 years.', 'Let Amelia send the signals and count them on the Earth.'] },
    { id: 'relmom', title: 'Is momentum conserved for everyone?', type: 'mrcoll', preset: {}, k: 'PHY4CJ205-0', lesson: 5, pic: T.drive,
      blurb: 'One collision, two observers, two formulas for momentum.', tries: ['Use p = mv and change the observer: the totals do not agree.', 'Use p = γmv: they agree for both.'] },
    { id: 'relenergy', title: 'Energy without limit, speed with a limit', type: 'mrener', preset: {}, k: 'PHY4CJ205-0', lesson: 6, pic: T.photo,
      blurb: 'Push particles to higher energy and watch the speed come close to c.', tries: ['An electron needs 0.511 MeV to reach 0.866c.', 'Compare an electron and a proton.'] },
    { id: 'decayflight', title: 'A particle decays in flight', type: 'mrdecay', preset: {}, k: 'PHY4CJ205-0', lesson: 7, pic: T.orbit,
      blurb: 'Energy and momentum before and after a decay, in the rest frame and in the laboratory.', tries: ['Start with the decay at rest, then give the parent kinetic energy.'] },
    { id: 'antiproton', title: 'Making an antiproton', type: 'mrthresh', preset: {}, k: 'PHY4CJ205-0', lesson: 7, pic: T.bohr,
      blurb: 'How much energy must a proton have to make a new pair?', tries: ['With a target at rest the threshold is 5.63 GeV.', 'Two equal beams need only 0.94 GeV each.'] },
    { id: 'muon', title: 'Muons and time dilation', type: 'mrmuon', preset: {}, k: 'PHY4CJ205-0', lesson: 8, pic: T.clock,
      blurb: 'Why muons made 15 km up reach the ground.', tries: ['Remove time dilation: almost no muon arrives.', 'Change to the view of the muon: the air becomes thin.'] },
    { id: 'ivesstilwell', title: 'The Ives–Stilwell experiment', type: 'mrives', preset: {}, k: 'PHY4CJ205-0', lesson: 8, pic: T.bohr,
      blurb: 'Light from fast hydrogen atoms shows the slow clock inside the atom.', tries: ['Compare the middle of the two lines in both theories.'] },
    { id: 'lightwave', title: 'A light wave and its power', type: 'ptwave', preset: {}, k: 'PHY4CJ205-1', lesson: 0, pic: T.wave,
      blurb: 'E and B in a plane wave, and the power it carries.', tries: ['Double E₀: the intensity becomes 4 times larger.'] },
    { id: 'lightslits', title: 'Light through slits', type: 'ptslits', preset: { m: 'w' }, k: 'PHY4CJ205-1', lesson: 0, pic: T.string,
      blurb: 'One slit, two slits and a grating.', tries: ['Move the slits closer together: the fringes spread out.', 'Change to the grating: the lines become sharp.'] },
    { id: 'bragg', title: 'X-ray diffraction (Bragg)', type: 'ptbragg', preset: {}, k: 'PHY4CJ205-1', lesson: 0, pic: T.bohr,
      blurb: 'Reflections from crystal planes add up when 2d sin θ = nλ.', tries: ['Find the first-order peak for 0.154 nm X rays on NaCl.', 'Change the crystal and find the peak again.'] },
    { id: 'photoelectric', title: 'Photoelectric effect', type: 'ptphoto', preset: {}, k: 'PHY4CJ205-1', lesson: 1, pic: T.photo,
      blurb: 'Shine light on a metal in a tube. Only the wavelength decides whether electrons come out.', tries: ['Go above the cutoff wavelength: brighter light does not help.', 'Find the stopping potential for two metals.'] },
    { id: 'blackbody', title: 'Thermal radiation from a hot cavity', type: 'ptheat', preset: {}, k: 'PHY4CJ205-1', lesson: 2, pic: T.photo,
      blurb: 'Planck against Rayleigh–Jeans, with the laws of Wien and Stefan.', tries: ['Heat from 3000 K to 6000 K: the peak moves into the visible.', 'Show the Rayleigh–Jeans curve and look at short wavelengths.'] },
    { id: 'planckosc', title: 'Planck’s oscillators', type: 'ptosc', preset: {}, k: 'PHY4CJ205-1', lesson: 2, pic: T.bohr,
      blurb: 'Energy in steps of hf. High steps are too expensive at low temperature.', tries: ['Raise the frequency and watch the average energy fall below kT.'] },
    { id: 'compton', title: 'Compton scattering', type: 'ptcompt', preset: {}, k: 'PHY4CJ205-1', lesson: 3, pic: T.photo,
      blurb: 'A photon loses energy to an electron, and its wavelength grows with the angle.', tries: ['At 90° the shift equals the Compton wavelength, 2.43 pm.', 'Change the wavelength: the shift stays the same.'] },
    { id: 'xraytube', title: 'An X-ray tube', type: 'ptxray', preset: {}, k: 'PHY4CJ205-1', lesson: 4, pic: T.bohr,
      blurb: 'Electrons stopped in a target send out X rays with a sharp shortest wavelength.', tries: ['Double the voltage: the shortest wavelength becomes half.'] },
    { id: 'pairs', title: 'Making and destroying pairs', type: 'ptpair', preset: {}, k: 'PHY4CJ205-1', lesson: 4, pic: T.orbit,
      blurb: 'A photon becomes an electron and a positron. The two meet and become light again.', tries: ['Go below 1.022 MeV: no pair.', 'Change to annihilation: two photons of 0.511 MeV.'] },
    { id: 'doubleslit', title: 'Photons one at a time', type: 'ptslits', preset: { m: 'ph' }, k: 'PHY4CJ205-1', lesson: 5, pic: T.string,
      blurb: 'Single photons build up an interference pattern.', tries: ['Wait for a few thousand photons.', 'Use one slit only: the fringes disappear.'] },
    { id: 'delayedchoice', title: 'The delayed-choice experiment', type: 'ptdelay', preset: {}, k: 'PHY4CJ205-1', lesson: 5, pic: T.photo,
      blurb: 'Choose the arrangement after the photon has passed the slits.', tries: ['Let the switch choose at random and compare the two groups.'] },
    { id: 'mpwavelength', title: 'De Broglie wavelength of any particle', type: 'mpwave', preset: {}, k: 'PHY4CJ205-2', lesson: 0, pic: T.wave,
      blurb: 'Find λ = h/p for electrons, protons, dust and balls, and compare it with everyday sizes.', tries: ['Find the speed that gives electrons a wavelength near the size of an atom.', 'Compare an electron and a proton at the same speed.'] },
    { id: 'davisson', title: 'Davisson–Germer experiment', type: 'dgerm', preset: {}, k: 'PHY4CJ205-2', lesson: 1, pic: T.bohr,
      blurb: 'Electrons bounce off a nickel crystal and give a peak, as waves from a grating do.', tries: ['Set 54 V and read the angle of the peak.', 'Raise the voltage and watch the peak move.'] },
    { id: 'electronrings', title: 'Electron diffraction rings', type: 'ringdiff', preset: {}, k: 'PHY4CJ205-2', lesson: 1, pic: T.orbit,
      blurb: 'G. P. Thomson’s experiment in 3D: a foil of small crystals gives rings, a single crystal gives spots.', tries: ['Make the voltage 4 times larger. What happens to the radius?', 'Change the foil to one single crystal.'] },
    { id: 'eslits', title: 'Double slit, one particle at a time', type: 'eslit', preset: {}, k: 'PHY4CJ205-2', lesson: 1, pic: T.photo,
      blurb: 'Electrons, neutrons, helium atoms and C₆₀ build up fringes from single spots.', tries: ['Start with one particle and raise the number slowly.', 'Repeat the run. Do the first ten spots fall at the same places?'] },
    { id: 'whichslit', title: 'Through which slit?', type: 'eslit', preset: { w: 'on' }, k: 'PHY4CJ205-2', lesson: 1, pic: T.photo,
      blurb: 'Switch on a detector that tells the slit, and the fringes vanish.', tries: ['Switch the detector off and on with 3000 particles.'] },
    { id: 'wavemeasure', title: 'Measuring a short wave', type: 'wavemeasure', preset: {}, k: 'PHY4CJ205-2', lesson: 2, pic: T.wave,
      blurb: 'Count N waves with a ruler or a clock and see the smallest possible error.', tries: ['Double the number of waves and watch Δλ.', 'Change to the clock and find how long you must count for 0.01 Hz.'] },
    { id: 'slitspread', title: 'Squeeze the beam: Δx and Δp', type: 'slitunc', preset: {}, k: 'PHY4CJ205-2', lesson: 3, pic: T.photo,
      blurb: 'A narrower slit gives a wider beam. This is the uncertainty principle at work.', tries: ['Halve the slit width and read Δp.', 'Change to protons. Why is the spread smaller?'] },
    { id: 'uncert', title: 'The uncertainty principle', type: 'uncert', preset: {}, k: 'PHY4CJ205-2', lesson: 3, pic: T.wave,
      blurb: 'A narrow packet needs a wide spread of wavenumbers.', tries: ['Halve Δx and watch Δk double.'] },
    { id: 'energytime', title: 'Lifetime and energy width', type: 'energytime', preset: {}, k: 'PHY4CJ205-2', lesson: 3, pic: T.clock,
      blurb: 'A particle that lives only for a short time has no sharp energy.', tries: ['Compare the ρ meson with the pions.', 'Choose your own particle and find the lifetime that gives 1 eV.'] },
    { id: 'confine', title: 'Statistics of Δp and confinement', type: 'pstat', preset: { m: 'conf' }, k: 'PHY4CJ205-2', lesson: 3, pic: T.well,
      blurb: 'Many measurements give a spread, and a small cage gives a large energy.', tries: ['Shut an electron in a nucleus.', 'Put a proton in the same space.'] },
    { id: 'packbuild', title: 'Build a wave packet', type: 'packbuild', preset: {}, k: 'PHY4CJ205-2', lesson: 4, pic: T.wave,
      blurb: 'Add waves of different wavelengths until only one packet is left.', tries: ['Go from two waves to many, then to a continuous range.', 'Widen the range. What happens to the packet?'] },
    { id: 'packet', title: 'Phase and group speed', type: 'groupmove', preset: {}, k: 'PHY4CJ205-2', lesson: 4, pic: T.wave,
      blurb: 'Follow a crest and the hump of a packet at the same time.', tries: ['Follow the de Broglie waves: the hump leaves the crests behind.', 'Choose light in empty space: both speeds are equal.'] },
    { id: 'packspread', title: 'Spreading of a wave packet', type: 'spread', preset: {}, k: 'PHY4CJ205-2', lesson: 4, pic: T.wave,
      blurb: 'Two packets start with different widths. The narrow one is soon the wider one.', tries: ['Find when both have the same width.', 'Change the electron to a heavier particle.'] },
    { id: 'chance', title: 'Chance and large numbers', type: 'chance', preset: {}, k: 'PHY4CJ205-2', lesson: 5, pic: T.dot,
      blurb: 'One atom gives a random result, a thousand atoms give a clear curve.', tries: ['Raise the number of measurements step by step.', 'Send photons at a half-silvered mirror.'] },
    { id: 'probability', title: 'Probability and ψ', type: 'probability', preset: {}, k: 'PHY4CJ205-2', lesson: 5, pic: T.string,
      blurb: 'Detections of a particle in a box build up |ψ|².', tries: ['Try n = 2: the particle is never found in the middle.'] },
    { id: 'psiamp', title: 'Add the amplitudes, then square', type: 'psiamp', preset: {}, k: 'PHY4CJ205-2', lesson: 5, pic: T.vec,
      blurb: 'Two arrows for two paths. The square of their sum gives the fringes.', tries: ['Set the path difference to half a wavelength.', 'Close one slit.'] },
    { id: 'atomsize', title: 'How big is an atom?', type: 'atompack', preset: {}, k: 'PHY4CJ205-3', lesson: 0, pic: T.dot,
      blurb: 'Find the size of an atom from the density of a metal.', tries: ['Compare iron, gold and lead.'] },
    { id: 'thomsonatom', title: 'The Thomson atom', type: 'thomson', preset: {}, k: 'PHY4CJ205-3', lesson: 0, pic: T.gauss,
      blurb: 'An alpha particle crosses a soft ball of charge and is hardly turned.', tries: ['Find the impact parameter with the largest bend.', 'Open the random walk and change the number of atoms.'] },
    { id: 'rutherford', title: 'Rutherford scattering in 3D', type: 'ruthorbit', preset: {}, k: 'PHY4CJ205-3', lesson: 0, pic: T.field,
      blurb: 'Aim an alpha particle at a nucleus and watch it turn.', tries: ['Find b for a scattering angle of 90°.', 'Show the ring of particles and turn the picture.'] },
    { id: 'ruthtest', title: 'The four tests of the formula', type: 'ruthtest', preset: {}, k: 'PHY4CJ205-3', lesson: 0, pic: T.pot,
      blurb: 'Compare Rutherford’s formula with the counts of Geiger and Marsden.', tries: ['Read the count at 60° and at 90°. Is the ratio 4?', 'Vary the energy.'] },
    { id: 'closest', title: 'Closest approach to the nucleus', type: 'closest', preset: {}, k: 'PHY4CJ205-3', lesson: 0, pic: T.field,
      blurb: 'Kinetic energy turns into potential energy as the particle comes near.', tries: ['Press Play for a head-on shot.', 'Use aluminium and raise the energy until the nucleus is touched.'] },
    { id: 'spectra', title: 'Emission and absorption lines', type: 'linespec', preset: {}, k: 'PHY4CJ205-3', lesson: 1, pic: T.bohr,
      blurb: 'Compare the spectra of five gases in the visible and the ultraviolet.', tries: ['Look for absorption lines of hydrogen in the visible range.', 'Find the yellow pair of sodium.'] },
    { id: 'hseries', title: 'The hydrogen series', type: 'hseries', preset: {}, k: 'PHY4CJ205-3', lesson: 1, pic: T.bohr,
      blurb: 'All five series on one scale, and the Ritz combination principle.', tries: ['Find the limit of the Balmer series.', 'Show that two frequencies add up to a third.'] },
    { id: 'bohrorbits', title: 'Which orbits are allowed?', type: 'bohrfree', preset: {}, k: 'PHY4CJ205-3', lesson: 2, pic: T.orbit,
      blurb: 'Slide the radius and find the orbits with L = nħ.', tries: ['Find the radius for L = 3ħ.', 'Compare K, U and E.'] },
    { id: 'standingorbit', title: 'Electron waves around the orbit', type: 'bohrwave', preset: {}, k: 'PHY4CJ205-3', lesson: 2, pic: T.orbit,
      blurb: 'A whole number of waves must fit around the orbit.', tries: ['Try n = 1 to 4.'] },
    { id: 'hlevels', title: 'Energy levels and photons', type: 'hlevels', preset: {}, k: 'PHY4CJ205-3', lesson: 2, pic: T.bohr,
      blurb: 'Make jumps up and down the energy ladder of hydrogen and of ions.', tries: ['Find all lines that end on n = 2.', 'Send photons of 10.2 eV and 11 eV at a cold atom.'] },
    { id: 'franckhertz', title: 'Franck–Hertz experiment', type: 'fhertz', preset: {}, k: 'PHY4CJ205-3', lesson: 3, pic: T.drive,
      blurb: 'Electrons lose energy to mercury atoms only in steps of 4.9 eV.', tries: ['Press Play and watch the current.', 'Set 9.7 V and 10 V. What changes?'] },
    { id: 'correspondence', title: 'Correspondence principle', type: 'corresp', preset: {}, k: 'PHY4CJ205-3', lesson: 4, pic: T.bohr,
      blurb: 'For large n the photon has the frequency of the circling electron.', tries: ['Compare n = 2 and n = 100.', 'Find n for a difference below 1 %.'] },
    { id: 'redmass', title: 'Where the Bohr model fails', type: 'redmass', preset: {}, k: 'PHY4CJ205-3', lesson: 5, pic: T.orbit,
      blurb: 'The nucleus moves too, and a flat ring is not the real atom.', tries: ['Compare hydrogen, positronium and muonic hydrogen.', 'Compare the flat ring with the cloud.'] },
    { id: 'deriv', title: 'Derivative as a slope', type: 'deriv', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'The derivative is the slope of the graph; for position against time, that slope is the velocity.', tries: ['Shrink the step (dt or dx): the secant slope closes in on the tangent slope.', 'Mass on a spring: find where the slope, the velocity, is zero.'] },
    { id: 'gradhill', title: 'Gradient on a hill', type: 'gradhill', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'The gradient points straight uphill, at right angles to the contours; its length is the steepest slope.', tries: ['Turn the step direction until the slope along dl is largest: it lines up with the gradient.', 'Switch to force −∇U to see which way a ball would roll.'] },
    { id: 'delop', title: 'Del: one operator, three jobs', type: 'delop', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'The same ∇ gives a gradient, a divergence or a curl depending on how it acts.', tries: ['Compare the outputs: a gradient is a vector, a divergence is a scalar.'] },
    { id: 'divflow', title: 'Divergence: flow through a closed surface (3D)', type: 'divflow', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'Count the flow out of each face of a small box: out minus in, per unit volume, is the divergence.', tries: ['Uniform flow: turn the box so a side face is edge-on. The flow runs along it, so nothing crosses it.', 'Point source: the sphere shows zero outflow until it encloses the origin, then exactly 4π.'] },
    { id: 'curlwheel', title: 'Curl: a paddle wheel in the flow', type: 'curlwheel', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'A paddle wheel turns where the flow has curl, at half the curl.', tries: ['In the river, the wheel turns near the banks but not in the middle.', 'Bathtub vortex: put the wheel in the core (x = 0, y = 0). It spins at Ω = 2 rad/s and the curl is 2Ω = 4 s⁻¹.', 'Now drag it out of the core: the water still circles, but the curl drops to zero and the wheel stops turning.'] },
    { id: 'prodrule', title: 'Product rule as a growing rectangle', type: 'prodrule', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'd(fg) = f dg + g df: two strips, plus a corner that vanishes.', tries: ['Make dt small: the gold corner disappears.', 'Rocket: the mass strip is negative, yet momentum still grows.'] },
    { id: 'workpath', title: 'Work along a path: the line integral', type: 'workpath', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'W = ∫ F · dl = ∫ F · v dt: drive a car along a curved village road in Kerala and add up the work of each force. A second example compares two paths.', tries: ['Driving force: watch the coloured area grow. Uphill the engine does positive work, and the brakes do negative work before the bend.', 'Gravity: change the speed and the work stays −m g h. Take the trip back and it is +m g h, so the round trip gives zero.', 'Resistance: the work is negative on the way up and on the way back, so the round trip does not give zero.', 'Sideways grip: the force is large in the bends, but it is perpendicular to v, so its work is zero.', 'Force field example, gravity: compare the straight path with the L-shaped one. Same work.', 'Force field example, whirlpool: the round trip gives non-zero work.'] },
    { id: 'fluxframe', title: 'Flux: electrons in a metal, water through a frame', type: 'fluxframe', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'The surface integral ∫ v · da counts what crosses a surface each second: electrons in a wire, or water.', tries: ['Electrons: add the elements da until all 100 are green. The sum is v A.', 'Make the bar thinner: the electrons drift faster, but v A and the current stay the same.', 'Steady stream: tilt the frame to 90°. The water slides past and the flux is zero. Past 90° it is negative.', 'Garden hose: make the frame larger. Once it catches the whole spray, the flux stops growing.'] },
    { id: 'volint', title: 'Mass of a box: the volume integral', type: 'volint', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'M = ∫ ρ dτ: build boxes of two materials from small elements dτ and watch the scales add up ρ dτ.', tries: ['Two boxes of the same size: the ratio of the masses is the ratio of the densities.', 'Change the number of elements: for a uniform box the total stays exactly ρ a b c.', 'One box of two layers: try 3, 5, 7 and 9 elements along each edge. The sum gets closer to the exact mass as the elements get smaller. With an even number the boundary falls between two elements, and the sum is exact.'] },
    { id: 'ftc', title: 'Fundamental theorem: adding up small steps', type: 'ftc', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'Add up the small changes v dt and you get the total change x(b) − x(a).', tries: ['Increase the number of steps: the difference goes to zero.', 'Braking car: past t = 8 s the velocity is negative and the steps go down.'] },
    { id: 'gradpath', title: 'Climbing a hill or the Eiffel Tower: the gradient theorem', type: 'gradpath', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'The line integral of ∇h depends only on the end points: the total climb minus descent is h(b) − h(a).', tries: ['Try the zig-zag route: more climbing and more descending, same difference.', 'Closed loop: the answer is zero.', 'Eiffel Tower: compare the stairs, the lifts and the detour. The ways have different lengths, but all of them end at the same height.', 'Eiffel Tower: choose the view "The ruler on one step" and see the rise dh = ∇h · dl of each step.', 'Eiffel Tower: change the altimeter reading at a. Both readings change, but their difference stays the same.'] },
    { id: 'divthm', title: 'Divergence theorem: sources inside = flow out', type: 'divthm', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'The volume integral of ∇ · v equals the flux out through the closed surface.', tries: ['Close the tap: the flow out becomes zero too.', 'Keep the tap open for one minute, then close it: read the litres in the jar.', 'Flow: three taps. Drag tap 3 into the box: both sums grow by what tap 3 gives.', 'Three taps: close taps 1 and 2. Tap 3 is outside, so the net flow out of the box is zero.', 'Three taps, boundary: the whole tank. All the water comes out through the top.', 'Flow: source. Change the size of the sphere: both numbers change together.', 'Flow: uniform flow. Both are zero.'] },
    { id: 'sphcoord', title: 'Spherical coordinates (r, θ, φ) in 3D', type: 'sphcoord', preset: {}, k: 'PHY4CJ203-0', lesson: 3, pic: T.vec,
      blurb: 'Place a point with r, θ and φ, see the unit vectors r̂, θ̂, φ̂ and the volume element r² sinθ dr dθ dφ.', tries: ['Follow the coloured bars on the axes: x = r sinθ cosφ, y = r sinθ sinφ, z = r cosθ. Set φ = 90° and x becomes zero.', 'Set θ near 0°: the φ edge of the volume element shrinks to nothing.', 'Moving bob: watch r̂ turn while r stays the same.'] },
    { id: 'cylcoord', title: 'Cylindrical coordinates (s, φ, z) in 3D', type: 'cylcoord', preset: {}, k: 'PHY4CJ203-0', lesson: 3, pic: T.vec,
      blurb: 'Place a point with s, φ and z, see the unit vectors ŝ, φ̂, ẑ and the volume element s ds dφ dz.', tries: ['Follow the coloured bars on the axes: x = s cosφ, y = s sinφ, and z is the same in both systems.', 'Change φ: ŝ and φ̂ turn, ẑ never does.', 'Particle on a helix: read off v = s ω φ̂ + v_z ẑ.'] },
    { id: 'stokes', title: "Stokes' theorem: circulation = spin inside", type: 'stokes', preset: {}, k: 'PHY4CJ203-0', lesson: 2, pic: T.vec,
      blurb: 'The circulation around a loop equals the surface integral of the curl inside it.', tries: ['Pot: watch the paddle wheels inside the red line. All spin at the same speed, half the curl.', 'Pot: move the loop away from the centre. Both sides stay the same.', 'Pot: make the loop half as wide. Both sides become one quarter.', 'Soap film: blow it into a dome. The film grows and the wheels on the slope slow down, but both sides stay the same.', 'Bathtub vortex: put the loop round the core, then move it away.', 'Uniform stream: no wheel spins and the circulation is zero.'] },
    { id: 'laplacian', title: 'Laplacian: compare with the neighbours', type: 'laplacian', preset: {}, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'The Laplacian measures how a point differs from the average around it, which is what the tension in a stretched sheet responds to.', tries: ['On the bump the centre is higher than its ring: ∇²u < 0.', 'For the unloaded sheet u = x² − y² the ring average always equals the centre.'] },
    { id: 'divcurl', title: 'Divergence and curl', type: 'vecfield', preset: { f: 'radial', px: 1.2, py: 0.6 }, k: 'PHY4CJ203-0', lesson: 1, pic: T.vec,
      blurb: 'Drop a probe box and a paddle wheel into a vector field to see divergence and curl as flow out and spin.', tries: ['In the swirling field the box shows no net outflow, but the wheel spins: zero divergence, non-zero curl.', 'In the line-charge field, move the probe around: away from the wire both are zero.'] },
    { id: 'gauss', title: "Gauss's law", type: 'gauss', preset: { R: 1.2, x1: 0.4, q1: 2, q2: 0 }, k: 'PHY4CJ203-1', lesson: 1, pic: T.gauss,
      blurb: 'Move a charge in and out of a spherical Gaussian surface and watch the computed flux.', tries: ['Keep the charge inside and change R: the flux stays the same.', 'Turn on q₂ outside: the field on the surface changes, but the flux does not.'] },
    { id: 'potential', title: 'Potential and equipotentials', type: 'potential', preset: { q1: 2, q2: -1, px: 0, py: 1 }, k: 'PHY4CJ203-1', lesson: 2, pic: T.pot,
      blurb: 'The potential of two charges as a colour map, with equipotentials and E = −∇V at a probe.', tries: ['Move the probe along an equipotential: the arrow stays at right angles to it.', 'Make the charges equal and opposite: the zero-potential line is the perpendicular bisector.'] },
    { id: 'lorentz', title: 'Lorentz force and cyclotron motion', type: 'lorentz', preset: { B: 0.1, E: 0, v: 5, q: 1 }, k: 'PHY4CJ203-2', lesson: 0, pic: T.lorentz,
      blurb: 'A charged particle in uniform magnetic and electric fields: circles, cycloids and E × B drift.', tries: ['With E = 0, double v and watch the radius double while the period stays the same.', 'Add E: the particle drifts sideways. Flip the charge; the drift direction does not change.'] },
    { id: 'bwires', title: 'Magnetic field of wires', type: 'bwires', preset: { cfg: 'one', I1: 10, I2: 10 }, k: 'PHY4CJ203-2', lesson: 1, pic: T.wires,
      blurb: 'Field lines around one or two long currents, and the force between parallel wires.', tries: ['Two wires, same direction: find the point between them where B is zero.', 'Opposite directions: the field between the wires adds up and they repel.'] },
    { id: 'superpose', title: 'Superposition of forces on a test charge', type: 'superpose', preset: {}, k: 'PHY4CJ203-1', lesson: 0, pic: T.field,
      blurb: 'Three source charges push and pull on a test charge Q. See each force alone and their vector sum, or try the clock-face charges of Problem 2.1.', tries: ['Compare |F| with |F₁| + |F₂| + |F₃|: magnitudes do not add.', 'Clock face: remove the 6 o\'clock charge and see which way Q is pushed.'] },
    { id: 'coulomb', title: "Coulomb's law in 3D", type: 'coulomb', preset: {}, k: 'PHY4CJ203-1', lesson: 0, pic: T.field,
      blurb: 'Two point charges, the separation vector 𝓇 = r − r′, and the equal and opposite forces between them.', tries: ['Double 𝓇 and watch the force drop to a quarter.', 'Flip the sign of Q: the force on Q turns round to point at q.'] },
    { id: 'efield', title: 'Electric field above two charges (Example 2.1)', type: 'efield', preset: {}, k: 'PHY4CJ203-1', lesson: 0, pic: T.field,
      blurb: 'E₁, E₂ and E = E₁ + E₂ above the midpoint of two equal (or opposite) charges, with a field map.', tries: ['Equal charges: make z much bigger than d and compare with k(2q)/z².', 'Opposite charges: the field at P points sideways, parallel to the line of charges.'] },
    { id: 'contcharge', title: 'Continuous charge: line, ring and disk', type: 'contcharge', preset: {}, k: 'PHY4CJ203-1', lesson: 0, pic: T.field,
      blurb: 'Chop a line, ring or disk into pieces dq, add their fields dE, and watch the sum approach the exact integral.', tries: ['Increase N and watch the error shrink.', 'Disk: make R large compared with z; E approaches σ/2ε₀.'] },
    { id: 'gaussflux', title: "Flux and Gauss's law in 3D", type: 'gaussflux', preset: {}, k: 'PHY4CJ203-1', lesson: 1, pic: T.gauss,
      blurb: 'Field lines through a closed sphere, cube or egg. The numerical flux always equals Q_enc/ε₀.', tries: ['Move q₂ outside the surface: the flux stays at q₁/ε₀.', 'Switch to the cube or the egg: same flux.'] },
    { id: 'gaussapp', title: "Using Gauss's law: sphere, cylinder, pillbox", type: 'gaussapp', preset: {}, k: 'PHY4CJ203-1', lesson: 1, pic: T.gauss,
      blurb: 'The Gaussian surface that matches each symmetry, with E(r) plotted as you resize it.', tries: ['Solid sphere: E grows inside and falls as 1/r² outside.', 'Two planes ±σ: the field is σ/ε₀ between them and zero outside.'] },
    { id: 'curle', title: '∫E · dl is path independent (curl E = 0)', type: 'curle', preset: {}, k: 'PHY4CJ203-1', lesson: 1, pic: T.field,
      blurb: 'Walk from a to b along different paths near a point charge: the line integral is always kq(1/r_a − 1/r_b).', tries: ['Compare the arc path and the wiggly path.', 'Closed loop: the total comes back to zero.'] },
    { id: 'potland', title: 'The potential as a 3D landscape', type: 'potland', preset: {}, k: 'PHY4CJ203-1', lesson: 2, pic: T.pot,
      blurb: 'V(x, y) of two charges drawn as hills and wells; E = −∇V points downhill and crosses the equipotentials at right angles.', tries: ['Make the charges equal and opposite and follow E from the hill to the well.', 'Switch to the plane view: E meets every equipotential at 90°.'] },
    { id: 'vref', title: 'V(r), E(r) and the reference point (Example 2.7)', type: 'vref', preset: {}, k: 'PHY4CJ203-1', lesson: 2, pic: T.pot,
      blurb: 'Potential and field of a shell or a ball, with a movable zero of potential.', tries: ['Move the reference point: V shifts, E does not.', 'Inside the shell, E = 0 but V = kq/R.'] },
    { id: 'laplace', title: "Laplace's equation by relaxation", type: 'laplace', preset: {}, k: 'PHY4CJ203-1', lesson: 2, pic: T.pot,
      blurb: 'Watch V relax to the solution of ∇²V = 0 by repeated averaging, for several boundaries.', tries: ['The saddle: no maximum or minimum inside.', 'Add a point charge: now the peak is at the charge (Poisson).'] },
    { id: 'contpot', title: 'Potential of a ring, disk, line or shell', type: 'contpot', preset: {}, k: 'PHY4CJ203-1', lesson: 2, pic: T.pot,
      blurb: 'Add k dq/𝓇 from each piece as plain numbers and compare with the exact integral.', tries: ['Shell: move P inside; V stays at kq/R.', 'Increase the number of pieces and watch the error shrink.'] },
    { id: 'bcsheet', title: 'Boundary conditions at a charged sheet', type: 'bcsheet', preset: {}, k: 'PHY4CJ203-1', lesson: 2, pic: T.field,
      blurb: 'E just above and below a sheet: the normal part jumps by σ/ε₀, the tangential part is continuous.', tries: ['Set E₀ = 0: the field flips across the sheet.', 'Set σ = 0: no jump at all.'] },
    { id: 'workmove', title: 'Work to move a test charge (W = Q ΔV)', type: 'workmove', preset: {}, k: 'PHY4CJ203-1', lesson: 3, pic: T.pot,
      blurb: 'Carry Q from a to b along different paths: the work is always Q[V(b) − V(a)].', tries: ['Compare the straight path with the detour.', 'Pick the round trip: the net work is zero.'] },
    { id: 'assemble', title: 'Assembling point charges one by one (Prob. 2.31)', type: 'assemble', preset: {}, k: 'PHY4CJ203-1', lesson: 3, pic: T.field,
      blurb: 'Bring charges in from infinity; the total work is the sum over pairs kqᵢqⱼ/𝓇ᵢⱼ.', tries: ['Step the charges in one at a time.', 'Compare four equal charges with alternating ones.'] },
    { id: 'edensity', title: 'Energy stored in the field, (ε₀/2)E² (Example 2.9)', type: 'edensity', preset: {}, k: 'PHY4CJ203-1', lesson: 3, pic: T.field,
      blurb: 'See where the energy of a shell, ball or point charge sits, layer by layer.', tries: ['Push a out to infinity and watch the total.', 'Pick the point charge: the energy diverges.'] },
    { id: 'condfield', title: 'Why E = 0 inside a conductor', type: 'condfield', preset: {}, k: 'PHY4CJ203-1', lesson: 4, pic: T.gauss,
      blurb: 'Watch free charges pile up on the surface until their field cancels E₀ inside the metal.', tries: ['Slide the charges moved from 0 to 100 %.', 'Pick the sphere and look at the field lines at its surface.'] },
    { id: 'cavity', title: 'A charge in a cavity (Example 2.10)', type: 'cavity', preset: {}, k: 'PHY4CJ203-1', lesson: 4, pic: T.gauss,
      blurb: 'Move q inside the cavity: the outside field never changes. Ground it, or shield an empty cavity.', tries: ['Move q close to the cavity wall.', 'Pick the empty cavity: E = 0 inside.'] },
    { id: 'pressure', title: 'Force on a charged conductor, σ²/2ε₀', type: 'pressure', preset: {}, k: 'PHY4CJ203-1', lesson: 4, pic: T.field,
      blurb: 'Split the field into the patch and everything else to see why the force uses the average field.', tries: ['Make σ negative: the pull is still outward.', 'Pick the hemispheres (Prob. 2.42).'] },
    { id: 'capbuild', title: 'Capacitors: plates, spheres and coax', type: 'capbuild', preset: {}, k: 'PHY4CJ203-1', lesson: 4, pic: T.field,
      blurb: 'C = Q/V from geometry alone, with the stored energy ½CV².', tries: ['Halve the gap of the plates: C doubles.', 'Compare spheres with b just above a and b much larger.'] },
    { id: 'wirepair', title: 'The magnetic field of a current; two parallel wires', type: 'wirepair', preset: {}, k: 'PHY4CJ203-2', lesson: 0, pic: T.wires,
      blurb: 'Compass needles circle a current; parallel currents attract and antiparallel ones repel.', tries: ['Reverse the current and watch the needles.', 'Pick two wires with opposite currents.'] },
    { id: 'lorentz3d', title: 'Lorentz force: circle, helix, cycloid (Ex. 5.1, 5.2)', type: 'lorentz3d', preset: {}, k: 'PHY4CJ203-2', lesson: 0, pic: T.wires,
      blurb: 'A proton in B and in crossed E and B. The magnetic force never changes the speed.', tries: ['Change v: the radius changes, the period does not.', 'Pick the velocity selector and match v to E/B.'] },
    { id: 'currents', title: 'Line, surface and volume currents (Ex. 5.4)', type: 'currents', preset: {}, k: 'PHY4CJ203-2', lesson: 0, pic: T.wires,
      blurb: 'I = λv, K = σv and J = ρv, with moving charges you can watch.', tries: ['Double the speed: the current doubles.', 'Pick J = ks: charges near the surface move fastest.'] },
    { id: 'steady', title: 'Steady currents and ∇ · J = 0', type: 'steady', preset: {}, k: 'PHY4CJ203-2', lesson: 1, pic: T.wires,
      blurb: 'Make the current in differ from the current out and charge piles up.', tries: ['Set in = out: nothing piles up.', 'Split the current into two branches.'] },
    { id: 'biotsavart', title: 'Biot–Savart law: segment, wire, loop, polygon', type: 'biotsavart', preset: {}, k: 'PHY4CJ203-2', lesson: 1, pic: T.wires,
      blurb: 'Add the dB of each current element and compare with Ex. 5.5, 5.6 and Prob. 5.8.', tries: ['Raise the number of pieces.', 'Pick the polygon and let n grow towards a circle.'] },
    { id: 'ampereloop', title: 'Line integral of B round a loop (5.3.1)', type: 'ampereloop', preset: {}, k: 'PHY4CJ203-2', lesson: 2, pic: T.wires,
      blurb: 'Any loop round a wire gives ∮B · dl = μ₀I; a loop that misses it gives zero.', tries: ['Change the loop size: the answer stays μ₀I.', 'Pick the bundle of wires and move the loop.'] },
    { id: 'divb', title: 'Flux of B out of a closed box: ∇ · B = 0', type: 'divb', preset: {}, k: 'PHY4CJ203-2', lesson: 2, pic: T.wires,
      blurb: 'Whatever box you draw, as much B goes in as comes out. Compare with E of a charge.', tries: ['Slide the box past the wire.', 'Pick the point charge: now the net flux is q/ε₀.'] },
    { id: 'ampereapps', title: 'Ampère’s law: wire, sheet, solenoid, toroid (Ex. 5.7–5.10)', type: 'ampereapps', preset: {}, k: 'PHY4CJ203-2', lesson: 2, pic: T.wires,
      blurb: 'The Amperian loop for each symmetric current, with B plotted against distance.', tries: ['Move the point out of the solenoid: B drops to zero.', 'In the thick wire, B grows like s inside.'] },
    { id: 'emcompare', title: 'Electrostatics against magnetostatics (5.3.4)', type: 'emcompare', preset: {}, k: 'PHY4CJ203-2', lesson: 2, pic: T.wires,
      blurb: 'E diverges from charges, B curls round currents; the magnetic force is v²/c² of the electric one.', tries: ['Pick the moving line charges and raise v towards c.'] },
    { id: 'vecpota', title: 'Vector potential A: solenoid and spinning shell (Ex. 5.11, 5.12)', type: 'vecpota', preset: {}, k: 'PHY4CJ203-2', lesson: 3, pic: T.wires,
      blurb: 'A circles the way the current flows; ∮A · dl equals the flux of B.', tries: ['Move outside the solenoid: B = 0 but A is not.', 'Spin the shell and look inside: B is uniform.'] },
    { id: 'bck', title: 'Boundary conditions at a surface current (5.4.2)', type: 'bck', preset: {}, k: 'PHY4CJ203-2', lesson: 3, pic: T.wires,
      blurb: 'B⊥ is continuous; B parallel to the sheet jumps by μ₀K; A is continuous with a kink.', tries: ['Reverse K and watch the jump flip.', 'Tilt B₀: only the y part changes across the sheet.'] },
    { id: 'fieldlines', title: 'Electric field lines', type: 'field', preset: { q1: 2, q2: -2 }, k: 'PHY4CJ203-1', lesson: 0, pic: T.field,
      blurb: 'Field lines of two point charges, for any sign and size.', tries: ['Make both charges positive and find the neutral point.', 'Make one charge much larger: far away it looks like a single charge.'] },
    { id: 'wheatstone', title: 'Wheatstone bridge', type: 'bridge', preset: { R: 20, X: 47 }, k: 'PHY4CJ203-3', lesson: 0, pic: T.bridge,
      blurb: 'Balance the bridge so no current flows through the galvanometer, and read the unknown resistance.', tries: ['Adjust R until the galvanometer reads zero.', 'Check that P/Q = R/X at balance.'] },
    { id: 'hydrogen', title: 'Hydrogen spectrum (Bohr)', type: 'hlevels', preset: { a: 4, b: 2 }, k: 'PHY4CJ205-3', lesson: 2, pic: T.bohr,
      blurb: 'Electron jumps between Bohr levels and the colour of the light they give out.', tries: ['Jump from n = 3 to n = 2: that is the red Hα line at 656 nm.', 'Jumps that end on n = 1 are ultraviolet (the Lyman series).'] },
    { id: 'nanoscale', title: 'The nanoscale: sizes and surface atoms', type: 'nanoscale', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.wave,
      blurb: 'Zoom from a hair to an atom, and see how many atoms of a small cube are on its surface.', tries: ['Move the size down to 10 nm and read what has that size.', 'Switch to surface atoms and find where half of them are outside.'] },
    { id: 'sizefx', title: 'Size effects: pendulum and heat', type: 'sizefx', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.drive,
      blurb: 'How the frequency of a pendulum and the time for cooling change with size.', tries: ['Make the pendulum 100 times shorter: the frequency becomes 10 times larger.', 'Switch to heat and compare 1 cm with 100 nm.'] },
    { id: 'bohrnano', title: 'Bohr orbits and standing waves', type: 'bohrnano', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.bohr,
      blurb: 'A whole number of electron waves must fit round the orbit.', tries: ['Set n = 3 and count the waves.', 'Change Z and watch the orbit shrink.'] },
    { id: 'debroglie', title: 'De Broglie wavelength and diffraction', type: 'debroglie', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.wave,
      blurb: 'The wavelength of electrons, protons, dust and balls, and the Davisson–Germer experiment.', tries: ['Set 54 V: the wavelength is 0.167 nm.', 'Compare an electron with a ball.'] },
    { id: 'wavepacket', title: 'Wave packets and uncertainty', type: 'wavepacket', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.wave,
      blurb: 'A narrow packet needs a wide range of wavelengths, and it spreads with time.', tries: ['Make Δx smaller and watch Δk grow.', 'Let the time run and see the packet spread.'] },
    { id: 'shoot', title: 'Schrödinger equation: find the energy yourself', type: 'shoot', preset: {}, k: 'PHY6EJ301-0', lesson: 0, pic: T.well,
      blurb: 'Choose an energy and see whether the wave fits between the walls.', tries: ['Change E until ψ is zero at the right wall.', 'Tilt the floor of the well and search again.'] },
    { id: 'nanowell', title: 'Infinite potential well', type: 'nanowell', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.well,
      blurb: 'Energy levels, wave functions and probabilities of a trapped particle.', tries: ['Halve L: the energies become four times larger.', 'Count the zeros of ψ for n = 4.'] },
    { id: 'qstep', title: 'Potential step', type: 'qstep', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.tunnel,
      blurb: 'Reflection and transmission at a step, above and below its height.', tries: ['Set E just above V₀: most of the wave is still reflected.', 'Set E below V₀ and see how far ψ reaches in.'] },
    { id: 'qbarrier', title: 'Tunnelling and the STM', type: 'qbarrier', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.tunnel,
      blurb: 'A wave passes through a thin barrier that is higher than its energy.', tries: ['Double the width and watch T fall.', 'Switch to the STM and move the tip.'] },
    { id: 'stmlab', title: 'Scanning tunnelling microscope: a working model', type: 'stmlab', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.tunnel,
      blurb: 'Turn a 3D microscope, scan graphite or gold line by line, and build the picture of its atoms.', tries: ['Drag to turn the microscope and tap its parts.', 'Press Scan and watch the last atom of the tip.', 'Scan the graphite step at constant current, then at constant height.', 'Change to the blunt tip: the atoms fade.'] },
    { id: 'nanodot', title: 'Nanodot: electron in a 3D box', type: 'nanodot', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.dot,
      blurb: 'On a lab bench: a silicon crystal, the cloud of one trapped electron, and its energy levels.', tries: ['Follow the four steps above the picture.', 'Find the three states with the same energy.', 'Choose the rectangular box and see the levels split.', 'Slice the box to look inside the cloud.'] },
    { id: 'nanomicro', title: 'Silicon nanodot in a FESEM and a HRTEM', type: 'nanomicro', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.dot,
      blurb: 'Scan its surface, look through its atomic planes, and see the electrons trapped inside.', tries: ['Scan with the FESEM, then zoom in on the dot.', 'Tilt the crystal in the HRTEM: the stripes fade.', 'Make one side shorter and watch the levels move.'] },
    { id: 'nanosheet', title: 'Nanosheet: electron in a 2D plane', type: 'nanosheet', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.dot,
      blurb: 'On a lab bench: an electron free in the plane and trapped across the thickness.', tries: ['Follow the five steps above the picture.', 'Make the sheet thinner: the sub-bands move apart.', 'Compare the gap with the thermal energy.'] },
    { id: 'nanowire', title: 'Nanowire, nanorod and nanobelt', type: 'nanowire', preset: {}, k: 'PHY6EJ301-0', lesson: 1, pic: T.dot,
      blurb: 'On a lab bench: an electron free along the wire and trapped across it.', tries: ['Let the electron move along the wire.', 'Compare the wire with the belt.', 'Find the pair of sub-bands with equal energy.'] },
    { id: 'exciton', title: 'Exciton in a crystal', type: 'exciton', preset: {}, k: 'PHY6EJ301-0', lesson: 2, pic: T.orbit,
      blurb: 'On a lab bench: light makes an electron and a hole that circle each other, and the walls squeeze them.', tries: ['Follow the five steps above the picture.', 'Compare GaAs with CdS.', 'Make the particle smaller than the exciton.'] },
    { id: 'dotgap', title: 'Quantum confinement: gap and colour', type: 'dotgap', preset: {}, k: 'PHY6EJ301-0', lesson: 2, pic: T.dot,
      blurb: 'Glowing bottles in the lab: smaller dots have a larger band gap and give out bluer light.', tries: ['Move r from 5 nm to 2 nm for CdSe.', 'Compare the five bottles.', 'Choose the measured values of CuAlO₂.'] },
    { id: 'dosdim', title: 'Density of states in 0D, 1D, 2D and 3D', type: 'dosdim', preset: { m: '0' }, k: 'PHY6EJ301-0', lesson: 3, pic: T.dos,
      blurb: 'A rack of energy shelves in a laser room: see how many states each shelf holds for a dot, a wire, a sheet and a bulk crystal.', tries: ['Go through the four structures.', 'Press Fill and watch the states below E turn blue.', 'Make the dot thinner: the levels move up and the gaps open.'] },
    { id: 'kspace2', title: 'Counting states: quarter circle', type: 'kspace', preset: { m: '2' }, k: 'PHY6EJ301-0', lesson: 4, pic: T.dos,
      blurb: 'Each state is a ball on a board in the clean room. Count the balls inside the quarter circle.', tries: ['Press Raise E: the count grows in proportion to E.', 'Compare the count with the formula.'] },
    { id: 'dossheet', title: 'Density of states of a sheet', type: 'dosdim', preset: { m: '2' }, k: 'PHY6EJ301-0', lesson: 4, pic: T.dos,
      blurb: 'Energy shelves of a thin sheet: equal steps, one for each sub-band.', tries: ['Change the thickness and watch the sub-bands move.', 'Compare with the bulk crystal.'] },
    { id: 'kspace3', title: 'Counting states: one eighth of a sphere', type: 'kspace', preset: { m: '3' }, k: 'PHY6EJ301-0', lesson: 5, pic: T.dos,
      blurb: 'The same counting for a 3D box, with balls filling a corner of space. Drag to turn.', tries: ['Double the radius: the count becomes about 8 times larger.', 'Compare the count with the formula.'] },
    { id: 'filmdos', title: 'Thin film: from steps to the 3D curve', type: 'filmdos', preset: {}, k: 'PHY6EJ301-0', lesson: 5, pic: T.dos,
      blurb: 'Grow a film in a vacuum jar and watch its steps turn into the curve of a solid.', tries: ['Press Grow until the steps disappear.', 'Change the electron mass.'] },
    { id: 'nanodims', title: 'Nanostructures: 0D, 1D, 2D and 3D', type: 'nanodims', preset: {}, k: 'PHY6EJ301-1', lesson: 0, pic: T.dot,
      blurb: 'Count the long directions to name a nanostructure.', tries: ['Go from 0D to 3D and watch the density of states.', 'Raise d until the quantum effects become weak.'] },
    { id: 'nanograin', title: 'Surface area and grains', type: 'nanograin', preset: {}, k: 'PHY6EJ301-1', lesson: 0, pic: T.dot,
      blurb: 'Small grains mean a lot of boundary; small particles mean a lot of surface.', tries: ['Reduce the grain size from 60 nm to 3 nm.', 'Compare a particle, a wire and a sheet of the same width.'] },
    { id: 'carbonforms', title: 'Five forms of carbon', type: 'carbonforms', preset: {}, k: 'PHY6EJ301-1', lesson: 1, pic: T.dot,
      blurb: 'Diamond, graphite, graphene, nanotube and C₆₀ in 3D.', tries: ['Count the neighbours of the gold atom in each form.', 'Look along the layers of graphite.'] },
    { id: 'fullerene', title: 'Fullerene: the C₆₀ cage', type: 'fullerene', preset: {}, k: 'PHY6EJ301-1', lesson: 1, pic: T.dot,
      blurb: 'Turn the football molecule and count its faces.', tries: ['Find the 12 pentagons.', 'See how the molecules stack in the crystal.'] },
    { id: 'cntroll', title: 'Roll graphene into a nanotube', type: 'cntroll', preset: {}, k: 'PHY6EJ301-1', lesson: 1, pic: T.orbit,
      blurb: 'The chiral vector (a, b) decides the tube.', tries: ['Press Play with (6, 3).', 'Set b = 0, then b = a.'] },
    { id: 'cnttypes', title: 'Armchair, zigzag, helical and multi-wall tubes', type: 'cnttypes', preset: {}, k: 'PHY6EJ301-1', lesson: 1, pic: T.orbit,
      blurb: 'The edge gives the name, and the type decides metal or semiconductor.', tries: ['Zigzag: go through n = 7, 8, 9, 10.', 'Multi-wall: add walls 0.334 nm apart.'] },
    { id: 'graphenecone', title: 'Graphene: linear energy bands', type: 'graphenecone', preset: {}, k: 'PHY6EJ301-1', lesson: 1, pic: T.dos,
      blurb: 'Two cones that touch: no gap, and one speed for every electron.', tries: ['Move the Fermi level through zero.', 'Compare with the ordinary bowl.'] },
    { id: 'mofcube', title: 'Metal–organic framework', type: 'mofcube', preset: {}, k: 'PHY6EJ301-1', lesson: 2, pic: T.dot,
      blurb: 'Metal nodes, organic linkers and a lot of empty space.', tries: ['Make the linker longer and watch the density.', 'Fill the holes with gas.'] },
    { id: 'coreshell', title: 'Core–shell particles', type: 'coreshell', preset: {}, k: 'PHY6EJ301-1', lesson: 2, pic: T.dot,
      blurb: 'Change the shell and tune the colour.', tries: ['Gold shell: make it thinner.', 'Remove the core to get a hollow particle.'] },
    { id: 'metaref', title: 'Negative refraction', type: 'metaref', preset: {}, k: 'PHY6EJ301-1', lesson: 2, pic: T.wave,
      blurb: 'Choose ε and μ, and see the ray bend the wrong way.', tries: ['Make both ε and μ negative.', 'Flat slab: set ε = μ = −1.'] },
    { id: 'lotus', title: 'Lotus effect: contact angle', type: 'lotus', preset: {}, k: 'PHY6EJ301-1', lesson: 2, pic: T.field,
      blurb: 'Roughness and trapped air turn wax into a self-cleaning surface.', tries: ['Compare the smooth and the lotus surface.', 'Try a hydrophilic material on a rough surface.'] },
    { id: 'gecko', title: 'Gecko effect: climbing with tiny forces', type: 'gecko', preset: {}, k: 'PHY6EJ301-1', lesson: 2, pic: T.field,
      blurb: 'Thousands of weak van der Waals forces hold a gecko.', tries: ['Hang a 1 kg robot.', 'Tilt the hairs past 30°.'] },
    { id: 'nmill', title: 'Ball mill', type: 'nmill', preset: {}, k: 'PHY6EJ301-2', lesson: 0, pic: T.dot,
      blurb: 'Balls fly across a turning jar and break the powder.', tries: ['Double the speed and read the power.', 'Fill the jar more than half.'] },
    { id: 'nevap', title: 'Evaporation in vacuum', type: 'nevap', preset: {}, k: 'PHY6EJ301-2', lesson: 1, pic: T.dot,
      blurb: 'A hot metal sends atoms to a cool plate.', tries: ['Raise the temperature by 100 K.', 'Let some gas in and watch the paths.'] },
    { id: 'npvd', title: 'Clusters on a cold finger', type: 'npvd', preset: {}, k: 'PHY6EJ301-2', lesson: 1, pic: T.dot,
      blurb: 'Vapour meets cold gas and turns into nanoparticles.', tries: ['Change helium to argon.', 'Press the powder into a pellet.'] },
    { id: 'nablate', title: 'Laser ablation', type: 'nablate', preset: {}, k: 'PHY6EJ301-2', lesson: 1, pic: T.wave,
      blurb: 'Ultraviolet pulses throw a glowing plume from a target.', tries: ['Raise the gas pressure: the plume gets shorter.', 'Lower the energy until nothing leaves.'] },
    { id: 'nsputter', title: 'Sputtering: DC and RF', type: 'nsputter', preset: {}, k: 'PHY6EJ301-2', lesson: 1, pic: T.field,
      blurb: 'Argon ions knock atoms out of a target.', tries: ['Put an insulator on DC.', 'Switch the insulator to RF.'] },
    { id: 'ncvd', title: 'Chemical vapour deposition', type: 'ncvd', preset: {}, k: 'PHY6EJ301-2', lesson: 2, pic: T.dot,
      blurb: 'A gas breaks up on a hot surface and leaves a film.', tries: ['Heat slowly and find the three regions.', 'Compare hot wall and cold wall.'] },
    { id: 'nimplant', title: 'Ion implantation', type: 'nimplant', preset: {}, k: 'PHY6EJ301-2', lesson: 2, pic: T.dot,
      blurb: 'Ions shot into glass turn into buried nanoparticles.', tries: ['Double the energy and watch the depth.', 'Heat the sample after implanting.'] },
    { id: 'nmbe', title: 'Molecular beam epitaxy', type: 'nmbe', preset: {}, k: 'PHY6EJ301-2', lesson: 2, pic: T.dot,
      blurb: 'A crystal grows one atomic layer at a time.', tries: ['Count the RHEED oscillations.', 'Make the substrate too cold.'] },
    { id: 'nsolgel', title: 'Sol to gel to solid', type: 'nsolgel', preset: {}, k: 'PHY6EJ301-2', lesson: 3, pic: T.dot,
      blurb: 'Particles join until one network holds the liquid.', tries: ['Use very few particles.', 'Dry in air, then dry supercritically.'] },
    { id: 'nhydro', title: 'Hydrothermal autoclave', type: 'nhydro', preset: {}, k: 'PHY6EJ301-2', lesson: 3, pic: T.field,
      blurb: 'Water far above 100 °C, and the pressure that keeps it liquid.', tries: ['Fill the vessel to 80 % and heat it.', 'Compare 50 % and 70 %.'] },
    { id: 'nsono', title: 'Collapsing bubble', type: 'nsono', preset: {}, k: 'PHY6EJ301-2', lesson: 4, pic: T.wave,
      blurb: 'Sound makes a bubble hotter than a furnace.', tries: ['Raise the sound pressure above 1 atm.', 'Use a much higher frequency.'] },
    { id: 'nmicro', title: 'Microwave heating', type: 'nmicro', preset: {}, k: 'PHY6EJ301-2', lesson: 4, pic: T.wave,
      blurb: 'Heat a liquid from inside and compare it with a hot plate.', tries: ['Change water to hexane.', 'Move the vessel to a node.'] },
    { id: 'nself', title: 'Self-assembly', type: 'nself', preset: {}, k: 'PHY6EJ301-2', lesson: 5, pic: T.dot,
      blurb: 'Blocks find their order by themselves, if the bonds are right.', tries: ['Make the bonds very strong.', 'Raise the temperature.'] },
    { id: 'nlink', title: 'Nanoparticles on organic molecules', type: 'nlink', preset: {}, k: 'PHY6EJ301-2', lesson: 5, pic: T.dot,
      blurb: 'Linkers catch particles; coated particles order themselves.', tries: ['Choose a longer chain.', 'Let the drop dry.'] },
    { id: 'nopt', title: 'Limit of the light microscope', type: 'nopt', preset: {}, k: 'PHY6EJ301-3', lesson: 0, pic: T.wave,
      blurb: 'Bring two points together until they melt into one.', tries: ['Put oil under the lens.', 'Change red light to violet.'] },
    { id: 'nconfocal', title: 'Confocal microscope', type: 'nconfocal', preset: {}, k: 'PHY6EJ301-3', lesson: 0, pic: T.wave,
      blurb: 'A pinhole picks out one thin layer of a thick sample.', tries: ['Remove the pinhole.', 'Scan through the depth.'] },
    { id: 'nebeam', title: 'Electrons in a solid', type: 'nebeam', preset: {}, k: 'PHY6EJ301-3', lesson: 1, pic: T.dot,
      blurb: 'Follow single electrons as they wander inside a sample.', tries: ['Compare carbon and gold.', 'Lower the energy to 3 keV.'] },
    { id: 'nsem', title: 'Scanning electron microscope', type: 'nsem', preset: {}, k: 'PHY6EJ301-3', lesson: 1, pic: T.field,
      blurb: 'A fine spot draws the surface line by line.', tries: ['Use back-scattered electrons.', 'Leave the insulator uncoated.'] },
    { id: 'ntem', title: 'Transmission electron microscope', type: 'ntem', preset: {}, k: 'PHY6EJ301-3', lesson: 2, pic: T.field,
      blurb: 'One instrument, two pictures: image and diffraction.', tries: ['Change from one crystal to many.', 'Find the (200) ring.'] },
    { id: 'nstmmode', title: 'STM: two modes', type: 'nstmmode', preset: {}, k: 'PHY6EJ301-3', lesson: 3, pic: T.tunnel,
      blurb: 'Constant current or constant height over atomic steps.', tries: ['Use constant height over a hillock.', 'Scan too fast.'] },
    { id: 'nafm', title: 'Atomic force microscope', type: 'nafm', preset: {}, k: 'PHY6EJ301-3', lesson: 3, pic: T.field,
      blurb: 'Feel the surface in contact, non-contact and tapping mode.', tries: ['Press on soft particles.', 'Compare the three modes.'] },
    { id: 'nbragg', title: 'Bragg reflection', type: 'nbragg', preset: {}, k: 'PHY6EJ301-3', lesson: 4, pic: T.wave,
      blurb: 'Turn the crystal until all planes are in step.', tries: ['Find the three orders of the book example.', 'Use only 3 planes.'] },
    { id: 'nxrdkind', title: 'Patterns of different samples', type: 'nxrdkind', preset: {}, k: 'PHY6EJ301-3', lesson: 4, pic: T.wave,
      blurb: 'Gas, liquid, glass, powder and crystal under X-rays.', tries: ['Go from gas to single crystal.', 'Make the nanocrystals smaller.'] },
    { id: 'nscherrer', title: 'Crystal size from a peak', type: 'nscherrer', preset: {}, k: 'PHY6EJ301-3', lesson: 5, pic: T.wave,
      blurb: 'Measure the width yourself and get the size.', tries: ['Move the gold lines to half height.', 'Try 100 nm crystals.'] },
    { id: 'nxps', title: 'Photoelectron spectrometer', type: 'nxps', preset: {}, k: 'PHY6EJ301-3', lesson: 6, pic: T.bohr,
      blurb: 'Count electrons and name the element.', tries: ['Change the sample.', 'Use ultraviolet in place of X-rays.'] },
    { id: 'nxpsfine', title: 'Details of a photoelectron spectrum', type: 'nxpsfine', preset: {}, k: 'PHY6EJ301-3', lesson: 6, pic: T.bohr,
      blurb: 'Chemical shift, doublets, satellites, plasmons and Auger peaks.', tries: ['Grow an oxide on silicon.', 'Find the Auger peak by changing the source.'] },
  ];
  const MOUNT = () => ({ ...(window.EXTRA_SIMS || {}), vecalg: window.mountVecAlg, lineint: window.mountLineInt, coords3d: window.mountCoords3D, energy: window.mountEnergy, conductor: window.mountConductor, ampere: window.mountAmpere, vecpot: window.mountVecPot, potentiometer: window.mountPotentiometer, thevenin: window.mountThevenin, galvo: window.mountGalvo, vecfield: window.mountVecField, gauss: window.mountGauss, potential: window.mountPotential, lorentz: window.mountLorentz, bwires: window.mountBwires, spring: window.mountOscillator, orbit: window.mountOrbit, wave: window.mountWave, frame: window.mountFrame, field: window.mountField, bridge: window.mountBridge, dilation: window.mountDilation, photo: window.mountPhoto, bohr: window.mountBohr });
  // Step-by-step problem solvers (solvers.js), per module.
  const SOLVER_SETS = { 'PHY6EJ301-2': ['nkballs', 'nkimpact', 'nkbreak', 'nkhk', 'nkmfp', 'nkfilm', 'nkpellet', 'nkcluster', 'nkpulse', 'nkablate', 'nkyield', 'nkerode', 'nkrf', 'nkarr', 'nkgas', 'nklh', 'nkdose', 'nkprof', 'nkmono', 'nkmbe', 'nkteos', 'nkpore', 'nkaero', 'nkauto', 'nkyieldox', 'nkcoll', 'nkminn', 'nkmwp', 'nkmwd', 'nkbond', 'nkgibbs', 'nkhex', 'nkrsa'], 'PHY6EJ301-3': ['nares', 'namag', 'napin', 'nascan', 'nalam', 'narange', 'nasem', 'nacharge', 'natemd', 'natemn', 'nastm', 'nastmz', 'nacanti', 'nashift', 'natip', 'nabragg', 'nacube', 'nalatt', 'nahalo', 'nasch', 'nawid', 'naxps', 'naups', 'naplas', 'naoxide', 'naspin'], 'PHY3CJ202-2': ['cpgrid', 'cperr', 'cptaylor', 'cptable', 'cpnewton', 'cplsq', 'cplinear', 'cpdiff', 'cpmotion', 'cptrap', 'cpsimp', 'cpareatab', 'cpbisect', 'cpbisn', 'cpnewtonr', 'cproot'], 'PHY3CJ202-3': ['cppend', 'cpeuler', 'cprk2', 'cpdecay', 'cpcool', 'cpode2', 'cpproj', 'cpnumerov', 'cpphase', 'cpdamp', 'cphit', 'cpmean', 'cppi', 'cpmcdecay'], 'PHY4CJ204-0': ['cfperiod', 'cfplane', 'cfang', 'cfgpe', 'cfvir', 'cfcirc', 'cflag', 'cfveff', 'cfesc', 'cfrad', 'cffall', 'cfspiral', 'cfconst', 'cfellipse', 'cfhal', 'cfcomet', 'cfarea', 'cfapsis', 'cfgeo'], 'PHY4CJ204-2': ['wvpar', 'wvspeed', 'wvrope', 'wvsep', 'wvfour', 'wvmode', 'wvpluck', 'wvread', 'wvstand', 'wvene', 'wvjun', 'wvpow'], 'PHY4CJ204-3': ['aflift', 'afcar', 'afwedge', 'afrot', 'affict', 'afbug', 'afplumb', 'afweight', 'afcor', 'affall', 'afproj', 'afup', 'affouc'], 'PHY3CJ202-1': ['pyprint', 'pyescape', 'pytype', 'pyname', 'pycast', 'pyinput', 'pyslice', 'pystr', 'pydiv', 'pyassign', 'pyexpr', 'pyfmt', 'pylist', 'pylistslice', 'pyset', 'pyunpack', 'pydict', 'pyquad', 'pyleap', 'pyrange', 'pyseries', 'pybreak', 'pyprime', 'pyfile', 'pylines', 'pypickle', 'pyargs', 'pyrec', 'pymath', 'pyround', 'nparange', 'nplinspace', 'npreshape', 'npbroadcast', 'npmatmul', 'npmatrix2', 'npsolve', 'nprandint', 'npscale', 'npdecay', 'mpfmt', 'mptable', 'mpsubplot', 'mppie', 'mphist', 'mppolar', 'mpmesh', 'mphelix'],
    'PHY3CJ202-0': ['ctargs', 'ctchance', 'ctfast', 'ctplanet', 'cttable', 'ctequiv', 'cttwo', 'ctswap', 'ctrounds', 'ctbounce', 'ctqueue', 'ctgrade', 'ctarith', 'ctsum2', 'ctavg', 'ctfactor', 'cttrail', 'ctperm', 'ctbub', 'ctbubn', 'ctfibn', 'ctisfib', 'ctmax3', 'ctprim', 'ctgcd', 'ctdigits', 'ctfall'], 'PHY4CJ203-0': ['vcomp', 'vectorops', 'resultant', 'scaleadd', 'newton', 'cubediag', 'work', 'distrib', 'torque', 'assoc', 'planenormal', 'triple', 'separation', 'relpos', 'motion1d', 'gradient', 'hill', 'delthree', 'divcurl', 'curlrot', 'prodrule', 'secondd', 'lineint', 'volint', 'ftc', 'gradthm', 'divthm', 'stokesrect', 'ibp', 'sphball', 'coords', 'cylmotion'], 'PHY4CJ203-1': ['superpos', 'polygonq', 'coulomb2', 'elecgrav', 'pairfield', 'linecharge', 'ringdisk', 'fluxsolve', 'gausssym', 'gaussmore', 'lineE', 'curlcheck', 'vgrad', 'vsphere', 'vcont', 'bcsolve', 'workq', 'assemble4', 'stringcut', 'fieldenergy', 'condsurf', 'shellcav', 'hemiforce', 'capacitor', 'capenergy'], 'PHY4CJ203-2': ['wireforce', 'lorentzsolve', 'cyclo', 'hangloop', 'currdens', 'contin', 'bsource', 'bsav', 'amperecount', 'divBcheck', 'ampsolve', 'emratio', 'vecpot', 'Asolve', 'bcB'], 'PHY4CJ203-3': ['emkirch', 'emnode', 'emwheat', 'emunbal', 'emcarey', 'emrho', 'emspec', 'emgrad', 'empcomp', 'emintr', 'emcalib', 'emsuper', 'emsupcur', 'emthev', 'emthbr', 'emmeas', 'emnort', 'emmill', 'emmaxp', 'emeqp', 'emloop2', 'emloop3', 'emtorq', 'emswing', 'emsens', 'embg', 'emdecr', 'emcap'], 'PHY4CJ205-0': ['rlwind', 'rlriver', 'rlmm', 'rlmmu', 'rlpost', 'rltime', 'rltrip', 'rllen', 'rlplat', 'rlvadd', 'rlships', 'rldop', 'rllt', 'rltwo', 'rlvel', 'rlrod', 'rlsim', 'rltwin', 'rlsig', 'rlmom', 'rlcoll', 'rlener', 'rlloss', 'rldecay', 'rlunk', 'rlstick', 'rlthr', 'rlhead', 'rlbeta', 'rlbind', 'rlmuon', 'rlring', 'rlives', 'rlclock'], 'PHY4CJ205-1': ['qrwave', 'qrslit', 'qrgrat', 'qrbragg', 'qrbres', 'qrdelay', 'qrstop', 'qrphoto', 'qrmill', 'qrcount', 'qrtherm', 'qrhole', 'qrmodes', 'qrrj', 'qrosc', 'qrplanck', 'qrcomp', 'qrback', 'qrang', 'qrbrem', 'qrrec', 'qrabs', 'qrpair', 'qrann', 'qrone', 'qrdual', 'qrswitch'], 'PHY4CJ205-2': ['mpdb', 'mpmacro', 'mpdg', 'mpring', 'mpdisc', 'mpslit', 'mpfringe', 'mpwhich', 'mpwave', 'mptime', 'mppulse', 'mphup', 'mpslit1', 'mpet', 'mprange', 'mpconf', 'mprms', 'mppack', 'mpgauss', 'mpgroup', 'mpdisp', 'mpvph', 'mpspread', 'mpchance', 'mp1s', 'mpamp'], 'PHY4CJ205-3': ['mpsize', 'mpthom', 'mpimpact', 'mpruth', 'mpratio', 'mpclose', 'mptouch', 'mpphoton', 'mpdoublet', 'mpseries', 'mpfindn', 'mpbohr', 'mpstate', 'mpjump', 'mpabsorb', 'mpion', 'mpfh', 'mpdrops', 'mpcorr', 'mpbig', 'mpred', 'mpair'], 'PHY4CJ204-1': ['hmlgr', 'hmlgq', 'hmlgn', 'hmspr', 'hmhang', 'hmtwo', 'hmpen', 'hmbig', 'hmhgt', 'hmaux', 'hmroots', 'hmund0', 'hmbul', 'hmwell', 'hmen', 'hmshare', 'hmcase', 'hmdmp', 'hmosc', 'hmlog', 'hmovr', 'hmslow', 'hmcrt', 'hmscale', 'hmcon', 'hmexpf', 'hmcosf', 'hmfu', 'hmdrv', 'hmfd', 'hmpk', 'hmroad', 'hmqf', 'hmqc', 'hmel', 'hmrg', 'hmrlc', 'hmcur', 'hmtune'], 'PHY6EJ301-0': ['nmsurf', 'nmscale', 'nmbohr', 'nmjump', 'nmdb', 'nmunc', 'nmspread', 'nmregion', 'nmmix', 'nmwell', 'nmprob', 'nmstep', 'nmtunnel', 'nmstm', 'nmstmi', 'nmdot', 'nmdegen', 'nmsheet', 'nmwire', 'nmexc', 'nmbrus', 'nmtune', 'nmfermi', 'nmcount0', 'nmdos1', 'nmdos2', 'nmcount2', 'nmdos3', 'nmef3', 'nmfilm'], 'PHY6EJ301-1': ['nsconf', 'nsclass', 'nsssa', 'nsgrain', 'nsdens', 'nslayer', 'nseuler', 'nsfcc', 'nscnt', 'nsfind', 'nsmulti', 'nspull', 'nsgraph', 'nssheet', 'nslandau', 'nsmof', 'nsgas', 'nscore', 'nsshell', 'nsneg', 'nslens', 'nssrr', 'nsyoung', 'nscassie', 'nsgecko', 'nsvdw'] };
  const solverBox = id => `<div class="solverbox" data-solver="${esc(id)}"></div>`;
  const lazySkip = el => { if (el.dataset.m || el.closest('details:not([open])')) return true; el.dataset.m = 1; return false; };
  const mountSolvers = root => root.querySelectorAll('[data-solver]').forEach(el => !lazySkip(el) && window.mountSolver && window.mountSolver(el, el.dataset.solver));
  // A browser can keep an old index.html (and so old scripts) for a while after an update, and the new
  // notes then ask for panels it does not have. Fetch the current page once and reload if it is newer.
  let lastCheck = 0;
  const refreshIfOld = async () => {
    if (Date.now() - lastCheck < 10e3) return;
    lastCheck = Date.now();
    try {
      const html = await fetch(location.pathname, { cache: 'reload' }).then(r => r.ok ? r.text() : '');
      const v = (/app\.js\?v=(\d+)/.exec(html) || [])[1];
      if (!v || +v <= +DATA_V || sessionStorage.getItem('pr-refresh') === v) return;
      sessionStorage.setItem('pr-refresh', v);
      location.reload();
    } catch {}
  };
  // A panel that is not available says so. It must never show another topic's model.
  const missingSim = el => {
    el.innerHTML = '<div class="glass simmissing"><p>This interactive panel did not load. Please refresh the page to get it.</p><button class="btn" type="button">Refresh</button></div>';
    el.querySelector('button').addEventListener('click', async () => { try { await fetch(location.pathname, { cache: 'reload' }); } catch {} location.reload(); });
    refreshIfOld();
  };
  const mountSims = root => root.querySelectorAll('.sim').forEach(el => { if (lazySkip(el)) return; const f = MOUNT()[el.dataset.type] || missingSim; el._mount = () => f(el, JSON.parse(el.dataset.preset)); el._mount(); });
  const simBox = (type, preset) => `<div class="sim" data-type="${esc(type)}" data-preset='${esc(JSON.stringify(preset || {}))}'></div>`;
  const courseTitle = k => (modOf(k) || {}).c?.title || '';
  const simCard = s => `<a class="glass labcard" href="#sim-${s.id}"><svg viewBox="0 0 200 110" aria-hidden="true">${s.pic || T.wave}</svg><h4>${esc(s.title)}</h4><small>${esc(courseTitle(s.k))}</small></a>`;

  /* ---------- markdown (SRK's notes, tutor replies) ---------- */
  const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const TEX_MACROS = { '\\xh': '\\hat{\\mathbf{x}}', '\\yh': '\\hat{\\mathbf{y}}', '\\zh': '\\hat{\\mathbf{z}}', '\\vscr': '\\htmlClass{scr}{\\mathbf{r}}', '\\sscr': '\\htmlClass{scr}{r}' };
  const tex = (src, display) => {
    if (!window.katex) return null;
    try { return window.katex.renderToString(unesc(src), { displayMode: display, throwOnError: true, trust: true, strict: 'ignore', macros: Object.assign({}, TEX_MACROS) }); } catch (e) { return null; }
  };
  function inline(s, base) {
    const keep = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => { keep.push(`<code>${c}</code>`); return '\u0000' + (keep.length - 1) + '\u0000'; });   // nothing inside backticks is changed
    s = s.replace(/(^|[^\\$])\$([^$\n]+?)\$(?!\$)/g, (m, pre, body) => { const h = tex(body, false); if (!h) return m; keep.push(h); return pre + '\u0000' + (keep.length - 1) + '\u0000'; });
    return inline0(s, base).replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
  }
  function inline0(s, base) {
    return window.SolverKit.subsup(s
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => `<img alt="${a}" src="${safeUrl(u, base)}" loading="lazy">`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${safeUrl(u, base)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>'));
  }
  function safeUrl(u, base) {
    if (/^(https?:|#)/i.test(u)) return u;
    if (/^[a-z]+:/i.test(u)) return '#';
    return (base || '') + u;
  }
  function md(src, base) {
    const lines = esc(src).split(/\r?\n/);
    let out = '', para = [], list = null;
    const flush = () => {
      if (para.length) { out += `<p>${inline(para.join(' '), base)}</p>`; para = []; }
      if (list) { out += `</${list}>`; list = null; }
    };
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i], t = l.trim();
      if (t === '$$' || t === '```') {
        flush();
        const end = t, body = [];
        while (++i < lines.length && lines[i].trim() !== end) body.push(lines[i]);
        const th = end === '$$' && /\\/.test(body.join(' ')) ? tex(body.join('\n'), true) : null;
        if (th) { out += `<div class="formula tex">${th}</div>`; continue; }
        out += end === '$$' ? `<div class="formula">${body.join('<br>').replace(/\[\[(det|mat)\s+([^\]]+)\]\]/g, (_, k, b) => { const rows = b.split(';').map(r => r.split(',').map(c => c.trim())); return `<span class="mx ${k}" style="--c:${rows[0].length}">${rows.map(r => r.map(c => `<span>${c}</span>`).join('')).join('')}</span>`; }).replace(/([A-Za-zθφψ)∫∮])_([A-Za-z0-9])(?![a-z0-9])/g, '$1<sub>$2</sub>')}</div>` : `<pre><code>${body.join('\n')}</code></pre>`;
        continue;
      }
      if (/^```python\b/.test(t)) {   // a program that the student can change and run (pycell.js), with its saved output
        flush(); const code = [], out0 = [];
        while (++i < lines.length && lines[i].trim() !== '```') code.push(lines[i]);
        if ((lines[i + 1] || '').trim() === '```output') { i++; while (++i < lines.length && lines[i].trim() !== '```') out0.push(lines[i]); }
        out += simBox('pycell', { code: unesc(code.join('\n')), out: unesc(out0.join('\n')), base: base || '' }); continue;
      }
      if (!t) { flush(); continue; }
      let sm;
      if ((sm = /^\[\[sim:([a-z0-9]+)((?:\s+\w+=[\w.-]+)*)\s*\]\]$/i.exec(t))) {
        flush(); const pre = {};
        sm[2].trim().split(/\s+/).filter(Boolean).forEach(kv => { const [a, b] = kv.split('='); pre[a] = isNaN(+b) ? b : +b; });
        out += `<div class="sim" data-type="${sm[1]}" data-preset='${JSON.stringify(pre)}'></div>`; continue;
      }
      if (/^\|.*\|$/.test(t)) {
        flush(); const rows = [];
        for (; i < lines.length && /^\|.*\|$/.test(lines[i].trim()); i++) rows.push(lines[i].trim().slice(1, -1).split(/(?<!\\)\|/).map(x => x.trim().replace(/\\\|/g, '|')));
        i--; const body = rows.filter(r => !r.every(x => /^:?-{2,}:?$/.test(x)));
        out += `<div class="tablewrap"><table class="mdtable"><thead><tr>${body[0].map(x => `<th>${inline(x, base)}</th>`).join('')}</tr></thead><tbody>${body.slice(1).map(r => `<tr>${r.map(x => `<td>${inline(x, base)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }
      let m;
      if ((m = /^(#{1,4})\s+(.*)$/.exec(t))) { flush(); const n = Math.min(4, m[1].length + 1); out += `<h${n}>${inline(m[2], base)}</h${n}>`; continue; }
      if ((m = /^&gt;\s?(.*)$/.exec(t))) { flush(); out += `<div class="tip note-tip">${inline(m[1], base)}</div>`; continue; }
      if ((m = /^[-*]\s+(.*)$/.exec(t)) || (m = /^\d+[.)]\s+(.*)$/.exec(t))) {
        if (para.length) { out += `<p>${inline(para.join(' '), base)}</p>`; para = []; }
        const want = /^\d/.test(t) ? 'ol' : 'ul';
        if (list !== want) { if (list) out += `</${list}>`; out += `<${want}>`; list = want; }
        out += `<li>${inline(m[1], base)}</li>`;
        continue;
      }
      if (list) { out += `</${list}>`; list = null; }
      para.push(t);
    }
    flush();
    return out.replace(/𝓇̂/g, '<span class="scr">r̂</span>').replace(/𝓇/g, '<span class="scr">r</span>');
  }

  /* ---------- SRK's notes ---------- */
  const NOTE_RE = /^(PHY\d[CE]J\d{3})-module-(\d+)(?:-([^.]*))?\.(md|pdf)$/i;
  let notesP = null;
  const pretty = s => (s || '').replace(/[-_]+/g, ' ').trim().replace(/^./, c => c.toUpperCase());
  // The note list ships with the site (data/notes.json), so notes show even when GitHub's API is stale, slow or rate-limited.
  // The API only adds files uploaded to notes/ since then.
  const newerNotes = async () => {
    try {
      const c = JSON.parse(sessionStorage.getItem('pr-notes') || 'null');
      if (c && c.v === DATA_V && Date.now() - c.t < 5 * 60e3) return c.files;
    } catch {}
    const r = await fetch(`https://api.github.com/repos/${REPO}/contents/notes?ref=${BRANCH}`, { signal: AbortSignal.timeout(4000) });
    if (!r.ok) throw new Error('list');
    const files = (await r.json()).filter(f => f.type === 'file').map(f => f.name);
    try { sessionStorage.setItem('pr-notes', JSON.stringify({ v: DATA_V, t: Date.now(), files })); } catch {}
    return files;
  };
  async function listNoteFiles() {
    if (Array.isArray(CFG.notesFiles)) return CFG.notesFiles;
    const [own, more] = await Promise.all([
      fetch(`data/notes.json?v=${DATA_V}`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null),
      newerNotes().catch(() => null)]);
    if (!own && !more) throw new Error('list');
    return [...new Set([...(own || []), ...(more || [])])];
  }
  const NOTE_V = ((document.currentScript && /[?&]v=(\d+)/.exec(document.currentScript.src)) || [, Date.now()])[1];
  function loadNotes() {
    return notesP || (notesP = (async () => {
      let files;
      try { files = await listNoteFiles(); } catch { return { notes: [], failed: true }; }
      files = files.filter(f => /\.(md|pdf)$/i.test(f) && f.toLowerCase() !== 'readme.md');
      const notes = await Promise.all(files.map(async file => {
        const m = NOTE_RE.exec(file);
        const n = { file, code: m ? m[1].toUpperCase() : null, module: m ? +m[2] : null, pdf: /\.pdf$/i.test(file), title: '', date: '', body: '' };
        n.k = n.code ? key(n.code, n.module - 1) : null;
        if (n.pdf) { n.title = pretty(m ? m[3] : file.replace(/\.pdf$/i, '')) || `Module ${n.module} notes`; return n; }
        try {
          let text = await fetch(`notes/${encodeURIComponent(file)}?v=${NOTE_V}`, { cache: 'no-cache' }).then(r => r.ok ? r.text() : '');
          const fm = /^---\s*\n([\s\S]*?)\n---\s*\n?/.exec(text);
          if (fm) {
            text = text.slice(fm[0].length);
            fm[1].split('\n').forEach(line => { const p = /^(\w+):\s*(.*)$/.exec(line.trim()); if (p) n[p[1].toLowerCase() === 'title' ? 'title' : p[1].toLowerCase() === 'date' ? 'date' : p[1].toLowerCase() === 'order' ? 'order' : p[1].toLowerCase() === 'unit' ? 'unit' : '_'] = p[2].replace(/^["']|["']$/g, ''); });
          }
          if (!n.title) { const h = /^#\s+(.+)$/m.exec(text); n.title = h ? h[1] : pretty(m ? m[3] : file.replace(/\.md$/i, '')) || `Module ${n.module} notes`; }
          n.body = text;
        } catch {}
        return n;
      }));
      notes.sort((a, b) => (+a.order || 99) - (+b.order || 99) || (b.date || '').localeCompare(a.date || '') || a.file.localeCompare(b.file));
      return { notes };
    })());
  }
  const noteMeta = n => { const mo = n.k && modOf(n.k); return [mo ? `${mo.c.title} · Module ${n.module}` : 'General', n.pdf ? 'PDF' : ''].filter(Boolean).join(' · '); };
  const noteRow = n => `<a class="note" href="#n-${encodeURIComponent(n.file)}"><span class="badge2">${n.pdf ? 'PDF' : 'Note'}</span><div><b>${esc(n.title)}</b><small>${esc(noteMeta(n))}</small></div></a>`;
  const noteBody = n => n.pdf
    ? `<div class="pdfbox"><object data="notes/${encodeURIComponent(n.file)}" type="application/pdf"><p class="meta">This browser can't show the PDF here.</p></object><a class="btn ghost" href="notes/${encodeURIComponent(n.file)}" target="_blank" rel="noopener">Open the PDF</a></div>`
    : `<div class="notebody">${md(n.body, 'notes/')}</div>`;
  const newNoteUrl = (file, title) => `https://github.com/${REPO}/new/${BRANCH}/notes?filename=${encodeURIComponent(file)}&value=${encodeURIComponent(`---\ntitle: ${title}\ndate: ${new Date().toISOString().slice(0, 10)}\n---\n\nWrite your note here.\n`)}`;

  /* ---------- AI tutor chat ---------- */
  const chats = {};
  function chatBox(el, topic, opts = {}) {
    const id = topic ? topic.id : 'general';
    const log = chats[id] || (chats[id] = []);
    const label = topic ? topic.module : 'any physics topic';
    const on = !!CFG.tutorUrl;
    const starters = topic
      ? ['Explain this module in simple words', 'What are the most important formulas here?', 'Give me one exam-style question to try']
      : ['Why is the sky blue?', 'What is the difference between mass and weight?', 'Explain Gauss’s law simply'];
    el.innerHTML = `<div class="glass chat">
      <div class="chat-head"><b>Ask a doubt</b><small>about ${esc(label)}</small></div>
      <div class="msgs" aria-live="polite"></div>
      <div class="starters">${starters.map(s => `<button type="button" class="chip">${esc(s)}</button>`).join('')}</div>
      <form class="ask-form"><input name="q" autocomplete="off" maxlength="2000" placeholder="${on ? `Type your question about ${esc(label)}…` : 'The AI tutor is not switched on yet'}" ${on ? '' : 'disabled'} aria-label="Your question"><button class="btn" ${on ? '' : 'disabled'}>Ask</button></form>
      <p class="fine">AI answers can be wrong. Check with your notes or teacher.</p></div>`;
    const msgs = el.querySelector('.msgs'), form = el.querySelector('form'), input = form.q, startersEl = el.querySelector('.starters');
    const draw = (busy) => {
      msgs.innerHTML = (log.length ? '' : `<div class="msg bot">${on ? `Hi! Ask me anything about ${esc(label)}. I explain step by step.` : 'The AI tutor will answer questions here once it is switched on. Until then, try the notes, concepts and simulator for this topic.'}</div>`)
        + log.map(m => `<div class="msg ${m.role === 'user' ? 'me' : m.err ? 'bot err' : 'bot'}">${m.role === 'user' ? esc(m.content) : md(m.content)}</div>`).join('')
        + (busy ? '<div class="msg bot typing"><i></i><i></i><i></i></div>' : '');
      msgs.scrollTop = msgs.scrollHeight;
      startersEl.hidden = !on || log.length > 0;
    };
    const ask = async q => {
      q = q.trim(); if (!q || !on) return;
      log.push({ role: 'user', content: q }); input.value = ''; input.disabled = true; draw(true);
      try {
        const r = await fetch(CFG.tutorUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: topic ? { course: topic.course, module: topic.module, units: topic.units } : null, messages: log.filter(m => !m.err).map(({ role, content }) => ({ role, content })) }) });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.reply) log.push({ role: 'assistant', content: d.reply });
        else { log.push({ role: 'assistant', content: d.error || 'The tutor could not answer just now. Please try again.', err: true }); }
      } catch { log.push({ role: 'assistant', content: 'Could not reach the tutor. Check your internet connection and try again.', err: true }); }
      input.disabled = false; draw(false); if (!opts.noFocus) input.focus();
    };
    form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
    startersEl.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
    draw(false);
    return { ask, fill: q => { input.value = q; input.focus(); } };
  }
  const topicFor = k => { const mo = modOf(k); return mo && { id: k, course: `${mo.c.code} ${mo.c.title}`, module: mo.m.module, units: mo.m.units }; };

  /* ---------- pages ---------- */
  const ATOM = `<div class="atom" aria-hidden="true"><svg viewBox="0 0 400 400"><defs><radialGradient id="cg"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient></defs>
    <circle class="core" cx="200" cy="200" r="80" fill="url(#cg)"/><circle cx="200" cy="200" r="22" fill="#e8ecff"/>
    <g class="orb o1"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#38bdf8" stroke-opacity=".55" transform="rotate(25 200 200)"/><circle cx="352" cy="270" r="9" fill="#38bdf8"/></g>
    <g class="orb o2"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#a78bfa" stroke-opacity=".55" transform="rotate(-35 200 200)"/><circle cx="66" cy="300" r="7" fill="#a78bfa"/></g>
    <g class="orb o3"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#e8ecff" stroke-opacity=".3" transform="rotate(90 200 200)"/><circle cx="200" cy="30" r="6" fill="#e8ecff"/></g></svg></div>`;
  const searchForm = (q = '') => `<form class="search" data-search><input name="q" value="${esc(q)}" placeholder="Search a topic: Coriolis force, Bohr model, Gauss's law…" aria-label="Search topics"><button class="btn">Search</button></form>`;
  const wireSearch = () => view.querySelectorAll('[data-search]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const q = f.q.value.trim(); if (q) location.hash = 'search=' + encodeURIComponent(q); }));

  function courseCard(c) {
    const n = courseDone(c), lessons = c.modules.filter((_, i) => CHAPTERS.includes(key(c.code, i))).length;
    return `<a class="card" href="#c-${esc(c.code)}"><div class="code">${esc(c.code)}${c.elective ? ` · Elective: ${esc(c.group)}` : ''}</div><h3>${esc(c.title)}</h3>
      <div class="meta">${n} of ${c.modules.length} modules studied</div>${bar(n / c.modules.length)}
      ${lessons ? `<span class="tag">${lessons} interactive module${lessons > 1 ? 's' : ''}</span>` : ''}</a>`;
  }

  // Home page "streaming rows": short course blurbs, poster motif and hue
  const COURSE_INFO = {
    PHY1CJ101: ['Motion, forces, energy and momentum: the toolkit every later course builds on.', 'orbit', 200],
    PHY2CJ101: ['Diodes, transistors, rectifiers and amplifiers, from the circuit up.', 'circuit', 165],
    PHY3CJ201: ['Rotation, gravitation, oscillations and fluids, worked out with Newton’s laws.', 'spin', 220],
    PHY3CJ202: ['Solve physics problems with code: numerical methods, plotting and simulation.', 'grid', 140],
    PHY4CJ203: ['Electric and magnetic fields, potentials and circuits, built from vector calculus.', 'field', 195],
    PHY4CJ204: ['Central forces, Kepler orbits, waves and rotating frames.', 'ellipse', 255],
    PHY4CJ205: ['Relativity, photons, matter waves and the first models of the atom.', 'atom', 280],
    PHY5EJ301: ['Crystal lattices, free electrons, bands, semiconductors, dielectrics and magnetism in solids.', 'lattice', 185],
    PHY5EJ302: ['Bonding, crystal defects, types of materials and how materials are characterised.', 'dots', 30],
    PHY6EJ301: ['Quantum confinement, nanostructures, and how nanomaterials are made and examined.', 'rings', 320],
    PHY6EJ302: ['Light emission and absorption in semiconductors: LEDs, laser diodes and solar cells.', 'spectrum', 45],
    PHY5CJ301: ['Maxwell’s equations, electromagnetic waves and fields in matter.', 'wave', 210],
    PHY5CJ302: ['Interference, diffraction, polarisation and how light carries information.', 'rings', 45],
    PHY5CJ303: ['Wavefunctions, operators and the Schrödinger equation in action.', 'packet', 265],
    PHY6CJ304: ['Heat, work, entropy and the laws that govern every engine.', 'flame', 18],
    PHY6CJ305: ['Op-amps, digital logic and the electronics behind modern instruments.', 'chip', 155],
    PHY6CJ306: ['Inside the nucleus: decay, reactions and the fundamental particles.', 'nucleus', 330],
    PHY7CJ401: ['Vectors, matrices, special functions and the maths physicists use daily.', 'sigma', 230],
    PHY7CJ402: ['Lagrangian and Hamiltonian mechanics: physics from a single principle.', 'phase', 205],
    PHY7CJ403: ['Angular momentum, spin, perturbation theory and scattering.', 'spinor', 275],
    PHY7CJ404: ['From many particles to temperature: ensembles, entropy and quantum gases.', 'dots', 175],
    PHY7CJ405: ['Communication, microprocessors and advanced electronic systems.', 'signal', 150],
    PHY8CJ406: ['Crystals, bands and the physics of solids, semiconductors and magnets.', 'lattice', 190],
    PHY8CJ407: ['How atoms and molecules absorb and emit light, and what the spectra tell us.', 'spectrum', 300],
    PHY8CJ408: ['Radiation, relativistic electrodynamics and fields at full strength.', 'burst', 240]
  };
  function posterArt(kind, h) {
    const a = `hsl(${h} 90% 65%)`, b = `hsl(${(h + 50) % 360} 80% 70%)`, st = `fill="none" stroke="${a}" stroke-width="2"`;
    const m = {
      orbit: `<ellipse cx="60" cy="60" rx="44" ry="18" ${st} transform="rotate(-20 60 60)"/><circle cx="60" cy="60" r="9" fill="${b}"/><circle cx="101" cy="45" r="4" fill="${a}"/>`,
      circuit: `<path d="M14 60h24l6-12 8 24 8-24 8 24 6-12h22" ${st}/><path d="M60 20v18M60 82v18M50 38h20M54 44h12" ${st}/>`,
      spin: `<circle cx="60" cy="60" r="34" ${st}/><path d="M60 26a34 34 0 0 1 30 18" fill="none" stroke="${b}" stroke-width="5"/><circle cx="60" cy="60" r="5" fill="${b}"/>`,
      grid: `<path d="M10 90 Q35 20 60 60 T110 30" ${st}/>${[20, 40, 60, 80, 100].map(x => `<circle cx="${x}" cy="${[78, 48, 60, 55, 33][x / 20 - 1]}" r="3.5" fill="${b}"/>`).join('')}`,
      field: `${[-1, 1].map(s => `<circle cx="${60 + s * 26}" cy="60" r="8" fill="${s > 0 ? b : a}"/>`).join('')}${[-30, -15, 15, 30].map(d => `<path d="M42 ${60 + d / 3} Q60 ${60 + d * 1.6} 78 ${60 + d / 3}" ${st}/>`).join('')}`,
      ellipse: `<ellipse cx="60" cy="60" rx="48" ry="28" ${st}/><circle cx="36" cy="60" r="8" fill="${b}"/><circle cx="104" cy="52" r="4" fill="${a}"/>`,
      atom: `${[0, 60, 120].map(r => `<ellipse cx="60" cy="60" rx="46" ry="15" ${st} transform="rotate(${r} 60 60)"/>`).join('')}<circle cx="60" cy="60" r="7" fill="${b}"/>`,
      wave: `<path d="M8 60 Q21 25 34 60 T60 60 T86 60 T112 60" ${st}/><path d="M8 60 Q21 85 34 60 T60 60 T86 60 T112 60" fill="none" stroke="${b}" stroke-width="2" opacity=".7"/>`,
      rings: `${[10, 20, 30, 40, 50].map(r => `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${r % 20 ? a : b}" stroke-width="3" opacity="${1 - r / 70}"/>`).join('')}`,
      packet: `<path d="M8 70 ${Array.from({ length: 52 }, (_, i) => { const x = 8 + i * 2, u = (x - 60) / 18; return `L${x} ${(70 - 40 * Math.exp(-u * u) * Math.cos(u * 4)).toFixed(1)}`; }).join(' ')}" ${st}/>`,
      flame: `<path d="M60 18c14 22 26 32 26 52a26 26 0 0 1-52 0c0-14 10-20 14-34 4 10 8 14 12 14 0-10-4-20 0-32z" fill="none" stroke="${a}" stroke-width="2.5"/><path d="M60 62c6 8 10 12 10 20a10 10 0 0 1-20 0c0-8 6-12 10-20z" fill="${b}"/>`,
      chip: `<rect x="34" y="34" width="52" height="52" rx="6" ${st}/>${[44, 56, 68, 80].map(v => `<path d="M${v - 2} 34v-12M${v - 2} 86v12M34 ${v - 2}h-12M86 ${v - 2}h12" ${st}/>`).join('')}<rect x="48" y="48" width="24" height="24" fill="${b}" opacity=".6"/>`,
      nucleus: `${[[52, 54], [66, 52], [58, 66], [70, 66], [48, 68], [62, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i % 2 ? a : b}"/>`).join('')}<path d="M88 30l14-14M92 40l20-4" ${st}/>`,
      sigma: `<text x="60" y="80" text-anchor="middle" font-size="64" font-family="Sora,sans-serif" fill="${a}">∑</text><text x="96" y="40" font-size="20" fill="${b}">∞</text>`,
      phase: `${[14, 26, 38].map(r => `<ellipse cx="60" cy="60" rx="${r * 1.3}" ry="${r}" ${st} opacity="${1.2 - r / 40}"/>`).join('')}<path d="M10 60h100M60 14v92" stroke="${b}" stroke-width="1" opacity=".5"/>`,
      spinor: `<path d="M60 96V26" stroke="${b}" stroke-width="3"/><path d="M52 34l8-10 8 10" fill="none" stroke="${b}" stroke-width="3"/><ellipse cx="60" cy="60" rx="34" ry="11" ${st}/>`,
      dots: `${Array.from({ length: 26 }, (_, i) => `<circle cx="${14 + (i * 37) % 92}" cy="${16 + (i * 53) % 88}" r="${2 + i % 3}" fill="${i % 3 ? a : b}"/>`).join('')}`,
      signal: `<path d="M10 70h14v-30h14v30h14v-30h14v30h14v-30h14v30h12" ${st}/><path d="M10 96 Q35 80 60 96 T110 96" fill="none" stroke="${b}" stroke-width="2"/>`,
      lattice: `${[30, 60, 90].map(x => [30, 60, 90].map(y => `<circle cx="${x}" cy="${y}" r="6" fill="${(x + y) % 60 ? a : b}"/>`).join('')).join('')}<path d="M30 30h60v60H30zM30 60h60M60 30v60" fill="none" stroke="${a}" stroke-width="1" opacity=".5"/>`,
      spectrum: `${Array.from({ length: 12 }, (_, i) => `<rect x="${12 + i * 8}" y="30" width="5" height="60" fill="hsl(${i * 25} 90% 62%)" opacity="${[1, .3, .9, .2, .5, 1, .25, .8, .3, .6, 1, .4][i]}"/>`).join('')}`,
      burst: `${Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6; return `<path d="M${(60 + 14 * Math.cos(t)).toFixed(1)} ${(60 + 14 * Math.sin(t)).toFixed(1)}L${(60 + 46 * Math.cos(t)).toFixed(1)} ${(60 + 46 * Math.sin(t)).toFixed(1)}" stroke="${i % 2 ? a : b}" stroke-width="2"/>`; }).join('')}<circle cx="60" cy="60" r="8" fill="${b}"/>`
    };
    return `<svg viewBox="0 0 120 120" aria-hidden="true">${m[kind] || m.atom}</svg>`;
  }
  function poster(c) {
    const [desc, art, h] = COURSE_INFO[c.code] || ['', 'atom', 210];
    const n = courseDone(c), lessons = c.modules.filter((_, i) => CHAPTERS.includes(key(c.code, i))).length;
    return `<a class="poster" href="#c-${esc(c.code)}" style="--h:${h}">
      <div class="art">${posterArt(art, h)}<span class="sem">Sem ${esc(c.semester)}</span>${c.elective ? `<span class="live elec">Elective: ${esc(c.group)}</span>` : ''}${lessons ? '<span class="live">Interactive</span>' : ''}</div>
      <div class="pbody"><div class="code">${esc(c.code)}</div><h3>${esc(c.title)}</h3><p>${esc(desc)}</p>
      <div class="pfoot"><span>${c.modules.length} modules${n ? ` · ${n} studied` : ''}</span><span class="go">Open course →</span></div></div></a>`;
  }
  function shelf(title, sub, list, id) {
    return `<section class="shelf" aria-label="${esc(title)}"><div class="wrap"><div class="shelf-head"><div><h2>${esc(title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div>
      <div class="shelf-nav"><button type="button" data-dir="-1" aria-label="Scroll ${esc(title)} left">‹</button><button type="button" data-dir="1" aria-label="Scroll ${esc(title)} right">›</button></div></div></div>
      <div class="rail" id="${id}">${list.map(poster).join('')}</div></section>`;
  }
  function wireShelves() {
    document.querySelectorAll('.shelf').forEach(sh => {
      const rail = sh.querySelector('.rail');
      sh.querySelectorAll('.shelf-nav button').forEach(b => b.onclick = () => rail.scrollBy({ left: +b.dataset.dir * rail.clientWidth * 0.85, behavior: 'smooth' }));
      const nav = sh.querySelector('.shelf-nav'), fit = () => { nav.style.visibility = rail.scrollWidth > rail.clientWidth + 4 ? '' : 'hidden'; };
      fit(); addEventListener('resize', fit);
    });
  }

  function home() {
    const semCs = bySem(mySem);
    view.innerHTML = `
      <section class="hero"><div class="wrap"><div>
        <span class="badge">BSc Physics Honours · Calicut University syllabus</span>
        <h1>Every concept, <span class="grad">made visible.</span></h1>
        <p>Study materials, SRK's notes, interactive simulators, practice questions and university questions for every core course, all in one place.</p>
        ${searchForm()}
        <div class="chips">${['Harmonic motion', 'Photoelectric effect', 'Wheatstone bridge', 'Kepler'].map(t => `<a class="chip" href="#search=${encodeURIComponent(t)}">${t}</a>`).join('')}</div>
      </div>${ATOM}</div></section>

      <div class="shelves">
        ${shelf(`Semester ${mySem}: your courses`, 'Change your semester from the menu at the top.', semCs, 'rail-mine')}
        ${[['Year 1', ['I', 'II']], ['Year 2', ['III', 'IV']], ['Year 3', ['V', 'VI']], ['Year 4', ['VII', 'VIII']]].map(([y, ss], i) => shelf(y, `Semesters ${ss.join(' and ')}`, ss.flatMap(bySem), 'rail-' + i)).join('')}
      </div>

      <section class="band"><div class="wrap">
        <div class="sec-head row-head"><div><div class="kicker">Concept clarifiers</div><h2>Simulation lab</h2><p class="sub">Pick a concept and play with it</p></div><a class="btn ghost" href="#lab">All ${SIMS.length} simulators</a></div>
        <div class="lab">${SIMS.slice(0, 4).map(simCard).join('')}</div>
      </div></section>

      <section class="band"><div class="wrap two">
        <div><div class="kicker">From SRK</div><h2>Latest notes</h2><div class="glass notelist" id="latest"><p class="meta pad">Loading notes…</p></div></div>
        <div><div class="kicker">Exam practice</div><h2>Univ. Questions</h2><div class="glass pad"><p class="meta">University of Calicut exam questions for each module, grouped by syllabus unit, with the exam and year of each question.</p><a class="btn" href="#uq">Open Univ. Questions</a></div></div>
      </div></section>`;
    wireSearch();
    wireShelves();
    const at = view.querySelector('.atom'); if (at && window.mountAtom3D) window.mountAtom3D(at);
    loadNotes().then(({ notes, failed }) => {
      const el = document.getElementById('latest'); if (!el) return;
      el.innerHTML = notes.length ? notes.slice(0, 4).map(noteRow).join('') + `<a class="note more-row" href="#notes">All SRK's notes</a>`
        : `<p class="meta pad">${failed ? 'Notes could not be loaded right now.' : 'No notes yet. SRK’s notes will appear here.'}</p>`;
    });
  }

  function library() {
    const years = [['Year 1', ['I', 'II']], ['Year 2', ['III', 'IV']], ['Year 3', ['V', 'VI']], ['Year 4', ['VII', 'VIII']]];
    const total = courses.reduce((a, c) => a + c.modules.length, 0);
    view.innerHTML = `<div class="wrap">
      <div class="page-head"><div class="kicker">Study materials</div><h1 class="page-title">The library</h1>
        <p class="sub">${courses.length - electives().length} core courses and ${electives().length} electives, ${total} modules. Each module has its syllabus, SRK's notes and a University Questions section; ${CHAPTERS.length} also have full concept lessons, simulators and JRF practice.</p>${searchForm()}</div>
      <section class="band"><h2>Semester ${esc(mySem)}</h2><br><div class="grid">${bySem(mySem).map(courseCard).join('')}</div></section>
      <section class="band"><h2>All courses</h2><br>
        <div class="years">${years.map(([y, sems]) => `<div class="year glass"><h3>${y}</h3>${sems.map(s => `<h4>Semester ${s}</h4>${bySem(s).map(c => `<a href="#c-${esc(c.code)}"${c.elective ? ' class="elec"' : ''}><small>${esc(c.code)}${c.elective ? ` · Elective: ${esc(c.group)}` : ''}</small>${esc(c.title)}</a>`).join('')}`).join('')}</div>`).join('')}</div>
      </section></div>`;
    wireSearch();
  }

  function lab() {
    const groups = {};
    SIMS.forEach(s => (groups[courseTitle(s.k)] = groups[courseTitle(s.k)] || []).push(s));
    view.innerHTML = `<div class="wrap">
      <div class="page-head"><div class="kicker">Concept clarifiers</div><h1 class="page-title">Simulation lab</h1>
        <p class="sub">Each simulator isolates one idea. Change a value, predict what will happen, then watch.</p></div>
      ${Object.entries(groups).map(([t, list]) => `<section class="band"><h2>${esc(t)}</h2><br><div class="lab">${list.map(simCard).join('')}</div></section>`).join('')}
      <section class="band"><div class="kicker">Check your working</div><h2>Problem solvers</h2><p class="sub">Type in the numbers from a problem and see every step.</p><br>
        <div class="glass notelist">${Object.entries(SOLVER_SETS).flatMap(([k, ids]) => ids.map(id => window.SOLVERS && window.SOLVERS[id] ? `<a class="note" href="#l-${k}/solve"><span class="badge2">Solver</span><div><b>${esc(window.SOLVERS[id].title)}</b><small>${esc(courseTitle(k))} · Module ${splitKey(k).idx + 1} · ${esc(window.SOLVERS[id].unit)}</small></div></a>` : '')).join('')}</div></section>
    </div>`;
  }

  function simPage(id) {
    const s = SIMS.find(x => x.id === id); if (!s) return notFound();
    const mo = modOf(s.k);
    view.innerHTML = `<div class="wrap">
      <div class="crumbs"><a href="#lab">Simulation lab</a> › ${esc(mo.c.title)}</div>
      <div class="lesson-head"><div class="code">${esc(mo.c.code)} · Module ${mo.idx + 1}: ${esc(mo.m.module)}</div><h1 class="page-title">${esc(s.title)}</h1><p>${esc(s.blurb)}</p></div>
      <div class="simpage">
        <div>${simBox(s.type, s.preset)}</div>
        <aside>
          <div class="glass pad"><h3>Things to try</h3><ol>${s.tries.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
            <a class="btn ghost" href="#l-${s.k}/concepts">Read the concept</a></div>
        </aside>
      </div></div>`;
    mountSims(view);
  }

  async function uqPage() {
    view.innerHTML = '<p class="loading">Loading…</p>';
    const UQ = await getUQ();
    const rows = courses.map(c => ({ c, mods: c.modules.map((m, i) => ({ m, i, k: key(c.code, i), n: (UQ[key(c.code, i)] || []).length })) }));
    const total = rows.reduce((a, r) => a + r.mods.reduce((b, x) => b + x.n, 0), 0);
    const sem = rows.filter(r => r.c.semester === mySem);
    view.innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">Exam practice</div><h1 class="page-title">Univ. Questions</h1>
      <p class="sub">University of Calicut BSc Physics examination questions, with model questions in the same Section A, B and C pattern, arranged course by course and module by module. Open a module to see its questions grouped by unit and topic.${total ? '' : ' Questions are being added.'}</p></div>
      ${[['Semester ' + mySem, sem], ['All courses', rows.filter(r => r.c.semester !== mySem)]].map(([h, list]) => `<section class="band"><h2>${esc(h)}</h2><br><div class="grid">${list.map(({ c, mods }) => `<div class="glass pad"><div class="code">${esc(c.code)}</div><h3>${esc(c.title)}</h3>${mods.map(x => `<a class="uqmod" href="#l-${x.k}/uq">Module ${x.i + 1}: ${esc(x.m.module)}<span>${x.n ? x.n + ' question' + (x.n > 1 ? 's' : '') : 'coming'}</span></a>`).join('')}</div>`).join('')}</div></section>`).join('')}
    </div>`;
  }

  async function notesPage() {
    view.innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">From SRK</div><h1 class="page-title">SRK's Notes</h1>
      <p class="sub">Notes, tips and exam pointers for each module.</p></div><div id="nl"><p class="loading">Loading notes…</p></div></div>`;
    const { notes, failed } = await loadNotes();
    const el = document.getElementById('nl'); if (!el) return;
    if (!notes.length) { el.innerHTML = `<p class="loading">${failed ? 'Notes could not be loaded right now. Please try again later.' : 'No notes yet.'}</p>`; return; }
    const groups = {};
    notes.forEach(n => { const mo = n.k && modOf(n.k); const g = mo ? `${mo.c.code} · ${mo.c.title}` : 'General notes'; (groups[g] = groups[g] || []).push(n); });
    el.innerHTML = Object.keys(groups).sort().map(g => `<section class="band"><h2>${esc(g)}</h2><br><div class="glass notelist">${groups[g].map(noteRow).join('')}</div></section>`).join('');
  }

  async function notePage(file) {
    view.innerHTML = '<p class="loading">Loading note…</p>';
    const [{ notes }, UQ] = await Promise.all([loadNotes(), getUQ()]);
    const n = notes.find(x => x.file === file); if (!n) return notFound();
    const mo = n.k && modOf(n.k);
    view.innerHTML = `<div class="wrap">
      <div class="crumbs"><a href="#notes">SRK's Notes</a>${mo ? ` › <a href="#l-${n.k}">${esc(mo.c.title)}, module ${n.module}</a>` : ''}</div>
      <article class="lesson notepage"><div class="unit">${esc(noteMeta(n))}</div><h1 class="page-title">${esc(n.title)}</h1>${noteBody(n)}</article>
      ${mo ? `<nav class="notenext" aria-label="More in this module"><h2>More in this module</h2><div class="nextbtns">${(SOLVER_SETS[n.k] || []).length ? `<a class="btn ghost" href="#l-${n.k}/solve">Problem solvers</a>` : ''}${CHAPTERS.includes(n.k) ? `<a class="btn ghost" href="#l-${n.k}/practice">JRF Practice</a>` : ''}${(UQ[n.k] || []).length ? `<a class="btn ghost" href="#l-${n.k}/uq">Univ. Questions</a>` : ''}<a class="btn ghost" href="#l-${n.k}">All notes</a></div></nav>` : ''}</div>`;
    mountSims(view);
  }

  function notesHelp() {
    const sample = courses.find(c => c.code === 'PHY4CJ204') || courses[0];
    view.innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">For teachers</div><h1 class="page-title">How to add a note</h1>
      <p class="sub">Notes live in the <b>notes</b> folder of the site's GitHub repository. Anything you add there shows up on the site within a minute or two.</p></div>
      <div class="steps">
        <div class="glass pad"><div class="step-n">1</div><h3>Open the module</h3><p class="meta">Go to the module on this site, open the <b>SRK's Notes</b> tab and press <b>Add a note</b>. GitHub opens with the file name and a template filled in.</p></div>
        <div class="glass pad"><div class="step-n">2</div><h3>Write</h3><p class="meta">Type your note. Use <code>## </code> for headings, <code>- </code> for lists, <code>**bold**</code>, and a line starting with <code>&gt;</code> for a highlighted tip. Put an equation between two <code>$$</code> lines.</p></div>
        <div class="glass pad"><div class="step-n">3</div><h3>Commit</h3><p class="meta">Press <b>Commit changes</b>. That's it. To edit later, open the note's file on GitHub and press the pencil.</p></div>
      </div>
      <section class="band"><h2>PDFs and scanned notes</h2><p class="sub">Use <a href="https://github.com/${REPO}/upload/${BRANCH}/notes" target="_blank" rel="noopener">Upload files</a> and name the file like <code>${esc(sample.code)}-module-2-handout.pdf</code>. The number is the module number from the syllabus.</p></section>
      <section class="band"><h2>File names</h2><div class="glass pad"><p><code>${esc(sample.code)}-module-2.md</code> is a note for ${esc(sample.title)}, module 2.<br><code>${esc(sample.code)}-module-2-exam-tips.md</code> is a second note on the same module.<br>Any other name, such as <code>study-plan.md</code>, appears under General notes.</p></div></section>
    </div>`;
  }

  function askPage() {
    const opts = courses.map(c => `<optgroup label="Semester ${esc(c.semester)} · ${esc(c.title)}">${c.modules.map((m, i) => `<option value="${key(c.code, i)}">${esc(c.title)}: ${esc(m.module)}</option>`).join('')}</optgroup>`).join('');
    const pick = store.get('pr-ask-topic', '');
    view.innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">Doubt clearer</div><h1 class="page-title">Ask a doubt</h1>
      <p class="sub">Choose what you're studying so the tutor answers at the right level, then ask.</p>
      <label class="topicpick">Topic <select id="topic"><option value="">Any physics topic</option>${opts}</select></label></div>
      <div id="askchat" class="askwide"></div></div>`;
    const sel = document.getElementById('topic');
    sel.value = modOf(pick) ? pick : '';
    const draw = () => chatBox(document.getElementById('askchat'), sel.value ? topicFor(sel.value) : null);
    sel.addEventListener('change', () => { store.set('pr-ask-topic', sel.value); draw(); });
    draw();
  }

  function course(code) {
    const c = courses.find(x => x.code === code);
    if (!c) return notFound();
    const render = notes => {
      view.innerHTML = `<div class="wrap">
        <div class="crumbs"><a href="#library">Library</a> › Semester ${esc(c.semester)}${c.elective ? ` › Elective (${esc(c.group)})` : ''}</div>
        <div class="course-head"><div class="code">${esc(c.code)}${c.elective ? ` · Elective in Major · ${esc(c.group)}` : ''}</div><h1 class="page-title">${esc(c.title)}</h1>${c.prereq ? `<p class="meta">Pre-requisite: ${esc(c.prereq)}</p>` : ''}
          <div class="meta">${courseDone(c)} of ${c.modules.length} modules studied</div>${bar(courseDone(c) / c.modules.length)}</div>
        ${c.modules.map((m, i) => {
          const k = key(c.code, i), has = CHAPTERS.includes(k), nn = notes.filter(n => n.k === k).length, ns = SIMS.filter(s => s.k === k).length;
          return `<div class="module">
            <button class="check" data-k="${k}" aria-pressed="${isDone(k)}" aria-label="Mark module ${i + 1} studied">${isDone(k) ? '✓' : ''}</button>
            <div><h3>Module ${i + 1}: ${esc(m.module)}</h3>
              <div class="pills">${nn ? `<span class="tag">${nn} SRK's note${nn > 1 ? 's' : ''}</span>` : ''}${has ? '<span class="tag">Concept lessons</span><span class="tag">JRF Practice</span>' : ''}${ns ? `<span class="tag">${ns} simulator${ns > 1 ? 's' : ''}</span>` : ''}${(SOLVER_SETS[k] || []).length ? `<span class="tag">${SOLVER_SETS[k].length} problem solvers</span>` : ''}${uqCache && (uqCache[k] || []).length ? `<span class="tag">${uqCache[k].length} univ. questions</span>` : ''}<span class="tag">AI tutor</span></div>
              ${m.units.length ? `<details><summary>${m.units.length} syllabus units</summary><ul>${m.units.map(u => `<li>${esc(u)}</li>`).join('')}</ul></details>` : ''}
              <a class="btn" href="#l-${k}">Open module</a>
            </div></div>`;
        }).join('')}</div>`;
      view.querySelectorAll('.check').forEach(b => b.addEventListener('click', () => { toggle(b.dataset.k); render(notes); }));
    };
    render([]);
    Promise.all([loadNotes(), getUQ()]).then(([{ notes }]) => { if (location.hash === '#c-' + code) render(notes); });
  }

  function block(b) {
    if (b.kind === 'text') return `<p>${rich(b.text)}</p>`;
    if (b.kind === 'formula') return `<div class="formula">${rich(b.text)}${b.note ? `<small>${rich(b.note)}</small>` : ''}</div>`;
    if (b.kind === 'tip') return `<div class="tip">${rich(b.text)}</div>`;
    if (b.kind === 'sim') return simBox(b.type || 'spring', b.preset);
    if (b.kind === 'solver') return solverBox(b.id);
    return '';
  }

  async function moduleView(k, wantTab) {
    const mo = modOf(k); if (!mo) return notFound();
    const { c, m, idx } = mo;
    const has = CHAPTERS.includes(k);
    view.innerHTML = '<p class="loading">Loading module…</p>';
    const [ch, { notes: all }, UQ] = await Promise.all([has ? getChapter(k) : null, loadNotes(), getUQ()]);
    const uqs = UQ[k] || [];
    if (location.hash.slice(1).split('/')[0] !== 'l-' + k) return;
    const notes = all.filter(n => n.k === k), sims = SIMS.filter(s => s.k === k).sort((a, b) => a.lesson - b.lesson), solvers = SOLVER_SETS[k] || [], topic = topicFor(k);
    const tabs = [['notes', `SRK's Notes${notes.length ? ` (${notes.length})` : ''}`], ['concepts', 'Concepts'], ...(sims.length ? [['sim', sims.length > 1 ? `Simulators (${sims.length})` : 'Simulator']] : []), ...(solvers.length ? [['solve', `Problem solvers (${solvers.length})`]] : []), ...(ch ? [['practice', `JRF Practice (${ch.problems.length})`]] : []), ['uq', `Univ. Questions${uqs.length ? ` (${uqs.length})` : ''}`]];
    let tab = tabs.some(t => t[0] === wantTab) ? wantTab : notes.length ? 'notes' : 'concepts';
    let score = { right: 0, tried: 0 }, chat = null;

    const unitNo = u => { const x = /(\d+)/.exec(String(u || '')); return x ? +x[1] : 99; };
    const unitName = u => { if (u === 99) return 'Other'; if (ch && ch.unitNames && ch.unitNames[u]) return ch.unitNames[u]; const f = m.units.find(x => new RegExp('^\\s*' + u + '\\.').test(x)) || m.units[u - 1] || ''; return String(f).replace(/^\s*\d+\.\s*/, ''); };
    const TOPIC = (meta, title, body) => `<details class="lesson notefold"><summary><div><div class="unit">${esc(meta)}</div><h2>${esc(title)}</h2></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${body}</div></details>`;
    const byUnit = (items, uOf, render, noun) => [...new Set(items.map(uOf))].sort((a, b) => a - b).map(u => {
      const list = items.filter(x => uOf(x) === u);
      return `<details class="unitfold"><summary><div class="unithead">${u === 99 ? '' : `<span>Unit ${u}</span>`}<h3>${esc(unitName(u))}</h3><small>${list.length} ${noun}${list.length === 1 ? '' : 's'}</small></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${list.map(render).join('')}</div></details>`;
    }).join('');
    const simUnit = s => unitNo(ch && ch.lessons[s.lesson] ? ch.lessons[s.lesson].unit : (s.lesson != null ? 'Unit ' + (s.lesson + 1) : ''));
    const SV = id => (window.SOLVERS && window.SOLVERS[id]) || {};
    const solveByTopic = () => {   // unit → topic (the SRK's Notes titles) → solvers
      const tn = notes.filter(n => n.unit && n.order).sort((a, b) => a.order - b.order);
      if (!tn.length || !solvers.some(id => SV(id).topic)) return '';
      const forT = n => solvers.filter(id => (SV(id).topic || []).includes(+n.order));
      const units = [...new Set(tn.map(n => +n.unit))].sort((a, b) => a - b);
      const loose = solvers.filter(id => !SV(id).topic);
      return units.map(u => {
        const ts = tn.filter(n => +n.unit === u && forT(n).length), cnt = new Set(ts.flatMap(forT)).size;
        if (!ts.length) return '';
        return `<details class="unitfold"><summary><div class="unithead"><span>Unit ${u}</span><h3>${esc(unitName(u))}</h3><small>${ts.length} topic${ts.length === 1 ? '' : 's'} · ${cnt} solver${cnt === 1 ? '' : 's'}</small></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${ts.map(n => { const ids = forT(n); return TOPIC(`${ids.length} problem solver${ids.length === 1 ? '' : 's'}`, n.title.replace(/:\s*$/, ''), ids.map(solverBox).join('')); }).join('')}</div></details>`;
      }).join('') + (loose.length ? byUnit(loose, id => unitNo(SV(id).unit), id => TOPIC('Problem solver', SV(id).title || id, solverBox(id)), 'solver') : '');
    };
    const PROB = (p, i, label) => `<div class="problem" data-p="${i}"><div class="unit">${esc(label)}${p.pyq ? ` <span class="pyq">PYQ · ${esc(p.pyq)}</span>` : ''}</div><p>${rich(p.question)}</p>
          ${p.options.map((o, j) => `<button class="opt" data-o="${j}">${rich(o)}</button>`).join('')}<div class="sol"></div></div>`;
    const practiceByTopic = () => {   // unit → topic (the SRK's Notes titles) → questions
      const tn = notes.filter(n => n.unit && n.order).sort((a, b) => a.order - b.order), ps = ch.problems.map((p, i) => ({ p, i }));
      if (!tn.length || !ps.some(x => x.p.topic)) return '';
      const forT = n => ps.filter(x => +x.p.topic === +n.order).sort((x, y) => !!y.p.pyq - !!x.p.pyq), loose = ps.filter(x => !x.p.topic);
      return [...new Set(tn.map(n => +n.unit))].sort((a, b) => a - b).map(u => {
        const ts = tn.filter(n => +n.unit === u && forT(n).length), cnt = ts.reduce((a, n) => a + forT(n).length, 0);
        if (!ts.length) return '';
        return `<details class="unitfold"><summary><div class="unithead"><span>Unit ${u}</span><h3>${esc(unitName(u))}</h3><small>${ts.length} topic${ts.length === 1 ? '' : 's'} · ${cnt} questions</small></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${ts.map(n => TOPIC(`${forT(n).length} questions`, n.title.replace(/:\s*$/, ''), forT(n).map((x, j) => PROB(x.p, x.i, `Q${j + 1} · ${n.title.replace(/:\s*$/, '')}`)).join(''))).join('')}</div></details>`;
      }).join('') + (loose.length ? byUnit(loose, x => unitNo(x.p.unit), ({ p, i }) => PROB(p, i, `Q${i + 1} · ${p.unit}`), 'question') : '');
    };
    const SECS = [['Section A', 'Section A · Short answer (3 marks)'], ['Section B', 'Section B · Short essay or problem (6 marks)'], ['Section C', 'Section C · Essay (10 marks)']];
    const secBlocks = list => SECS.map(([sec, head]) => { const l = list.filter(q => q.section === sec).sort((a, b) => !/^model/i.test(a.exam) ? -1 : !/^model/i.test(b.exam) ? 1 : 0); return l.length ? `<h4 class="uqsec">${esc(head)}</h4>${l.map(UQCARD).join('')}` : ''; }).join('') + list.filter(q => !SECS.some(([sc]) => sc === q.section)).map(UQCARD).join('');
    const UFOLD = (u, small, body) => `<details class="unitfold"><summary><div class="unithead">${u === 99 ? '' : `<span>Unit ${u}</span>`}<h3>${esc(unitName(u))}</h3><small>${small}</small></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${body}</div></details>`;
    const uqByTopic = () => {   // unit → topic (SRK's Notes titles) → Section A, B, C
      const tn = notes.filter(n => n.unit && n.order).sort((a, b) => a.order - b.order), forT = n => uqs.filter(q => +q.topic === +n.order);
      const inTopic = q => q.topic && tn.some(n => +n.order === +q.topic), loose = uqs.filter(q => !inTopic(q));
      const units = [...new Set([...tn.filter(n => forT(n).length).map(n => +n.unit), ...loose.map(q => unitNo(q.unit))])].sort((a, b) => a - b);
      return units.map(u => {
        const ts = tn.filter(n => +n.unit === u && forT(n).length), lo = loose.filter(q => unitNo(q.unit) === u), cnt = ts.reduce((a, n) => a + forT(n).length, 0) + lo.length;
        const body = ts.map(n => TOPIC(`${forT(n).length} questions`, n.title.replace(/:\s*$/, ''), secBlocks(forT(n)))).join('') + (lo.length ? (ts.length ? TOPIC(`${lo.length} questions`, 'Other questions in this unit', secBlocks(lo)) : secBlocks(lo)) : '');
        return UFOLD(u, `${ts.length ? `${ts.length} topic${ts.length === 1 ? '' : 's'} · ` : ''}${cnt} questions`, body);
      }).join('');
    };
    const NOTEFOLD = n => `<details class="lesson notefold srknote"><summary><div><div class="unit">${esc(noteMeta(n))}</div><h2>${esc(n.title)}</h2></div><span class="fold-btn" aria-hidden="true"></span></summary><div class="foldbody">${noteBody(n)}</div></details>`;
    const panel = () => {
      if (tab === 'notes') return notes.length
        ? (notes.some(n => n.unit) ? byUnit(notes, n => +n.unit || 99, NOTEFOLD, 'topic') : notes.map(NOTEFOLD).join(''))
        : `<div class="glass pad empty"><h3>No SRK's notes for this module yet</h3><p class="meta">Meanwhile, read the concepts${sims.length ? ', try the simulator' : ''} or the JRF Practice questions.</p>
           </div>`;
      if (tab === 'concepts') {
        const units = m.units.length ? `<div class="glass pad units"><h3>Syllabus units</h3><div class="unitlist">${m.units.map(u => `<div class="unitbtn">${esc(u)}</div>`).join('')}</div></div>` : '';
        if (!ch) return `<div class="glass pad empty"><h3>Interactive concept lessons for this module are coming</h3><p class="meta">Until then, use the syllabus units below${notes.length ? ', and read SRK’s notes' : ''}.</p></div>${units}`;
        return `<div class="lesson-layout">
          <nav class="toc">${ch.lessons.map((l, i) => `<a href="#" data-jump="u${i}"><small>${esc(l.unit)}</small>${esc(l.title)}</a>`).join('')}</nav>
          <div>${ch.lessons.map((l, i) => `<article class="lesson" id="u${i}"><div class="unit">${esc(l.unit)}</div><h2>${esc(l.title)}</h2>${l.blocks.map(block).join('')}</article>`).join('')}${units}</div></div>`;
      }
      if (tab === 'sim') return byUnit(sims, simUnit, s => TOPIC('Simulator', s.title, `<div class="simpage"><div><p class="meta">${esc(s.blurb)}</p>${simBox(s.type, s.preset)}</div>
          <aside><div class="glass pad"><h3>Things to try</h3><ol>${s.tries.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div></aside></div>`), 'simulator');
      if (tab === 'solve') return `<p class="meta solve-intro">Change any number and the working updates. Use these to check your own answers, then try the JRF Practice questions.</p>${solveByTopic() || byUnit(solvers, id => unitNo(SV(id).unit), id => TOPIC('Problem solver', SV(id).title || id, solverBox(id)), 'solver')}`;
      if (tab === 'practice') return `<div class="score"><span id="score">Score: 0 / 0</span><button class="linkbtn" data-restart>Start over</button></div>
        ${practiceByTopic() || byUnit(ch.problems.map((p, i) => ({ p, i })), x => unitNo(x.p.unit), ({ p, i }) => PROB(p, i, `Q${i + 1} · ${p.unit}`), 'question')}`;
      return uqs.length ? `<p class="meta solve-intro">University of Calicut and affiliated college examination questions (gold badge, with the exam) and model questions in the same pattern (violet badge), grouped by unit and topic. Each topic lists Section A (3 marks), Section B (6 marks) and Section C (10 marks).</p>${uqByTopic()}` : UQEMPTY;
    };

    const render = () => {
      history.replaceState(null, '', `#l-${k}/${tab}`);
      view.innerHTML = `<div class="wrap">
        <div class="crumbs"><a href="#library">Library</a> › <a href="#c-${esc(c.code)}">${esc(c.title)}</a></div>
        <div class="lesson-head"><div class="code">${esc(c.code)} · ${esc(c.title)} · Module ${idx + 1}</div><h1 class="page-title">${esc(ch ? ch.title : m.module)}</h1><p>${esc(ch ? ch.summary : `${m.units.length} syllabus units. Notes, concept help and an AI tutor for this module.`)}</p></div>
        <div class="tabs" role="tablist" style="--n:${tabs.length}">${tabs.map(([id, label]) => `<button role="tab" data-tab="${id}" aria-selected="${tab === id}">${label}</button>`).join('')}</div>
        <div class="panel">${panel()}</div>
        <div class="done-row"><button class="btn dark" data-done>${isDone(k) ? '✓ Module marked as studied' : 'Mark this module as studied'}</button></div>
      </div>`;
      view.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; score = { right: 0, tried: 0 }; render(); }));
      view.querySelector('[data-done]').addEventListener('click', () => { toggle(k); render(); });
      view.querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: 'smooth' }); }));
      mountSims(view);
      mountSolvers(view);
      const restart = view.querySelector('[data-restart]');
      if (restart) restart.addEventListener('click', () => { score = { right: 0, tried: 0 }; render(); });
      view.querySelectorAll('.problem').forEach(card => {
        const p = ch.problems[+card.dataset.p];
        card.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
          const j = +btn.dataset.o, ok = j === p.answer;
          card.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.o === p.answer) b.classList.add('right'); });
          if (!ok) btn.classList.add('wrong');
          card.querySelector('.sol').innerHTML = `<div class="solution"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct!' : 'Not quite. Here is the working:'}</b>${p.solution.map(s => `<p>${rich(s)}</p>`).join('')}</div>`;
          score.tried++; if (ok) score.right++;
          document.getElementById('score').textContent = `Score: ${score.right} / ${score.tried} answered of ${ch.problems.length}`;
        }));
      });
    };
    render();
  }

  async function search(q) {
    view.innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">Search</div><h1 class="page-title">Results for “${esc(q)}”</h1>${searchForm(q)}</div><div id="res"><p class="loading">Searching…</p></div></div>`;
    wireSearch();
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const items = [];
    courses.forEach(c => c.modules.forEach((m, i) => items.push({ kind: 'Module', title: m.module, sub: `${c.code} · ${c.title} · Module ${i + 1}`, text: `${c.title} ${m.units.join(' ')}`, href: `#l-${key(c.code, i)}`, rank: 2 })));
    Object.entries(SOLVER_SETS).forEach(([k, ids]) => ids.forEach(id => { const sv = window.SOLVERS && window.SOLVERS[id]; if (sv) items.push({ kind: 'Problem solver', title: sv.title, sub: courseTitle(k), text: sv.intro, href: `#l-${k}/solve`, rank: 1 }); }));
    SIMS.forEach(s => items.push({ kind: 'Simulator', title: s.title, sub: courseTitle(s.k), text: s.blurb, href: `#sim-${s.id}`, rank: 1 }));
    const [chs, { notes }] = await Promise.all([Promise.all(CHAPTERS.map(k => getChapter(k).catch(() => null))), loadNotes()]);
    chs.forEach((ch, ci) => ch && ch.lessons.forEach(l => items.push({ kind: 'Concept', title: l.title, sub: `${courseTitle(CHAPTERS[ci])} · ${ch.title}`, text: l.blocks.map(b => b.text || '').join(' '), href: `#l-${CHAPTERS[ci]}/concepts`, rank: 1 })));
    notes.forEach(n => items.push({ kind: "SRK's note", title: n.title, sub: noteMeta(n), text: n.body, href: `#n-${encodeURIComponent(n.file)}`, rank: 0 }));
    const hits = items.map(it => {
      const t = it.title.toLowerCase(), all = `${t} ${it.sub} ${it.text}`.toLowerCase();
      if (!words.every(w => all.includes(w))) return null;
      return { ...it, score: words.filter(w => t.includes(w)).length * 10 - it.rank };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40);
    const el = document.getElementById('res'); if (!el) return;
    el.innerHTML = hits.length ? `<div class="glass notelist">${hits.map(h => `<a class="note" href="${h.href}"><span class="badge2">${esc(h.kind)}</span><div><b>${esc(h.title)}</b><small>${esc(h.sub)}</small></div></a>`).join('')}</div>`
      : `<div class="glass pad empty"><h3>Nothing found</h3><p class="meta">Try a shorter word.</p></div>`;
  }

  function notFound() { view.innerHTML = `<div class="wrap"><p class="loading">Page not found. <a href="#">Back to the home page</a></p></div>`; }

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const [head, sub] = h.split('/');
    document.querySelectorAll('.mainnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + head));
    if (head.startsWith('c-')) course(head.slice(2));
    else if (head.startsWith('l-')) moduleView(head.slice(2), sub);
    else if (head.startsWith('sim-')) simPage(head.slice(4));
    else if (h.startsWith('n-')) notePage(h.slice(2));
    else if (h.startsWith('search=')) search(h.slice(7));
    else if (head === 'library' || head === 'all') library();
    else if (head === 'lab') lab();
    else if (head === 'notes') notesPage();
    else if (head === 'notes-help') notesHelp();
    else if (head === 'ask') askPage();
    else if (head === 'uq') uqPage();
    else home();
    window.scrollTo(0, 0);
  }

  semSel.innerHTML = SEMS.map(s => `<option value="${s}">${s}</option>`).join('');
  semSel.value = mySem;
  semSel.addEventListener('change', () => { mySem = semSel.value; store.set('bscphys-semester', mySem); route(); });

  /* smooth open/close for collapsible notes */
  document.addEventListener('click', e => {
    const s = e.target.closest('details > summary'); if (!s) return;
    const d = s.parentElement, body = d.querySelector(':scope > .foldbody') || s.nextElementSibling;
    if (!body) return;
    e.preventDefault();
    const closing = d.classList.contains('is-open') || (d.open && !d._anim);
    d.classList.toggle('is-open', !closing);
    if (!d.animate) { d.open = !closing; if (!closing) { mountSims(d); mountSolvers(d); } return; }
    if (d._anim) d._anim.cancel();
    if (d._fade) d._fade.cancel();
    const start = d.offsetHeight, edge = d.offsetHeight - d.clientHeight;
    d.style.overflow = 'hidden'; d.style.height = start + 'px';
    if (!closing) { d.open = true; mountSims(d); mountSolvers(d); }
    const end = closing ? s.offsetHeight + edge : s.offsetHeight + body.offsetHeight + edge;
    const ms = Math.min(750, 320 + Math.abs(end - start) * 0.12);
    d._anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: ms, easing: closing ? 'cubic-bezier(.4,0,.2,1)' : 'cubic-bezier(.16,1,.3,1)' });
    d._fade = body.animate(closing
      ? { opacity: [1, 0], transform: ['translateY(0)', 'translateY(-10px)'] }
      : { opacity: [0, 1], transform: ['translateY(-14px) scale(.99)', 'translateY(0) scale(1)'], filter: ['blur(3px)', 'blur(0)'] },
      { duration: closing ? ms * 0.6 : ms * 1.1, easing: 'ease-out', fill: closing ? 'forwards' : 'none' });
    d._anim.onfinish = () => {
      if (closing) d.open = false;
      d.style.height = d.style.overflow = ''; d._anim = null;
      if (closing && d._fade) { d._fade.cancel(); d._fade = null; }
    };
  });

  refreshIfOld();
  fetch('data/syllabus.json').then(r => r.json()).then(d => { courses = d; route(); window.addEventListener('hashchange', route); })
    .catch(() => { view.innerHTML = '<p class="loading">Could not load the syllabus data.</p>'; });
}

// pictures side by side in a note are small: a click opens the picture itself
document.addEventListener('click', e => { const i = e.target; if (i.tagName === 'IMG' && i.parentNode.matches('.notebody p') && i.parentNode.querySelectorAll(':scope > img').length > 1) window.open(i.src, '_blank', 'noopener'); });
