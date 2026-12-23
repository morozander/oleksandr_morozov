import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import certificates from './src/js/certificates.js';
import badges, { credlyProfile } from './src/js/badges.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

// Renders the certificate list into certificates.html as plain HTML (works without JS).
function certificatesHtml() {
  return {
    name: 'certificates-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!html.includes('<!-- certificates -->')) return html;
        const sections = certificates
          .map(({ group, items }) => {
            const cards = items
              .map(({ file, title, issuer, date }) => {
                // Keep the exact filename (spaces, parentheses) but make it a valid URL.
                const url = file.split('/').map(encodeURIComponent).join('/');
                return `
        <li class="cert">
          <a class="cert__link" href="${url}" target="_blank" rel="noopener">
            <img class="cert__img" src="${url}" alt="" loading="lazy" decoding="async" width="400" height="280">
            <span class="cert__title">${esc(title)}</span>
            <span class="cert__meta">${esc(issuer)} · <time datetime="${date}">${fmtDate(date)}</time></span>
          </a>
        </li>`;
              })
              .join('');
            return `
    <section class="certs__group">
      <h2>${esc(group)} <span class="certs__count">${items.length}</span></h2>
      <ul class="certs__grid">${cards}
      </ul>
    </section>`;
          })
          .join('');
        const badgeCards = badges
          .map(
            ({ id, name, issuer, date, file }) => `
        <li class="badge">
          <a class="badge__link" href="https://www.credly.com/badges/${id}" target="_blank" rel="noopener" title="Verify on Credly">
            <img class="badge__img" src="${file}" alt="" loading="lazy" decoding="async" width="120" height="120">
            <span class="badge__title">${esc(name)}</span>
            <span class="cert__meta">${esc(issuer)} · <time datetime="${date}">${fmtDate(date)}</time></span>
          </a>
        </li>`,
          )
          .join('');
        const badgeSection = `
    <section class="certs__group">
      <h2>Badges <span class="certs__count">${badges.length}</span>
        <a class="certs__more" href="${credlyProfile}" target="_blank" rel="me noopener">All on Credly ↗</a></h2>
      <ul class="badges__grid">${badgeCards}
      </ul>
    </section>`;
        return html.replace('<!-- certificates -->', badgeSection + sections);
      },
    },
  };
}

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: 'public',
  plugins: [imagetools(), certificatesHtml()],
  build: {
    outDir: '../dist/production',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'src/index.html'),
        certificates: resolve(import.meta.dirname, 'src/certificates.html'),
      },
    },
  },
});
