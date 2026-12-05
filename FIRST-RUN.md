# First run: rules for Claude

These are instructions for Claude. They tell Claude how to add this setup to a new user's Claude without damage to what they already have. A person can read them too, to see what Claude will do.

## When these rules apply

- In Claude Code: the user opened this repository and `kit.config.json` does not exist, or the user says "set me up", "install this", "first run" or "update the kit".
- In a normal chat, a Claude Project or Cowork: the user gives Claude this repository (a link or an uploaded zip) and asks to be set up.

If `kit.config.json` exists and the user did not ask for setup, do not start these steps. Offer them in one line instead.

## Hard rules (every step)

1. Look before you change. Run every check in read-only mode first and show the result.
2. Never overwrite, rename or delete a file the user made. On a name clash, keep theirs and ask.
3. Ask before each change to the user's setup: an install, a paste into settings, an upload, a scheduled task. One yes covers one step, not the whole run.
4. Keep personal details out of the repository. `kit.config.json`, `dist/` and the user's notes stay local; git ignores them. Never commit or push them.
5. Never change account settings, passwords or connections yourself. Give the user the exact text and the click path.
6. Tell the user what you could not check, and why.

## Steps

### Step 1. Show what the kit is (2 minutes)
Give a short tour, then ask if the user wants to go on:
1. One sentence: this kit is a full Claude working setup: rules, memory, a project lifecycle, 44 skills, Claude Code add-ons, routines, and tools to keep every Claude place in sync.
2. The 9 domains, as the table in `docs/domains.md` (domain and "it deals with" columns only), with the diagram `docs/diagrams/domains.png`.
3. Every automated part, as the tables in `docs/automations.md`. Say clearly: nothing sends, posts, pays, deletes, installs or schedules without the user's yes.
4. Point to `docs/catalog.md` for the full list of parts.

Done when the user says to go on.

### Step 2. Look at the user's current setup (read only)
1. Ask which Claude places they use (`docs/places.md`, places A to E). Example answer: "chats and Claude Code on Windows".
2. If this session can run commands on their computer: run `node scripts/setup-status.js` (the 12 setup steps, each done, partly done, missing, ask or optional) and `node scripts/scan-setup.js` (the detail for each part), and show the summaries. It lists their `CLAUDE.md`, rules, skills, synced account skills, plugins and hooks, and marks each kit part NEW, SAME, PRESENT or CLASH. If Node is missing, say so and give the link https://nodejs.org (version 18 or later).
3. Ask the user to paste their current claude.ai personal preferences text, or to say "none". Do not ask for anything else from their settings.
4. Ask for the names of the skills in their Claude account (Customize > Skills), or read them from the scan's "synced" list.

Done when you can fill the table in Step 3.

### Step 3. Propose a plan
Show one table with a row per part group and your proposal for each: Add, Skip (they have it), Clash (ask), or Not for this place.

| Part group | Domain | Places | Proposal | Why |
|---|---|---|---|---|
| Rules (`setup/rules.md`) | 1 | All | … | … |
| Global Memory doc | 2 | All | … | … |
| Second brain + sync | 2, 9 | Project + computer | … | … |
| Core skills (17) | 3 to 9 | All | … | … |
| Borrowed skills (4) | 5, 6 | All | … | … |
| ECC skills (23) | 4 to 7 | All | … | … |
| Coding skills, agents, commands | 8 | Claude Code on computer | … | … |
| Mods | 8 | Claude Code on computer | … | … |
| Routines | 6, 9 | Project | … | … |

Rules for the plan:
- Rules text: if the user has preferences already, propose a merge: their text first, then only the kit sections that do not repeat or contradict theirs. Show each conflict side by side and let the user pick. Example: their text says "be brief", the kit says "summary of three lines": ask which one wins. Save the agreed text as `my-rules.md` in the kit folder. Git ignores it, and `personalize.js` uses it in place of `setup/rules.md`.
- Skills: if the user has a skill with the same name, mark it Clash. Options: keep theirs (default), use the kit's, or keep both by renaming the kit's copy with a `-kit` ending.
- Drop parts for places the user does not use.

Done when the user says yes to the plan or changes it.

### Step 4. Personal values
Ask, one at a time, and write the answers into `kit.config.json` (copy of `kit.config.example.json`): name (only used in their own files), time zone, one line about them, goals, current projects, and how often to tag confidence (`TAG_SCOPE`). Each answer can be "skip". For `TAG_SCOPE`, offer two choices: `claims` (the default: tag only claims that could be wrong, not reports such as "the tests passed") or `all` (tag every claim and report). To change it later, edit the value and run `personalize.js` and the install step again. Run `node scripts/personalize.js`.

The link and folder values stay empty for now. Each one is optional, and a skill that needs an empty one skips that step and says so:

| Value | What it is | Filled when |
|---|---|---|
| `MEMORY_DOC_URL` | Link to their Global Memory doc | Step 5, after the doc is made |
| `LIFECYCLE_URL` | A page that explains the 8 steps; the link to `docs/lifecycle.md` in their copy of this repo is enough | Step 5 |
| `HOME_PAGE_URL`, `TRACKER_URL` | A home page that links every part, and a project tracker, if the user wants to make them later | Later, on request |
| `BRAIN_PROJECT`, `BRAIN_FOLDER`, `BRAIN_MAP_URL`, `PC_BRAIN_FOLDER`, `SYNC_FOLDER` | Where the second brain lives (see `docs/places.md`, "Second brain") | Step 5, only if they chose the second brain |
| `EXPORT_LIST`, `EXPORT_REPO` | Only for someone who keeps a public copy of their own setup: the private export list and the repository (see `docs/export.md`) | Later, on request |

In a normal chat, Claude Project or Cowork (no computer access): run `personalize.js` in Claude's own code sandbox from the uploaded ZIP, then give the user `dist/preferences.txt` as text and the chosen skill zips from `dist/skill-zips/` as downloads.

Done when `dist/` exists and `dist/MISSING.txt` lists only values the user skipped.

### Step 5. Set up each chosen place
Follow `docs/places.md` for each place in the plan. For each change: show it, get a yes, do it (or give the user the paste text and the click path), then run that place's check.
- Claude Code on a computer: always run `node scripts/install-code-parts.js --parts <chosen parts>` without `--apply` first and show the result. Then run it with `--apply`.
- Mods: show the `claude plugin` commands the installer prints, and run them only after a yes.
- Global Memory doc: make it from `dist/memory-doc-template.md`, then put its link in `kit.config.json` and run `personalize.js` again.
- Second brain: follow `docs/places.md`, "Second brain". Fill its values in `kit.config.json` and run `personalize.js` again.
- Routines: ask about each routine on its own (scheduled tasks are ask-first).

### Step 6. Check and report
Show one table: place, part, check, result (PASS, FAIL or SKIPPED with the reason). Use the checks in `docs/places.md`. Then:
1. Add rows to section 6 (System inventory) of their Global Memory doc for each part added.
2. Tell the user how to undo: `node scripts/install-code-parts.js --undo --apply`, and remove pasted text from settings.
3. Tell the user how to keep places in sync: `docs/sync.md`.

## Later: check or finish the setup

When the user asks what is missing, or wants to finish a setup they started, use the `kit-setup` skill (`/kit-setup` in Claude Code). It runs `scripts/setup-status.js`, shows what they have and lack, and walks each missing step with these same hard rules.

## Update run (the kit has a new version)

1. `git pull`, then `node scripts/personalize.js`.
2. Run the installer without `--apply`. It updates only kit files that the user did not change, and lists the others.
3. List the skills whose files changed since the last run (`git diff --stat HEAD@{1} -- skills/`) and give the user the new zips to upload.
4. Compare `dist/preferences.txt` with the user's current preferences and show the changed lines.
