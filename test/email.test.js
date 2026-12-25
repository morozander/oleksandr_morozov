// Email me button on the link tree and the case studies page.
// The address is only ever assembled at runtime, so no committed or built file holds it whole.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { emailHref } from '../src/js/email.js';

const out = resolve(import.meta.dirname, '../dist/production');
const read = (path) => readFileSync(resolve(out, path), 'utf8');
const address = ['mopoz07', 'gmail.com'].join('@');
const textFiles = ['.html', '.js', '.css', '.xml', '.txt', '.json', '.webmanifest', '.svg'];

const builtTextFiles = (dir = out) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) return builtTextFiles(path);
    return textFiles.includes(extname(entry.name)) ? [path] : [];
  });

test('the email link opens a mailto: link with the owner address', () => {
  assert.equal(emailHref(), `mailto:${address}`);
});

test('no built file contains the address, as plain text or as mailto:', () => {
  const files = builtTextFiles();
  assert.ok(files.some((file) => file.endsWith('index.html')));
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.ok(!text.includes(address), `${file} contains the address`);
    if (file.endsWith('.html')) assert.ok(!text.includes('mailto:'), `${file} contains a mailto: link`);
  }
});

// The Services page has two: Email me, and Book an Intro call while it stands in for the Cal.com link.
for (const [page, count] of [['index.html', 1], ['work.html', 1], ['services.html', 2]]) {
  test(`${page} has email links that stay hidden and inert without JavaScript`, () => {
    const html = read(page);
    const buttons = [...html.matchAll(/<a [^>]*data-email[^>]*>/g)].map(([a]) => a);
    assert.equal(buttons.length, count, `${count} email link(s)`);
    for (const button of buttons) assert.doesNotMatch(button, /href=/, 'no href until the script sets it');
    assert.ok(buttons.some((b) => /data-link="email"/.test(b)), 'an Email me link tagged email');
    const hidden = [...html.matchAll(/<[a-z]+ [^>]*hidden[^>]*>(?:(?!<\/(?:li|section)>)[\s\S])*?<a [^>]*data-email/g)];
    assert.equal(hidden.length, count, 'each link sits inside an element that is hidden until the script runs');
  });
}

test('link tree tags the Upwork and Case studies links for click tracking', () => {
  const html = read('index.html');
  assert.match(html, /<a [^>]*data-link="upwork"[^>]*href="https:\/\/www\.upwork\.com\//);
  assert.match(html, /<a [^>]*data-link="case-studies"[^>]*href="work\.html"/);
});

test('case studies page ends with the Email me call to action', () => {
  const html = read('work.html');
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  const lastSection = main.trim().split(/(?=<section )/).at(-1);
  assert.match(lastSection, /class="contact"/);
  assert.match(lastSection, /data-email/);
});
