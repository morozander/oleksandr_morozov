// Case studies page (work.html): checks the build output in dist/production only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');
const page = 'https://morozander.github.io/oleksandr_morozov/production/work.html';

test('case studies page has its title, description, canonical URL and share tags', () => {
  const html = read('work.html');
  assert.match(html, /<title>Case studies · Oleksandr Morozov<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,}">/);
  assert.ok(html.includes(`<link rel="canonical" href="${page}">`));
  assert.ok(html.includes(`<meta property="og:url" content="${page}">`));
  assert.match(html, /<meta property="og:title" content="[^"]+">/);
  assert.match(html, /<meta property="og:description" content="[^"]+">/);
  assert.ok(
    html.includes('<meta property="og:image" content="https://morozander.github.io/oleksandr_morozov/production/og-image.png">'),
  );
});

test('case studies page has one main heading and a back link to the link tree', () => {
  const html = read('work.html');
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1);
  assert.match(html, /<h1>Case studies<\/h1>/);
  assert.match(html, /<a [^>]*href="index.html"[^>]*>[^<]*Back to links<\/a>/);
});

// Each case study is an <article class="case"> on the page, in display order.
const caseStudies = (html) => [...html.matchAll(/<article class="case"[\s\S]*?<\/article>/g)].map(([a]) => a);
const text = (fragment) => fragment.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('case studies page lists the case studies in order, each under its own heading', () => {
  const titles = caseStudies(read('work.html')).map((a) => text(a.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)[1]));
  assert.deepEqual(titles, [
    'ShieldView AI',
    'Slyce',
    'ODP (Oxford Data Plan)',
    'Pre-launch security review of an AI-built Next.js app',
  ]);
});

test('ShieldView AI case study says the role, problem, work and stack in plain English', () => {
  const [shieldview] = caseStudies(read('work.html'));
  const body = text(shieldview);
  assert.match(body, /role-based access/i);
  assert.match(body, /real-time/i);
  assert.match(body, /evidence viewer/i);
  assert.match(body, /MFA|multi-factor/i);
  const stack = [...shieldview.matchAll(/<li class="case__tech">([^<]+)<\/li>/g)].map(([, t]) => t);
  assert.deepEqual(stack, ['React', 'TypeScript', 'NestJS']);
  const sentences = body.split(/[.!?](\s|$)/).filter((s) => s.trim().length > 20);
  assert.ok(sentences.length >= 3 && sentences.length <= 6, `expected about three sentences, got ${sentences.length}`);
});

test('every case study has a lazy-loaded responsive WebP image with dimensions and alt text', () => {
  for (const article of caseStudies(read('work.html'))) {
    const img = article.match(/<img [^>]*>/)?.[0];
    assert.ok(img, 'case study has no image');
    const attr = (name) => img.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    assert.match(attr('src'), /\.webp$/);
    assert.ok(existsSync(resolve(out, attr('src'))), `${attr('src')} is missing from the build`);
    const candidates = attr('srcset').split(',').map((c) => c.trim().split(/\s+/));
    assert.ok(candidates.length >= 2, 'srcset offers more than one size');
    for (const [url, descriptor] of candidates) {
      assert.match(url, /\.webp$/);
      assert.match(descriptor, /^\d+w$/);
      assert.ok(existsSync(resolve(out, url)), `${url} is missing from the build`);
    }
    assert.ok(attr('sizes'), 'srcset needs sizes');
    assert.ok(Number(attr('width')) > 0 && Number(attr('height')) > 0, 'image has explicit width and height');
    assert.equal(attr('loading'), 'lazy');
    assert.ok(attr('alt')?.length > 5, 'image has descriptive alt text');
  }
});

const pdf = 'work/ai-app-security-review-sample.pdf';

test('the sample security review PDF is published at its stable URL', () => {
  const file = resolve(out, pdf);
  assert.ok(existsSync(file), `${pdf} is missing from the build`);
  assert.equal(readFileSync(file).subarray(0, 5).toString(), '%PDF-');
});

test('the security review case study links to the sample PDF with descriptive link text', () => {
  const review = caseStudies(read('work.html')).at(-1);
  const links = [...review.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(links.length, 1);
  const [, href, label] = links[0];
  assert.equal(href, pdf);
  assert.match(text(label), /sample.*security review.*PDF/i);
});

test('only the security review case study has a link', () => {
  const [, ...others] = caseStudies(read('work.html')).reverse();
  for (const article of others) assert.doesNotMatch(article, /<a /);
});

test('every case study has a unique anchor made from its title', () => {
  const ids = caseStudies(read('work.html')).map((a) => a.match(/^<article class="case" id="([^"]+)"/)?.[1]);
  assert.deepEqual(ids, [
    'shieldview-ai',
    'slyce',
    'odp-oxford-data-plan',
    'pre-launch-security-review-of-an-ai-built-next-js-app',
  ]);
});
