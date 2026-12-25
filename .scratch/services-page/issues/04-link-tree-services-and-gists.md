# 04: Services and Gists buttons on the link tree

**What to build:** Add a "Services" button to the link tree, right after "Email me", and bring back the hidden Gists link (`https://gist.github.com/morozander`, existing `i-gist` icon) after GitHub. Remove the comment that explains why Gists was hidden. The new order is: Email me, Services, Upwork, Case studies, Security Checklist, GitHub, Gists, LinkedIn, Telegram, Facebook, Pinterest, Goodreads, Certificates. That leaves 12 buttons below "Email me", so the two-column grid on wide screens stays even. Services is an internal link styled like Case studies and Certificates, with `data-link="services"` and an icon from the existing sprite (the briefcase fits; add one only if none does). See the spec: `.scratch/services-page/spec.md`.

**Blocked by:** 02 (Services page with the first Service and all actions).

**Status:** done (feat/services-page, not yet committed)

- [x] The link tree shows the links in the order above; Services points at `services.html`
- [x] On a wide screen, the last row of the two-column grid is full; on a phone, all buttons are easy to tap
- [x] The link tree's click events are `email`, `services`, `upwork`, `case-studies`
- [x] The link-order and analytics tests are updated to match
- [x] README: the "Change the links" note no longer says Gists is hidden; the analytics table lists `services`; a short "Change the Services, rate or booking link" section explains where each lives
- [x] `npm test` passes
