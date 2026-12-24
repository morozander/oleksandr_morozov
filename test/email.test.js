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

for (const page of ['index.html', 'work.html']) {
  test(`${page} has an Email me button that stays hidden and inert without JavaScript`, () => {
    const html = read(page);
    const buttons = [...html.matchAll(/<a [^>]*data-email[^>]*>/g)].map(([a]) => a);
    assert.equal(buttons.length, 1, 'one Email me button');
    assert.doesNotMatch(buttons[0], /href=/, 'no href until the script sets it');
    assert.match(buttons[0], /data-link="email"/);
    const hidden = html.match(/<[a-z]+ [^>]*hidden[^>]*>(?:(?!<\/(?:li|section)>)[\s\S])*?<a [^>]*data-email/);
    assert.ok(hidden, 'the button sits inside an element that is hidden until the script runs');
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
