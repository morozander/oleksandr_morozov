// Build-time page rendering: fills `<!-- name -->` markers in the HTML entries with plain HTML
// (works without JS). Pass one render function per marker; throwing fails the build.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function renderPages(renderers) {
  return {
    name: 'render-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        for (const [name, render] of Object.entries(renderers)) {
          const marker = `<!-- ${name} -->`;
          if (html.includes(marker)) html = html.replace(marker, () => render());
        }
        return html;
      },
    },
  };
}
