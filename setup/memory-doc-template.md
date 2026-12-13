# Global Memory

One document that every Claude place can read by its link. Put the link in your personal preferences ("About me") so every chat finds it. Keep one fact per line, and add a line to the index for each new section.

How to make it: in a normal Claude chat, say "Make my Global Memory doc from this template", paste this file, and answer Claude's questions. Claude makes a Claude Doc (or a Markdown file if you do not have Claude Docs). Put its link in `kit.config.json` as `MEMORY_DOC_URL`.

## Index

| # | Section | What it holds |
|---|---|---|
| 1 | About me | Facts about me that change how Claude helps |
| 2 | Goals | My long goals, one line each |
| 3 | Current projects | One line per project: name, goal, where it lives, state |
| 4 | Locked decisions | Decisions I made that Claude must not reopen |
| 5 | How to work with me | Habits and corrections that are not in my preferences |
| 6 | System inventory | Every part of my Claude setup |
| 7 | Project standard | The best practices every project must use |

## 1. About me
- (Example) I am a teacher. I use Claude for lesson plans and a small online shop.

## 2. Goals
- (Example) Sell 50 lesson packs a month by June.

## 3. Current projects

| Project | Goal (one line) | Where it lives | State |
|---|---|---|---|
| (Example) Lesson Shop | Sell lesson packs online | Claude Project "Lesson Shop" | Design |

## 4. Locked decisions
- (Example) 2026-01-10: The shop uses one payment provider only.

## 5. How to work with me
- (Example) Give me Windows steps, click by click.

## 6. System inventory

Add a row in the same chat each time a skill, rule, routine, memory part or tool is added, changed or removed. The log-new-part skill does this for you. The weekly standards check reviews each row.

| # | Part | Domain | Where it lives | Based on | Added |
|---|---|---|---|---|---|
| 1 | Personal preferences (supers-claude-setup rules) | Rules and preferences | Claude Settings > General; ~/.claude/CLAUDE.md | supers-claude-setup setup/rules.md | {{TODAY}} |
| 2 | This memory doc | Memory and knowledge | This doc | supers-claude-setup setup/memory-doc-template.md | {{TODAY}} |
| 3 | Account skills from supers-claude-setup (list the ones you uploaded) | (see docs/domains.md) | Claude account; syncs to Claude Code | supers-claude-setup skills/ | {{TODAY}} |
| 4 | Claude Code parts from supers-claude-setup (mods, agents, commands) | Claude Code add-ons | ~/.claude on my computer; record in ~/.claude/supers-claude-setup/installed.json | supers-claude-setup claude-code/ | {{TODAY}} |

## 7. Project standard

The best practices every project must use. Each chat checks its project against this list (rule in my preferences, "Projects" part). When a new best practice is set in any project, add a row here in the same chat.

| # | Every project must… | Check (pass or fail) |
|---|---|---|
| 1 | Have a one-line goal, and be in section 3 | The project is in the section 3 table |
| 2 | Be in my project tracker (if I use one), with its tasks and state | The tracker shows a percent for it |
| 3 | Start with a kickoff brief of current, sourced practices before any plan (project-kickoff skill) | A dated, sourced brief exists |
| 4 | Say what "done" looks like before each big job, with one check per task | Each big job shows its checks and results |
| 5 | Use review by risk and the layers of trust | No email, post, payment, calendar change, install or delete without my yes |
| 6 | Make and improve skills only with skill-creator-plus, and safety-check every borrowed skill, mod and MCP server before install | Each new or changed skill has a validator result and test prompts |
| 7 | Do research with the researching-new-fields method | Claims carry FACT / INFERENCE / GUESS labels and a reviewer result |
| 8 | Log every new skill, rule, routine or tool in section 6 | Section 6 has a row for each |
| 9 | Make setup changes global, not only in the project | Rules are in my preferences and ~/.claude/CLAUDE.md; skills are in my account |
| 10 | Keep its own facts and decisions in this doc or the project's memory | A new chat can find them without asking me again |
| 11 | For design and build work, name a real bar first and judge the work with a blind critic (gauntlet-loop skill) | Each design or build job names its bar and shows the critic's blind pick |
| 12 | Follow the 8-step lifecycle: starter text (project-starter skill), one state note, ask before research, thread-review at the end of long chats | "Where are we in the lifecycle?" gets the step and the goal |
| 13 | Build each deliverable from saved data files with one script | No number in the deliverable is typed by hand |
| 14 | Design each system, pipeline, service or tool with the designing-systems skill | Each system design shows the data check, decision records and the critic's grades |
| 15 | Before you install anything from an outside repo, run the evaluating-skill-repos skill | Each outside part has a report with a pinned commit, a full read of every file it installs, and a yes before the install |
| 16 | Deliver each finished document you read as a page you can open (an HTML artifact with its diagrams inside, or an editable doc), and keep every file Claude reads in Markdown | The latest report or synthesis is a page or doc, not only a .md file; skills, CLAUDE.md and notes are still .md |
