// GoatCounter analytics: page views on every page, click events on the Email, Upwork and Case studies links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');
const endpoint = 'https://morozander.goatcounter.com/count';

for (const page of ['index.html', 'services.html', 'work.html', 'certificates.html']) {
  test(`${page} loads the GoatCounter script async over https with the morozander endpoint`, () => {
    const scripts = [...read(page).matchAll(/<script [^>]*data-goatcounter=[^>]*>/g)].map(([s]) => s);
    assert.equal(scripts.length, 1, 'one GoatCounter script');
    assert.match(scripts[0], new RegExp(`data-goatcounter="${endpoint}"`));
    assert.match(scripts[0], /src="https:\/\/gc\.zgo\.at\/count\.js"/);
    assert.match(scripts[0], /\basync\b/);
  });
}

const clickEvents = (page) =>
  [...read(page).matchAll(/<a [^>]*>/g)]
    .map(([a]) => a.match(/data-goatcounter-click="([^"]+)"/)?.[1])
    .filter(Boolean);

test('link tree tracks clicks on Email, Services, Upwork and Case studies', () => {
  assert.deepEqual(clickEvents('index.html'), ['email', 'services', 'upwork', 'case-studies']);
});

test('services page tracks clicks on Book an Intro call, Email and Upwork', () => {
  assert.deepEqual(clickEvents('services.html'), ['intro-call', 'email', 'upwork']);
});

test('case studies page tracks clicks on Email', () => {
  assert.deepEqual(clickEvents('work.html'), ['email']);
});

test('no built file sets a cookie', () => {
  const files = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = resolve(dir, entry.name);
      if (entry.isDirectory()) return files(path);
      return ['.html', '.js'].includes(extname(entry.name)) ? [path] : [];
    });
  for (const file of files(out)) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /document\.cookie|set-cookie/i, `${file} sets a cookie`);
  }
});
