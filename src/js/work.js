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

/** @type {Testimonial[]} */
export const testimonials = [];
