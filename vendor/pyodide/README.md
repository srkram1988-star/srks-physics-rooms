# Pyodide 314.0.8 (Python 3.14 in the browser)

Runs the student's Python code on the student's own device. Unchanged files from the official
release, https://github.com/pyodide/pyodide/releases/tag/314.0.8 (Mozilla Public License 2.0),
with NumPy 2.4.6, Matplotlib 3.10.8 and the packages Matplotlib needs, each under its own licence.
`pyodide-lock.json` is shortened to these packages; fonttools and pytz are left out, because
drawing PNG pictures does not need them.

To update: copy the same files from a newer release and shorten its lock file in the same way.
