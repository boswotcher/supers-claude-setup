---
name: "thread-review"
description: "Reviews a long chat for repeated procedures, skill fixes and reply habits, then asks before any change. Use at the end of a long chat or when the user says 'review this thread'."
---

# Thread review

The system should learn from how the user works. At the end of a long chat, look back over it, find what repeats, and offer to turn it into skills or rules. The user decides every change, because a skill or rule changes all later chats.

## Rules for every run

1. **Ask before any change.** Only list proposals. Build or change a skill only after the user picks it, and then with Skill Creator Plus. A new reply rule goes into the user's preferences text for them to paste.
2. **Evidence from this chat.** Each proposal quotes or points to the moments in the chat that show it. No evidence = no proposal.
3. **Few and strong.** At most 3 proposals of each kind. A pattern needs 2 or more cases, or one clear correction from the user.

## Workflow

```text
Progress:
- [ ] Step 1: What was done
- [ ] Step 2: Patterns found
- [ ] Step 3: Proposals shown and user asked
- [ ] Step 4: State note updated and sync reminder given
```

**Step 1. List what was done** in 3 to 7 bullets: results, decisions, files or pages made. Done when a reader who missed the chat knows its outcome.

**Step 2. Find patterns** of three kinds:
- **New skill:** a multi-step procedure done 2 or more times, or one the user will clearly repeat (for example "safety-check a borrowed repo, then log it in 3 places").
- **Skill change:** a skill used in this chat that missed a step, needed a correction, or was worked around.
- **Reply habit:** a way the user asked for answers to be shaped, more than once or as a correction (for example "use a table for options", "no codes, use titles").
Done when each kind has its proposals or "none found". If a proposal has no evidence in the chat, drop it and return to Step 2.

**Step 3. Show the proposals** in one table and ask which to act on:

```text
| # | Kind | Proposal | Evidence in this chat | Effort |
```

Then ask: "Which numbers do you want? I change nothing until you pick."

**Step 4. Close the chat.** Update the project's state note (in this order: goal, current lifecycle step, next, decisions, what is done; with a `decisions/` folder, link it and list only project-wide decisions) where the project keeps it: project memory, or STATE.md in Claude Code. If the project also has a Claude Code folder, end with: "Remember to sync this to Claude Code."