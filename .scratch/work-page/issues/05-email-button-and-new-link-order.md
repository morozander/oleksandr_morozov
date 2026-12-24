# 05: Email button and new link order on the link tree

**What to build:** Put an "Email me" button at the top of the link tree, styled as the main call to action, and reorder the links to: Email me, Hire me on Upwork, Case studies, Security Checklist, GitHub, Gists, LinkedIn, Telegram, Facebook, Pinterest, Goodreads, Certificates. The email address must never appear in the built HTML: it is assembled into a `mailto:` link by a small script at runtime. Without JavaScript, the email item is hidden or inert and every other link still works. Add new Email and Case studies icons in the existing inline SVG sprite style. Add an "Email me" call to action at the end of the case studies page. The address is in the spec's Further Notes.

**Blocked by:** 02 (Case studies page with the first case study).

**Status:** done (feat/work-page 86eca12)

- [ ] The link tree shows the links in the specified order; Case studies points at the case studies page
- [ ] Clicking "Email me" opens a `mailto:` link with the owner's address, on both pages
- [ ] The address appears in no built HTML file, neither as plain text nor as `mailto:`
- [ ] The test builds the address from parts; no committed file contains the whole address
- [ ] With JavaScript disabled, the page shows no broken email link, and the other links work
- [ ] The email button is visually primary, and is as easy to tap as the other links on mobile
- [ ] Tests assert the link order and that the address is absent
