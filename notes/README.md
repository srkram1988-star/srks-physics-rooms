# Teacher's notes

Every file in this folder appears on the website automatically.

## Name the file after the module

    <COURSE CODE>-module-<N>.md            for example  PHY4CJ204-module-2.md
    <COURSE CODE>-module-<N>-<words>.md    for a second note on the same module
    <COURSE CODE>-module-<N>-<words>.pdf   for a PDF (scanned notes, slides)

N is the module number as printed in the syllabus (1, 2, 3, 4).
Any other name (for example `exam-tips.md`) shows under "General notes".

## Write the note

Start the file with a title and a date, then write normally:

    ---
    title: Effective potential, how to sketch it in the exam
    date: 2026-12-12
    ---

    Your note here. **Bold**, *italic*, lists with "- ", headings with "## ".
    Put an equation on its own line between $$ lines:

    $$
    ω = √(k/m)
    $$

    > A line starting with ">" shows as a highlighted tip.

Pictures: upload them into `notes/img/` and write `![caption](img/file-name.png)`.
