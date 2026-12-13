# supers-claude-setup

A complete, ready-to-use Claude setup: rules for how Claude works with you, a memory system, an 8-step project lifecycle, 46 skills, Claude Code add-ons, routines, and tools that keep every Claude place in step. Claude installs it for you, looks at what you already have first, and changes nothing without your yes.

## At a glance

| Number | What |
|---|---|
| 46 | Account skills: 19 made for this setup, 4 borrowed, 23 adapted from ECC (Everything Claude Code) |
| 48 | Claude Code parts (26 coding skills, 16 agents, 6 commands), plus 3 mods (small add-ons that change how Claude Code looks or acts, such as a safety check before risky commands) |
| 9 | Domains: job areas, such as "Research and decisions". Each part belongs to one |
| 5 | Claude places: the apps where you use Claude (normal chats, Claude Projects, Cowork, Claude Code on your computer, Claude Code in the cloud), each with set-up steps and a check |
| 12 | Setup steps that `/kit-setup` tracks for you |

![The system: 9 domains in four layers](docs/diagrams/domains.png)

Rules sit under everything. Memory feeds the work. The lifecycle calls research, design and business skills. Tracking and sync watch all of it.

## Start here

You need: a Claude account with code execution on (for skills), and Node 18 or later on your computer if you use Claude Code.

1. Get the files: `git clone` this repository (best, because updates are one `git pull`), or click **Code > Download ZIP** and unzip it. With a ZIP, an update means a new ZIP: unzip it, copy your `kit.config.json` into it, and run the update steps in FIRST-RUN.md.
2. Open Claude and give it this folder:
   - **Claude Code** (terminal or the desktop app's `</>` Code tab): open Claude Code in the folder. It reads `CLAUDE.md` and starts the first run.
   - **Normal chat, Claude Project or Cowork** (Cowork is the Claude desktop app's mode that works on files on your computer): upload the ZIP and say: *"Read FIRST-RUN.md and set me up."* Upload the ZIP rather than paste a link, because a chat cannot always open the files behind a link.
3. Answer Claude's questions. It shows you a tour, scans your setup (read only), proposes a plan, and asks before each change.

## See what you have, and what is missing

Type `/kit-setup` in Claude Code in this folder, or ask any Claude that has the kit's skills: *"What do I still need to set up?"* The `kit-setup` skill runs a read-only check, shows a table of what you have and what is missing, and then walks you through each missing step, one at a time, with a yes for each change. At the end it checks again and shows before and after.

You can also run the check yourself: `node scripts/setup-status.js`. It changes nothing. Example of its output:

| Mark | Meaning | Example line |
|---|---|---|
| `[x]` | Done | `4. Rules in ~/.claude/CLAUDE.md: DONE. Import line present` |
| `[~]` | Partly done | `6. Coding skills (26): PARTIAL. 20 of 26 present, 1 name clash (yours kept)` |
| `[ ]` | Missing, with the next command | `2. Personal copy (dist/): MISSING. next: node scripts/personalize.js` |
| `[?]` | Lives in your Claude account, so Claude asks you | `3. Rules in claude.ai preferences: ASK` |
| `[-]` | Optional | `11. Second brain and sync: OPTIONAL` |

What Claude does on the first run is written in [FIRST-RUN.md](FIRST-RUN.md).

## Features

| Domain | What you get |
|---|---|
| 1. Rules and preferences | One rules text for every place: plain, short answers; real diagrams; FACT, INFERENCE or GUESS labels; "done" defined before big jobs; layers of trust |
| 2. Memory and knowledge | A Global Memory doc template (facts, goals, projects, decisions, System inventory, Project standard) and a second brain: small notes plus a script that finds the one note that answers |
| 3. Project lifecycle | 8 steps from Start to Review, a project starter, a weekly Project standard check, end-of-chat reviews |
| 4. Research and decisions | Sourced research that asks first, kickoff briefs, market and competitor research, a four-voice council |
| 5. Design and quality | System design with data proof, 50+ diagram types, blind critic loops against a real bar, fact checks, writing clean-up |
| 6. Skill building | Make, audit and improve skills; find new ones each month; design agent loops |
| 7. Business and content | Product checks, brand voice, content, marketing, SEO, investor and outreach drafts (drafts only) |
| 8. Claude Code add-ons | 3 safety and review mods, 26 coding skills, 16 agents, 6 commands |
| 9. Tracking and sync | A home page that links every part, system inventory, one-step logging, status sync, setup confidence check, two-way brain sync, drift check |

Every part, with what it does and where it works: [docs/catalog.md](docs/catalog.md).
What each domain deals with, and how they depend on each other: [docs/domains.md](docs/domains.md).

## Automated parts

Some parts start by themselves. None of them can send, post, pay, delete, install or schedule without your yes. Full list: [docs/automations.md](docs/automations.md).

| Kind | Examples | Starts when |
|---|---|---|
| Always-on rules | Style, labels, layers of trust | Every chat |
| Event checks | Project standard check, research asks first, thread review, sync reminder | A project's first message, an unanswered question, the end of a long chat |
| Skills | All 46 account skills | Your request matches a skill's description |
| Hooks (Claude Code) | Trust Guard, Blast Radius | Before a risky action |
| Timed routines | Weekly standards check, monthly skill scout | On a schedule, only after you approve it |
| Account sync | Skills from claude.ai to Claude Code | Each Claude Code session (by Claude itself) |

## Claude places and sync

Claude has five places: normal chats, Claude Projects, Cowork, Claude Code on your computer, and Claude Code in the cloud. Each reads different settings. For example, Claude Code does not read your claude.ai preferences, so the kit puts the same rules into `~/.claude/CLAUDE.md` too.

- How to set up and manage each place: [docs/places.md](docs/places.md)
- How to keep them the same (one source for each kind of thing, then copy out): [docs/sync.md](docs/sync.md)
- Where your preferences go in each place, with a full example of each: [docs/preferences.md](docs/preferences.md) and the [examples/](examples/) folder

![The Claude places and what each one reads](docs/diagrams/places.png)

## Keep your own public copy

If you share your own setup as a repository, the way this kit was made, the `kit-export` skill keeps it current. It compares your live setup (skills, rules, Global Memory doc tables, tools) with your public copy, merges each change in with your personal details swapped for placeholders, and holds back anything unsafe. It runs after each new System inventory row, on a weekly routine you approve, or when you type `/kit-export`. Guide: [docs/export.md](docs/export.md).

![How a change in your live setup reaches the public repository](docs/diagrams/export.png)

## What waits for what

Rules come first, because every other part follows them. Skill building makes the skills that the lifecycle calls. Set up in that order and each step has what it needs.

![What waits for what: the dependencies between the 9 domains](docs/diagrams/domain-dependencies.png)

## What is in this repository

| Folder | What |
|---|---|
| `FIRST-RUN.md`, `CLAUDE.md`, `.claude/skills/` | Instructions Claude follows to install the kit, and the `/kit-setup` and `/kit-export` commands |
| `examples/` | A full example of each preference place, for a made-up user |
| `setup/` | Rules source, Global Memory doc template, routine prompts, part catalog data |
| `skills/` | 46 account skills: `core/` (19 made for this setup), `borrowed/` (4), `ecc/` (23) |
| `claude-code/` | Mods, coding skills, agents and commands for Claude Code on a computer |
| `second-brain/` | `brain.js` (ask, save, check, view), the map template, two example notes |
| `home-page/` | My Claude Home: a page template that links every part and shows each project's progress, plus its number check |
| `sync/` | The two-way brain sync tool |
| `scripts/` | setup status and scan (both read only), export diff, personalize, install with undo, privacy scan, build docs, kit check |
| `docs/` | Domains, places, preferences, sync, export, automations, lifecycle, safety, catalog, diagrams |

## How to read this repository

1. This README, for the overview.
2. [FIRST-RUN.md](FIRST-RUN.md): what Claude does for a new user, step by step.
3. [docs/places.md](docs/places.md) and [docs/sync.md](docs/sync.md): where each part goes and how to keep places in step.
4. [docs/catalog.md](docs/catalog.md): every part, when you want detail.

Left out on purpose: the original owner's notes, memory, projects and tracker, the filled-in home page (the kit has a blank template), and the built-in Anthropic skills (every Claude account has them already).

## How this repository is checked

Each check runs before every commit. A maintainer can run them again at any time.

| Check | Command | What it proves |
|---|---|---|
| Kit check (9 checks) | `node scripts/check-kit.js` | Every skill has a name and description, borrowed parts keep a license, placeholders are known, the catalog and these counts are current, links work, personal files are not tracked |
| Privacy scan | `node scripts/privacy-scan.js` | No names, emails, private paths or private links in the files |
| Install and undo test | `node scripts/install-code-parts.js --home <test folder>` | Tested on an empty setup and on one with its own `CLAUDE.md` and a clashing skill: the user's files were kept, and undo put both back exactly |
| Blind review | A reviewer that did not write the kit | Before the first release, every privacy and clarity point it found was fixed, then the privacy scan ran again |

## Your data stays yours

Your answers go into `kit.config.json`, and your personal copy is built into `dist/`. Git ignores both, and your notes, so they never leave your computer through this repository. See [docs/safety.md](docs/safety.md).

## Licenses

MIT for this repository ([LICENSE](LICENSE)). Parts from other authors keep their own licenses: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
