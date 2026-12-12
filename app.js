{
  // Chapters with full lessons. Add a file to data/ named <CODE>-<moduleIndex>.json and list it here.
  const CHAPTERS = ['PHY4CJ203-0', 'PHY4CJ203-1', 'PHY4CJ203-2', 'PHY4CJ203-3', 'PHY4CJ204-0', 'PHY4CJ204-1', 'PHY4CJ204-2', 'PHY4CJ204-3', 'PHY4CJ205-0', 'PHY4CJ205-1', 'PHY4CJ205-2', 'PHY4CJ205-3'];
  const SEMS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const view = document.getElementById('view');
  const semSel = document.getElementById('sem');
  let courses = [];
  const chapterCache = {};

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
  const bySem = s => courses.filter(c => c.semester === s);
  const bar = f => `<div class="bar"><i style="width:${Math.round(f * 100)}%"></i></div>`;

  const ring = f => `<div class="ring" style="--p:${Math.round(f * 100)}"><b>${Math.round(f * 100)}%</b></div>`;

  function courseCard(c) {
    const n = courseDone(c), lessons = c.modules.filter((_, i) => CHAPTERS.includes(key(c.code, i))).length;
    return `<a class="card" href="#c-${esc(c.code)}">${ring(n / c.modules.length)}
      <div><div class="code">${esc(c.code)}</div><h3>${esc(c.title)}</h3>
      <div class="meta">${n} of ${c.modules.length} modules studied</div>${bar(n / c.modules.length)}
      ${lessons ? `<span class="tag">${lessons} interactive lesson${lessons > 1 ? 's' : ''}</span>` : ''}</div></a>`;
  }

  const PICS = {
    osc: `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#0b1124"/><line x1="0" y1="100" x2="320" y2="100" stroke="#1e2a44"/><path d="M0 100 C 12 20,24 20,36 100 S60 172,72 100 S96 40,108 100 S132 150,144 100 S168 64,180 100 S204 132,216 100 S240 80,252 100 S276 116,288 100 S312 94,320 100" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M0 22 Q160 80 320 95" fill="none" stroke="#a78bfa" stroke-dasharray="5 5"/><path d="M0 178 Q160 120 320 105" fill="none" stroke="#a78bfa" stroke-dasharray="5 5"/></svg>`,
    field: `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#0b1124"/>${[-60,-35,-15,0,15,35,60].map(d => `<path d="M100 100 C 140 ${100 + d * 1.6}, 180 ${100 + d * 1.6}, 220 100" fill="none" stroke="#a78bfa" stroke-opacity=".8"/>`).join('')}${[0,1,2,3,4,5,6,7].map(i => `<line x1="100" y1="100" x2="${100 - 70 * Math.cos(i * 0.45 + 1.2)}" y2="${100 - 70 * Math.sin(i * 0.45 + 1.2) * (i % 2 ? 1 : -1)}" stroke="#a78bfa" stroke-opacity=".35"/>`).join('')}<circle cx="100" cy="100" r="16" fill="#38bdf8"/><text x="100" y="106" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">+</text><circle cx="220" cy="100" r="16" fill="#a78bfa"/><text x="220" y="106" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">−</text></svg>`,
    atom: `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#0b1124"/>${[30, 55, 80].map((r, i) => `<circle cx="110" cy="100" r="${r}" fill="none" stroke="#9aa4c7" stroke-opacity="${0.6 - i * 0.15}"/>`).join('')}<circle cx="110" cy="100" r="9" fill="#38bdf8"/><circle cx="190" cy="100" r="6" fill="#a78bfa"/><path d="M196 96 q10 -18 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#38bdf8" stroke-width="2.5"/><text x="232" y="128" fill="#9aa4c7" font-size="14" font-family="serif" font-style="italic">E = hν</text></svg>`,
  };

  function home() {
    const total = courses.reduce((a, c) => a + c.modules.length, 0);
    const semCs = bySem(mySem), nextC = semCs.find(c => c.modules.some((_, i) => CHAPTERS.includes(key(c.code, i)))) || semCs[0];
    const years = [['Year 1', ['I', 'II']], ['Year 2', ['III', 'IV']], ['Year 3', ['V', 'VI']], ['Year 4', ['VII', 'VIII']]];
    view.innerHTML = `
      <section class="hero"><div class="wrap">
        <div>
          <span class="badge">Calicut University · BSc Physics Honours</span>
          <h1>Understand physics, <span class="grad">don't just memorise it.</span></h1>
          <p>Visual lessons, live simulations and practice problems for every core course in your syllabus.</p>
          <div class="btn-row"><a class="btn" href="#c-${esc(nextC.code)}">Continue Semester ${esc(mySem)}</a><a class="btn ghost" href="#l-PHY4CJ204-1">Explore simulations</a></div>
        </div>
        <div class="atom" aria-hidden="true"><svg viewBox="0 0 400 400"><defs><radialGradient id="cg"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient></defs>
          <circle class="core" cx="200" cy="200" r="80" fill="url(#cg)"/><circle cx="200" cy="200" r="22" fill="#e8ecff"/>
          <g class="orb o1"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#38bdf8" stroke-opacity=".55" transform="rotate(25 200 200)"/><circle cx="352" cy="270" r="9" fill="#38bdf8"/></g>
          <g class="orb o2"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#a78bfa" stroke-opacity=".55" transform="rotate(-35 200 200)"/><circle cx="66" cy="300" r="7" fill="#a78bfa"/></g>
          <g class="orb o3"><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke="#e8ecff" stroke-opacity=".3" transform="rotate(90 200 200)"/><circle cx="200" cy="30" r="6" fill="#e8ecff"/></g>
        </svg></div>
      </div></section>
      <div class="stats"><div class="wrap">
        <div class="glass"><b>${courses.length}</b><span>core courses</span></div>
        <div class="glass"><b>${total}</b><span>modules across 8 semesters</span></div>
        <div class="glass"><b>${CHAPTERS.length}</b><span>interactive lessons so far</span></div>
        <div class="glass"><b>${Object.keys(done).length}</b><span>modules you've studied</span></div>
      </div></div>

      <section class="band"><div class="wrap">
        <div class="sec-head"><div><div class="kicker">Featured</div><h2>What's new this week</h2><p class="sub">Semester IV is now complete: all three courses, every module</p></div></div>
        <div class="stories">
          <a class="story glass" href="#l-PHY4CJ204-1"><div class="pic">${PICS.osc}</div><div class="tagline">Mechanics II · Now available</div>
            <h3>Why a shock absorber is tuned to critical damping</h3><p>Six short lessons on oscillators, from springs and pendulums to resonance in LCR circuits, with a simulator you can drive yourself and 12 practice problems.</p></a>
          <a class="story glass" href="#l-PHY4CJ203-1"><div class="pic">${PICS.field}</div><div class="tagline">Electrodynamics I · Now available</div>
            <h3>Electric fields you can see</h3><p>Vector analysis, electrostatics, magnetostatics and bridges, with a live field-line map and a Wheatstone bridge you can balance.</p></a>
          <a class="story glass" href="#l-PHY4CJ205-3"><div class="pic">${PICS.atom}</div><div class="tagline">Modern Physics · Now available</div>
            <h3>From photons to the Bohr atom</h3><p>Relativity, photons, matter waves and the Bohr atom, with time-dilation, photoelectric and hydrogen-spectrum simulators.</p></a>
        </div>
      </div></section>

      <section class="band"><div class="wrap">
        <div class="sec-head"><div><h2>Semester ${esc(mySem)}: your courses</h2><p class="sub">Change your semester from the menu at the top.</p></div></div>
        <div class="grid">${semCs.map(courseCard).join('')}</div>
      </div></section>

      <section class="band" id="all"><div class="wrap">
        <div class="sec-head"><div><h2>Course catalogue</h2><p class="sub">Major core courses of the BSc Physics Honours programme, University of Calicut (CUFYUGP 2024)</p></div></div>
        <div class="years">${years.map(([y, sems]) => `<div class="year glass"><h3>${y}</h3>${sems.map(s => `<h4>Semester ${s}</h4>${bySem(s).map(c => `<a href="#c-${esc(c.code)}"><small>${esc(c.code)}</small>${esc(c.title)}</a>`).join('')}`).join('')}</div>`).join('')}</div>
      </div></section>

      <section class="band" id="how"><div class="wrap">
        <div class="sec-head"><div><h2>How it works</h2><p class="sub">Every module follows the same four steps.</p></div></div>
        <div class="grid">
          ${[['Learn', 'Short lessons, one per syllabus unit, with the key equations and what they mean.'],
             ['Try', 'Live simulations: change a parameter and watch the system respond.'],
             ['Practise', 'Exam-style problems with a full worked solution after each answer.'],
             ['Track', 'Tick off modules as you go and see your progress for each course and semester.']]
            .map(([h, t], i) => `<div class="card"><div class="step-n">${i + 1}</div><h3>${h}</h3><p class="meta">${t}</p></div>`).join('')}
        </div>
      </div></section>`;
    if (location.hash === '#all' || location.hash === '#how') document.getElementById(location.hash.slice(1)).scrollIntoView();
  }

  function course(code) {
    const c = courses.find(x => x.code === code);
    if (!c) return notFound();
    const render = () => {
      view.innerHTML = `<div class="wrap">
        <div class="crumbs"><a href="#">All courses</a> › Semester ${esc(c.semester)}</div>
        <div class="course-head"><div><div class="code">${esc(c.code)}</div><h1 class="page-title">${esc(c.title)}</h1>
          <div>${courseDone(c)} of ${c.modules.length} modules studied</div></div>${ring(courseDone(c) / c.modules.length)}</div>
        ${c.modules.map((m, i) => {
          const k = key(c.code, i), has = CHAPTERS.includes(k);
          return `<div class="module">
            <button class="check" data-k="${k}" aria-pressed="${isDone(k)}" aria-label="Mark module ${i + 1} studied">${isDone(k) ? '✓' : ''}</button>
            <div><h3>Module ${i + 1}: ${esc(m.module)}</h3>
              ${m.units.length ? `<ul>${m.units.map(u => `<li>${esc(u)}</li>`).join('')}</ul>` : ''}
              ${has ? `<a class="btn" href="#l-${k}">Open lesson, simulator and practice</a>` : '<div class="soon">Lesson coming soon</div>'}
            </div></div>`;
        }).join('')}</div>`;
      view.querySelectorAll('.check').forEach(b => b.addEventListener('click', () => { toggle(b.dataset.k); render(); }));
    };
    render();
  }

  function block(b) {
    if (b.kind === 'text') return `<p>${esc(b.text)}</p>`;
    if (b.kind === 'formula') return `<div class="formula">${esc(b.text)}${b.note ? `<small>${esc(b.note)}</small>` : ''}</div>`;
    if (b.kind === 'tip') return `<div class="tip">${esc(b.text)}</div>`;
    if (b.kind === 'sim') return `<div class="sim" data-type="${esc(b.type || 'spring')}" data-preset='${esc(JSON.stringify(b.preset || {}))}'></div>`;
    return '';
  }

  async function lesson(k) {
    if (!CHAPTERS.includes(k)) return notFound();
    view.innerHTML = '<p class="loading">Loading lesson…</p>';
    const ch = chapterCache[k] || (chapterCache[k] = await fetch(`data/${k}.json`).then(r => r.json()));
    const c = courses.find(x => x.code === ch.courseCode);
    let tab = 'learn', score = { right: 0, tried: 0 };
    const render = () => {
      view.innerHTML = `<div class="wrap">
        <div class="crumbs"><a href="#">All courses</a> › <a href="#c-${esc(c.code)}">${esc(c.title)}</a></div>
        <div class="lesson-head"><div class="code" style="color:var(--lime)">${esc(c.code)} · ${esc(c.title)}</div><h1 class="page-title">${esc(ch.title)}</h1><p>${esc(ch.summary)}</p></div>
        <div class="tabs" role="tablist">
          <button role="tab" data-tab="learn" aria-selected="${tab === 'learn'}">Learn</button>
          <button role="tab" data-tab="practice" aria-selected="${tab === 'practice'}">Practice (${ch.problems.length})</button>
        </div>
        ${tab === 'learn' ? `<div class="lesson-layout">
            <nav class="toc">${ch.lessons.map((l, i) => `<a href="#l-${k}" data-jump="u${i}"><small>${esc(l.unit)}</small>${esc(l.title)}</a>`).join('')}</nav>
            <div>${ch.lessons.map((l, i) => `<article class="lesson" id="u${i}"><div class="unit">${esc(l.unit)}</div><h2>${esc(l.title)}</h2>${l.blocks.map(block).join('')}</article>`).join('')}</div>
          </div>`
        : `<div class="score"><span id="score">Score: 0 / 0</span><button class="linkbtn" data-restart>Start over</button></div>
           ${ch.problems.map((p, i) => `<div class="problem" data-p="${i}"><div class="unit">Q${i + 1} · ${esc(p.unit)}</div><p>${esc(p.question)}</p>
             ${p.options.map((o, j) => `<button class="opt" data-o="${j}">${esc(o)}</button>`).join('')}<div class="sol"></div></div>`).join('')}`}
        <div class="done-row"><button class="btn dark" data-done>${isDone(k) ? '✓ Module marked as studied' : 'Mark this module as studied'}</button></div>
      </div>`;
      view.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; score = { right: 0, tried: 0 }; render(); }));
      view.querySelector('[data-done]').addEventListener('click', () => { toggle(k); render(); });
      view.querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: 'smooth' }); }));
      view.querySelectorAll('.sim').forEach(el => ({ spring: mountOscillator, orbit: mountOrbit, wave: mountWave, frame: mountFrame, field: mountField, bridge: mountBridge, dilation: mountDilation, photo: mountPhoto, bohr: mountBohr }[el.dataset.type] || mountOscillator)(el, JSON.parse(el.dataset.preset)));
      const restart = view.querySelector('[data-restart]');
      if (restart) restart.addEventListener('click', () => { score = { right: 0, tried: 0 }; render(); });
      view.querySelectorAll('.problem').forEach(card => {
        const p = ch.problems[+card.dataset.p];
        card.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
          const j = +btn.dataset.o, ok = j === p.answer;
          card.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.o === p.answer) b.classList.add('right'); });
          if (!ok) btn.classList.add('wrong');
          card.querySelector('.sol').innerHTML = `<div class="solution"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct!' : 'Not quite. Here is the working:'}</b>${p.solution.map(s => `<p>${esc(s)}</p>`).join('')}</div>`;
          score.tried++; if (ok) score.right++;
          document.getElementById('score').textContent = `Score: ${score.right} / ${score.tried} answered of ${ch.problems.length}`;
        }));
      });
    };
    render();
  }

  function notFound() { view.innerHTML = `<div class="wrap"><p class="loading">Page not found. <a href="#">Back to all courses</a></p></div>`; }

  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith('c-')) course(h.slice(2));
    else if (h.startsWith('l-')) lesson(h.slice(2));
    else home();
    if (location.hash !== '#all' && location.hash !== '#how') window.scrollTo(0, 0);
  }

  semSel.innerHTML = SEMS.map(s => `<option value="${s}">${s}</option>`).join('');
  semSel.value = mySem;
  semSel.addEventListener('change', () => { mySem = semSel.value; store.set('bscphys-semester', mySem); if (!location.hash) home(); else location.hash = ''; });

  fetch('data/syllabus.json').then(r => r.json()).then(d => { courses = d; route(); window.addEventListener('hashchange', route); })
    .catch(() => { view.innerHTML = '<p class="loading">Could not load the syllabus data.</p>'; });
}
