# The project lifecycle: 8 steps

Every project moves through the same 8 steps, like a recipe card: the dish changes, but the card has the same parts. Claude says which step a project is on at the start of each chat, and keeps one short state note so a new chat can pick up where the last one stopped.

![The 8-step lifecycle](diagrams/lifecycle.png)

| # | Step | What happens | Skills that help | Done when |
|---|---|---|---|---|
| 1 | Start | Make the project and give it the framework | `project-starter` | "Where are we in the lifecycle?" gets the step and the goal |
| 2 | Ask | Say what you want; Claude asks questions one at a time | `interview-me` | You say "happy" with the summary |
| 3 | Research | Claude asks "Research it, or do you know?", then finds current, sourced facts | `project-kickoff`, `researching-new-fields`, `market-research` | A dated, sourced brief exists |
| 4 | Decide | Borrow, build your own, or mix; compare the options | `council`, `product-lens`, competitive skills | A decision is in the state note or a decision record |
| 5 | Design | Draw the plan and name a real bar to beat | `designing-systems`, `diagram-design`, `project-design-system` | A design with diagrams and a named bar |
| 6 | Build | Make it in small steps, each with a check and an undo | `skill-creator-plus` (skills), coding agents and commands (code) | Each step's check passes |
| 7 | Check | A separate critic judges it blind against the bar; facts are checked | `gauntlet-loop`, `fact-checking-deliverables`, `santa-method` | The critic picks your work |
| 8 | Review | Look back: patterns, skill ideas, what to keep | `thread-review`, `re-evaluating-projects` | Proposals shown; state note updated |

The state note holds, in this order: goal, current step, what is next, decisions, what is done. Next stays near the top. If the project has a `decisions/` folder, the note links to it and lists only decisions that span the project. In a Claude Project it is project memory or `STATE.md` in the project files. In Claude Code it is `STATE.md` in the project folder.

Example: "Start a project for a family recipe app." Step 1 writes the starter text. Step 2 asks who will use the app. Step 3 asks whether to research recipe formats. Step 5 draws the screens. Step 7 compares them blind with a well-known recipe site.
