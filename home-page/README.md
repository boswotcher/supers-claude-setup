# My Claude Home (optional)

My Claude Home is one page that links every part of your setup and shows where each project stands. It is like the home screen of a phone: you open it first, and every app is one tap away.

The page has four parts:

| Part | What it shows | Example |
|---|---|---|
| Applications | One card for each page you use: projects tracker, Global Memory doc, second brain map, lifecycle page | "See what Claude remembers →" opens your Global Memory doc |
| Projects at a glance | Each project's lifecycle step, tasks done and next action | "My App · 02 Ask · 1 of 2 tasks · Next: interview" |
| Confidence check | Your setup scored on 8 points against public setups | Filled by the `confidence-check` skill |
| Running in the background, What to say to Claude | Your routines, skills, memory and mods; the words that start each skill | "Review this thread" starts `thread-review` |

## Files

| File | What |
|---|---|
| `index.html` | The page template. `personalize.js` fills your links and copies it to `dist/home-page/index.html`. A card whose link is not set is hidden. |
| `check-home-numbers.js` | A read-only check: each project's percent matches its "X of Y tasks", and the footer counts match the page. |

## Set it up

1. Fill the links you have in `kit.config.json`: `MEMORY_DOC_URL`, `LIFECYCLE_URL`, `BRAIN_MAP_URL`, `TRACKER_URL`. Each one is optional.
2. Run `node scripts/personalize.js`. The filled page is `dist/home-page/index.html`.
3. In a chat, give Claude that file and say: *"Replace the two sample project rows with my projects, then publish this page as a private artifact."* Claude asks for each project's step, tasks and next action.
4. Put the page's link in `kit.config.json` as `HOME_PAGE_URL`, and run `personalize.js` again. Now the `log-new-part` skill can update the page.
5. Check: run `node home-page/check-home-numbers.js dist/home-page/index.html`. It must say PASS.

## Keep it current

- Say *"Log this"* after you add a skill, routine, mod or page. The `log-new-part` skill adds the card, list line or "What to say" row, updates the footer date and republishes to the same link.
- Say *"Run a confidence check"* to fill the confidence panel.
- After each edit, run the number check again.

Your filled page holds your project names, so it stays in `dist/` (git ignores it) and in your private artifact. Do not commit it to a public repository.
