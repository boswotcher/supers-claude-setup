# Domains: what each system deals with

A domain is one area of work that a group of parts looks after, like the rooms in a house: the kitchen holds what you need to cook, and the garage holds what you need for the car. This setup has 9 domains. Each part belongs to exactly one domain, so you always know where to look and what a change can affect.

![Domains overview](diagrams/domains.png)

| # | Domain | It deals with | Main parts | Where its data lives | It must never |
|---|---|---|---|---|---|
| 1 | Rules and preferences | How Claude writes, explains, draws and asks before it acts | `setup/rules.md`, `setup/code-rules.md` | Claude Settings > General; `~/.claude/supers-claude-setup/rules.md` | Hold facts about your projects (those go in domain 2) |
| 2 | Memory and knowledge | Facts about you, your goals, projects and decisions | Global Memory doc, second brain (`brain.js`), project memory | A Claude Doc; a Claude Project's files; a copy on your computer | Hold secrets such as passwords or keys |
| 3 | Project lifecycle | The 8 steps of a project, from Start to Review | `project-starter`, `interview-me`, `changing-project-briefs`, `re-evaluating-projects`, `thread-review`, Project standard check | Each project's instructions, `CLAUDE.md` and `STATE.md` | Skip the "ask first" step before research |
| 4 | Research and decisions | Finding current, sourced facts and choosing between options | `project-kickoff`, `researching-new-fields`, `researching-learning-areas`, `council`, `market-research`, competitive skills, literature skills | Research documents in the project | Present a claim without a FACT, INFERENCE or GUESS label when it is not sure |
| 5 | Design and quality | Designs, diagrams, writing quality, and blind checks against a real bar | `designing-systems`, `diagram-design`, `gauntlet-loop`, `fact-checking-deliverables`, `no-ai-slop`, `santa-method`, `project-design-system` | Design files and DESIGN.md in the project | Call work done without a check |
| 6 | Skill building | Making, checking and finding skills and agent loops | `skill-creator-plus`, `prompt-optimizer`, `agentic-os`, `loop-design-check`, monthly skill scout | Your Claude account (skills); this repo (copies) | Install a borrowed part before a full safety check |
| 7 | Business and content | Products, brands, marketing, outreach and investor material | `product-lens`, `brand-voice`, `content-engine`, `lead-intelligence`, `investor-*`, `seo` and others | Drafts in the project | Send, post or contact anyone (drafts only) |
| 8 | Claude Code add-ons | Parts that run only in Claude Code on your computer | Mods (Trust Guard, Blast Radius, Replay Theater), 26 coding skills, 16 agents, 6 commands | `~/.claude` on your computer | Run a risky action without your Proceed |
| 9 | Tracking and sync | Knowing what you have and keeping every place the same | System inventory, `log-new-part`, `syncing-project-status`, `brain-publish`, `confidence-check`, `sync-check`, sync tool, weekly standards check, kit scripts | Global Memory doc section 6; `~/.claude/supers-claude-setup/installed.json` | Delete anything without your yes |

## How the domains depend on each other

![What waits for what](diagrams/domain-dependencies.png)

1. Rules (1) come first. Every other domain follows them.
2. Memory (2) holds the facts that the lifecycle (3) and research (4) read.
3. The lifecycle (3) calls research (4), design and quality (5) and business (7) at its steps.
4. Skill building (6) makes and repairs the skills of every domain.
5. Claude Code add-ons (8) enforce the rules (1) in code on your computer.
6. Tracking and sync (9) watches all the others and keeps the places the same.

## Example

You ask "Start a project for a family recipe app."

1. Domain 3: `project-starter` asks five questions and writes the starter text.
2. Domain 1: the rules make Claude say what "done" looks like before the big job.
3. Domain 4: a question your notes cannot answer makes Claude ask "Research it, or do you know?"
4. Domain 9: `syncing-project-status` adds the project to section 3 of your Global Memory doc.

## Add a new part

1. Pick its domain from the table above. If no domain fits, ask before you add a 10th domain, and keep each diagram to 9 parts or fewer.
2. Add the part to `setup/catalog.json` (`skillDomains` for a skill, `otherParts` for anything else).
3. Run `node scripts/build-docs.js` to rebuild `docs/catalog.md`.
4. Run `node scripts/check-kit.js`.
