# oleksandr_morozov

Personal link tree: https://morozander.github.io/oleksandr_morozov/production/index.html

Built with [Vite](https://vite.dev). Pushing to `master` runs the GitHub Action, which builds the site and deploys it to GitHub Pages. Nothing built is committed.

## Develop

```bash
npm install
npm run dev      # local server with live reload
npm run build    # production build into dist/
npm run preview  # serve the production build
```

`dist/index.html` redirects to `dist/production/`, which holds the site, so the public URLs stay under `/oleksandr_morozov/production/`.

## Layout

- `src/index.html`: the link tree (links, game, quote caption)
- `src/certificates.html`: certificate gallery, filled at build time from `src/js/certificates.js` and `src/js/badges.js`
- `src/js/slides.js`: slider quotes, keyed by image filename
- `src/img/slides/`: slider stills (converted to responsive WebP at build time)
- `src/public/`: copied as-is into `production/` (favicons, manifest, share image, certificates)

## Add a slide

1. Put a landscape still (at least 1920×1080, JPG) into `src/img/slides/`, for example `matrix.jpg`.
2. Make sure `src/js/slides.js` has an entry with that filename. Several quotes are already waiting for their images.
3. Optional: set `position` (CSS `object-position`, e.g. `'30% 50%'`) to keep the subject in frame on phones.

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
