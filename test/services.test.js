// Services page (services.html): checks the build output in dist/production only.
// Asserts the key facts (Services, rate, steps, actions), never the exact wording.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');
const page = 'https://morozander.github.io/oleksandr_morozov/production/services.html';
const text = (fragment) => fragment.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Each Service is an <article class="service"> on the page, in display order.
const services = (html) => [...html.matchAll(/<article class="service"[\s\S]*?<\/article>/g)].map(([a]) => a);
const links = (html) => [...html.matchAll(/<a [^>]*>[\s\S]*?<\/a>/g)].map(([a]) => a);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

test('services page has its title, description, canonical URL and share tags', () => {
  const html = read('services.html');
  assert.match(html, /<title>Services · Oleksandr Morozov<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,}">/);
  assert.ok(html.includes(`<link rel="canonical" href="${page}">`));
  assert.ok(html.includes(`<meta property="og:url" content="${page}">`));
  assert.match(html, /<meta property="og:title" content="[^"]+">/);
  assert.match(html, /<meta property="og:description" content="[^"]+">/);
  assert.ok(
    html.includes('<meta property="og:image" content="https://morozander.github.io/oleksandr_morozov/production/og-image.png">'),
  );
});

test('services page has one main heading and a back link to the link tree', () => {
  const html = read('services.html');
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1);
  assert.match(html, /<h1>Services<\/h1>/);
  assert.match(html, /<a [^>]*href="index.html"[^>]*>[^<]*Back to links<\/a>/);
});

test('services page lists the Services in order, each under its own heading', () => {
  const titles = services(read('services.html')).map((a) => text(a.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)[1]));
  assert.deepEqual(titles, [
    'Pre-launch security review',
    'Fixing and finishing AI-built apps',
    'Adding LLM features and agent workflows',
    'Taking over a Next.js or NestJS codebase',
  ]);
});

test('the Pre-launch security review links the sample report and its case study', () => {
  const [review] = services(read('services.html'));
  const hrefs = links(review).map((a) => attr(a, 'href'));
  assert.ok(hrefs.includes('work/ai-app-security-review-sample.pdf'), 'links the sample report');
  assert.ok(hrefs.includes('work.html#pre-launch-security-review-of-an-ai-built-next-js-app'), 'links its case study');
});

test('each Service links the case studies that prove it', () => {
  const proof = services(read('services.html')).map((a) =>
    links(a)
      .map((l) => attr(l, 'href'))
      .filter((href) => href.startsWith('work.html#')),
  );
  assert.deepEqual(proof, [
    ['work.html#pre-launch-security-review-of-an-ai-built-next-js-app'],
    ['work.html#shieldview-ai', 'work.html#slyce'],
    [],
    ['work.html#odp-oxford-data-plan'],
  ]);
});

test('every case study link on the services page lands on a case study anchor', () => {
  const work = read('work.html');
  const anchors = links(read('services.html'))
    .map((a) => attr(a, 'href'))
    .filter((href) => href?.startsWith('work.html#'));
  assert.ok(anchors.length > 0);
  for (const href of anchors) {
    const id = href.slice('work.html#'.length);
    assert.match(work, new RegExp(`<article class="case" id="${id}"`), `${href} has no case study`);
  }
});

test('every local file the services page links to exists in the build', () => {
  const local = links(read('services.html'))
    .map((a) => attr(a, 'href'))
    .filter((href) => href && !/^(https?:|#)/.test(href))
    .map((href) => href.split('#')[0]);
  for (const path of local) assert.ok(existsSync(resolve(out, path)), `${path} is missing from the build`);
});

test('services page states the hourly rate', () => {
  assert.match(text(read('services.html')), /\$65\/hour/);
});

test('services page explains how an engagement runs, in four steps', () => {
  const steps = read('services.html').match(/<ol class="steps"[^>]*>([\s\S]*?)<\/ol>/)?.[1];
  assert.ok(steps, 'an ordered list of steps');
  const items = [...steps.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, li]) => text(li));
  assert.equal(items.length, 4);
  assert.match(items[0], /Intro call/);
  assert.match(items[0], /free/i);
  assert.match(items[0], /15/);
  assert.match(items[1], /Quote/);
  assert.match(items[2], /milestone/i);
  assert.match(items[2], /demo/i);
  assert.match(items[3], /handoff/i);
});

const introCall = () => links(read('services.html')).find((a) => attr(a, 'data-link') === 'intro-call');

test('services page has a Book an Intro call button', () => {
  const button = introCall();
  assert.ok(button, 'a link tagged intro-call');
  assert.match(text(button), /^Book an Intro call$/);
});

test('Book an Intro call opens the Cal.com Intro call in a new tab', { skip: 'ticket 05: waiting for the Cal.com link' }, () => {
  const button = introCall();
  assert.match(attr(button, 'href'), /^https:\/\/cal\.com\//);
  assert.equal(attr(button, 'target'), '_blank');
  assert.equal(attr(button, 'rel'), 'noopener noreferrer');
});

test('services page offers Upwork as a second option, opening in a new tab', () => {
  const upwork = links(read('services.html')).find((a) => attr(a, 'data-link') === 'upwork');
  assert.ok(upwork);
  assert.equal(attr(upwork, 'href'), 'https://www.upwork.com/freelancers/~01d622d41a28d89c69');
  assert.equal(attr(upwork, 'target'), '_blank');
});
