// Testimonials on the case studies page: checks the build output in dist/production only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../dist/production');
const html = () => readFileSync(resolve(out, 'work.html'), 'utf8');

// Each testimonial is a <figure class="testimonial"> on the page, in display order.
const testimonials = () => [...html().matchAll(/<figure class="testimonial"[\s\S]*?<\/figure>/g)].map(([f]) => f);
const text = (fragment) =>
  fragment
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
const author = (figure) => text(figure.match(/<strong class="testimonial__author">([\s\S]*?)<\/strong>/)?.[1] ?? '');

test('case studies page shows four testimonials, newest first', () => {
  assert.deepEqual(testimonials().map(author), [
    'Mike Hawker',
    'Yaron Schneider',
    'Yonathan Ityel',
    'Upwork client',
  ]);
});

test('testimonial quotes match the originals word for word', () => {
  const quotes = testimonials().map((f) => text(f.match(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/)?.[1] ?? ''));
  assert.deepEqual(quotes, [
    "Oleksandr is not only an incredibly talented developer, but also a genuinely great person. He's hardworking, positive, dependable, and a pleasure to work with. He had a crucial role in our frontend development and always brought his best. I'd work with him again in a heartbeat.",
    'As a senior developer he was successfully leading the frontend development on the team with responsibility, providing creative quality solutions on time. Oleksandr showcased on several occasions his ability to quickly learn and master new fields, topics and technologies.',
    'I had the pleasure of working closely with Alexander for the past 2.5 years, and during this time, you consistently demonstrated an exemplary work ethic and a passion for excellence. … I highly recommend you to any organization seeking a talented and dedicated professional.',
    'Alexandr is a super contractor. Very professional with great communication. His management skills are astounding, he always went above and beyond the task.',
  ]);
});

test('every testimonial credits its author with title, year and a link to verify it', () => {
  const linkedin = 'https://www.linkedin.com/in/alexandr-morozov/';
  const upwork = 'https://www.upwork.com/freelancers/~01d622d41a28d89c69';
  const expected = [
    { year: '2026', href: linkedin },
    { year: '2024', href: linkedin },
    { year: '2024', href: linkedin },
    { year: '2018', href: upwork },
  ];
  const figures = testimonials();
  assert.equal(figures.length, expected.length);
  figures.forEach((figure, i) => {
    const caption = figure.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1];
    assert.ok(caption, `testimonial ${i + 1} has a figcaption`);
    assert.ok(author(figure), `testimonial ${i + 1} names its author`);
    assert.ok(text(caption.match(/class="testimonial__title">([^<]+)</)?.[1] ?? ''), `testimonial ${i + 1} has a title`);
    assert.equal(caption.match(/<time datetime="(\d{4})">\1<\/time>/)?.[1], expected[i].year);
    const link = caption.match(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/);
    assert.equal(link?.[1], expected[i].href);
    assert.match(link[2], /LinkedIn|Upwork/, 'link text says where the testimonial can be verified');
  });
});

test('testimonials sit under their own heading', () => {
  assert.match(html(), /<section class="testimonials" aria-labelledby="testimonials-heading"[^>]*>\s*<h2 id="testimonials-heading"[^>]*>[^<]+<\/h2>/);
});

// Photos copied from LinkedIn where the author has one; everyone else gets the default avatar.
test('each testimonial shows its author photo, or the default avatar when there is none', () => {
  const avatars = testimonials().map((f) => {
    const img = f.match(/<img class="testimonial__photo"[^>]*>/)?.[0];
    if (img) {
      const src = img.match(/ src="([^"]+)"/)[1];
      assert.match(src, /\.webp$/, 'photo is WebP');
      assert.ok(existsSync(resolve(out, src)), `photo ${src} is in the build`);
      assert.match(img, / alt=""/, 'photo is decorative: the name sits next to it');
      assert.match(img, / width="\d+" height="\d+"/);
      return 'photo';
    }
    assert.match(f, /<svg class="testimonial__photo testimonial__photo--default"[^>]*aria-hidden="true"/);
    return 'default';
  });
  assert.deepEqual(avatars, ['photo', 'default', 'photo', 'default']);
});

// Carousel: one testimonial at a time. The track scrolls sideways (swipe, scroll, arrow keys) even
// without JS; the prev/next buttons and dots are in the HTML but hidden until JS wires them up.
const section = () => html().match(/<section class="testimonials"[\s\S]*?<\/section>/)[0];

test('testimonials are a carousel of slides, each labelled with its position', () => {
  assert.match(section(), /^<section class="testimonials"[^>]* aria-roledescription="carousel"/);
  const track = section().match(/<div class="testimonials__track"[^>]*>([\s\S]*?)<\/div>\s*<div class="testimonials__nav"/);
  assert.ok(track, 'the slides sit in a track, followed by the controls');
  assert.match(track[0], /^<div class="testimonials__track"[^>]* tabindex="0"/, 'the track takes keyboard focus for arrow-key scrolling');
  const slides = [...track[1].matchAll(/<figure class="testimonial"([^>]*)>/g)].map(([, attrs]) => attrs);
  assert.equal(slides.length, 4);
  slides.forEach((attrs, i) => {
    assert.match(attrs, / role="group"/);
    assert.match(attrs, / aria-roledescription="slide"/);
    assert.match(attrs, new RegExp(` aria-label="${i + 1} of 4"`));
  });
});

test('carousel controls are hidden until JS runs: pause, prev, next and one dot per slide', () => {
  const nav = section().match(/<div class="testimonials__nav"([^>]*)>([\s\S]*)<\/div>/);
  assert.ok(nav, 'carousel has a controls bar');
  assert.match(nav[1], / hidden/);
  const buttons = [...nav[2].matchAll(/<button( [^>]*)>/g)].map(([, attrs]) => attrs);
  assert.ok(buttons.every((b) => / type="button"/.test(b)), 'buttons never submit');
  const labels = buttons.map((b) => b.match(/aria-label="([^"]+)"/)?.[1]);
  assert.deepEqual(labels, [
    'Pause automatic rotation',
    'Previous testimonial',
    'Show testimonial 1 of 4',
    'Show testimonial 2 of 4',
    'Show testimonial 3 of 4',
    'Show testimonial 4 of 4',
    'Next testimonial',
  ]);
  assert.match(buttons[2], / aria-current="true"/, 'the first dot starts as current');
});

test('carousel moves on by itself every 10 seconds, and loops', () => {
  assert.match(section(), /^<section class="testimonials"[^>]* data-interval="10000"/);
  assert.match(section(), /^<section class="testimonials"[^>]* data-loop/);
});
