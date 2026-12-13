# Catalog of every part

This page is built by `node scripts/build-docs.js` from `setup/catalog.json` and each SKILL.md. Do not edit it by hand.

Totals: 46 account skills (19 made for this setup, 4 borrowed, 23 adapted from ECC) and 19 other parts.

Account skills work in normal chats, Claude Projects, Cowork and Claude Code (they sync from your Claude account). Claude starts a skill by itself when your request matches its description, so each skill is an automated part.

## Rules and preferences

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Rules (personal preferences) | rules | How Claude writes, explains, draws, checks facts and asks before risky actions. Works in: Chat, Project, Cowork (paste); Claude Code (import). File: `setup/rules.md` | Always on: Claude reads them at the start of every chat or session. |
| Claude Code rules | rules | Extra lines for Claude Code: STATE.md per project, sync reminder, keep the mods on. Works in: Claude Code. File: `setup/code-rules.md` | Always on in Claude Code sessions. |

## Memory and knowledge

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Global Memory doc | memory | One linked document with your facts, goals, projects, decisions, System inventory and Project standard. Works in: Every place that can open a link. File: `setup/memory-doc-template.md` | Read when a chat needs facts about you; the rules tell Claude to update it when a decision changes. |
| Second brain (brain.js) | memory | A folder of small notes plus a plain script that finds the one note that answers a question, checks links and draws a map. Works in: A Claude Project's files; a copy on your computer. File: `second-brain/` | brain.js check fails on broken notes; Claude runs ask before it answers questions about your setup. |

## Project lifecycle

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Project standard check | check | Checks the project against your Project standard and shows a pass or fail table. Works in: Chat, Project, Claude Code. File: `setup/rules.md (Projects)` | Runs by itself at the first message in a project when the last check is more than 7 days old. |
| `changing-project-briefs` | skill (made for this setup) | Changes a project brief safely when the user states a new vision: compare, draft, approve, back up, edit, redraw. | Starts when your request matches |
| `interview-me` | skill (made for this setup) | Interviews the user about a plan, idea or draft, one question at a time, then summarizes the answers and the three biggest open points. | Starts when your request matches |
| `project-starter` | skill (made for this setup) | Writes the starter text that puts a new project inside the user's lifecycle framework, for a Claude Project and for Claude Code. | Starts when your request matches |
| `re-evaluating-projects` | skill (made for this setup) | Re-evaluates a running project and gives a one-page verdict (continue, change the rules, or pause) from a full fact table, a product diagnostic, a four-voice council, an architecture and plan… | Starts when your request matches |
| `thread-review` | skill (made for this setup) | Reviews a long chat for repeated procedures, skill fixes and reply habits, then asks before any change. | Starts when your request matches |

## Research and decisions

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Research asks first | check | Stops Claude from starting research you did not ask for. Works in: Every place. File: `setup/rules.md (Lifecycle)` | Runs by itself when your notes cannot answer a question. |
| `project-kickoff` | skill (made for this setup) | Collects current official docs, tools and proven practices to copy, and shows them as a short sourced brief before any plan. | Starts when your request matches |
| `researching-learning-areas` | skill (made for this setup) | Researches one area of a research protocol in depth and delivers one checked area document with rules. | Starts when your request matches |
| `researching-new-fields` | skill (made for this setup) | Researches a field that is new to the user so they can learn it in depth: gathers claims from five kinds of sources, cross-checks them, has a separate reviewer test the key claims, and delivers a… | Starts when your request matches |
| `benchmark-methodology` | skill (adapted from ecc (mit)) | Score a scoped competitor set into comparable profile cards: nine weighted dimensions (positioning, voice, visual craft, offer packaging, evidence, enterprise-readiness, thought leadership,… | Starts when your request matches |
| `competitive-platform-analysis` | skill (adapted from ecc (mit)) | Use when scoping a competitive landscape — identifying, categorising, and score-filtering a competitor set before any benchmarking begins. Decides who counts as a competitor, which tier they… | Starts when your request matches |
| `competitive-report-structure` | skill (adapted from ecc (mit)) | Assemble scored competitor profile cards (from benchmark-methodology) into a decision-grade competitive report with landscape map, competitor tiers, benchmarking matrix, white-space analysis,… | Starts when your request matches |
| `council` | skill (adapted from ecc (mit)) | Convene a four-voice council for ambiguous decisions, tradeoffs, and go/no-go calls. | Starts when your request matches |
| `market-research` | skill (adapted from ecc (mit)) | Conduct market research, competitive analysis, investor due diligence, and industry intelligence with source attribution and decision-oriented summaries. | Starts when your request matches |
| `scientific-thinking-literature-review` | skill (adapted from ecc (mit)) | Systematic literature-review workflow for academic, biomedical, technical, and scientific topics, including search planning, source screening, synthesis, citation checks, and evidence logging. | Starts when your request matches |
| `scientific-thinking-scholar-evaluation` | skill (adapted from ecc (mit)) | Structured scholarly-work evaluation for papers, proposals, literature reviews, methods sections, evidence quality, citation support, and research-writing feedback. | Starts when your request matches |

## Design and quality

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| `designing-systems` | skill (made for this setup) | Designs a system, pipeline, service or tool from a goal to a full, checked design with data proof, real diagrams, a visual page and a blind critic. | Starts when your request matches |
| `fact-checking-deliverables` | skill (made for this setup) | Checks every claim and number in a finished page, document, deck or infographic against the project's data files and research, using a separate agent that did not write it, and returns a verdict… | Starts when your request matches |
| `project-design-system` | skill (made for this setup) | Sets up one design system for a project (DESIGN.md, CLAUDE.md rule, Design System page, diagram profile, chart rule). | Starts when your request matches |
| `diagram-design` | skill (borrowed (license kept)) | Create branded architecture, architecture delta, IT current-state, flowchart, sequence, state machine, ER/data model, steps, timeline, git graph, swimlane, quadrant, radar/spider, polar chart… | Starts when your request matches |
| `gauntlet-loop` | skill (borrowed (license kept)) | Turns any goal into one short, paste-ready gauntlet loop prompt: a named quality bar, builder and blind critic pairs, a loop until the work wins, and a safety stop. | Starts when your request matches |
| `no-ai-slop` | skill (borrowed (license kept)) | Edit drafts into sharper, more human writing while preserving the writer's personal voice, or detect AI-slop patterns without rewriting. | Starts when your request matches |
| `intent-driven-development` | skill (adapted from ecc (mit)) | Turn ambiguous or high-impact product and engineering changes into scoped, verifiable acceptance criteria before or alongside implementation. | Starts when your request matches |
| `make-interfaces-feel-better` | skill (adapted from ecc (mit)) | Apply concrete design-engineering details that make interfaces feel polished. | Starts when your request matches |
| `santa-method` | skill (adapted from ecc (mit)) | Multi-agent adversarial verification: two independent reviewers with the same rubric must both pass before output ships, with a fix-and-re-review convergence loop and human escalation cap. | Starts when your request matches |

## Skill building

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Monthly skill scout | routine | Finds up to 5 new skills, plugins or mods worth a look, with licenses. Works in: A Claude Project (scheduled task). File: `setup/routines.md` | Timed (monthly) after you approve it. Lists candidates only. |
| `evaluating-skill-repos` | skill (made for this setup) | Evaluates an outside GitHub repo of Claude skills, plugins or tools for the user's setup: safety scan, part-by-part comparison, verdict, then full read and pinned install on the user's yes. | Starts when your request matches |
| `skill-creator-plus` | skill (borrowed (license kept)) | Audits, creates and improves Agent Skills (folders with a SKILL.md) against Anthropic's skill authoring best practices, the Claude Code skills docs and the prompting guides for newer models such… | Starts when your request matches |
| `agentic-os` | skill (adapted from ecc (mit)) | Build persistent multi-agent operating systems on Claude Code. Covers kernel architecture, specialist agents, slash commands, file-based memory, scheduled automation, and state management without… | Starts when your request matches |
| `loop-design-check` | skill (adapted from ecc (mit)) | Design a goal-oriented agent loop or review one for failure modes: spinning, Goodhart-gaming the verifier, or running a wrong answer to completion. Covers machine-decidable goals, loop types,… | Starts when your request matches |
| `prompt-optimizer` | skill (adapted from ecc (mit)) | Analyze a draft prompt, find missing context, match it to the skills and tools this user has, and return a ready-to-paste improved prompt with a short diagnosis. Advisory only, never does the task. | Starts when your request matches |

## Business and content

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| `article-writing` | skill (adapted from ecc (mit)) | Write articles, guides, blog posts, tutorials, newsletter issues, and other long-form content in a distinctive voice derived from supplied examples or brand guidance. | Starts when your request matches |
| `brand-discovery` | skill (adapted from ecc (mit)) | Run a structured, resumable multi-session brand identity interview across 8 modules (purpose, positioning, audience, personality, voice, narrative, founder tension) using laddering, 5 Whys, and… | Starts when your request matches |
| `brand-voice` | skill (adapted from ecc (mit)) | Build a source-derived writing style profile from real posts, essays, launch notes, docs, or site copy, then reuse that profile across content, outreach, and social workflows. | Starts when your request matches |
| `content-engine` | skill (adapted from ecc (mit)) | Create platform-native content systems for X, LinkedIn, TikTok, YouTube, newsletters, and repurposed multi-platform campaigns. | Starts when your request matches |
| `investor-materials` | skill (adapted from ecc (mit)) | Create and update pitch decks, one-pagers, investor memos, accelerator applications, financial models, and fundraising materials. | Starts when your request matches |
| `investor-outreach` | skill (adapted from ecc (mit)) | Draft cold emails, warm intro blurbs, follow-ups, update emails, and investor communications for fundraising. | Starts when your request matches |
| `lead-intelligence` | skill (adapted from ecc (mit)) | Lead finding and outreach-drafting pipeline - signal scoring, mutual ranking, warm path discovery, enrichment and channel-specific drafts for email, LinkedIn and X, with web search and lists the… | Starts when your request matches |
| `marketing-campaign` | skill (adapted from ecc (mit)) | End-to-end marketing campaign planning and execution. Covers audience research, positioning, campaign angle definition, landing page copy, email sequences, social posts, ad copy, short-form video… | Starts when your request matches |
| `product-lens` | skill (adapted from ecc (mit)) | Validate the why before building through four product diagnostics — a YC-style product diagnostic that produces PRODUCT-BRIEF.md with a go/no-go recommendation, a founder review scoring… | Starts when your request matches |
| `seo` | skill (adapted from ecc (mit)) | Audit, plan, and implement SEO improvements across technical SEO, on-page optimization, structured data, Core Web Vitals, and content strategy. | Starts when your request matches |

## Claude Code add-ons

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| Trust Guard (mod) | mod | Holds ask-first actions until you press Proceed. Works in: Claude Code on your computer. File: `claude-code/mods/trust-guard` | Hook on every tool call: asks Proceed or Cancel before send, post, pay, schedule, connector delete or push. |
| Blast Radius (mod) | mod | Shows which files a risky shell command would touch. Works in: Claude Code on your computer. File: `claude-code/mods/blast-radius` | Hook on risky shell commands: shows what they can delete before they run. |
| Replay Theater (mod) | mod | Replays the file edits of the last turn. Works in: Claude Code on your computer. File: `claude-code/mods/replay-theater` | On request (/replay). Steps through the last turn's edits. |
| Coding skills (26) | code | API design, testing, security checklist, git workflow, frontend and backend patterns and more. Works in: Claude Code on your computer. File: `claude-code/ecc/skills` | Claude picks one when your request matches its description. |
| Coding agents (16) | code | Planner, architect, code reviewer, security reviewer, test and build helpers. Works in: Claude Code on your computer. File: `claude-code/ecc/agents` | Start only when you or Claude call them (no auto-start wording). |
| Coding commands (6) | code | Slash commands for planning, build fixes, clean-up, test coverage and saving sessions. Works in: Claude Code on your computer. File: `claude-code/ecc/commands` | On request: /plan-feature, /build-fix, /refactor-clean, /test-coverage, /save-session, /resume-session. |

## Tracking and sync

| Part | Kind | What it does | What runs by itself |
|---|---|---|---|
| My Claude Home (home page) | page | One page that links every part of your setup and shows each project's step, tasks and next action. Works in: A private artifact page that every place can open. File: `home-page/` | On request only. log-new-part adds each new part; check-home-numbers.js checks the numbers. |
| Brain sync (sync.js) | tool | Plans a two-way copy between the cloud brain and the copy on your computer; shows clashes side by side. Works in: A Claude Project thread linked to your computer. File: `sync/` | On request only (you say "sync"). Shows a plan and copies nothing without your yes. |
| Weekly standards check | routine | Checks each inventory row, reads new Claude release notes, proposes fixes. Works in: A Claude Project (scheduled task). File: `setup/routines.md` | Timed (weekly) after you approve it. Reports only. |
| Kit scripts | tool | Scan your setup, build your personal copy, install with undo, check for personal details, rebuild this page. Works in: Your computer (Node 18+). File: `scripts/` | Run on request: scan (read only), personalize, install (dry run first), undo, privacy scan, kit check. |
| Setup status | script | Shows the 12 setup steps as done, partly done, missing, ask or optional, with the next command for each. Works in: Any computer with Node (Claude Code, or a chat that can run commands). File: `scripts/setup-status.js` | Runs when you type /kit-setup or ask what you still need to set up; read only. |
| Export diff | script | Compares your live setup with your public copy since the last export, merges changes in with personal details swapped for placeholders, and holds back anything unsafe. Works in: Any computer or cloud session with Node, for someone who keeps a public copy of their setup. File: `scripts/export-diff.js` | Runs when the kit-export skill runs: after a System inventory row is added, or on a weekly routine you approve. Report mode changes nothing. |
| Doc sections | script | Turns a saved read of your Global Memory doc into one line per table row, so the inventory and Project standard can be compared run to run. Works in: Any place that can run Node. File: `scripts/doc-sections.js` | Runs inside the kit-export skill. |
| `brain-publish` | skill (made for this setup) | Checks the second brain, rebuilds the layer view, republishes the map page and syncs changed files to the PC copy. | Starts when your request matches |
| `confidence-check` | skill (made for this setup) | Scores the user's Claude setup against 4 to 6 current public Claude setups on 8 fixed points and lists the gaps. | Starts when your request matches |
| `kit-export` | skill (made for this setup) | Compares the user's live Claude setup (skills, rules, memory doc tables, tools) with their public setup repository, and brings the repository up to date with personal details removed. | Starts when your request matches |
| `kit-setup` | skill (made for this setup) | Shows what parts of the supers-claude-setup kit the user has and lacks, then walks them one step at a time to a full setup. | Starts when your request matches |
| `log-new-part` | skill (made for this setup) | Records a new or changed part of the user's Claude system in the inventory, the home page, the second brain and the tracker (each one only if the user has it). | Starts when your request matches |
| `sync-check` | skill (made for this setup) | Runs the supers-claude-setup sync and drift checks in one pass and shows one results table: rebuild, install dry run, drift scan and setup status. | Starts when your request matches |
| `syncing-project-status` | skill (made for this setup) | Updates every place that holds a project's status in one pass after a decision or finished step. | Starts when your request matches |

