// Checks what a visitor or crawler receives: reads only the build output in dist/production.
// Run with `npm test`, which builds the site first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');

test('certificates page renders every certificate group with its count, badges first', () => {
  const html = read('certificates.html');
  const groups = [...html.matchAll(/<h2>([^<]+?)\s*<span class="certs__count">(\d+)<\/span>/g)].map(
    ([, name, count]) => [name, Number(count)],
  );
  assert.deepEqual(groups, [
    ['Badges', 10],
    ['Cloud &amp; AI', 7],
    ['Development', 5],
    ['Security: OWASP Top 10', 9],
    ['Security awareness', 17],
    ['Languages', 4],
  ]);
});

test('certificates page has the badges section, each badge verifiable on Credly', () => {
  const html = read('certificates.html');
  const badges = [...html.matchAll(/<li class="badge">[\s\S]*?<\/li>/g)].map(([li]) => li);
  assert.equal(badges.length, 10);
  for (const li of badges) {
    assert.match(li, /href="https:\/\/www\.credly\.com\/badges\/[0-9a-f-]{36}"/);
    assert.match(li, /<img class="badge__img" src="img\/badges\/[^"]+\.webp"/);
  }
  assert.ok(html.includes('href="https://www.credly.com/users/oleksandr-morozov/badges"'));
});

test('link tree has its links in order, Email me first', () => {
  const html = read('index.html');
  const nav = html.match(/<nav aria-label="Profiles">([\s\S]*?)<\/nav>/)[1];
  const links = [...nav.matchAll(/<a ([^>]*)>[\s\S]*?<\/svg>([^<]+)<\/a>/g)].map(([, attrs, label]) => [
    label.trim(),
    attrs.match(/href="([^"]+)"/)?.[1] ?? null,
  ]);
  assert.deepEqual(links, [
    ['Email me', null], // href is set at runtime, see test/email.test.js
    ['Services', 'services.html'],
    ['Upwork', 'https://www.upwork.com/freelancers/~01d622d41a28d89c69'],
    ['Case studies', 'work.html'],
    ['Security Checklist', 'https://github.com/morozander/ai-app-security-checklist'],
    ['GitHub', 'https://github.com/morozander'],
    ['Gists', 'https://gist.github.com/morozander'],
    ['LinkedIn', 'https://www.linkedin.com/in/alexandr-morozov/'],
    ['Telegram', 'https://t.me/Yipee_ki_yay'],
    ['Facebook', 'https://www.facebook.com/AlejandroMorozov'],
    ['Pinterest', 'https://www.pinterest.com/morozander/'],
    ['Goodreads', 'https://www.goodreads.com/morozander'],
    ['Certificates', 'certificates.html'],
  ]);
  // On wide screens the buttons below Email me sit in two columns: an even number keeps the last row full.
  assert.equal((links.length - 1) % 2, 0, 'an even number of buttons below Email me');
});

// Shared directly by URL: these paths must never change.
const sharedImages = [
  'img/badges/aws-certified-cloud-practitioner.webp',
  'img/badges/aws-certified-developer-associate.webp',
  'img/badges/aws-partner-agentic-ai-essentials.webp',
  'img/badges/aws-partner-digital-sovereignty-essentials.webp',
  'img/badges/aws-partner-digital-sovereignty-for-sellers-business.webp',
  'img/badges/aws-partner-digital-sovereignty-on-aws-technical.webp',
  'img/badges/aws-partner-generative-ai-technical.webp',
  'img/badges/aws-partner-technical-accredited.webp',
  'img/badges/claude-certified-developer-foundations.webp',
  'img/badges/data-science-orientation.webp',
  'img/certificates/CSRF_12.07.22.jpg',
  'img/certificates/Certificate-AEC_Oleksandr_Morozov.jpg',
  'img/certificates/Coursera-Learning-how-to-learn.jpg',
  'img/certificates/OWASP_Top10_Broken_Access_Control_01.06.23.jpg',
  'img/certificates/OWASP_Top10_Cross_Site_Scripting_(XSS).jpg',
  'img/certificates/OWASP_Top10_Insecure Deserialization_05.09.23.jpg',
  'img/certificates/OWASP_Top10_Insufficient_Logging_and_Monitoring_09.11.23.jpg',
  'img/certificates/OWASP_Top10_Security_Misconfiguration_03.07.23.jpg',
  'img/certificates/aws-agentic-ai-foundational-learning-plan_2026-10-09.jpg',
  'img/certificates/aws-certified-cloud-practitioner_2025-05-08.jpg',
  'img/certificates/aws-certified-developer-associate_2026-11-12.jpg',
  'img/certificates/aws-partner-accreditation-technical_2025-11-06.jpg',
  'img/certificates/aws-partnercast-sagemaker-unified-platform_2026-11-12.jpg',
  'img/certificates/aws-transform-learning-plan-partner_2026-10-13.jpg',
  'img/certificates/claude-certified-developer-foundations_2026-09-30.jpg',
  'img/certificates/course_completion_certificate1_03.04.23.jpg',
  'img/certificates/course_completion_certificate2_03.03.23.jpg',
  'img/certificates/course_completion_certificate2_04.10.22.jpg',
  'img/certificates/course_completion_certificate2_06.02.23.jpg',
  'img/certificates/course_completion_certificate_02.05.23.jpg',
  'img/certificates/course_completion_certificate_03.03.23.jpg',
  'img/certificates/course_completion_certificate_03.04.23.jpg',
  'img/certificates/course_completion_certificate_04.01.23.jpg',
  'img/certificates/course_completion_certificate_04.10.22.jpg',
  'img/certificates/course_completion_certificate_05.12.22.jpg',
  'img/certificates/course_completion_certificate_05_09_22.jpg',
  'img/certificates/course_completion_certificate_06.02.23.jpg',
  'img/certificates/course_completion_certificate_07.11.22.jpg',
  'img/certificates/course_completion_certificate_08.06.22.jpg',
  'img/certificates/course_completion_certificate_08.08.22.jpg',
  'img/certificates/course_completion_certificate_13.04.22.jpg',
  'img/certificates/course_completion_certificate_14.10.22.jpg',
  'img/certificates/course_completion_certificate_15.08.22.jpg',
  'img/certificates/course_completion_certificate_15.09.22.jpg',
  'img/certificates/course_completion_certificate_18.11.22.jpg',
  'img/certificates/nextjs14_udemy.jpeg',
  'img/certificates/udemy-nextjs-openai-2024_2024-08-22.jpg',
  'img/certificates/udemy-ultimate-aws-cloud-practitioner_2025-02-27.jpg',
  'img/certificates/udemy-ultimate-aws-developer-associate_2026-11-23.jpg',
  'img/certificates/yedyni-ukrainian-grammar_2024-03-11.jpg',
  'img/eng_certificates/ENGin_Certificate_1_year.jpg',
  'img/eng_certificates/englishdom_upper_intermediate_18.11.23.jpg',
];

test('shared certificate and badge images keep their URLs', () => {
  const html = read('certificates.html');
  for (const path of sharedImages) {
    assert.ok(existsSync(resolve(out, path)), `${path} is missing from the build`);
    const url = path.split('/').map(encodeURIComponent).join('/');
    assert.ok(html.includes(`src="${url}"`), `${url} is not shown on the certificates page`);
  }
});
