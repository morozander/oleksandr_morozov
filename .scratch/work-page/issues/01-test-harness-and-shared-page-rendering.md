# 01: Test harness and shared page rendering

**What to build:** A single `npm test` command that runs the production build and then checks what a visitor or crawler receives, using Node's built-in test runner (no new dependencies). The first tests pin down today's behaviour so later tickets can't break it. In the same ticket, generalise the build-time rendering that fills the certificates page into a reusable "render this page from data" step that a second page can plug into. Visitors see no change. See `.scratch/work-page/spec.md` (Testing Decisions, Implementation Decisions).

**Blocked by:** None (can start immediately).

**Status:** done (feat/work-page 0bf4ce3)

- [ ] `npm test` builds the site and runs the tests against the build output; it exits non-zero on any failure
- [ ] Tests assert that the certificates page still renders every certificate group with its count, and the badges section
- [ ] Tests assert that the link tree has its current links, in their current order
- [ ] Tests assert that existing certificate and badge image URLs are still present in the output under the same paths
- [ ] Certificates rendering goes through the new shared page-rendering step, and the built certificates HTML is unchanged apart from whitespace
- [ ] Tests read only the built output (HTML, XML, files), never the rendering code
- [ ] README and AGENTS.md mention `npm test` (AGENTS.md currently says there are no test scripts)
