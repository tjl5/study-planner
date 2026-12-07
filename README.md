# Finals Planner

A small checklist site for the December 2026 finals (University of Bahrain). Plain HTML, CSS and JavaScript. No build step, no server, no accounts.

- **Run locally:** double-click `index.html`.
- **Hosted:** GitHub Pages from the `main` branch root, at `https://tjl5.github.io/study-planner/`.

## Files

| File | What it is | Changes when |
|---|---|---|
| `plan.js` | Courses, exam times, chapters and tasks | Every plan update |
| `app.js` | All app behaviour | Only for new features |
| `styles.css` | Look and feel | Only for design changes |
| `index.html` | Page shell | Rarely |

## How progress is kept safe

Ticks, pins, moved dates, difficulty changes, your own tasks and your drag ordering are stored in the browser's `localStorage` under the key `studyPlanner.v1`. They are stored **by id only**, never by position or text. So:

- Editing `plan.js` never erases progress, as long as existing ids stay the same.
- Progress is per browser and per device. Use **⋯ → Export progress** to save a `.json` file and **Import progress** to load it on another device. Export before clearing browser data.
- The local `file://` copy and the GitHub Pages copy have separate progress. Use export and import to move between them.

## How to update the plan (for Claude or anyone editing)

All plan updates are small edits to `plan.js`:

1. **Never change or reuse an `id`.** Reword `text` freely and keep the id.
2. **Add a task:** add an object with a new unique id, e.g. `{ id: "347-08-p4", type: "practice", date: "2026-12-29", text: "..." }`. Id pattern: `<course>-<chapter>-<l|p|r><n>`.
3. **Remove a task:** delete it. Its old tick is ignored.
4. **Harder or easier topic:** change the chapter's `difficulty` and add or remove `practice` / `review` tasks. Move dates to give it more time earlier.
5. **Excluded chapter:** delete the chapter object, or its tasks.
6. **Uncertain tasks:** add `guess: true`, which shows a dashed "guess" tag.
7. Bump `version`, set `updated`, and add a one-line entry to `changelog`. The latest three show in the ⋯ menu.
8. Check the file still parses, for example `node -e "global.window={};require('./plan.js');console.log('ok')"`.

Valid values: `type` is `learn`, `practice` or `review`. `difficulty` is `easy`, `medium` or `hard`. `date` is `YYYY-MM-DD` in Bahrain time. Exam times are ISO strings with `+03:00`.

If the user changed a difficulty or a date in the app, their choice overrides `plan.js` on their device. Their exported file (`state.difficulty`, `state.dates`) shows what they changed.

## Features

- **Today:** today's tasks plus overdue ones and anything pinned with ☆. Drag ⠿ to reorder, → pushes a task to tomorrow, ← pulls a late task to today. "Coming up" shows the next 3 days.
- **Courses:** one card per course, ordered by exam date. Each chapter has Learn, Practice and Review checklists, a difficulty tag (tap to change) and an editable planned day. Drag ⠿ to reorder courses and chapters. Add your own tasks at the bottom of any open chapter.
- **Header:** live countdowns to each exam in Bahrain time, with a progress ring per course.
- **⋯ menu:** hide finished tasks, export, import, reset ordering, reset progress, and the plan changelog.
