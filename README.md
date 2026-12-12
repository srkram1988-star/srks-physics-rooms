# SRK's Physics Rooms: BSc Physics study site

A static study website for the major core courses of the University of Calicut
BSc Physics Honours syllabus (CUFYUGP 2024): a syllabus tracker by semester,
short visual lessons, interactive simulations and practice problems with worked solutions.

Plain HTML, CSS and JavaScript. No build step.

## Run locally
Any static server works, for example `python3 -m http.server` in this folder, then open http://localhost:8000.
(Opening index.html directly from disk won't load the JSON data.)

## Add a chapter
1. Write `data/<COURSECODE>-<moduleIndex>.json` (module index starts at 0), same shape as `data/PHY4CJ204-1.json`.
2. Add its name to `CHAPTERS` at the top of `app.js`.

## Files
- `data/syllabus.json`: all 21 core courses, their modules and units
- `data/PHY4CJ204-1.json`: Mechanics II, Harmonic Motion (lessons and problems)
- `sim.js`: mass-on-a-spring simulator (damping and driving force)
- `app.js`: pages, routing (`#c-CODE`, `#l-CODE-INDEX`) and progress saved in the browser
