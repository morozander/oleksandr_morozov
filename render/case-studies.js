// Renders the case study cards for work.html from src/js/work.js.
import { resolve } from 'node:path';
import { caseStudies } from '../src/js/work.js';
import { esc } from './render-pages.js';
import { responsiveImg } from './images.js';

const imageDir = resolve(import.meta.dirname, '../src/img/work');

export default async function renderCaseStudies({ importModule }) {
  const cards = await Promise.all(
    caseStudies.map(async ({ title, role, problem, work, stack, image, alt, link }) => {
      let img;
      try {
        img = await responsiveImg(importModule, resolve(imageDir, image), {
          alt,
          className: 'case__img',
          sizes: '(min-width: 720px) 340px, 100vw',
        });
      } catch (error) {
        throw new Error(`Case study "${title}": ${error.message}`, { cause: error });
      }
      const tech = stack.map((t) => `<li class="case__tech">${esc(t)}</li>`).join('');
      const more = link ? `\n          <p class="case__link"><a href="${esc(link.href)}">${esc(link.label)}</a></p>` : '';
      return `
      <article class="case">
        ${img}
        <div class="case__body">
          <h2 class="case__title">${esc(title)}</h2>
          <p class="case__role">${esc(role)}</p>
          <p>${esc(problem)}</p>
          <p>${esc(work)}</p>
          <ul class="case__stack" aria-label="Technologies">${tech}</ul>${more}
        </div>
      </article>`;
    }),
  );
  return `
    <section class="cases" aria-label="Case studies">${cards.join('')}
    </section>`;
}
