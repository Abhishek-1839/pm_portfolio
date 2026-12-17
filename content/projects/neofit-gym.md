## The brief

Pick a small business and build its website front end with Claude. The point was not the pages alone: it was to build reusable tooling around them (a design system, structured content, a subagent and a custom skill) and prove that each one works. I chose Neofit Gym in Seoni, Madhya Pradesh.

## What I did and decided

- **Planned first.** Used planning mode to describe every page section by section, with the scope held to the front end.
- **Design system with a paper trail.** Reference sites → numbered style rules → design tokens → components, so any value on screen traces back to a reason.
- **Structured content.** Gym data lives in one JSON file with a schema and custom rules, such as no two classes in a category overlapping.
- **Compliance subagent.** A read-only reviewer that checks the CSS against the style rules and cannot edit anything.
- **Custom skill.** Resizes and converts photos to responsive WebP with a JPEG fallback.

## Proof that the tooling works

| Test | Result |
|---|---|
| Broke the class schedule on purpose | Validation failed and named the two clashing classes |
| Planted 3 style violations | The subagent found all 3, and none on the clean file |
| Ran the image skill on 8 photos | 6.52 MB → 1.08 MB across all responsive sizes |
| Asked a fresh session for a Trainers page | It followed the project rules without being told them again |

## Cost

Two Claude Code sessions: the main build and the fresh-session test. I tracked tokens and cost for both.

## Scope

Front end only. No database, deployment or AI evaluation, which the brief left for a later assignment.
