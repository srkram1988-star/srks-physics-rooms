// Runs Python (Pyodide) away from the page, so that a long or endless program never freezes the site.
import { loadPyodide } from '../vendor/pyodide/pyodide.mjs';
const say = (id, type, x = {}) => postMessage({ id, type, ...x });
let ready = null, plots = false;
const start = () => ready ||= (async () => {
  const [py, src] = await Promise.all([loadPyodide({ indexURL: new URL('../vendor/pyodide/', import.meta.url).href }), fetch(new URL('runner.py' + new URL(import.meta.url).search, import.meta.url)).then(r => { if (!r.ok) throw new Error('runner.py ' + r.status); return r.text(); })]);
  py.FS.mkdirTree('/lib/srk'); py.FS.writeFile('/lib/srk/runner.py', src);
  py.runPython("import sys; sys.path.append('/lib/srk'); import runner");
  return py;
})();
// NumPy and Matplotlib are fetched only when a program imports them
const packages = async (py, code, id) => {
  if (!/\b(numpy|matplotlib|mpl_toolkits)\b/.test(code)) return;
  const mpl = /\b(matplotlib|mpl_toolkits)\b/.test(code);
  if (mpl ? plots : py.loadedPackages.numpy) return;
  say(id, 'status', { text: mpl ? 'Getting Matplotlib (first time only)…' : 'Getting NumPy (first time only)…' });
  await py.loadPackage(mpl ? ['numpy', 'matplotlib'] : ['numpy'], { messageCallback() {}, errorCallback() {} });
  for (const p of mpl ? ['numpy', 'matplotlib'] : ['numpy']) if (!py.loadedPackages[p]) throw new Error('Could not get ' + p);
  py.runPython(mpl ? 'import numpy, matplotlib.pyplot' : 'import numpy');
  if (mpl) plots = true;
};
const toJs = p => { const o = p.toJs({ dict_converter: Object.fromEntries }); p.destroy(); return o; };
onmessage = async ({ data: d }) => {
  try {
    say(d.id, 'status', { text: ready ? 'Running…' : 'Starting Python (first time only)…' });
    const py = await start();
    await packages(py, d.code, d.id);
    say(d.id, 'status', { text: 'Running…' }); say(d.id, 'begin');
    const R = py.pyimport('runner'), inputs = py.toPy(d.inputs || []);
    if (d.type === 'check') { const r = toJs(R.check(d.code, d.test, inputs, d.seed)); say(d.id, 'checked', r); return; }
    const emit = (kind, text) => say(d.id, 'out', { kind, text });
    const p = R.execute(d.code, inputs, d.seed, emit, d.fresh !== false, !!d.trace);
    p.pop('ns').destroy(); say(d.id, 'done', { r: toJs(p) });
  } catch (e) { say(d.id, 'crash', { text: String(e && e.message || e).slice(-600), loaded: !!ready }); ready = null; plots = false; }
};
