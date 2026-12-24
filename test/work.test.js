// Case studies page (work.html): checks the build output in dist/production only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
