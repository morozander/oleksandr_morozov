// Search engine markup: JSON-LD on the link tree, sitemap.xml and robots.txt.
// Checks the build output in dist/production only. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');
const base = 'https://morozander.github.io/oleksandr_morozov/production/';
const hrefs = (html) => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href]) => href);

const person = () => {
  const blocks = [...read('index.html').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, 'link tree has exactly one JSON-LD block');
  return JSON.parse(blocks[0][1]);
};

test('link tree JSON-LD describes Oleksandr as a Person', () => {
  const data = person();
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@type'], 'Person');
  assert.equal(data.name, 'Oleksandr Morozov');
  assert.equal(data.jobTitle, 'Senior Full-stack Engineer');
  assert.equal(data.url, `${base}index.html`);
  assert.equal(data.image, `${base}og-image.png`);
});

test('link tree JSON-LD sameAs lists every profile, each one linked from the site', () => {
  const { sameAs } = person();
  const hosts = sameAs.map((url) => new URL(url).hostname.replace(/^www\./, ''));
  assert.deepEqual(hosts, [
    'upwork.com',
    'github.com',
    'linkedin.com',
    't.me',
    'facebook.com',
    'pinterest.com',
    'goodreads.com',
    'credly.com',
  ]);
  // Profiles are linked from the link tree; the Credly profile from the certificates page.
  const linked = new Set([...hrefs(read('index.html')), ...hrefs(read('certificates.html'))]);
  for (const url of sameAs) assert.ok(linked.has(url), `${url} is linked from the site`);
});

test('sitemap.xml lists the link tree, services, case studies and certificates pages by canonical URL', () => {
  const xml = read('sitemap.xml');
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<\/urlset>\s*$/);
  const locs = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g)].map(([, loc]) => loc);
  assert.deepEqual(locs, [`${base}index.html`, `${base}services.html`, `${base}work.html`, `${base}certificates.html`]);
  // Every listed URL is a built page whose canonical link agrees.
  for (const loc of locs) {
    const html = read(loc.slice(base.length));
    assert.ok(html.includes(`<link rel="canonical" href="${loc}">`), `${loc} has a matching canonical link`);
  }
});

test('robots.txt allows crawling and points to the sitemap by absolute URL', () => {
  const lines = read('robots.txt').split('\n').map((line) => line.trim());
  assert.ok(lines.includes('User-agent: *'));
  assert.ok(!lines.some((line) => /^Disallow:\s*\S/.test(line)), 'nothing is disallowed');
  assert.ok(lines.includes(`Sitemap: ${base}sitemap.xml`));
});
