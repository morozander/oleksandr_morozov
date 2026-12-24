# 07: Search engine markup, sitemap and robots.txt

**What to build:** Help search engines tie the site to Oleksandr and find every page. Add JSON-LD `Person` markup to the link tree: name, job title, URL, image, and `sameAs` links to Upwork, GitHub, LinkedIn, Telegram, Facebook, Pinterest, Goodreads and Credly. Generate it from the same data as the links where practical, so the two can't drift. Publish a `sitemap.xml` listing the link tree, case studies and certificates pages under the canonical `https://morozander.github.io/oleksandr_morozov/production/` URLs, and a `robots.txt` that points to it.

**Blocked by:** 02 (Case studies page with the first case study).

**Status:** done (feat/work-page a1da178)

- [ ] The link tree's JSON-LD parses as JSON, has `@type: Person`, and lists the expected `sameAs` profiles
- [ ] `sitemap.xml` is valid XML and lists all three pages with canonical URLs
- [ ] `robots.txt` references the sitemap's absolute URL
- [ ] Existing public URLs are unchanged
- [ ] Tests assert all of the above against the build output
