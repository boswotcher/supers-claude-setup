# Your preferences in each place

Your preferences are the standing instructions Claude reads before it answers you. There are four places to put them, and each place reaches a different set of chats, like notices on different notice boards. This page says what goes in each place, and gives a full example of each.

![Where preferences live and what each place reaches](diagrams/preferences.png)

## The four places

| Place | Where you put it | What it reaches | What goes in it | Example |
|---|---|---|---|---|
| 1. Account preferences | claude.ai Settings > General > "What personal preferences should Claude consider in responses?" | Every normal chat, Claude Project and Cowork task | Your full rules: style, structure, visuals, accuracy, trust, about you | [preferences.txt](../examples/preferences.txt) |
| 2. Project instructions | A Claude Project > project instructions | Every chat in that one project | The project's goal, lifecycle, state note and special rules. Not your full rules: place 1 already has them | [project-instructions.txt](../examples/project-instructions.txt) |
| 3. Your computer's `CLAUDE.md` | `~/.claude/CLAUDE.md` (on Windows `%USERPROFILE%\.claude\CLAUDE.md`) | Every Claude Code session on that computer | Your own computer notes, plus one import line that loads the kit's copy of your rules | [claude-md-global.md](../examples/claude-md-global.md) |
| 4. A repository's `CLAUDE.md` | `CLAUDE.md` in the project folder | Claude Code in that folder, on your computer and in the cloud | The project's goal, lifecycle and state file. In the cloud, `~/.claude` is empty, so this file also points to your rules | [repo-claude-md.md](../examples/repo-claude-md.md) |

Why two copies of your rules (places 1 and 3)? Claude Code does not read claude.ai preferences (INFERENCE: the Claude Code docs list only `CLAUDE.md` files and their imports). So the kit builds both copies from one source, and you never edit a copy by hand. The source is `my-rules.md` if you have one, else `setup/rules.md`. See [sync.md](sync.md).

## The example user

The examples belong to Sam, a made-up teacher. Every rule in [preferences.txt](../examples/preferences.txt) is the kit's real rules text, word for word. Only the "About me" lines and links come from [sample.config.json](../examples/sample.config.json). `node scripts/build-docs.js` rebuilds that example each time the rules change, and the kit check fails if it is out of date. So the example always shows the current rules.

## Set up each place

1. **Account preferences.** Run `node scripts/personalize.js`, then paste `dist/preferences.txt` into the setting. If you already have text there, keep yours first and add only the kit sections that do not repeat it (the first run does this merge with you). The first run saves the merged text as `my-rules.md` in the kit folder. Git ignores it, and `personalize.js` uses it in place of `setup/rules.md`. Check: in a new chat, ask "What are my layers of trust?"
2. **Project instructions.** In a chat, use the `project-starter` skill. It asks five questions and gives the text; paste it at the end of the project instructions. Check: in a new chat in the project, ask "Where are we in the lifecycle?"
3. **Your computer's `CLAUDE.md`.** Run `node scripts/install-code-parts.js --parts rules` (dry run), then add `--apply`. It adds the two import lines at the end and keeps your own text. Check: in a new Claude Code session, ask "Which rules file did you load?"
4. **A repository's `CLAUDE.md`.** Use `project-starter` and answer "Claude Code" to question 3. Save the text as `CLAUDE.md` in the project folder. Check: open Claude Code there and ask "Where are we in the lifecycle?"

## When you change a rule

Change it in one place only: `my-rules.md` if you have one, else `setup/rules.md`, in your copy of the kit. Then follow "Sync steps after you change a rule" in [sync.md](sync.md). If you keep a public copy of your own setup, the `kit-export` skill brings the change across too ([export.md](export.md)).
