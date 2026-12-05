# supers-claude-setup

This repository is a Claude setup kit: rules, memory templates, a project lifecycle, skills, Claude Code add-ons, routines and sync tools.

## For a new user
Follow @FIRST-RUN.md. Start it only when `kit.config.json` does not exist or the user asks for setup or an update.

## For anyone who changes this repository
- The repository is public. Before each commit, run `node scripts/privacy-scan.js` and `node scripts/check-kit.js`. Both must PASS.
- Never commit `kit.config.json`, `my-rules.md`, `dist/`, `privacy-words.txt`, or notes in `second-brain/notes/` other than the two examples.
- Personal links and paths go in double-brace placeholders (for example `{{MEMORY_DOC_URL}}`) that `scripts/personalize.js` fills. Add each new placeholder to `kit.config.example.json`.
- A new or changed part: add it to `setup/catalog.json`, run `node scripts/build-docs.js`, and keep the README counts right (check-kit tests them).
- A new or changed skill: use the skill-creator-plus skill. A borrowed part keeps its LICENSE and gets a line in THIRD-PARTY-NOTICES.md.
- Diagrams: source HTML in `docs/diagrams/src/`, PNG in `docs/diagrams/`. Keep each diagram to 9 parts or fewer.
