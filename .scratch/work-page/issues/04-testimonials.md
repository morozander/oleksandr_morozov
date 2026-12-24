# 04: Testimonials

**What to build:** A testimonials section on the case studies page showing four quotes, newest first, each with the author's name, title, relationship to Oleksandr, year, and a link where anyone can verify it. Quotes are verbatim from the spec's Implementation Decisions (Mike Hawker 2026, Yaron Schneider 2024, Yonathan Ityel 2024 excerpt, an Upwork client 2018 with 5★). The LinkedIn testimonials link to the public LinkedIn profile, and the Upwork one to the Upwork profile.

**Blocked by:** 02 (Case studies page with the first case study).

**Status:** done (feat/work-page 8722cf9)

- [ ] Four testimonials render in the specified order
- [ ] Each shows the quote, author, title, year and a verification link
- [ ] The quotes match the spec word for word, including the authors' spellings of his name and the "…" cuts in the excerpt
- [ ] Markup is semantic (quote and caption) and reads well on a screen reader
- [ ] Tests assert the count, the order, and that every testimonial has an author, year and verification link
