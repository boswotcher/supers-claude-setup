# Keep the places in sync

The rule is simple: **each kind of thing has one source, and every other copy is made from that source.** You change the source, then you copy it out. You never change a copy. It is like a master key: you cut new keys from the master, never from a copy of a copy.

![Sync: one source for each kind of thing](diagrams/sync.png)

## The source of each kind of thing

| Kind of thing | Source (change it here) | Copies (never change these) | How the copy is made | Automatic? |
|---|---|---|---|---|
| Rules | `setup/rules.md` in your copy of this repo | claude.ai preferences; `~/.claude/supers-claude-setup/rules.md` | `personalize.js`, then paste and `install-code-parts.js` | No: steps below |
| A rule that a mod holds | The mod | A pasted line in claude.ai preferences | You paste it | No: steps below |
| Your links and facts for the kit | `kit.config.json` | Every file in `dist/` | `node scripts/personalize.js` | No |
| Account skills | Your Claude account (Customize > Skills) | Claude Code on your computer and in the cloud; `skills/` in this repo as a backup | Claude account sync | Yes: Claude Code checks about every 10 minutes (FACT, support article) |
| Coding skills, agents, commands, mods | `claude-code/` in this repo | `~/.claude` on each computer | `install-code-parts.js` | No |
| Facts, goals, decisions | Global Memory doc | Project memory (short notes only) | Claude, in the same chat, by your rules | Partly: the rules tell Claude to do it |
| Second brain notes | The brain folder in one Claude Project | The copy on your computer | `sync/` tool, when you say "sync" | No: on request, clashes shown to you |
| Your public copy of the setup (optional) | Your live setup | The public repository | `kit-export` skill ([export.md](export.md)) | Partly: after each inventory row, and a weekly routine you approve |
| Project state | `STATE.md` or project memory of that project | Status pages | `syncing-project-status` skill | Partly |

## Sync steps after you change a rule

1. Change `my-rules.md` if you have one, else `setup/rules.md` (or ask Claude to change it).
2. Run `node scripts/personalize.js`.
3. Paste `dist/preferences.txt` into claude.ai Settings > General.
4. On each computer with Claude Code: `node scripts/install-code-parts.js --parts rules` (dry run), then the same with `--apply`. It updates the kit's own rules file only if you did not edit that copy by hand.
5. Add a row to section 6 of your Global Memory doc (the `log-new-part` skill does this).
6. Check: ask a normal chat and a Claude Code session the same question about the changed rule. The answers must match.

## A rule that a mod holds

A Claude Code mod can add a rule to Claude's instructions by itself. Example: a mod that adds "tag only claims that could be wrong" to every request. Then the mod is the source of that rule in Claude Code, and your rules file does not hold it.

Mods run only in Claude Code. To have the same rule in normal chats, Claude Projects and Cowork, paste its line into your claude.ai preferences by hand.

1. Write the rule in the mod, and its line in your claude.ai preferences.
2. Add a row to section 6 of your Global Memory doc that names the mod and the pasted line.
3. In a drift check, the pasted line is the only allowed difference between your claude.ai preferences and `dist/preferences.txt`. Any other difference is drift.

## Check everything at once

Type `/sync-check` in Claude Code in this folder, or ask "is everything in sync?". The `sync-check` skill runs the rebuild, the install dry run, the drift scan and the setup status, and shows one table. It changes nothing without your yes.

## Sync steps after you change a skill

1. Change the skill with the `skill-creator-plus` skill.
2. Upload the new zip at Customize > Skills (replace the old one).
3. Copy the new SKILL.md into `skills/<group>/<name>/` in your copy of this repo, so your backup matches.
4. Claude Code picks up the change by itself at the next session start.

## Sync the second brain (cloud and computer)

1. In the Claude Project that holds the brain, say "sync".
2. Claude stages your computer's copy, runs `node sync.js plan`, and shows: files to the computer, files to the cloud, and clashes side by side.
3. You pick each clash. Claude copies nothing before your yes, and deletes nothing without a second yes.
4. Claude writes a new base record and runs `node brain.js check` (it must PASS).

Details: `sync/README.md`.

## Drift check

Drift means a copy no longer matches its source. Run this when something behaves differently in two places.

1. `node scripts/scan-setup.js` shows what is in `~/.claude`, and marks each kit part NEW, SAME, PRESENT or CLASH.
2. A kit file that you did not change shows SAME. CLASH means you have your own file with that name; the kit never overwrites it.
3. Compare `dist/preferences.txt` with your claude.ai preferences text. They must match, except for lines that a mod holds (see "A rule that a mod holds").
4. The weekly standards check routine (`setup/routines.md`) runs steps 1 to 3 for you when it can reach your computer.

## End-of-chat reminder

Your rules tell Claude: when a chat or session changes a rule, a skill, a mod or the second brain, say at the end "This changed your setup. Run the sync steps so your other Claude places match." This is the one automatic part of sync that works in every place.
