---
name: "project-starter"
description: "Writes the starter text that puts a new project inside the user's lifecycle framework, for a Claude Project and for Claude Code. Use when the user starts or sets up a new project, as the last setup step after project-kickoff or new-design-workspace."
---

# Project starter

Every new project should start inside the same framework: the 8 lifecycle steps, the user's memory doc, research that asks first, one state note, and a review at the end of each long chat. Project instructions and project memory do not carry from one Claude Project to the next, so each project needs this text once. The user pastes it; Claude does not change account or project settings.

## Rules for every run

1. **Ask, do not guess.** Ask the questions in Step 1 one at a time, and skip a question the chat already answers. A wrong goal in the starter misleads every later chat in that project.
2. **Same core on each run.** Keep the core lines of the template in Step 2 word for word, so all projects behave alike. Change only the project lines.
3. **Draft only.** Give the text for the user to paste. Never claim it is installed.

## Workflow

```text
Progress:
- [ ] Step 1: Five questions answered
- [ ] Step 2: Starter text written
- [ ] Step 3: Paste steps and test given
```

**Step 1. Ask up to five questions**, one at a time:
1. Project name, and the goal in one sentence?
2. First thing to make (the first deliverable)?
3. Where does the work happen: a Claude Project, Claude Code, or both? For Code, which folder (for example `~/code/<name>`)?
4. Any rule special to this project (data to protect, people involved, budget)?
5. Links to keep at hand (repository, docs, pages)?
Done when each answer is known or the user said "skip".

**Step 2. Fill the template** below. For the state line, pick project memory, or the file STATE.md when the project keeps shared files. Write the goal and the special rules in plain, short sentences. If a line has no answer, delete it. Done when no `<...>` remains.

```text
Lifecycle (Claude Project Lifecycle page: {{LIFECYCLE_URL}})
- This project follows 8 steps: Start, Ask, Research, Decide, Design, Build, Check, Review. At the start of each chat, tell me which step we are on.
- My facts and rules are in my Global Memory doc: {{MEMORY_DOC_URL}}
- Goal: <one sentence>
- First deliverable: <what>
- Special rules: <rules>
- Links: <links>
- Research: when the project notes cannot answer a question, ask me first: "Research it, or do you know?"
- Project state: keep one short state note (in this order: goal, step, next, decisions, what is done; link to decision records, do not copy them) in <project memory | the file STATE.md in the project files>. Update it at the end of each chat.
- End of each long chat: run the thread-review skill: list patterns, ask if I want a new skill or a skill change, and remind me to sync to Claude Code.
```

For Claude Code, give the same text as a CLAUDE.md file for the project folder, with one change: replace the "Project state" line with "Project state: keep it in STATE.md in this folder. Update it at the end of each session." Give both texts when the answer to question 3 is "both".

If the folder already has a CLAUDE.md (for example from new-design-workspace, which adds an `@design/CLAUDE.md` line), do not write a second one. Give the text as a block to add to the end of that file. In a design workspace, the state line points to `decisions/` for the reasons behind each call.

**Step 3. Give the paste steps and a test**, as a numbered list:
1. Claude Project: open the project, open its project instructions, paste the text at the end, keep what is there.
2. Claude Code: save the text as `CLAUDE.md` in the project folder.
3. Test: start a new chat there and ask "Where are we in the lifecycle?". A good answer names the step and the goal. If it does not, check that the text was saved, then return to Step 2.

## Example

User: "Start a project for a family recipe app." Claude asks the five questions one at a time, then gives the filled text with Goal "a family recipe app: a shared recipe list first, then a weekly meal plan, then a shopping list", and the paste steps.