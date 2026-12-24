// Renders the testimonials section for work.html from src/js/work.js.
// Each testimonial is a <figure>: the quote in a <blockquote>, the author in a <figcaption>.
import { testimonials } from '../src/js/work.js';
import { esc } from './render-pages.js';

export default function renderTestimonials() {
  const items = testimonials.map(
    ({ quote, author, title, relationship, year, source }) => `
      <figure class="testimonial">
        <blockquote class="testimonial__quote" cite="${esc(source.href)}">
          <p>${esc(quote)}</p>
        </blockquote>
        <figcaption class="testimonial__by">
          <strong class="testimonial__author">${esc(author)}</strong>,
          <span class="testimonial__title">${esc(title)}</span>
          <span class="testimonial__meta">${esc(relationship)}, <time datetime="${esc(year)}">${esc(year)}</time></span>
          <a class="testimonial__source" href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a>
        </figcaption>
      </figure>`,
  );
  return `
    <section class="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" class="testimonials__heading">What people say</h2>${items.join('')}
    </section>`;
}
