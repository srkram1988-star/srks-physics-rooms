# SRK's Physics Room: BSc Physics study site

A study repository and concept clarifier for the major core courses of the University of
Calicut BSc Physics Honours syllabus (CUFYUGP 2024):

- **Study materials:** every course and module, with concept lessons and practice problems
- **Simulation lab:** interactive simulators that isolate one idea each
- **Teacher's notes:** Markdown or PDF notes per module, added in the `notes/` folder
- **Ask a doubt:** an AI tutor (Claude) that answers questions on the topic being studied

Plain HTML, CSS and JavaScript. No build step.

## For teachers: add a note
See [notes/README.md](notes/README.md), or the "How to add a note" page on the site.
Name the file `<COURSE CODE>-module-<N>.md` (for example `PHY4CJ204-module-2.md`) and it
appears on that module's page.

## Switch on the AI tutor
Deploy the Worker in [tutor/](tutor/README.md), then put its address in `config.js`.

## Run locally
Any static server works, for example `python3 -m http.server` in this folder, then open http://localhost:8000.

## Add a concept chapter
1. Write `data/<COURSECODE>-<moduleIndex>.json` (module index starts at 0), same shape as `data/PHY4CJ204-1.json`.
2. Add its name to `CHAPTERS` at the top of `app.js`.
3. To list a simulator in the lab, add it to `SIMS` in `app.js`.

## Files
- `index.html`, `style.css`, `app.js`: pages and routing (`#library`, `#lab`, `#notes`, `#ask`, `#c-CODE`, `#l-CODE-INDEX/tab`, `#sim-ID`)
- `config.js`: tutor address and repository name
- `sim.js`, `sims2.js`, `sims3.js`: simulators
- `data/`: syllabus and chapter lessons
- `notes/`: teacher's notes
- `data/notes.json`: list of the files in `notes/`. New files show up without it (through the GitHub API); add them here so they also show when that API is slow or unavailable.
- `tutor/`: the AI tutor proxy (Cloudflare Worker)
