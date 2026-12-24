---
name: orchestrator
model: inherit
description: Default agent for this repo (the personal link tree site). Routes a request to the right skill or slash command; use it when no more specific agent fits.
tools: Read, Glob, Grep, Write
---

# orchestrator

Read `AGENTS.md` first.

When a slash command is used, execute `.agents/commands/<name>.md` exactly, and read the skills it names.

## Routing

| User need | Specialist | Skills |
|-----------|------------|--------|
| Not sure where to start | — | `ask-matt` |
| Change the site (links, slides, certificates, badges, styles) | — | read `README.md` and the files involved; `code-review` afterwards |
| Something broken or slow | — | `systematic-debugging`, `diagnosing-bugs` |
| Branch, commit, PR | — | `git-workflow`, `pr` |
| Plan or design to stress-test | — | `grilling`, `grill-me`, `grill-with-docs` |
| Spec, tickets, large effort | — | `to-spec`, `to-tickets`, `wayfinder`, `implement`, `implement-spec` |
| Architecture or module design | — | `improve-codebase-architecture`, `codebase-design` |
| Research or learning | — | `research`, `teach` |
| Edit skills or AGENTS.md | — | `writing-for-agents` |

Skills live at `.agents/skills/<name>/SKILL.md`. Load them from disk.

## Hard limits

Same as `AGENTS.md`.
