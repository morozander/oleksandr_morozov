# oleksandr-morozov — IDE guide

## What this project is

A software app: Oleksandr Morozov's personal link tree, a static site built with [Vite](https://vite.dev) (Sass, `vite-imagetools`). It has two pages: the link tree (`src/index.html`, with links, a game and a quote slider) and a certificate gallery (`src/certificates.html`, rendered at build time from `src/js/certificates.js` and `src/js/badges.js`). Pushing to `master` runs `.github/workflows/static.yml`, which builds the site and deploys `dist/` to GitHub Pages.

Public URL: https://morozander.github.io/oleksandr_morozov/production/index.html

## Single source of truth

Cursor and Codex read `AGENTS.md`. `.cursorrules` is a symlink to it. Claude Code reads `CLAUDE.md`, which is also a symlink to it. Edit **this file only** for root instructions.

## Your role

Maintain and extend the personal link tree site: links, slider quotes, certificates and badges.

## Runtime

```bash
npm install
npm run dev      # local server with live reload
npm run build    # production build into dist/
npm run preview  # serve the production build
npm test         # build, then check the output in dist/ (node:test, test/)
```

There is no lint script. Tests read only the built output; add assertions under `test/`.

## File map

```
.
├── AGENTS.md                 # this file (CLAUDE.md, .cursorrules → here)
├── .agents/
│   ├── agents/
│   │   └── orchestrator.md   # default router agent
│   ├── commands/<name>.md    # slash-command bodies (installed packs)
│   ├── skills/<name>/SKILL.md# skills (installed packs)
│   └── scripts/link.sh       # recreates .claude/ and .cursor/ adapters
├── .claude/                  # symlinks only (+ launch.json preview config)
├── .cursor/commands/         # symlinks only
├── .github/workflows/static.yml  # build + deploy to GitHub Pages
├── .scratch/<feature>/       # local issue tracker: specs and tickets
├── docs/agents/              # issue tracker, triage labels, domain-doc rules
├── index.html                # copied to dist/index.html; redirects to production/
├── vite.config.js            # build config: plugins, page entries
├── render/                   # build-time HTML rendering (certificates, case studies, testimonials), analytics
├── test/                     # npm test: checks on the built site
└── src/
    ├── index.html            # link tree
    ├── certificates.html     # certificate gallery
    ├── services.html         # Services, rate and the Book an Intro call button
    ├── work.html             # case studies and testimonials (data in js/work.js)
    ├── js/                   # main.js, slider.js, slides.js, certificates*.js, badges.js, work*.js, email.js
    ├── styles/               # Sass
    ├── img/slides/           # slider stills (→ responsive WebP at build)
    └── public/               # copied as-is into production/ (favicons, manifest, certificates, badges)
```

How to add a slide, a certificate or a Credly badge is in `README.md`.

## Slash commands

When the user invokes a command, read `.agents/commands/<name>.md` and execute it exactly, and read the skills it names.

| Command | Purpose |
|---------|---------|
| `/ask-matt` | Ask which skill or flow fits the current situation |
| `/code-review` | Review uncommitted changes |
| `/commit` | Generate a commit message from staged changes |
| `/create-branch` | Create a branch following naming conventions |
| `/create-pr` | Create a GitHub PR with a concise, file-specific description |
| `/grill-me` | Grill a plan or design without writing local docs |
| `/grill-with-docs` | Grill a plan and update glossary and ADRs as you go |
| `/handoff` | Compact the conversation into a handoff document |
| `/implement` | Implement a spec or set of tickets |
| `/implement-spec` | Implement a whole spec on one integration branch |
| `/improve-codebase-architecture` | Scan for deepening opportunities, then grill the one you pick |
| `/retro` | Suggest improvements to the agent environment after a session |
| `/setup-matt-pocock-skills` | Configure issue tracker, triage labels, domain doc layout (once per repo) |
| `/teach` | Teach a concept over multiple sessions |
| `/to-questionnaire` | Turn an open decision into a Markdown questionnaire |
| `/to-spec` | Turn the conversation into a spec on the issue tracker |
| `/to-tickets` | Break a plan or spec into tracer-bullet tickets |
| `/triage` | Move issues through triage roles |
| `/wait-what` | Re-pitch a message that did not land |
| `/wayfinder` | Plan a large effort as a map of decision tickets |

## How to work a session

1. There is no artifact dir; the source of truth is `src/`, `vite.config.js` and `README.md`. Read the relevant files before changing them.
2. Load skills from disk (`.agents/skills/<name>/SKILL.md`) rather than relying on memory.
3. In Cursor, the model *is* the orchestrator; `.agents/agents/` files are extra reads when a command says so.
4. In Claude Code, route to the matching subagent when one exists (`orchestrator` is the default).
5. After changing the site, run `npm run build` to check it still builds.

## Skill routing

| Situation | Skill |
|-----------|-------|
| Unsure which skill or flow fits | `.agents/skills/ask-matt/SKILL.md` |
| Reviewing changes | `.agents/skills/code-review/SKILL.md` |
| Designing module interfaces / seams | `.agents/skills/codebase-design/SKILL.md` |
| Hard bug or performance regression | `.agents/skills/diagnosing-bugs/SKILL.md` |
| Something broken, root-cause first | `.agents/skills/systematic-debugging/SKILL.md` |
| Terminology, glossary, ADRs | `.agents/skills/domain-modeling/SKILL.md` |
| Branches, commits, PRs | `.agents/skills/git-workflow/SKILL.md` |
| Writing a PR body | `.agents/skills/pr/SKILL.md` |
| Resolving a merge/rebase conflict | `.agents/skills/resolving-merge-conflicts/SKILL.md` |
| Stress-testing a plan | `.agents/skills/grilling/SKILL.md`, `grill-me`, `grill-with-docs` |
| Handing work to another agent | `.agents/skills/handoff/SKILL.md` |
| Implementing a spec or tickets | `.agents/skills/implement/SKILL.md`, `implement-spec` |
| Architecture improvement scan | `.agents/skills/improve-codebase-architecture/SKILL.md` |
| Watching for skill improvements during work | `.agents/skills/meta-task-observer/SKILL.md` |
| Throwaway prototype for a design question | `.agents/skills/prototype/SKILL.md` |
| Researching a question from primary sources | `.agents/skills/research/SKILL.md` |
| Session retrospective | `.agents/skills/retro/SKILL.md` |
| One-time repo setup for engineering skills | `.agents/skills/setup-matt-pocock-skills/SKILL.md` |
| Test-first work | `.agents/skills/tdd/SKILL.md` |
| Teaching a concept | `.agents/skills/teach/SKILL.md` |
| Decision someone else must answer | `.agents/skills/to-questionnaire/SKILL.md` |
| Spec / tickets / large-effort planning | `.agents/skills/to-spec/SKILL.md`, `to-tickets`, `wayfinder` |
| Issue triage | `.agents/skills/triage/SKILL.md` |
| Re-pitching an unclear message | `.agents/skills/wait-what/SKILL.md` |
| Editing skills, AGENTS.md or CLAUDE.md | `.agents/skills/writing-for-agents/SKILL.md` |

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature>/`, committed with the repo. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five roles, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.

## Hard limits

- Don't rename existing files in `src/public/img/certificates/` or `src/public/img/badges/`: their URLs are shared directly.
- Nothing built is committed: `dist/` is gitignored, and CI builds and deploys on push to `master`.
- Keep public URLs under `/oleksandr_morozov/production/`.
- Do not replace `CLAUDE.md` or `.cursorrules` with real copies — they must stay symlinks.
- Do not add copies of skill bodies under `.cursor/rules/` unless the user asks.

## Recreating adapters

From the repo root:

```bash
sh .agents/scripts/link.sh
```
