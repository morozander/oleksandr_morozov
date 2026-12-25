# 05: Real Cal.com booking link

**What to build:** Point "Book an Intro call" on the Services page at Oleksandr's Cal.com event, a free 15-minute call named "Intro call" connected to his Google Calendar. The button opens Cal.com in a new tab (`noopener noreferrer`) and keeps `data-link="intro-call"`. Turn on the skipped test that requires a `https://cal.com/` booking link. See the spec: `.scratch/services-page/spec.md`.

**Blocked by:** 02 (Services page with the first Service and all actions), and Oleksandr's Cal.com booking link.

**Status:** needs-info (waiting for Oleksandr to create the Cal.com account and the "Intro call" event, then send the link)

- [ ] "Book an Intro call" links to the Cal.com Intro call event and opens in a new tab
- [ ] The click is still counted as `intro-call`
- [ ] The Cal.com test runs (no longer skipped) and passes
- [ ] `npm test` passes
