{
  // Chapters with full lessons. Add a file to data/ named <CODE>-<moduleIndex>.json and list it here.
  const CHAPTERS = ['PHY4CJ204-1'];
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
      <div class="meta">${n} of ${c.modules.length} modules studied</div>
      ${lessons ? `<span class="tag">${lessons} interactive lesson${lessons > 1 ? 's' : ''}</span>` : ''}</div></a>`;
  }

  function home() {
    const total = courses.reduce((a, c) => a + c.modules.length, 0);
    const studied = Object.keys(done).length;
    const topics = courses.flatMap(c => c.modules.map(m => m.module)).filter(t => !/^open/i.test(t));
    const semCs = bySem(mySem), nextC = semCs.find(c => c.modules.some((_, i) => CHAPTERS.includes(key(c.code, i)))) || semCs[0];
    const tick = topics.map(t => `<span>${esc(t)}</span>`).join('');
    view.innerHTML = `
      <section class="hero"><div class="wrap"><div class="bento">
        <div class="tile t-title">
          <div><h1>Physics that <em>moves</em>.</h1>
          <p>Your whole BSc core syllabus as bite-sized lessons, live simulations and quick-fire practice. Tick it off one module at a time.</p></div>
          <div class="cta"><a class="btn" href="#l-PHY4CJ204-1">Start Harmonic Motion</a><a class="btn ghost" href="#all">Browse all courses</a></div>
        </div>
        <div class="tile t-sim"><div class="label">Live simulation</div><div id="hero-sim"></div>
          <div class="cap">A damped mass on a spring. <a href="#l-PHY4CJ204-1">Play with it yourself</a></div></div>
        <div class="tile t-stat"><b>${courses.length}</b><span>core courses</span></div>
        <div class="tile t-stat lime"><b>${total}</b><span>modules to master</span></div>
        <div class="tile t-stat pink"><b>${studied}</b><span>studied so far</span></div>
        <a class="tile t-next" href="#c-${esc(nextC.code)}"><small>Up next in Semester ${esc(mySem)}</small><strong>${esc(nextC.title)} →</strong></a>
      </div></div></section>
      <div class="ticker" aria-hidden="true"><div>${tick}${tick}</div></div>
      <section class="band"><div class="wrap">
        <h2>Semester ${esc(mySem)}: your courses</h2>
        <p class="sub">Change your semester at the top of the page.</p>
        <div class="grid">${bySem(mySem).map(courseCard).join('')}</div>
      </div></section>
      <section class="band" id="all"><div class="wrap">
        <h2>All core courses</h2>
        <p class="sub">University of Calicut BSc Physics Honours (CUFYUGP 2024)</p>
        ${SEMS.map(s => {
          const cs = bySem(s), t = cs.reduce((a, c) => a + c.modules.length, 0), d = cs.reduce((a, c) => a + courseDone(c), 0);
          return `<details class="sem"${s === mySem ? ' open' : ''}><summary>Semester ${s} <span class="meta">${d} / ${t} modules ▾</span></summary>
            ${bar(t ? d / t : 0)}<div class="grid">${cs.map(courseCard).join('')}</div></details>`;
        }).join('')}
      </div></section>`;
    mountOscillator(document.getElementById('hero-sim'), { m: 1, k: 12, b: 0.25 }, { hero: true });
    if (location.hash === '#all') document.getElementById('all').scrollIntoView();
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
    if (b.kind === 'sim') return `<div class="sim" data-preset='${esc(JSON.stringify(b.preset))}'></div>`;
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
      view.querySelectorAll('.sim').forEach(el => mountOscillator(el, JSON.parse(el.dataset.preset)));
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
    if (location.hash !== '#all') window.scrollTo(0, 0);
  }

  semSel.innerHTML = SEMS.map(s => `<option value="${s}">${s}</option>`).join('');
  semSel.value = mySem;
  semSel.addEventListener('change', () => { mySem = semSel.value; store.set('bscphys-semester', mySem); if (!location.hash) home(); else location.hash = ''; });

  fetch('data/syllabus.json').then(r => r.json()).then(d => { courses = d; route(); window.addEventListener('hashchange', route); })
    .catch(() => { view.innerHTML = '<p class="loading">Could not load the syllabus data.</p>'; });
}
