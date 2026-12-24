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

Run `npm test` before pushing. It builds the site and checks what a visitor gets: the links, the certificate groups and badges, and that shared image URLs still exist. The tests live in `test/` and read only the build output.

`dist/index.html` redirects to `dist/production/`, which holds the site, so the public URLs stay under `/oleksandr_morozov/production/`.

## Layout

- `src/index.html`: the link tree (links, game, quote caption)
- `src/certificates.html`: certificate gallery, filled at build time from `src/js/certificates.js` and `src/js/badges.js`
- `render/`: build-time page rendering. `render-pages.js` replaces a `<!-- name -->` marker in a page with the HTML from its render function (see `vite.config.js`); `certificates.js` renders the gallery
- `test/`: `npm test` checks on the built site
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
