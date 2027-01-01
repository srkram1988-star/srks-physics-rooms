// Python panels: the student writes a program, runs it and sees its output or its error message below it.
// pycell: one program inside a note ("```python" in the Markdown). pylab: the practice panel of a topic (tasks in pylabs.js).
// The programs run in python/worker.js (Pyodide, Python 3.14) on the student's own device; nothing is sent to a server.
{
  const X = window.EXTRA_SIMS = window.EXTRA_SIMS || {}, SRC = document.currentScript.src;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };

  /* ---------- one Python for the whole page, one program at a time ---------- */
  const Py = {
    worker: null, queue: [], now: null, n: 0, lastOwner: null, warm: false,
    open() {
      const w = new Worker(new URL('python/worker.js' + new URL(SRC).search, SRC), { type: 'module' });
      w.onmessage = ({ data: m }) => { const j = this.now; if (!j || m.id !== j.id) return; if (m.type === 'begin') this.warm = true; j.on(m); if (['done', 'checked', 'crash'].includes(m.type)) { if (m.type === 'crash') this.kill(); this.now = null; this.next(); } };
      w.onerror = e => { e.preventDefault && e.preventDefault(); const j = this.now; this.kill(); this.now = null; if (j) j.on({ type: 'crash', text: e.message || '' }); this.next(); };
      return w;
    },
    kill() { if (this.worker) this.worker.terminate(); this.worker = null; this.lastOwner = null; this.warm = false; },
    next() {
      if (this.now || !this.queue.length) return;
      const j = this.now = this.queue.shift();
      try { this.worker ||= this.open(); this.worker.postMessage({ id: j.id, ...j.msg, fresh: !(j.msg.fresh === false && this.lastOwner === j.owner) }); this.lastOwner = j.owner; }
      catch (e) { this.now = null; j.on({ type: 'crash', text: String(e.message || e) }); this.next(); }
    },
    add(owner, msg, on) { const j = { id: ++this.n, owner, msg, on }; this.queue.push(j); if (this.now) on({ type: 'status', text: 'Waiting for the other program to finish…' }); this.next(); return j; },
    stop(j) { if (this.now === j) { this.kill(); this.now = null; this.next(); } else this.queue = this.queue.filter(q => q !== j); },
  };

  /* ---------- colours ---------- */
  const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
  const BI = new Set('print input int float str complex bool list tuple set dict len range type sum max min sorted abs round eval open enumerate zip map filter reversed isinstance pow divmod any all id help dir chr ord bytes repr format next iter'.split(' '));
  const TOK = /(#[^\n]*)|((?:\b[rbfuRBFU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?j?\b|\.\d+)|([A-Za-z_]\w*)/g;
  const paint = s => { let o = '', at = 0, prev = ''; for (const m of s.matchAll(TOK)) { o += esc(s.slice(at, m.index)); at = m.index + m[0].length; const w = m[0], c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : KW.has(w) ? 'k' : prev === 'def' || prev === 'class' ? 'f' : BI.has(w) && s[m.index - 1] !== '.' ? 'b' : ''; if (m[4]) prev = w; o += c ? `<i class="t-${c}">${esc(w)}</i>` : esc(w); } return o + esc(s.slice(at)) + '\n'; };

  /* ---------- editor ---------- */
  const editor = (label, onRun) => {
    const box = mk('div', 'py-ed'), nums = mk('div', 'py-nums'), area = mk('div', 'py-area'), hl = mk('pre', 'py-hl'), mark = mk('div', 'py-mark'), ta = mk('textarea');
    nums.setAttribute('aria-hidden', 'true'); hl.setAttribute('aria-hidden', 'true'); mark.hidden = true;
    Object.entries({ spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': label, 'data-gramm': 'false' }).forEach(([k, v]) => ta.setAttribute(k, v));
    area.append(mark, hl, ta); box.append(nums, area);
    const keys = mk('div', 'py-keys'); box.keys = keys;
    const draw = () => { const v = ta.value, n = v.split('\n').length; hl.innerHTML = paint(v); nums.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); ta.rows = n; hl.scrollLeft = ta.scrollLeft; };
    const put = (text, back = 0) => { ta.focus(); if (!document.execCommand || !document.execCommand('insertText', false, text)) ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); if (back) ta.selectionStart = ta.selectionEnd = ta.selectionEnd - back; changed(); };
    const changed = () => { mark.hidden = true; draw(); api.onEdit && api.onEdit(); };
    const shift = out => {
      const v = ta.value, a = v.lastIndexOf('\n', ta.selectionStart - 1) + 1; let b = ta.selectionEnd; if (b > a && v[b - 1] === '\n') b--; const e = v.indexOf('\n', b) < 0 ? v.length : v.indexOf('\n', b);
      const old = v.slice(a, e), now = old.split('\n').map(l => out ? l.replace(/^ {1,4}/, '') : l ? '    ' + l : l).join('\n'), s0 = ta.selectionStart, one = ta.selectionStart === ta.selectionEnd;
      ta.setSelectionRange(a, e); put(now); if (one) ta.selectionStart = ta.selectionEnd = Math.max(a, s0 + now.length - old.length); else ta.setSelectionRange(a, a + now.length);
    };
    ta.addEventListener('input', e => {
      if (/^insert/.test(e.inputType || '') && /[“”‘’]/.test(ta.value)) { const p = ta.selectionStart; ta.value = ta.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); ta.selectionStart = ta.selectionEnd = p; }
      changed();
    });
    ta.addEventListener('scroll', () => { hl.scrollLeft = ta.scrollLeft; });
    let esc0 = false;   // Esc and then Tab leaves the editor, for people who use only the keyboard
    ta.addEventListener('keydown', e => {
      if (e.isComposing) return;
      const one = ta.selectionStart === ta.selectionEnd, before = ta.value.slice(ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, ta.selectionStart);
      if (e.key === 'Escape') { esc0 = true; return; }
      if (e.key === 'Enter' && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun(); }
      else if (e.key === 'Tab' && !esc0) { e.preventDefault(); if (e.shiftKey) shift(true); else if (one) put(' '.repeat(4 - before.length % 4)); else shift(false); }
      else if (e.key === 'Enter') { e.preventDefault(); const ind = /^ */.exec(before)[0], bare = before.replace(/#.*$/, '').trimEnd(); put('\n' + (/^\s*(return|break|continue|pass)\b/.test(bare) ? ind.slice(4) : ind + (bare.endsWith(':') ? '    ' : ''))); }
      else if (e.key === 'Backspace' && one && before && /^ +$/.test(before)) { e.preventDefault(); const k = (before.length - 1) % 4 + 1; ta.selectionStart -= k; if (!document.execCommand || !document.execCommand('delete')) ta.setRangeText('', ta.selectionStart, ta.selectionEnd, 'end'); changed(); }
      esc0 = false;
    });
    [['⇥', 'Move right', () => shift(false)], ['⇤', 'Move left', () => shift(true)], ...[['( )', '()', 1], ['[ ]', '[]', 1], ['{ }', '{}', 1], ['" "', '""', 1], [':', ':'], ['=', '='], ['*', '*'], ['_', '_'], ['#', '#'], ['%', '%']].map(([t, s, k]) => [t, 'Insert ' + s, () => put(s, k)])].forEach(([t, l, f]) => { const b = mk('button', '', t); b.type = 'button'; b.setAttribute('aria-label', l); b.addEventListener('pointerdown', e => e.preventDefault()); b.addEventListener('click', f); keys.append(b); });
    const api = { box, keys, ta, get value() { return ta.value; }, set value(v) { ta.value = v; mark.hidden = true; draw(); }, line(n, kind) { mark.hidden = !n; if (n) { mark.style.setProperty('--l', n - 1); mark.className = 'py-mark ' + kind; } } };
    return api;
  };

  /* ---------- a program with its output ---------- */
  const program = (host, { label = 'Python program', saved = '', base = '', onEdit, onRan, extra } = {}) => {
    const bar = mk('div', 'py-bar'), out = mk('div', 'py-out'), foot = mk('div', 'py-foot'), stat = mk('span', 'py-stat');
    const btn = (t, f, c = 'btn ghost') => { const b = mk('button', c, t); b.type = 'button'; b.addEventListener('click', f); return b; };
    let job = null, first = '', con, inputs = [], seed = 1, limit = 0;
    const ed = editor(label, () => go());
    const run = btn('▶ Run', () => job ? halt() : go(), 'btn py-run'), step = btn('Step by step', () => go(true)), back = btn('Start again', () => { halt(true); ed.value = first; onEdit && onEdit(first); showSaved(); });
    stat.setAttribute('role', 'status'); out.setAttribute('aria-live', 'polite');
    bar.append(run, step, ...(extra || []), back, stat);
    host.append(ed.box, ed.keys, bar, out, foot);
    ed.onEdit = () => onEdit && onEdit(ed.value);
    const busy = on => { run.textContent = on ? '■ Stop' : '▶ Run'; run.classList.toggle('stop', on); step.disabled = on; host.querySelectorAll('[data-check]').forEach(b => { b.disabled = on; }); if (!on) stat.textContent = ''; };
    const clear = title => { out.replaceChildren(mk('div', 'py-cap', title)); foot.replaceChildren(); con = null; };
    const text = (kind, t) => { if (!con || !con.isConnected || con !== out.lastElementChild) { con = mk('pre', 'py-con'); out.append(con); } const l = con.lastElementChild; if (l && l.dataset.kind === kind) l.append(t); else { const s = mk('span', 'o-' + kind); s.dataset.kind = kind; s.append(t); con.append(s); } };
    const picture = src => { const i = mk('img', 'py-img'); i.alt = 'Graph drawn by the program'; i.src = src; out.append(i); };
    const showSaved = () => {
      clear('Output'); if (!saved) { out.append(mk('p', 'py-empty', 'Press Run to see the output here.')); return; }
      let buf = []; const flush = () => { if (buf.join('').trim()) text('out', buf.join('\n')); buf = []; };
      saved.split('\n').forEach(l => { const m = /^\[\[fig:([\w.-]+)\]\]$/.exec(l.trim()); if (m) { flush(); picture(base + 'img/' + m[1]); out.lastElementChild.loading = 'lazy'; } else buf.push(l); }); flush();
    };
    const error = e => {
      const b = mk('div', 'py-err'); b.setAttribute('role', 'alert');
      b.append(mk('b', '', e.type + (e.line ? ` in line ${e.line}` : '')), mk('pre', '', e.text)); if (e.hint) { const p = mk('p'); p.append(mk('b', '', 'What to do: '), e.hint); b.append(p); }
      out.append(b); if (e.line) ed.line(e.line, 'bad');
    };
    const crash = t => { const b = mk('div', 'py-err'); b.setAttribute('role', 'alert'); b.append(mk('b', '', 'Python could not run here'), mk('p', '', 'Check the internet connection and press Run again. The first run fetches Python (about 13 MB, and 11 MB more for graphs). An old browser may not be able to run it; use a recent Chrome, Edge, Firefox or Safari.')); if (t) b.append(mk('pre', '', t)); out.append(b); };
    const askFor = prompt => {
      const f = mk('form', 'py-ask'), i = mk('input'), b = mk('button', 'btn', 'Enter'); i.type = 'text'; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'off'); i.setAttribute('spellcheck', 'false'); i.setAttribute('aria-label', prompt || 'Input for the program'); i.placeholder = 'Type here, then press Enter';
      f.append(i, b); f.addEventListener('submit', e => { e.preventDefault(); inputs.push(i.value); send(api.wantTrace, false); }); out.append(f); stat.textContent = 'The program waits for your input.'; i.focus({ preventScroll: true });
    };
    const files = list => {
      if (!list.length) return; const d = mk('details', 'py-files'); d.append(mk('summary', '', `Files in the folder of this page (${list.length})`));
      list.forEach(f => { d.append(mk('b', '', `${f.name} · ${f.size} byte${f.size === 1 ? '' : 's'}${f.binary ? ' · binary, shown as hexadecimal numbers' : ''}`), mk('pre', '', f.text || '(empty)')); }); foot.append(d);
    };
    const stepper = (steps, full, note, err) => {
      const w = mk('div', 'py-step'), r = mk('input'), t = mk('b'), tb = mk('div', 'py-vars'); r.type = 'range'; r.min = 0; r.max = steps.length - 1; r.value = 0; r.setAttribute('aria-label', 'Step of the program');
      const con2 = mk('pre', 'py-con'), show = () => {
        const s = steps[+r.value], p = steps[+r.value - 1], old = new Map(p ? p.vars : []); ed.line(s.line, 'on');
        t.textContent = s.line ? `Step ${+r.value + 1} of ${steps.length}: line ${s.line} is next${s.fn ? `, inside ${s.fn}()` : ''}` : s.fn ? `Step ${+r.value + 1} of ${steps.length}: ${s.fn}() ends` : `Step ${+r.value + 1} of ${steps.length}: the program ends`;
        tb.replaceChildren(...(s.vars.length ? s.vars.map(([k, v]) => { const d = mk('div', old.get(k) !== v ? 'new' : ''); d.append(mk('span', '', k), mk('code', '', v)); return d; }) : [mk('p', 'py-empty', 'No variables yet.')]));
        con2.textContent = full.slice(0, s.out) || ' '; prev.disabled = +r.value === 0; next.disabled = +r.value === steps.length - 1;
      };
      const mv = k => { r.value = +r.value + k; show(); }, prev = btn('◀ Back', () => mv(-1)), next = btn('Next ▶', () => mv(1), 'btn');
      r.addEventListener('input', show); const row = mk('div', 'py-steprow'); row.append(prev, next, r); w.append(row, t, tb, mk('div', 'py-cap', 'Output so far'), con2); if (note) w.append(mk('p', 'py-empty', note)); out.append(w); show();
      if (err) { const l = steps.length - 1; r.value = l; show(); error(err); }
    };
    const send = (trace, fresh) => {
      if (job) return; ed.line(0); busy(true); let begun = false, imgs = 0; limit = 0; const tr = trace;
      job = Py.add(host, { type: 'run', code: ed.value, inputs: [...inputs], seed, fresh, trace: tr }, m => {
        if (m.type === 'status') { stat.textContent = m.text; return; }
        if (!begun) { begun = true; clear(tr ? 'Step by step' : 'Output'); }
        if (m.type === 'out') { if (tr && m.kind !== 'img') return; m.kind === 'img' ? (picture('data:image/png;base64,' + m.text), imgs++) : text(m.kind, m.text); limit++; return; }
        if (m.type === 'begin') return;
        job = null; busy(false);
        if (m.type === 'crash') { crash(m.text); return; }
        const r = m.r;
        if (r.asks) { if (tr) text('out', r.out); askFor(r.need); api.wantTrace = tr; return; }
        if (tr && r.steps.length) stepper(r.steps, r.out, r.note, r.error);
        else { if (r.error) error(r.error); if (r.note) out.append(mk('p', 'py-empty', r.note)); if (!r.error && !limit && !r.note) out.append(mk('p', 'py-empty', 'The program ran without an error. It printed nothing: use print() to see a result.')); }
        files(r.files); if (!r.error && onRan) onRan(ed.value);
      });
    };
    const go = trace => { if (job) return; inputs = []; seed = Math.floor(Math.random() * 1e9); clear(trace ? 'Step by step' : 'Output'); api.wantTrace = !!trace; out.append(mk('p', 'py-empty', Py.warm ? 'Running…' : 'Python is starting. The first run takes a few seconds.')); send(!!trace, true); };
    const halt = quiet => { if (!job) return; Py.stop(job); job = null; busy(false); if (!quiet) out.append(mk('p', 'py-empty', 'You stopped the program.')); };
    const check = (test, given, done) => {
      if (job) return; ed.line(0); busy(true); clear('Check');
      job = Py.add(host, { type: 'check', code: ed.value, test, inputs: given || [], seed: 7 }, m => {
        if (m.type === 'status') { stat.textContent = m.text; return; } if (m.type === 'begin') return; job = null; busy(false);
        if (m.type === 'crash') { crash(m.text); return; } const b = mk('div', 'py-verdict ' + (m.ok ? 'ok' : 'no')); b.setAttribute('role', 'status'); b.textContent = m.ok ? '✓ Correct. Well done!' : '✗ ' + m.msg; out.append(b); if (m.error) error(m.error); done(m.ok);
      });
    };
    const api = { ed, check, btn, load(code, now) { halt(true); first = code; ed.value = now ?? code; showSaved(); }, wantTrace: false };
    return api;
  };

  X.pycell = (el, p) => { el.replaceChildren(); el.classList.add('py'); const a = program(el, { label: 'Python program, you can change it', saved: p.out || '', base: p.base || '' }); a.load(p.code || ''); };

  X.pylab = (el, p) => {
    const L = (window.PY_LABS || {})[p.t]; el.replaceChildren(); el.classList.add('py', 'pylab'); if (!L) { el.textContent = 'This panel is not available.'; return; }
    const key = i => `py:${p.t}:${i}`, okKey = `pyok:${p.t}`, ok = new Set((store.get(okKey) || '').split(',').filter(Boolean));
    const items = [{ t: 'Free writing', q: 'Write any program here and press Run. Your program stays in this browser when you come back.', c: L.free }, ...L.tasks];
    const head = mk('div', 'py-head'), sel = mk('select'), lab = mk('label', '', 'Choose a task '), box = mk('div', 'py-task'), help = mk('div', 'py-help'), done = mk('span', 'py-done'); let i = 0, hints = 0;
    head.append(mk('h3', '', 'Write your own code')); lab.append(sel); head.append(lab, done);
    el.append(head, box);
    const body = mk('div'); el.append(body);
    const chk = mk('button', 'btn py-check', 'Check my answer'), hin = mk('button', 'btn ghost', 'Hint'), sol = mk('button', 'btn ghost', 'Show a solution'); [chk, hin, sol].forEach(b => { b.type = 'button'; }); chk.dataset.check = 1;
    const a = program(body, { label: 'Write your Python program here', extra: [chk, hin, sol], onRan: code => items[i].m && quiet(i, code), onEdit: v => store.set(key(i), v === items[i].c ? null : v) });
    el.append(help);
    const names = () => { const v = sel.value; sel.replaceChildren(...items.map((x, k) => { const o = mk('option', '', k ? `${ok.has(String(k)) ? '✓ ' : ''}Practice ${k}: ${x.t}` : x.t); o.value = k; return o; })); sel.value = v || i; done.textContent = `${ok.size} of ${L.tasks.length} solved`; };
    const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    const open = k => { i = k; const x = items[k]; hints = 0; box.innerHTML = `<p>${rich(x.q)}</p>${x.o ? `<div class="py-cap">The output should look like this</div><pre class="py-con">${esc(x.o)}</pre>` : ''}`; help.replaceChildren(); [chk, sol].forEach(b => { b.hidden = !k || !!x.m; }); hin.hidden = !k; a.load(x.c, store.get(key(k))); };
    sel.addEventListener('change', () => open(+sel.value));
    const solved = k => { ok.add(String(k)); store.set(okKey, [...ok].join(',')); names(); };
    // "find the mistake" tasks (m: 1) have only the hint. A run without an error is tested silently, and a word appears only when everything is corrected.
    const quiet = (k, code) => Py.add(el, { type: 'check', code, test: items[k].k, inputs: items[k].in || [], seed: 7 }, m => { if (m.type !== 'checked' || !m.ok) return; solved(k); if (i === k && a.ed.value === code) { const n = mk('div', 'py-verdict ok', '✓ You have corrected everything. Well done!'); n.setAttribute('role', 'status'); help.replaceChildren(n); } });
    chk.addEventListener('click', () => { const k = i; a.check(items[k].k, items[k].in, good => { if (good) solved(k); }); });
    hin.addEventListener('click', () => { const n = mk('p', 'py-hint'); n.innerHTML = '<b>Hint:</b> ' + rich(items[i].h); help.replaceChildren(n); });
    sol.addEventListener('click', () => { const d = mk('div', 'py-sol'), pr = mk('pre', 'py-con'); pr.innerHTML = paint(items[i].s).trimEnd(); d.append(mk('b', '', 'One possible solution. Read it, then write it again on your own.'), pr); help.replaceChildren(d); });
    names(); sel.value = p.i || 0; open(+p.i || 0);
  };
  window.PyCell = { Py, paint };
}
