# oleksandr_morozov

Personal link tree: https://morozander.github.io/oleksandr_morozov/production/index.html

Built with [Vite](https://vite.dev). Pushing to `master` runs the GitHub Action, which builds the site and deploys it to GitHub Pages. Nothing built is committed.

## Develop

```bash
npm install
npm run dev      # local server with live reload
npm run build    # production build into dist/
npm run preview  # serve the production build
npm test         # build, then check the built pages in dist/production/
```

Run `npm test` before pushing. It builds the site and checks what a visitor gets: the links and their order, the certificate groups and badges, the case studies and testimonials, that shared image and PDF URLs still exist, that the email address never appears whole in the built files, the search-engine markup and the analytics script. The tests live in `test/` and read only the build output.

`dist/index.html` redirects to `dist/production/`, which holds the site, so the public URLs stay under `/oleksandr_morozov/production/`.

## Layout

- `src/index.html`: the link tree (Email me button, links, game, quote caption) and the JSON-LD `Person` markup for search engines
- `src/certificates.html`: certificate gallery, filled at build time from `src/js/certificates.js` and `src/js/badges.js`
- `src/services.html`: the Services, the rate, how an engagement runs and the Book an Intro call button (plain HTML, no build-time data)
- `src/work.html`: case studies and the testimonials carousel, filled at build time from `src/js/work.js` (images in `src/img/work/` and `src/img/testimonials/`)
- `src/js/email.js`: builds the "Email me" `mailto:` link in the browser, so the address never appears whole in the HTML or the bundle
- `render/`: build-time page rendering. `render-pages.js` replaces a `<!-- name -->` marker in a page with the HTML from its render function (see `vite.config.js`); `certificates.js` renders the gallery, `case-studies.js` and `testimonials.js` the case studies page, `images.js` makes responsive WebP images
- `render/analytics.js`: GoatCounter analytics (no cookies). Holds the endpoint, adds the count script to every page, and tracks clicks on any link with `data-link="name"` as the event `name`
- `test/`: `npm test` checks on the built site
- `src/js/slides.js`: slider quotes, keyed by image filename
- `src/img/slides/`: slider stills (converted to responsive WebP at build time)
- `src/public/`: copied as-is into `production/` (favicons, manifest, share image, certificates, the sample review PDF, `sitemap.xml`, `robots.txt`)
- `.scratch/<feature>/`: specs and tickets for agent work (see `docs/agents/`)

## Analytics

Statistics: **https://morozander.goatcounter.com/** (sign in with the GoatCounter account).

[GoatCounter](https://www.goatcounter.com/) counts page views on all four pages and these link clicks, which show up as events with these names:

| Event | Link |
|-------|------|
| `email` | Email me, on the link tree, the Services page and at the end of the case studies page |
| `services` | Services, on the link tree |
| `intro-call` | Book an Intro call, on the Services page |
| `upwork` | Upwork, on the link tree and the Services page |
| `case-studies` | Case studies, on the link tree |

To track another link, add `data-link="name"` to it; `render/analytics.js` turns that into a GoatCounter click event at build time. GoatCounter sets no cookies, so the site needs no consent banner. It ignores visits from `localhost`, so `npm run dev` and `npm run preview` don't show up in the statistics.

## Search engines

`sitemap.xml` lists the four pages. Crawlers only read `robots.txt` at the root of the domain (`morozander.github.io/robots.txt`), which this repo doesn't serve, so submit `https://morozander.github.io/oleksandr_morozov/production/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) once. When you add or remove a page, update `sitemap.xml`. When you change a profile link, update the `sameAs` list in the JSON-LD in `src/index.html`; `npm test` fails until the two match.

## Change the links

The links are in `src/index.html`, in the `Profiles` nav. `npm test` pins their order and addresses in `test/site.test.js`, so update that list too. On wide screens the buttons below "Email me" sit in two columns; keep their number even so the last row is full.

## Change the Services, rate or booking link

All three are in `src/services.html`:

- **Services**: one `<article class="service">` each, with links to the case studies that prove it (`work.html#<id>`; the id is the case study title in lowercase with hyphens, for example `work.html#slyce`). Keep their number even so the two-column grid stays full. `test/services.test.js` pins their names and case study links, so update it too.
- **Rate**: the "How I work" section. Keep it the same as on Upwork.
- **Booking link**: until the Cal.com "Intro call" event exists, "Book an Intro call" opens an email. The comment above the button says how to switch it to the Cal.com address, and `test/services.test.js` has a skipped test to turn on when you do.

## Add a slide

1. Put a landscape still (at least 1920×1080, JPG) into `src/img/slides/`, for example `matrix.jpg`.
2. Make sure `src/js/slides.js` has an entry with that filename. Several quotes are already waiting for their images.
3. Optional: set `position` (CSS `object-position`, e.g. `'30% 50%'`) to keep the subject in frame on phones.

## Add a case study

1. Put a cover image (JPG or PNG, 4:3, ideally 1200px wide or more) into `src/img/work/`. It is converted to responsive WebP at build time.
2. Add an entry to `caseStudies` in `src/js/work.js`, in display order: `title`, `role`, `problem`, `work`, `stack`, `image` (the filename), `alt`, and an optional `link`.

If the image file is missing, `npm run build` fails.

The sample security review PDF is served from `src/public/work/` at
https://morozander.github.io/oleksandr_morozov/production/work/ai-app-security-review-sample.pdf.
Don't rename it: the URL is shared directly. To update the report, replace the file under the same name.

## Add a testimonial

1. Add an entry to `testimonials` in `src/js/work.js`, newest first: `quote` (word for word), `author`, `title`, `relationship`, `year` and `source` (a link where anyone can check it).
2. Optional: to show the author's photo, put a square image (at least 96px) into `src/img/testimonials/` and set `photo` to its filename. Without `photo`, a default avatar shows. A `photo` that points at a missing file fails the build.
3. Update the expected lists in `test/testimonials.test.js`.

The testimonials display as a looping carousel that moves on every 10 seconds (`INTERVAL` in `render/testimonials.js`). It pauses on hover, on keyboard focus and with its pause button, and starts paused for visitors who ask their system to reduce motion (`src/js/testimonials-carousel.js`). Without JavaScript the row still scrolls sideways.

## Add a certificate

1. Put the image into `src/public/img/certificates/`. Don't rename existing files: their URLs are shared directly.
2. Add an entry to the right group in `src/js/certificates.js`.

To add a Credly badge: save the badge image (240px WebP) into `src/public/img/badges/` and add an entry with its public badge id to `src/js/badges.js`.

The image will be available at
https://morozander.github.io/oleksandr_morozov/production/img/certificates/<filename>, for example:

- https://morozander.github.io/oleksandr_morozov/production/img/certificates/OWASP_Top10_Insufficient_Logging_and_Monitoring_09.11.23.jpg
- https://morozander.github.io/oleksandr_morozov/production/img/eng_certificates/englishdom_upper_intermediate_18.11.23.jpg

All certificates: https://morozander.github.io/oleksandr_morozov/production/certificates.html

## AI tooling

Root agent instructions live in `AGENTS.md`: edit that file only.

| Tool | Reads |
|------|-------|
| Codex / Cursor | `AGENTS.md` |
| Claude Code | `CLAUDE.md` → `AGENTS.md` |
| Cursor (legacy) | `.cursorrules` → `AGENTS.md` |

Skills, agents and commands live under `.agents/`; `.claude/` and `.cursor/` hold only symlinks. After cloning, run `sh .agents/scripts/link.sh` if the adapters are missing. Keep `CLAUDE.md` and `.cursorrules` as symlinks.
