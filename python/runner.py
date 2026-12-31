"""Runs a student's program inside Pyodide. Used by python/worker.js (site) and by the tests."""
import ast, base64, builtins, io, linecache, os, random, shutil, sys, time, traceback

NAME, HOME, KEEP = 'your_code.py', '/home/student', '/home/.keep'
MAX_CHARS, MAX_STEPS = 60_000, 400
os.makedirs(HOME, exist_ok=True)
os.chdir(HOME)
os.environ['MPLBACKEND'] = 'Agg'
if HOME not in sys.path: sys.path.insert(0, HOME)


class NeedInput(BaseException): pass
class TooMuch(BaseException): pass
class StepsDone(BaseException): pass


class Out(io.TextIOBase):
    """Collects what the program prints and sends it on in small packets."""
    def __init__(self, emit, kind, total): self.emit, self.kind, self.total, self.buf, self.last = emit, kind, total, [], time.monotonic()
    def writable(self): return True
    def write(self, s):
        if not isinstance(s, str): raise TypeError(f'write() argument must be str, not {type(s).__name__}')
        self.total[0] += len(s)
        if self.total[0] > MAX_CHARS and not self.total[1]:
            self.total[1] = True; self.buf.append(s[:2000]); self.flush(); raise TooMuch()
        self.buf.append(s)
        if time.monotonic() - self.last > .08: self.flush()
        return len(s)
    def flush(self):
        if self.buf: self.emit(self.kind, ''.join(self.buf)); self.buf = []
        self.last = time.monotonic()


HINTS = [
    ("SyntaxError", "expected ':'", "A line that starts with if, elif, else, for, while, def or with must end with a colon ( : )."),
    ("SyntaxError", "was never closed", "You opened a bracket but did not close it. Count the brackets on this line."),
    ("SyntaxError", "unmatched", "There is a closing bracket without an opening one."),
    ("SyntaxError", "does not match opening", "The closing bracket is of another kind than the opening one."),
    ("SyntaxError", "unterminated string", "A string is not closed. Put the same quotation mark at its start and at its end."),
    ("SyntaxError", "unterminated triple", "A string that starts with three quotation marks must also end with three."),
    ("SyntaxError", "unterminated f-string", "The f-string is not closed. Put the same quotation mark at its start and at its end."),
    ("SyntaxError", "Maybe you meant '=='", "Use == to compare two values. A single = gives a value to a variable."),
    ("SyntaxError", "cannot assign to", "The left side of = must be a variable name. Write x = 5, not 5 = x."),
    ("SyntaxError", "Missing parentheses in call to 'print'", "In Python 3 print is a function: write print(...) with brackets."),
    ("SyntaxError", "forgot a comma", "Something is missing between two items. Often it is a comma or an operator."),
    ("SyntaxError", "invalid decimal literal", "A name cannot start with a digit, and 2x must be written as 2*x."),
    ("SyntaxError", "leading zeros", "Write whole numbers without zeros in front: 7, not 007."),
    ("SyntaxError", "invalid character", "This character is not part of Python. It may have come in by copying. Type the line again."),
    ("SyntaxError", "'return' outside function", "return works only inside a function. Check the indentation."),
    ("SyntaxError", "outside loop", "break and continue work only inside a for or while loop."),
    ("SyntaxError", "not properly in loop", "break and continue work only inside a for or while loop."),
    ("SyntaxError", "", "Python cannot read this line. Look at the place marked with ^ and at the end of the line before it."),
    ("IndentationError", "expected an indented block", "The lines that belong to if, for, while, def or with must be moved to the right by 4 spaces."),
    ("IndentationError", "unexpected indent", "This line starts too far to the right. Move it back in line with the others."),
    ("IndentationError", "unindent does not match", "The spaces at the start of this line do not agree with any line above it."),
    ("TabError", "", "Tabs and spaces are mixed. Use 4 spaces for every step to the right."),
    ("NameError", "forget to import", "This is the name of a module. Write the import line at the beginning of the program."),
    ("NameError", "", "Python does not know this name. Check the spelling and capital letters, and give the variable a value before you use it. Text needs quotation marks."),
    ("UnboundLocalError", "", "Inside the function this variable is used before it has a value. Give it as a parameter or set it first."),
    ("ZeroDivisionError", "", "The program divides by zero. Test the divisor with if before you divide."),
    ("IndexError", "", "There is no element with this index. The first index is 0 and the last is len(...) − 1."),
    ("KeyError", "", "The dictionary has no such key. Check the spelling, or use .get(key), which gives None instead of an error."),
    ("TypeError", "can only concatenate str", "Text and a number cannot be joined with +. Use an f-string, or change the number with str()."),
    ("TypeError", "unsupported operand", "This operator does not work with these two types. input() gives text: change it with int() or float() first."),
    ("TypeError", "not supported between", "These two types cannot be compared. input() gives text: change it with int() or float() first."),
    ("TypeError", "does not support item assignment", "Strings and tuples cannot be changed. Make a new one, or use a list."),
    ("TypeError", "not subscriptable", "Square brackets work only with strings, lists, tuples, dictionaries and arrays."),
    ("TypeError", "string indices", "This is a string, not a dictionary. Between its square brackets only a whole number or a slice can stand."),
    ("TypeError", "indices must be integers", "The index must be a whole number. A result of / is a float: use // instead."),
    ("TypeError", "must be str, not bytes", "Bytes cannot go into a text file. Open the file with 'wb' for pickle."),
    ("TypeError", "bytes-like object", "Here bytes are needed, not text. Open the file with 'wb' to write or 'rb' to read."),
    ("UnicodeDecodeError", "", "This is a binary file. Open it with 'rb'."),
    ("TypeError", "is not callable", "There are round brackets after something that is not a function. Perhaps a * is missing, or a variable has the name of a function such as sum or print."),
    ("TypeError", "positional argument", "The number of values in the brackets does not agree with the definition of the function."),
    ("TypeError", "unhashable", "Lists, sets and dictionaries cannot be members of a set or keys of a dictionary. Use a tuple."),
    ("ValueError", "invalid literal for int", "int() can change only text that is a whole number. For 2.5 use float()."),
    ("ValueError", "could not convert string to float", "This text is not a number. Check what was typed in."),
    ("ValueError", "x not in list", "remove() did not find this value in the list. Test it first with in."),
    ("ValueError", "unpack", "The number of names on the left does not agree with the number of values on the right."),
    ("ValueError", "matmul", "For A @ B the number of columns of A must be equal to the number of rows of B."),
    ("ValueError", "not aligned", "For a matrix product the number of columns of the first must be equal to the number of rows of the second."),
    ("ValueError", "broadcast", "The two arrays have shapes that do not fit together. Print a.shape and b.shape."),
    ("ValueError", "cannot reshape", "The new shape must hold exactly the same number of elements."),
    ("ValueError", "must have same first dimension", "x and y must have the same number of points."),
    ("ValueError", "closed file", "The file is already closed. Work with it inside the with block."),
    ("LinAlgError", "Singular", "The determinant is zero, so this matrix has no inverse."),
    ("LinAlgError", "", "This needs a square matrix."),
    ("AttributeError", "", "This type has no such method or attribute. Check the spelling, and check the type with type()."),
    ("FileNotFoundError", "", "There is no file with this name. Write it first with mode 'w', and check the spelling."),
    ("UnsupportedOperation", "", "The mode does not allow this. Open with 'r' to read, 'w' or 'a' to write."),
    ("ModuleNotFoundError", "", "This panel has standard Python, NumPy and Matplotlib. For other libraries, such as pandas or SciPy, use Google Colab."),
    ("ImportError", "", "The module has no such name. Check the spelling and the capital letters."),
    ("RecursionError", "", "The function calls itself without end. It needs a case in which it returns a value without calling itself."),
    ("OverflowError", "", "The number is too large for a float."),
    ("EOFError", "", "The file or the input ended too early."),
]


def hint(name, text):
    for n, part, h in HINTS:
        if n == name and part in text: return h
    return ''


def describe(e, src):
    """The error as Python shows it, but only with the lines of the student's own program."""
    if isinstance(e, SyntaxError):
        lines, line, col = traceback.format_exception_only(type(e), e), e.lineno, e.offset
    else:
        tb = e.__traceback__
        frames = [f for f in traceback.extract_tb(tb) if f.filename == NAME]   # not the lines inside the libraries
        line, col = (frames[-1].lineno if frames else None), None
        if len(frames) > 12: frames = frames[:3] + frames[-3:]
        lines = ['Traceback (most recent call last):\n', *traceback.format_list(frames), *traceback.format_exception_only(type(e), e)] if frames else traceback.format_exception_only(type(e), e)
    name, text = type(e).__name__, ''.join(lines).rstrip()
    return {'type': name, 'text': text, 'line': line, 'col': col, 'hint': hint(name, str(e))}


def _files():
    out = []
    for n in sorted(os.listdir(HOME)):
        p = os.path.join(HOME, n)
        if n.startswith(('.', '__')) or not os.path.isfile(p): continue
        raw = open(p, 'rb').read(3000)
        try: text, binary = raw.decode('utf-8'), False
        except UnicodeDecodeError: text, binary = ' '.join(f'{b:02x}' for b in raw[:96]) + (' …' if len(raw) > 96 else ''), True
        if '\0' in text: text, binary = ' '.join(f'{b:02x}' for b in raw[:96]), True
        out.append({'name': n, 'size': os.path.getsize(p), 'text': text, 'binary': binary})
    return out[:20]


def _figures(emit):
    plt = sys.modules.get('matplotlib.pyplot')
    if not plt: return
    for k in plt.get_fignums():
        fig = plt.figure(k)
        if not (fig.axes or fig.texts): continue
        b = io.BytesIO(); fig.savefig(b, format='png', dpi=110, bbox_inches='tight', facecolor='white')
        emit('img', base64.b64encode(b.getvalue()).decode())
    plt.close('all')


def _prepare_numpy():
    """In the browser version NumPy does not notice a singular matrix and gives nan. Raise the error that every PC shows."""
    np = sys.modules.get('numpy')
    if not np or getattr(np.linalg, '_srk', False): return
    np.linalg._srk = True
    def guard(f):
        import functools
        @functools.wraps(f)
        def g(a, *r, **k):
            x = f(a, *r, **k)
            if not np.all(np.isfinite(x)) and np.all(np.isfinite(a)): raise np.linalg.LinAlgError('Singular matrix')
            return x
        return g
    np.linalg.inv, np.linalg.solve = guard(np.linalg.inv), guard(np.linalg.solve)


def _prepare_plots(emit, flush):
    if 'matplotlib' not in sys.modules: return
    import logging, matplotlib
    logging.getLogger('matplotlib').setLevel(logging.ERROR)
    import matplotlib.pyplot as plt
    plt.close('all'); matplotlib.rcdefaults(); matplotlib.use('Agg')
    def show(*a, **k): flush(); _figures(emit)
    plt.show = show


def _drawing(v):
    if isinstance(v, (list, tuple)) and v: return any(_drawing(x) for x in v)
    return type(v).__module__.startswith('matplotlib')


def _short(v):
    try: s = repr(v)
    except Exception: s = '…'
    return s if len(s) <= 120 else s[:117] + '…'


def execute(src, inputs=(), seed=1, emit=lambda *a: None, fresh=True, trace=False):
    """Runs src. emit(kind, text) gets 'out', 'err', 'in' and 'img'. fresh=False: the run is repeated with one more input."""
    if fresh:
        shutil.rmtree(KEEP, ignore_errors=True); shutil.copytree(HOME, KEEP)
    else:
        for n in os.listdir(HOME):
            p = os.path.join(HOME, n); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
        shutil.copytree(KEEP, HOME, dirs_exist_ok=True)
    os.chdir(HOME)
    total, seen, need, steps, printed, asked = [0, False], [0], [None], [], [], []
    def send(kind, text):
        if kind in ('out', 'in'): printed.append(text)
        emit(kind, text)
    so, se = Out(send, 'out', total), Out(send, 'err', total)
    flush = lambda: (so.flush(), se.flush())
    linecache.cache[NAME] = (len(src), None, [l + '\n' for l in src.split('\n')], NAME)
    for m in [m for m, v in sys.modules.items() if str(getattr(v, '__file__', '') or '').startswith(HOME)]: del sys.modules[m]
    random.seed(seed)
    np = sys.modules.get('numpy'); old_rng = None
    if np:
        np.random.seed(seed % 2**32); np.set_printoptions(edgeitems=3, infstr='inf', linewidth=75, nanstr='nan', precision=8, suppress=False, threshold=1000, formatter=None)
        old_rng, count = np.random.default_rng, [0]
        def default_rng(s=None):
            if s is None: count[0] += 1; s = [seed, count[0]]
            return old_rng(s)
        np.random.default_rng = default_rng

    def ask(prompt='', /):
        so.flush(); k = len(printed); so.write(str(prompt)); so.flush()
        if seen[0] < len(inputs):
            v = str(inputs[seen[0]]); seen[0] += 1
            send('in', v + '\n'); asked.extend(range(k, len(printed))); return v
        need[0] = str(prompt)
        def stop(frame, event, arg):   # leaves the program even if it has a bare 'except:' around input()
            if event == 'line': raise NeedInput()
            return stop
        f = sys._getframe(1)
        while f:
            if f.f_code.co_filename == NAME: f.f_trace = stop
            f = f.f_back
        sys.settrace(stop)
        raise NeedInput()

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != NAME: return None
        if event in ('line', 'return'):
            if frame.f_code.co_name.startswith('<') and frame.f_code.co_name != '<module>': return tracer
            so.flush()
            vs = [[k, _short(v)] for k, v in frame.f_locals.items() if not k.startswith('_') and type(v).__name__ not in ('module', 'function', 'type', 'builtin_function_or_method')]
            steps.append({'line': frame.f_lineno if event == 'line' else None, 'fn': '' if frame.f_code.co_name == '<module>' else frame.f_code.co_name, 'vars': vs[:14], 'out': len(''.join(printed))})
            if len(steps) >= MAX_STEPS: raise StepsDone()
        return tracer

    err, ns, t0 = None, {'__name__': '__main__', '__builtins__': builtins}, time.monotonic()
    old = sys.stdout, sys.stderr, builtins.input, sys.argv
    sys.stdout, sys.stderr, builtins.input, sys.argv = so, se, ask, [NAME]
    note = ''
    try:
        _prepare_numpy(); _prepare_plots(emit, flush)
        tree = ast.parse(src, NAME)
        last = ast.Expression(tree.body.pop().value) if tree.body and isinstance(tree.body[-1], ast.Expr) else None
        code, last = compile(tree, NAME, 'exec'), last and compile(last, NAME, 'eval')
        if trace: sys.settrace(tracer)
        exec(code, ns)
        if last:
            v = eval(last, ns)
            sys.settrace(None)
            if v is not None and not _drawing(v): print(repr(v))
        sys.settrace(None); flush(); _figures(emit)
    except NeedInput: pass
    except StepsDone: note = f'Only the first {MAX_STEPS} steps are shown.'
    except TooMuch: note = 'Stopped: the program printed too much. Perhaps a loop never ends.'
    except SystemExit: pass
    except BaseException as e:
        sys.settrace(None)
        if need[0] is None:
            err = describe(e, src)
            try: flush(); _figures(emit)
            except BaseException: pass
    finally:
        sys.settrace(None)
        try: flush()
        except BaseException: pass
        sys.stdout, sys.stderr, builtins.input, sys.argv = old
        if old_rng: np.random.default_rng = old_rng
    return {'error': err, 'need': need[0] if need[0] is not None else None, 'asks': need[0] is not None, 'note': note, 'ns': ns, 'out': ''.join(printed), 'said': ''.join(x for i, x in enumerate(printed) if i not in asked), 'steps': steps, 'files': _files(), 'ms': round((time.monotonic() - t0) * 1000), 'unused': len(inputs) - seen[0]}


class Wrong(Exception): pass


def check(src, test, inputs=(), seed=1):
    """Runs the student's program and then the test of the exercise. The test calls no(message) if something is wrong."""
    imgs = []
    emit = lambda k, t: imgs.append(t) if k == 'img' else None
    r = execute(src, inputs, seed, emit)
    if r['error']: return {'ok': False, 'error': r['error'], 'msg': 'The program stops with an error.'}
    if r['asks']: return {'ok': False, 'error': None, 'msg': 'The program asks for more input than the task needs.'}
    if r['note']: return {'ok': False, 'error': None, 'msg': r['note']}
    def no(msg): raise Wrong(msg)
    def run(*inp):
        q = execute(src, inp, seed)
        if q['error']: no(f"With the input {', '.join(map(str, inp))} the program stops with {q['error']['type']}.")
        if q['asks']: no('The program asks for more input than the task needs.')
        return q['said']   # without the questions and the typed answers
    def says(text, *words):
        t = text.lower()
        return all(str(w).lower() in t for w in words)
    def near(a, b, tol=1e-6):
        try: return abs(a - b) <= tol * max(1, abs(b))
        except Exception: return False
    def var(name):
        if name not in r['ns']: no(f'The program has no variable or function with the name {name}.')
        return r['ns'][name]
    import re
    env = {'out': r['said'], 'lines': [l.rstrip() for l in r['said'].strip().split('\n')], 'ns': r['ns'], 'code': '\n'.join(l.split('#')[0] for l in src.split('\n')), 'no': no, 'run': run, 'says': says, 'near': near, 'var': var, 'files': {f['name']: f['text'] for f in r['files']}, 'plots': len(imgs), 're': re}
    old = sys.stdout; sys.stdout = io.StringIO()
    try: exec(compile(test, '<test>', 'exec'), env)
    except Wrong as e: return {'ok': False, 'error': None, 'msg': str(e)}
    except Exception as e: return {'ok': False, 'error': None, 'msg': f'Not yet. ({type(e).__name__}: {e})'}
    finally: sys.stdout = old
    return {'ok': True, 'error': None, 'msg': ''}
