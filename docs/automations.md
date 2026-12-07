# Automated parts: what runs by itself

An automated part is one that starts without you typing its name, like a smoke alarm that goes off by itself. This page lists every one, what starts it, and the most it can do. Nothing here can send, post, pay, delete or install without your yes.

![What starts each automated part](diagrams/automations.png)

## 1. Always on (rules)

| Part | Starts when | What it does | Most it can do |
|---|---|---|---|
| Rules | Every chat or session | Style, diagrams, FACT/INFERENCE/GUESS labels, "done" before big jobs | Change how Claude answers |
| Layers of trust | Before any risky action | Ask first for email, posts, contacts, money, calendar, installs, deletes | Stop and ask you |

## 2. Event checks (rules that fire on an event)

| Part | Starts when | What it does | Most it can do |
|---|---|---|---|
| Project standard check | First message in a project, if the last check is more than 7 days old | Pass or fail table against section 7 of your Global Memory doc | Save the check date in project memory |
| Research asks first | A question your notes cannot answer | Asks "Research it, or do you know?" | Wait for your answer |
| Thread review | End of a long chat | `thread-review` skill: patterns, skill ideas, reply habits | Show a proposal; changes nothing |
| Sync reminder | A chat changed a rule, skill, mod or the second brain | Reminds you to run the sync steps | Show one line |
| Inventory row | A skill, rule, routine or tool is added, changed or removed | Adds a row to section 6 | Edit your Global Memory doc |
| Export check | A new inventory row, if you keep a public copy of your setup | `kit-export` in report mode ([export.md](export.md)) | Show a report and offer to apply it |

## 3. Skills that start by themselves

Claude reads each skill's description and starts the skill when your request matches it. Example: "Start a project for a family recipe app" starts `project-starter`. All 45 account skills work like this; the full list is in [catalog.md](catalog.md). Skills that only draft (all of domain 7, Business and content) never send or post.

## 4. Hooks in Claude Code (mods)

| Mod | Starts when | What it does | Most it can do |
|---|---|---|---|
| Trust Guard | Every tool call in Claude Code | Holds send, post, pay, schedule, connector delete and push actions until you press Proceed | Block the action |
| Blast Radius | A risky shell command (for example a delete) | Shows which files the command can touch | Block the command until you agree |
| Replay Theater | Only when you type `/replay` | Shows the last turn's edits | Nothing (read only) |

The kit installs no other hooks and does not change `settings.json`.

## 5. Timed routines (scheduled tasks)

These run only after you approve them, because a scheduled task is on the ask-first list. Prompts are in `setup/routines.md`.

| Routine | When | What it does | Most it can do |
|---|---|---|---|
| Weekly standards check | Once a week | Checks each inventory row, reads Claude release notes, runs the drift check | Write a report and ask about fixes |
| Monthly skill scout | Once a month | Lists up to 5 new skills, plugins or mods with licenses | Write a list |
| Weekly export (optional) | Once a week | `kit-export` full run for your public copy | Ask you "Push this?" (or what your export list says) |

## 6. Account sync (done by Claude, not by the kit)

Skills you enable at claude.ai load in Claude Code when you sign in with the same Claude account. Claude Code checks for changes about every 10 minutes. The sync is one way: it never changes your account. Source: [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) (checked 2026-12-04).

## What is NOT automatic

- Copying rules into claude.ai preferences (you paste them).
- Installing anything into `~/.claude` (you run the installer, dry run first).
- Second brain sync (you say "sync").
- Uploading skill zips (you upload them).
