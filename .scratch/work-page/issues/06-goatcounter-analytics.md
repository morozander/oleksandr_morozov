# 06: GoatCounter analytics and click events

**What to build:** Privacy-friendly analytics on all three pages (link tree, case studies, certificates) using GoatCounter: site `morozander`, endpoint `https://morozander.goatcounter.com/count`, script loaded async from `https://gc.zgo.at/count.js` with an explicit `https` scheme. The endpoint lives in one shared place, not copied per page. Track clicks on Email, Upwork and Case studies as events named `email`, `upwork` and `case-studies`, using GoatCounter's click-event mechanism. No cookies, no consent banner.

**Blocked by:** 05 (Email button and new link order).

**Status:** done (feat/work-page cb1f2a0)

- [ ] Every built HTML page includes the GoatCounter script with the `https` endpoint
- [ ] The endpoint is defined once in the source
- [ ] The Email, Upwork and Case studies links carry the agreed event names (Email on both pages)
- [ ] The site sets no cookies
- [ ] Tests assert the script is on every page and the event names are on the right links
