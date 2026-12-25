// Renders the testimonials section for work.html from src/js/work.js.
// Each testimonial is a <figure>: the quote in a <blockquote>, the author in a <figcaption>
// with their photo (src/img/testimonials/) or, without one, a default avatar.
import { resolve } from 'node:path';
import { testimonials } from '../src/js/work.js';
import { esc } from './render-pages.js';
import { responsiveImg } from './images.js';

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
      <figure class="testimonial">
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
  return `
    <section class="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" class="testimonials__heading">What people say</h2>${items.join('')}
    </section>`;
}
