# 02: Services page with the first Service and all actions

**What to build:** A new Services page at `/oleksandr_morozov/production/services.html`, built as a fourth page entry and styled like the Case studies page, with a link back to the link tree. It shows:

- the **Pre-launch security review** Service, linking the sample report PDF (its existing URL) and the security review Case study (by its anchor from 01)
- the rate, "$65/hour"
- a "How I work" ordered list: Intro call → Quote for the first step → milestones with a demo at each → handoff
- a prominent "Book an Intro call" button for the free 15-minute Intro call. Until the Cal.com link exists (ticket 05), it uses the runtime-built email link and keeps `data-link="intro-call"`. The booking address sits in one place in the page, with a comment saying how to change it.
- "Email me", using the existing hidden-address `mailto:` mechanism with `data-link="email"`, and "Hire me on Upwork" with `data-link="upwork"`, as second options

The page gets its own title, meta description, canonical URL and Open Graph tags, reusing the site's share image. It is listed in `sitemap.xml` as index, services, work, certificates. Page views and clicks are counted by the existing analytics plugin; the plugin itself doesn't change. Copy uses the `GLOSSARY.md` terms. See the spec: `.scratch/services-page/spec.md`.

**Blocked by:** 01 (Stable anchors on Case studies).

**Status:** done (feat/services-page, not yet committed)

- [x] `npm run build` produces `services.html` under the production path
- [x] The page shows the Pre-launch security review Service, the $65/hour rate and the four steps in order
- [x] The sample report link and the Case study link both resolve: the PDF exists in the build, and the anchor exists on the built Case studies page
- [x] "Book an Intro call", "Email me" and "Hire me on Upwork" are present; the page's click events are `intro-call`, `email`, `upwork`
- [x] The whole email address appears nowhere in the built page or its bundle
- [x] With JavaScript disabled, the Service, rate, steps and Upwork link still show and work, and no broken email link shows
- [x] The page reads well and its buttons are easy to tap on a 375px-wide screen
- [x] The sitemap lists index, services, work, certificates by canonical URL; the page has a canonical URL and an Open Graph title
- [x] A new test file checks the page's key facts (not its exact wording); the analytics, SEO and email tests cover the new page. A test requiring a `https://cal.com/` booking link exists, marked as a skipped TODO for ticket 05
- [x] README: `services.html` added to Layout; `intro-call` added to the analytics table, plus `email` and `upwork` on the Services page
- [x] `npm test` passes
