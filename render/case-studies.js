// Renders the case study cards for work.html from src/js/work.js.
import { caseStudies } from '../src/js/work.js';
import { esc } from './render-pages.js';

export default function renderCaseStudies() {
  const cards = caseStudies
    .map(({ title, role, problem, work, stack }) => {
      const tech = stack.map((t) => `<li class="case__tech">${esc(t)}</li>`).join('');
      return `
      <article class="case">
        <div class="case__body">
          <h2 class="case__title">${esc(title)}</h2>
          <p class="case__role">${esc(role)}</p>
          <p>${esc(problem)}</p>
          <p>${esc(work)}</p>
          <ul class="case__stack" aria-label="Technologies">${tech}</ul>
        </div>
      </article>`;
    })
    .join('');
  return `
    <section class="cases" aria-label="Case studies">${cards}
    </section>`;
}
