# Spec: Turn the link tree into a client-winning page

Status: ready-for-agent

## Problem Statement

Oleksandr's link tree tells a visitor what he does ("I fix, secure, and ship AI-built apps") but gives a potential client nothing to judge him by: no past work, no proof from people who worked with him, and no direct way to reach him. The only hiring path is Upwork, and his Upwork profile is currently set to private, so a logged-out visitor may land on a dead end. He also has no way to know whether the site brings anyone to him, and search engines see the page as an anonymous list of links.

## Solution

A visitor who lands on the link tree can email Oleksandr in one click. The email address is hidden from scrapers. A new "Case studies" page shows four real projects, each with an image and a short problem, work and result story, and a downloadable sample security review. It also shows four dated testimonials whose authors anyone can verify on LinkedIn. Search engines get structured data that identifies the page as Oleksandr's, plus a sitemap. Privacy-friendly analytics count page views and the clicks that matter (email, Upwork, case studies).

## User Stories

1. As a potential client, I want an "Email me" button at the top of the link tree, so that I can contact Oleksandr directly without creating an Upwork account.
2. As a potential client, I want clicking "Email me" to open my mail app with Oleksandr's address filled in, so that I don't have to copy anything.
3. As a potential client on a phone, I want the email button to be as easy to tap as the other links, so that contacting him is effortless on mobile.
4. As Oleksandr, I want my email address absent from the raw HTML, so that scrapers don't harvest it and flood me with spam.
5. As a visitor with JavaScript disabled, I want the other contact links (Upwork, Telegram, LinkedIn) to keep working, so that I can still reach him.
6. As a potential client, I want "Hire me on Upwork" right after the email button, so that I can hire him with Upwork's payment protection if I prefer.
7. As a potential client, I want a "Case studies" link near the top of the link tree, so that I can see his work before deciding to contact him.
8. As a returning visitor, I want the social links, the Security Checklist and Certificates to stay where I expect them, so that the page still works as a link tree.
9. As a potential client, I want a case studies page listing four projects in a clear order (ShieldView AI, Slyce, ODP, then the pre-launch security review), so that I see his strongest product work first.
10. As a potential client, I want each case study to show an image of the product, so that I can tell at a glance what kind of work it was.
11. As a potential client, I want each case study to say what the problem was, what he built, and which technologies he used, in about three sentences, so that I can judge fit quickly.
12. As a non-technical founder, I want the case studies in plain English, so that I understand what he did without knowing the stack.
13. As a founder with an AI-built app, I want to download a real sample of his pre-launch security review as a PDF, so that I know exactly what I'd be buying.
14. As Oleksandr, I want the sample review PDF at a stable public URL, so that I can share it directly in proposals and messages.
15. As a potential client, I want to read testimonials from people who managed or worked with him, so that I trust the claims on the page.
16. As a sceptical client, I want each testimonial to show the author's name, title and year, and to link to where I can verify it, so that I know it's genuine.
17. As a potential client, I want testimonials ordered newest first, so that I see the most recent opinion of his work first.
18. As a potential client, I want the case studies page to look like the rest of the site, so that it feels like one coherent profile.
19. As a visitor on the case studies page, I want a clear way back to the link tree, so that I can reach his other profiles.
20. As a potential client on the case studies page, I want an "Email me" call to action at the end, so that I can act right after reading.
21. As a visitor on a slow connection, I want case study images served as responsive WebP and loaded lazily, so that the page loads fast.
22. As a visitor using a screen reader, I want headings, image alt text and link text that make sense out of context, so that the page is usable without sight.
23. As someone sharing the case studies link, I want a proper title, description and preview image when the link unfurls in chat or social media, so that the share looks professional.
24. As Oleksandr, I want search engines to understand that the site belongs to me and links to my GitHub, LinkedIn, Upwork and other profiles, so that searches for my name show my site and profiles together.
25. As Oleksandr, I want a sitemap listing every public page, so that search engines find the case studies and certificates pages.
26. As Oleksandr, I want to see how many people visit each page, so that I know whether the site gets traffic.
27. As Oleksandr, I want to see how many visitors click Email, Upwork and Case studies, so that I know whether the site brings me work.
28. As a privacy-conscious visitor, I want the analytics to set no cookies and need no consent banner, so that the site doesn't track me.
29. As Oleksandr, I want all case study and testimonial content in one data module, so that adding a new project later is a matter of adding one entry.
30. As Oleksandr, I want the build to fail loudly if a case study references a missing image, so that I never publish a broken card.
31. As Oleksandr, I want a single `npm test` command that builds the site and checks the result, so that I can confirm a change didn't break the page before pushing.
32. As Oleksandr, I want existing public URLs (link tree, certificates, certificate images, badges) to keep working unchanged, so that links I've already shared don't break.
33. As a visitor, I want the analytics to keep working on the certificates page too, so that Oleksandr sees traffic across the whole site.

## Implementation Decisions

- **New page: case studies (`work.html`).** It is a third Vite entry next to the link tree and the certificates page. Like the certificates page, it is rendered at build time into plain HTML, so it works without JavaScript, from a new data module. The existing build-time HTML rendering in the Vite config is the pattern to reuse; it should be generalised rather than copied.
- **Data module shape (case studies + testimonials).** It holds two exported lists:
  - case study: `title`, `role`, `problem`, `work`, `stack` (list of names), `image` (source image), optional `link` (`{ label, href }`, used by the security review for its PDF).
  - testimonial: `quote`, `author`, `title`, `relationship` (e.g. "managed Oleksandr directly"), `year`, `source` (`{ label, href }`).
  - Order in the module is display order.
- **Case study images.** They are imported through `vite-imagetools` like the slider stills, so they come out as responsive WebP with explicit width and height and are lazy-loaded. A missing image file must fail the build. For now the 640px copies from the Upwork portfolio are used (see Further Notes), and full-size exports will replace them later without code changes. The ShieldView image is used as-is (the owner confirmed it is fine to show).
- **Case studies, in order.**
  1. ShieldView AI: case management with role-based access, real-time GraphQL subscriptions, an evidence viewer, AI analysis and MFA (React, TypeScript, NestJS).
  2. Slyce: auto loan platform; sign-in with AWS Cognito and SMS MFA, a GraphQL data layer, and a shared component library (React, TypeScript, GraphQL).
  3. ODP (Oxford Data Plan): Next.js data dashboards with Highcharts, reusable table, chart and filter components, plus SEO and page-speed work.
  4. Pre-launch security review of an AI-built Next.js app: a sample review of a public open-source app (v0, Next.js 15, Supabase, Gemini). It produced 7 findings ranked by risk, including a critical framework flaw fixed by a single version upgrade and an AI endpoint any signed-up user could call without limits. It links to the PDF.
  Copy is adapted from the Upwork portfolio descriptions, about three sentences each, in plain English.
- **Sample review PDF.** It is served as a static file at `/oleksandr_morozov/production/work/ai-app-security-review-sample.pdf`. This URL is a public contract: once shared, the file must never be renamed (the same rule as certificates).
- **Testimonials, newest first, years shown.**
  1. Mike Hawker, 2026, a senior colleague who did not manage Oleksandr directly: "Oleksandr is not only an incredibly talented developer, but also a genuinely great person. He's hardworking, positive, dependable, and a pleasure to work with. He had a crucial role in our frontend development and always brought his best. I'd work with him again in a heartbeat."
  2. Yaron Schneider, Lead Software Developer at Shiji, 2024, who managed Oleksandr directly: "As a senior developer he was successfully leading the frontend development on the team with responsibility, providing creative quality solutions on time. Oleksandr showcased on several occasions his ability to quickly learn and master new fields, topics and technologies."
  3. Yonathan Ityel, ex-CPO at Core8, 2024, who managed Oleksandr directly: an excerpt, with cuts marked "…": "I had the pleasure of working closely with Alexander for the past 2.5 years, and during this time, you consistently demonstrated an exemplary work ethic and a passion for excellence. … I highly recommend you to any organization seeking a talented and dedicated professional."
  4. An Upwork client, 2018, 5★: "Alexandr is a super contractor. Very professional with great communication. His management skills are astounding, he always went above and beyond the task."
  The LinkedIn testimonials link to the public LinkedIn profile, and the Upwork one links to the Upwork profile. Quotes are verbatim, including the authors' spelling of his name.
- **Link tree changes.** The new link order is: Email me (primary, visually distinct), Hire me on Upwork, Case studies, Security Checklist, GitHub, Gists, LinkedIn, Telegram, Facebook, Pinterest, Goodreads, Certificates. The Email and Case studies links need new icons, in the existing inline SVG sprite style. No services block is added.
- **Email obfuscation.** The address never appears in the built HTML, either as plain text or as a plain `mailto:`. The page ships the address in split or encoded parts, and a small script assembles the `mailto:` link at runtime. Without JavaScript, the Email item stays hidden (or inert), and the other contact links remain.
- **Analytics.** GoatCounter, site code `morozander` (endpoint `https://morozander.goatcounter.com/count`), loaded async from `https://gc.zgo.at/count.js`. The scheme is explicit, not protocol-relative. The endpoint lives in one constant or attribute shared by all three pages. Click events are tracked for Email, Upwork and Case studies using GoatCounter's click-event mechanism, with stable event names (`email`, `upwork`, `case-studies`). No cookies, no consent banner.
- **Search engines.** JSON-LD `Person` markup goes on the link tree: name, job title, url, image, and `sameAs` for Upwork, GitHub, LinkedIn, Telegram, Facebook, Pinterest, Goodreads and Credly. It is generated from the same data as the links where practical, so the two cannot drift. A `sitemap.xml` lists the link tree, case studies and certificates pages under the canonical `https://morozander.github.io/oleksandr_morozov/production/` URLs. `robots.txt` points to the sitemap.
- **Case studies page metadata.** It gets a canonical URL, a title, a description, and Open Graph tags reusing the existing share image. It has a back link to the link tree and an "Email me" call to action at the end.
- **No new runtime dependencies.** No change to deployment or public URLs: everything stays under `/oleksandr_morozov/production/`.

## Testing Decisions

- **One seam: the built site.** `npm test` runs the production build and then a test file, using Node's built-in test runner with no new dependencies. The test reads the HTML, XML and files in the build output. It tests only what a visitor or crawler receives, never how the HTML was generated. This is the highest seam available and the only one needed.
- **What the tests assert:**
  - The case studies page exists, lists exactly the four case studies in order, and every case study has a WebP image that exists in the output with explicit dimensions.
  - The security review case study links to the PDF, and the PDF exists at the public URL.
  - There are four testimonials in order, each with an author, title, year and a verification link.
  - The link tree has the links in the specified order, and the Case studies link points at the case studies page.
  - The owner's email address does not appear in any built HTML file, as plain text or as `mailto:`.
  - The JSON-LD on the link tree parses as JSON and contains `@type: Person` and the expected `sameAs` profiles.
  - `sitemap.xml` lists all three pages, and `robots.txt` references it.
  - Every HTML page includes the GoatCounter script with the explicit `https` endpoint.
  - The Email, Upwork and Case studies links carry the agreed event names.
- **Good tests here** check rendered output against what the spec promises, so they survive a refactor of the rendering code. They do not snapshot whole pages.
- **Prior art:** none in the repo; there are no tests today. The build-time certificates rendering is the closest analogue for what the output looks like.

## Out of Scope

- A "what I do" services block on the link tree.
- An open-source block (types-belt, utils-belt, hooks-belt) or any data fetched from GitHub or npm at build time.
- A weekly scheduled rebuild.
- A link-checking CI job.
- A blog, a `/now` page, or any content that needs regular updates.
- A Cal.com or booking link, and a contact form or backend.
- A custom domain (a separate, later change).
- A Ukrainian translation.
- Full-size case study images (they will replace the 640px stand-ins later, with no code change).

## Further Notes

- **Assets** are kept next to this spec in `.scratch/work-page/assets/`. Copy them into the source tree during implementation:
  - `shieldview.jpg`, `slyce.jpg`, `odp.jpg`: 640×480 covers from the Upwork portfolio.
  - `security-review-page-1.png`: 910×1287 first page of the report. Prefer it over `security-review.jpg` (452×640) as the security review cover.
  - `pre-launch-security-review-sample.pdf`: the sample report, 2 pages.
- **Email address** to obfuscate: `mopoz07@gmail.com`. The test asserts its absence from the built HTML, so the test must assemble the address from parts too, never store it whole in a committed file.
- **Owner's to-dos outside the code:** set the Upwork profile visibility to Public; delete the duplicate "Pre-launch security review" tile in the Upwork portfolio; export the full-size case study images later.
- **Branch:** `feat/work-page`, cut from `master` (not from `chore/ai-tooling`). One PR.
- **README** needs a short "Add a case study" section alongside "Add a slide" and "Add a certificate".
