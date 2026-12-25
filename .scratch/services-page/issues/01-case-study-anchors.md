# 01: Stable anchors on Case studies

**What to build:** Give every Case study on the Case studies page a stable, unique `id` made from its title (for example `shieldview-ai`, `slyce`, `odp`), so that another page can link straight to it with `work.html#<id>`. The id comes from the Case study render step, so a new Case study gets one without any extra field. If two Case studies would get the same id, the build fails with a message naming them. Nothing visible changes on the page. See the spec: `.scratch/services-page/spec.md`.

**Blocked by:** None (can start immediately).

**Status:** done (feat/services-page, not yet committed)

- [x] Every Case study on the built Case studies page has an `id`, made from its title in lowercase with hyphens
- [x] Opening `work.html#slyce` (and each other id) scrolls to that Case study
- [x] Two Case studies with titles that give the same id make `npm run build` fail with a clear message
- [x] A test on the built page checks that every Case study has an id and that the ids are unique
- [x] `npm test` passes
