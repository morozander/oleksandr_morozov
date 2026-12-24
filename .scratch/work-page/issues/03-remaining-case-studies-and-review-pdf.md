# 03: Remaining case studies and the sample review PDF

**What to build:** Add the other three case studies to the case studies page, in this order after ShieldView AI: Slyce, ODP (Oxford Data Plan), then the pre-launch security review of an AI-built Next.js app. Publish the sample review PDF at a stable public URL, and link to it from the security review case study. Copy follows the spec's Implementation Decisions. Add an "Add a case study" section to the README next to "Add a slide" and "Add a certificate", including the rule that the PDF must never be renamed.

**Blocked by:** 02 (Case studies page with the first case study).

**Status:** done (feat/work-page 1754845)

Assets in `.scratch/work-page/assets/`: `slyce.jpg`, `odp.jpg`, `security-review-page-1.png` (preferred cover for the security review), `pre-launch-security-review-sample.pdf`.

- [ ] The page lists exactly four case studies, in order: ShieldView AI, Slyce, ODP, the security review
- [ ] Each has a WebP image in the output with explicit dimensions
- [ ] The PDF is served at `/oleksandr_morozov/production/work/ai-app-security-review-sample.pdf`
- [ ] The security review case study links to that PDF, with link text that makes sense out of context
- [ ] The README explains how to add a case study
- [ ] Tests assert the order, the images, the PDF's existence and the link
