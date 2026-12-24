# 02: Case studies page with the first case study (ShieldView AI)

**What to build:** A new public page, `work.html`, rendered at build time into plain HTML from a new data module (case studies and testimonials, as shaped in the spec) through the shared page-rendering step from ticket 01. It shows one case study, ShieldView AI, with its image as responsive, lazy-loaded WebP. The page looks like the rest of the site, has a back link to the link tree, and has its own title, description, canonical URL and Open Graph tags (reusing the existing share image). See `.scratch/work-page/spec.md`. The image is `.scratch/work-page/assets/shieldview.jpg`, used as-is.

**Blocked by:** 01 (Test harness and shared page rendering).

**Status:** done (feat/work-page 8adcd9d)

- [ ] `work.html` is built at `/oleksandr_morozov/production/work.html`
- [ ] The ShieldView case study shows title, role, problem, work and stack in plain English, about three sentences
- [ ] Its image is WebP, exists in the output, and has explicit width and height and `loading="lazy"`
- [ ] A case study that points at a missing image fails the build
- [ ] The page has a back link to the link tree, plus a canonical URL, title, description and Open Graph tags
- [ ] Headings and alt text make sense to screen readers
- [ ] Tests cover all of the above against the build output
