---
name: "syncing-project-status"
description: "Updates every place that holds a project's status in one pass after a decision or finished step. Use when a decision is made, a step finishes, or the user says sync the status or update everything."
---

# Syncing project status

The same fact lives in several places. If one place lags, a later chat acts on old facts. One pass updates them all, and a check proves it.

## Rules for every run

1. **Read before write.** Read each place just before you change it; other chats may have changed it. Keep their edits.
2. **Change only what the decision touches.** Same words for the same thing in every place.
3. **Approval first for design decisions.** A decision changes the brief only if the user made or approved it in their own words.
4. **Back up before a large change** to the brief (a copy with the date in the name).

## Workflow

```text
Status sync:
- [ ] 1 Decision written in one sentence, with date and who decided
- [ ] 2 Places found (table below)
- [ ] 3 Each place updated
- [ ] 4 Check: each place reads the same
```

| Place | What to write |
|---|---|
| Brief or design file | The decision in its section; "Not decided" list updated |
| State note (STATE.md or project memory) | Goal, lifecycle step, next, decisions, done, in that order; with a `decisions/` folder, link it and list only project-wide decisions |
| Overview doc | Status table, next step, any graphic the fact changes |
| Projects Tracker | Tasks added or marked done, with a dated note |
| Memory doc section 3 (projects) | One-line status, if it changed |
| Memory doc sections 6 and 7 | Only when a skill, rule, routine or tool changed (log-new-part) |
| Project memory | One line, with the date and time in the user's time zone |

Skip a place the project does not have, and say so. Done when step 4 finds no place that disagrees; if one does, return to step 3.