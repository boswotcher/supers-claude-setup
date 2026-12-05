---
name: sync-check
description: "Runs the supers-claude-setup sync and drift checks in one pass and shows one results table: rebuild, install dry run, drift scan and setup status. Use on /sync-check, 'run the sync steps', 'is everything in sync?', 'check for drift', or after a chat that changed a rule, skill or mod."
---

# Sync check

The kit keeps one source for each kind of thing, and copies made from it (`docs/sync.md`). This skill checks that every copy on this computer still matches its source. It reads and reports. It changes a copy only after the user says yes.

## Rules

1. **Dry run only, until a yes.** Run each installer without `--apply`. Apply only the parts the user names, because an install changes `~/.claude` for every session.
2. **Scripts are the evidence.** Report what each script printed. Do not mark a step in sync from memory.
3. **Say what you cannot see.** This computer cannot read claude.ai preferences or account skills. Ask the user about them; never mark them in sync yourself.
4. **Mod-held lines are not drift.** A rule that a mod holds is pasted into claude.ai preferences and is absent from `dist/preferences.txt` (`docs/sync.md`, "A rule that a mod holds"). Section 6 of the Global Memory doc names each one.

## Steps

```text
Sync check progress:
- [ ] 1 Copies rebuilt
- [ ] 2 Install dry run and drift scan read
- [ ] 3 Results table shown
- [ ] 4 Fixes applied on the user's yes, then checked again
```

**1. Rebuild.** In the kit folder, run `node scripts/personalize.js`. It rebuilds `dist/` from `kit.config.json` and the rules source (see `docs/sync.md`); it does not touch `~/.claude`. If there is no shell (a normal chat, a Claude Project or Cowork), say so in one line and stop: this check needs the user's computer. Done when it prints "dist/ built".

**2. Run the checks.** All four are read only:
1. `node scripts/install-code-parts.js --parts rules,skills,agents,commands,mods --installed --brief`: each file it would add is a copy behind its source. `--installed` checks only parts that are on this computer, so a part the user removed stays removed. `--brief` hides the files that are already the same. A CLASH is the user's own file; it stays.
2. `node scripts/scan-setup.js`: the NEW, SAME, PRESENT and CLASH counts, and the installed plugins.
3. `node scripts/setup-status.js`: each of the 12 setup steps.
4. `git status --short` in the kit folder: uncommitted kit changes.

Done when each command has run and you have its output.

**3. Show one table**, with one row for each kind of thing in `docs/sync.md`: kind, source, result (IN SYNC, BEHIND, CLASH, ASK or NOT SET UP) and the next step. Then ask one question for each ASK row:
- Rules in claude.ai: "Did you paste `dist/preferences.txt` since its rules last changed?" Name the mod-held lines that may differ.
- Account skills: "Did any skill change in this chat? Then upload its new zip from `dist/`."

Done when every row has a result.

**4. Fix on a yes.** For each BEHIND row the user picks, run the step 2.1 command with `--apply` added, then run step 2 again. If the check fails, return to step 4 once; if the row is still BEHIND, show the output and stop. End with one line for each change, and the undo command: `node scripts/install-code-parts.js --undo --apply`.
