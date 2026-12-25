# 03: The other three Services

**What to build:** Add the other three Services to the Services page, after the Pre-launch security review and in this order, worded to match the Upwork profile description:

1. Fixing and finishing AI-built apps: links the ShieldView AI and Slyce Case studies
2. Adding LLM features and agent workflows (assistants, search over your own data, tool calling, cost limits and evals): text only, no Case study yet
3. Taking over a Next.js or NestJS codebase: links the ODP Case study

Each Service has its own heading and one or two plain-English lines. See the spec: `.scratch/services-page/spec.md`.

**Blocked by:** 02 (Services page with the first Service and all actions).

**Status:** done (feat/services-page, not yet committed)

- [x] The Services page shows four Services, each under its own heading, in the order above
- [x] Every `work.html#<id>` link on the page resolves to an element with that id on the built Case studies page (checked by a test)
- [x] The Services page test checks the four Service names in order
- [x] `npm test` passes
