Claude Code rules (from supers-claude-setup)
- Claude Code does not read the claude.ai personal preferences. The rules above are the same text, so chats and Claude Code behave alike. Change them only in the kit (my-rules.md if it exists, else setup/rules.md), then run the sync steps in the kit's docs/sync.md.
- Each project folder keeps its state in STATE.md, in this order: goal, lifecycle step, next, decisions, done. If the project has a decisions/ folder, link to it and list only decisions that span the project. Update it at the end of each session.
- If a session changes a rule, a skill, a mod or the second brain, say at the end: "This changed your setup. Run the sync steps so your other Claude places match."
- Mods (plugins) from the kit: trust-guard asks before send, post, pay, schedule, connector delete and push actions; blast-radius shows what a risky shell command can delete. Do not turn them off without my yes.
