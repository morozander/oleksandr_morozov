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
 *   year: number, source: Link, photo?: string,
 * }} Testimonial  photo: filename in src/img/testimonials/; without it a default avatar shows
 */

/** @type {CaseStudy[]} */
export const caseStudies = [
  {
    title: 'ShieldView AI',
    role: 'Senior Full Stack Engineer',
    problem:
      'Investigation teams needed one secure place to run their cases, where every person sees only what their role allows.',
    work:
      'I built case management with role-based access, real-time updates that reach everyone on a case the moment something changes, and an evidence viewer for reviewing files in the browser. I also added AI analysis of case material and sign-in protected by multi-factor authentication (MFA).',
    stack: ['React', 'TypeScript', 'NestJS'],
    image: 'shieldview.jpg',
    alt: 'ShieldView AI evidence viewer playing back surveillance video',
  },
  {
    title: 'Slyce',
    role: 'Senior Full Stack Engineer',
    problem:
      'An auto loan platform needed secure sign-in and a frontend that could grow with the product.',
    work:
      'I built sign-in on AWS Cognito with SMS multi-factor authentication (MFA), and a GraphQL data layer that every screen fetches through. I also built a shared component library so new screens reuse the same parts instead of starting from scratch.',
    stack: ['React', 'TypeScript', 'GraphQL'],
    image: 'slyce.jpg',
    alt: 'Slyce auto loan platform screens',
  },
  {
    title: 'ODP (Oxford Data Plan)',
    role: 'Senior Full Stack Engineer',
    problem:
      'Oxford Data Plan needed data dashboards that load fast and make its data easy to explore.',
    work:
      'I built data dashboards in Next.js with interactive Highcharts charts, on top of reusable table, chart and filter components. I also improved SEO and page speed, so the pages load quickly and are found in search.',
    stack: ['Next.js', 'React', 'Highcharts'],
    image: 'odp.jpg',
    alt: 'Oxford Data Plan dashboard with charts and filters',
  },
  {
    title: 'Pre-launch security review of an AI-built Next.js app',
    role: 'Full-stack Software Engineer',
    problem:
      'Apps built quickly with AI tools often ship with security holes nobody has looked for. This is a sample review of a public open-source app built with v0.',
    work:
      'I reviewed the app and reported 7 findings ranked by risk. They include a critical framework flaw that a single version upgrade fixes, and an AI endpoint that any signed-up user could call without limits.',
    stack: ['v0', 'Next.js 15', 'Supabase', 'Gemini'],
    image: 'security-review-page-1.png',
    alt: 'First page of the sample security review report',
    link: {
      label: 'Read the sample security review (PDF)',
      href: 'work/ai-app-security-review-sample.pdf',
    },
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
    relationship: 'senior to Oleksandr, did not manage him directly',
    year: 2026,
    source: linkedin('Mike Hawker'),
    photo: 'mike-hawker.jpg',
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
    photo: 'yonathan-ityel.jpg',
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
