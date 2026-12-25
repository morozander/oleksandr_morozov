// Renders the testimonials section for work.html from src/js/work.js.
// Each testimonial is a <figure>: the quote in a <blockquote>, the author in a <figcaption>
// with their photo (src/img/testimonials/) or, without one, a default avatar.
// The section is a carousel: the slides sit in a horizontally scrolling track (works without JS),
// and the pause, prev/next buttons and dots stay hidden until src/js/testimonials-carousel.js wires
// them. With JS it moves on every INTERVAL ms and loops from the last slide back to the first.
import { resolve } from 'node:path';
import { testimonials } from '../src/js/work.js';
import { esc } from './render-pages.js';
import { responsiveImg } from './images.js';

const INTERVAL = 10_000;

const photoDir = resolve(import.meta.dirname, '../src/img/testimonials');

// Generic head-and-shoulders silhouette; decorative, the name sits next to it.
const DEFAULT_AVATAR = `<svg class="testimonial__photo testimonial__photo--default" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="24" cy="18" r="9"/><path d="M6 44c0-10 8-16 18-16s18 6 18 16z"/></svg>`;

async function avatar({ author, photo }, importModule) {
  if (!photo) return DEFAULT_AVATAR;
  try {
    return await responsiveImg(importModule, resolve(photoDir, photo), {
      alt: '',
      className: 'testimonial__photo',
      sizes: '48px',
    });
  } catch (error) {
    throw new Error(`Testimonial by ${author}: ${error.message}`, { cause: error });
  }
}

export default async function renderTestimonials({ importModule }) {
  const avatars = await Promise.all(testimonials.map((t) => avatar(t, importModule)));
  const items = testimonials.map(
    ({ quote, author, title, relationship, year, source }, i) => `
      <figure class="testimonial" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${testimonials.length}">
        <blockquote class="testimonial__quote" cite="${esc(source.href)}">
          <p>${esc(quote)}</p>
        </blockquote>
        <figcaption class="testimonial__by">
          ${avatars[i]}
          <span class="testimonial__credit">
          <strong class="testimonial__author">${esc(author)}</strong>,
          <span class="testimonial__title">${esc(title)}</span>
          <span class="testimonial__meta">${esc(relationship)}, <time datetime="${esc(year)}">${esc(year)}</time></span>
          <a class="testimonial__source" href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a>
          </span>
        </figcaption>
      </figure>`,
  );
  const n = testimonials.length;
  const dots = testimonials
    .map(
      (_, i) =>
        `<button type="button" class="testimonials__dot" aria-label="Show testimonial ${i + 1} of ${n}"${i === 0 ? ' aria-current="true"' : ''}></button>`,
    )
    .join('');
  return `
    <section class="testimonials" aria-labelledby="testimonials-heading" aria-roledescription="carousel" data-interval="${INTERVAL}" data-loop>
      <h2 id="testimonials-heading" class="testimonials__heading">What people say</h2>
      <div class="testimonials__track" tabindex="0" aria-label="Testimonials">${items.join('')}
      </div>
      <div class="testimonials__nav" hidden>
        <button type="button" class="testimonials__pause" aria-label="Pause automatic rotation"></button>
        <button type="button" class="testimonials__arrow" data-dir="-1" aria-label="Previous testimonial">‹</button>
        <div class="testimonials__dots">${dots}</div>
        <button type="button" class="testimonials__arrow" data-dir="1" aria-label="Next testimonial">›</button>
      </div>
    </section>`;
}
