// Case studies and testimonials for work.html, rendered at build time (see render/).
// Order here is display order. To add a case study, put its image into src/img/work/
// and add an entry below; a missing image fails the build.

/**
 * @typedef {{ label: string, href: string }} Link
 * @typedef {{
 *   title: string, role: string, problem: string, work: string,
 *   stack: string[], image: string, alt: string, link?: Link,
 * }} CaseStudy  image: filename in src/img/work/; alt: what the image shows
 * @typedef {{
 *   quote: string, author: string, title: string, relationship: string,
 *   year: number, source: Link,
 * }} Testimonial
 */

/** @type {CaseStudy[]} */
export const caseStudies = [
  {
    title: 'ShieldView AI',
    role: 'Full-stack engineer',
    problem:
      'Investigation teams needed one secure place to run their cases, where every person sees only what their role allows.',
    work:
      'I built case management with role-based access, real-time updates that reach everyone on a case the moment something changes, and an evidence viewer for reviewing files in the browser. I also added AI analysis of case material and sign-in protected by multi-factor authentication (MFA).',
    stack: ['React', 'TypeScript', 'NestJS'],
    image: 'shieldview.jpg',
    alt: 'ShieldView AI evidence viewer playing back surveillance video',
  },
];

// source.label is the link text, so it names the testimonial and makes sense out of context.
const linkedin = (author) => ({
  label: `${author}'s recommendation on LinkedIn`,
  href: 'https://www.linkedin.com/in/alexandr-morozov/',
});
const upwork = (label) => ({ label, href: 'https://www.upwork.com/freelancers/~01d622d41a28d89c69' });

// Quotes are verbatim, including each author's spelling of Oleksandr's name; "…" marks a cut.
/** @type {Testimonial[]} */
export const testimonials = [
  {
    quote:
      "Oleksandr is not only an incredibly talented developer, but also a genuinely great person. He's hardworking, positive, dependable, and a pleasure to work with. He had a crucial role in our frontend development and always brought his best. I'd work with him again in a heartbeat.",
    author: 'Mike Hawker',
    title: 'Senior colleague',
    relationship: 'worked with Oleksandr but did not manage him directly',
    year: 2026,
    source: linkedin('Mike Hawker'),
  },
  {
    quote:
      'As a senior developer he was successfully leading the frontend development on the team with responsibility, providing creative quality solutions on time. Oleksandr showcased on several occasions his ability to quickly learn and master new fields, topics and technologies.',
    author: 'Yaron Schneider',
    title: 'Lead Software Developer at Shiji',
    relationship: 'managed Oleksandr directly',
    year: 2024,
    source: linkedin('Yaron Schneider'),
  },
  {
    quote:
      'I had the pleasure of working closely with Alexander for the past 2.5 years, and during this time, you consistently demonstrated an exemplary work ethic and a passion for excellence. … I highly recommend you to any organization seeking a talented and dedicated professional.',
    author: 'Yonathan Ityel',
    title: 'ex-CPO at Core8',
    relationship: 'managed Oleksandr directly',
    year: 2024,
    source: linkedin('Yonathan Ityel'),
  },
  {
    quote:
      'Alexandr is a super contractor. Very professional with great communication. His management skills are astounding, he always went above and beyond the task.',
    author: 'Upwork client',
    title: '5★ review',
    relationship: 'hired Oleksandr on Upwork',
    year: 2018,
    source: upwork("The 5★ review on Oleksandr's Upwork profile"),
  },
];
