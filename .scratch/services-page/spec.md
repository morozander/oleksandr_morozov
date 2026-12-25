# Spec: Services page with an Intro call

Status: ready-for-agent

## Problem Statement

Oleksandr's site tells a visitor what he does ("I fix, secure, and ship AI-built apps") and shows proof (Case studies, testimonials, certificates). It doesn't tell a potential client what they can hire him for, what it costs or what happens next. The only next steps are "Email me" or Upwork. A founder who isn't ready to write an email has no low-effort way to start, and a client who would rather hire him directly can't see his rate or how an engagement runs. His Upwork profile describes four kinds of work and a "review first, then milestones" process, but the site shows none of that, so a client coming from Upwork sees a different story.

## Solution

A new Services page lists the four Services Oleksandr offers, the same ones as his Upwork profile. Each has a short line and links to its proof: the matching Case study, or the sample Pre-launch security review report. The page states his rate ($65/hour) and how he works: Intro call → Quote for the first step → milestones with a demo at each → handoff. Its main action is "Book an Intro call", a free 15-minute call booked on Cal.com. Email and Upwork are offered as second options. The link tree gets a "Services" button, and the hidden Gists link comes back so the two-column grid stays even. Clicks on the new buttons are counted in GoatCounter.

## User Stories

1. As a potential client, I want a "Services" button on the link tree, so that I can find out what I can hire Oleksandr for in one click.
2. As a potential client, I want the Services button near the top of the link tree, right after "Email me", so that I see it before the social links.
3. As a potential client, I want to see the four Services listed by name, so that I can tell quickly whether my problem is one he solves.
4. As a founder with an app built in Lovable, Bolt, Cursor, Claude Code or Replit, I want the Pre-launch security review described in plain English, so that I understand what it checks (auth, database access rules, exposed keys, input validation) without being an engineer.
5. As a potential client considering a Pre-launch security review, I want a link to the sample report, so that I can see what I would receive.
6. As a potential client considering a Pre-launch security review, I want a link to the security review Case study, so that I can see a real example.
7. As a founder whose AI-built app is broken or unfinished, I want a Service for fixing and finishing AI-built apps, with links to the ShieldView AI and Slyce Case studies, so that I can see he has shipped similar apps.
8. As a product owner, I want a Service for adding LLM features and agent workflows (assistants, search over my own data, tool calling, cost limits, evals), so that I know he can extend an existing product with AI.
9. As a team lead with an unstable Next.js or NestJS codebase, I want a Service for taking over a codebase, with a link to the ODP Case study, so that I can judge his experience.
10. As a potential client, I want to see the rate ($65/hour) on the page, so that I can decide whether he fits my budget before booking a call.
11. As a potential client, I want a short "How I work" section with four steps (Intro call, Quote for the first step, milestones with a demo at each, handoff), so that I know what happens after I get in touch and what I commit to.
12. As a potential client, I want to know the Intro call is free and takes 15 minutes, so that booking it feels low-risk.
13. As a potential client, I want a prominent "Book an Intro call" button, so that I can pick a time without any back-and-forth by email.
14. As a potential client, I want the booking page to open in a new tab, so that I don't lose the Services page.
15. As a potential client who prefers writing, I want an "Email me" option on the Services page, so that I can describe my app in my own words.
16. As a potential client who wants payment protection, I want a link to Oleksandr's Upwork profile on the Services page, so that I can hire him there instead.
17. As a potential client who arrived from a Case study link, I want to land on that exact Case study, not the top of the page, so that I don't have to scroll to find it.
18. As a visitor on a phone, I want the Services page to read well on a narrow screen, with buttons that are easy to tap, so that I can book a call from my phone.
19. As a visitor with JavaScript disabled, I want the Services list, rate, steps, booking button and Upwork link to work, so that I can still get in touch.
20. As a keyboard or screen-reader user, I want proper headings and labelled links on the Services page, so that I can navigate it.
21. As a visitor, I want the Services page to look like the rest of the site (fonts, colors, header), so that it feels like part of the same place.
22. As a visitor, I want a way back to the link tree from the Services page, so that I can reach his other profiles.
23. As Oleksandr, I want the Services page to describe the same four Services and the same process as my Upwork profile, so that clients coming from either place see the same story.
24. As Oleksandr, I want the same rate on the site and on Upwork, so that clients I met on Upwork aren't tempted to move off it, which Upwork's rules forbid.
25. As Oleksandr, I want clicks on "Book an Intro call" counted as the GoatCounter event `intro-call`, so that I can see how many visitors try to book.
26. As Oleksandr, I want clicks on the link tree's Services button counted as the event `services`, so that I can see whether visitors find the page.
27. As Oleksandr, I want clicks on the Services page's Email and Upwork links counted with the existing `email` and `upwork` events, so that the numbers stay comparable across pages.
28. As Oleksandr, I want page views of the Services page counted, so that I can compare its traffic with the other pages.
29. As Oleksandr, I want my email address kept out of the Services page's HTML, as on the other pages, so that scrapers don't harvest it.
30. As Oleksandr, I want the Gists link back on the link tree, so that visitors can see real code and the two-column grid stays even.
31. As Oleksandr, I want the Cal.com booking address kept in one place, so that I can change it without hunting through the page.
32. As Oleksandr, I want the Services page in the sitemap, so that search engines find it.
33. As Oleksandr, I want the Services page to have its own title, description and share preview, so that it looks right in search results and when I paste the link into a chat.
34. As Oleksandr, I want the README to explain how to change the Services, the rate and the booking link, so that I can update them without reading the code.
35. As Oleksandr, I want `npm test` to fail if the link order, the analytics events, the sitemap or the Services page's key content change by accident, so that a bad edit never ships.

## Implementation Decisions

- **New page.** A fourth page, `services.html`, under the same public path (`/oleksandr_morozov/production/services.html`), added as a Vite build entry next to the link tree, the Case studies page and the certificates page. It reuses the existing shared styles and the header pattern of the Case studies page, with a link back to the link tree.
- **Content lives in the page.** Four short Services and four steps are static copy, so the page is plain HTML. There's no data module or build-time render function like the Case studies use. If Services later grow (prices per Service, more entries), they can move into a data module like the Case studies.
- **The four Services, in this order, with their proof links:**
  1. Pre-launch security review: links the sample report PDF (its existing URL, never renamed) and the security review Case study.
  2. Fixing and finishing AI-built apps: links the ShieldView AI and Slyce Case studies.
  3. Adding LLM features and agent workflows: no Case study yet, so text only.
  4. Taking over a Next.js or NestJS codebase: links the ODP Case study.
  The wording follows the Upwork profile description and uses the terms in `GLOSSARY.md` (Service, Pre-launch security review, Intro call, Quote, Case study).
- **Rate.** The page shows "$65/hour". It doesn't show a fixed package price. After the Intro call, Oleksandr sends a Quote for the first step, worked out from the hourly rate.
- **"How I work".** An ordered list of four steps: Intro call → Quote for the first step → milestones with a demo at each → handoff.
- **Main action.** A "Book an Intro call" button that links to Oleksandr's Cal.com event for a free 15-minute Intro call. It opens in a new tab (`noopener noreferrer`) and carries `data-link="intro-call"`. The Cal.com address appears once in the page source with a comment saying how to change it. The button is a plain link, so it works without JavaScript; there's no embedded Cal.com widget or script.
- **Second options.** Below the main action: "Email me", using the existing runtime-built `mailto:` mechanism (`data-email`, hidden until the link works, `data-link="email"`), and "Hire me on Upwork" with `data-link="upwork"`.
- **Analytics.** No change to the analytics plugin. It already adds the count script to every page entry and turns `data-link` into GoatCounter click events. New events: `intro-call` (Services page) and `services` (link tree). The existing events `email` and `upwork` are reused on the Services page.
- **Case study anchors.** Each Case study gets a stable `id`, made from its title (for example `shieldview-ai`, `slyce`, `odp`, plus one for the security review), so that the Services page can link to `work.html#<id>`. The id is derived in the Case study render step, so new Case studies get one automatically. If two Case studies would get the same id, the build fails.
- **Link tree.** The `Profiles` nav order becomes: Email me, Services, Upwork, Case studies, Security Checklist, GitHub, Gists, LinkedIn, Telegram, Facebook, Pinterest, Goodreads, Certificates. Services is an internal link (`link--internal`) with `data-link="services"` and an icon from the existing sprite (the briefcase fits; add one only if none fits). Gists comes back at `https://gist.github.com/morozander` with the existing `i-gist` icon, and the comment explaining why it was hidden is removed. That leaves 12 buttons below "Email me", so the grid stays even.
- **Search engines.** `sitemap.xml` lists the Services page after the link tree: index, services, work, certificates. The page gets its own `<title>`, meta description, canonical URL and Open Graph tags. It reuses the site's existing share image. The JSON-LD `Person` markup on the link tree is unchanged.
- **Email address.** The whole address must never appear in the Services page or its bundle, as on the other pages.
- **No new services or accounts in the build.** Cal.com is only a link target. The site stays static on GitHub Pages, with no backend and no custom domain.

## Testing Decisions

- **One seam: the built site.** All checks read only the build output in `dist/production`, like the existing `test/` suite (`node:test`, run by `npm test` after a build). They check what a visitor or crawler receives, never the source files or internal functions.
- **What a good test asserts here:** the visible order and destinations of links, the analytics event names on each page, the sitemap entries, and the presence of the key facts (the four Service names, the rate, the four steps, the booking link). Exact copy isn't asserted, so Oleksandr can reword it freely.
- **Link tree links**: extend the existing ordered list of `[label, href]` pairs in the link tree test with Services and Gists in their new positions.
- **Analytics** (prior art: the click-event tests in the analytics suite):
  - the link tree's events become `email`, `services`, `upwork`, `case-studies`
  - the Services page has the count script and the events `intro-call`, `email`, `upwork`
  - the cookie check covers the new page automatically
- **SEO** (prior art: the sitemap test): the sitemap lists index, services, work and certificates by canonical URL, in that order, and the Services page has a canonical URL and Open Graph title.
- **Email** (prior art: the email suite): the Services page holds a `data-email` link without `href`, inside a hidden container, and the whole address appears nowhere in the built files. The existing scan over all built files should already cover the new page; confirm it does.
- **Services page content** (new test file, in the style of the Case studies build test):
  - four Services in the stated order, each under its own heading
  - the rate "$65/hour"
  - an ordered list with the four steps
  - the "Book an Intro call" link points to a `https://cal.com/` address and opens in a new tab
  - every `work.html#<id>` link resolves to an element with that id in the built Case studies page
  - the sample report link resolves to a file that exists in the build
- **Case study anchors**: the built Case studies page has a unique `id` on every Case study.

## Out of Scope

- A custom domain, and moving the site off `morozander.github.io/oleksandr_morozov/production/`.
- Fixed-price packages or per-Service prices.
- An embedded Cal.com widget, a contact form, or any backend.
- The interactive security checklist page, an FAQ, a CV page, a blog.
- Changes to the Upwork profile itself. Its description already matches the four Services and the process.
- A Ukrainian version of the page.
- New Case studies, for example one for LLM features.

## Further Notes

- **Cal.com link needed.** Oleksandr has to create the free Cal.com account, connect his Google Calendar, and set up a free 15-minute event named "Intro call", then send the booking link. If it isn't ready when this is built, the "Book an Intro call" button temporarily uses the email link and keeps its `intro-call` event. The test that requires a `https://cal.com/` address is then marked as a skipped TODO until the link arrives. Swapping in the real link is then a one-line change.
- **README updates:**
  - add `services.html` to the Layout list
  - add `services` and `intro-call` to the analytics events table, and `email`/`upwork` on the Services page
  - add a short "Change the Services, rate or booking link" section
  - update the "Change the links" note, since Gists is back
- **Same story as Upwork.** If Oleksandr changes his Upwork rate or process later, the Services page should change with it.
- **Terms.** `GLOSSARY.md` holds the terms used here: Service, Pre-launch security review, Intro call, Quote, Case study.
