// Build-time page rendering: fills `<!-- name -->` markers in the HTML entries with plain HTML
// (works without JS). Pass one render function per marker; it may be async, and throwing fails
// the build. Each render function gets `{ importModule }`: loads an id (for example an image with
// a vite-imagetools query) through the Vite plugin pipeline and returns its exports.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function renderPages(renderers) {
  return {
    name: 'render-pages',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { server }) {
        const importModule = async (id) => {
          // Build: the html plugin's context (emitted assets end up in the page). Dev: the dev server.
          const loaded = server ? await server.environments.client.pluginContainer.load(id) : await this.load({ id });
          const code = typeof loaded === 'string' ? loaded : loaded.code;
          return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
        };
        for (const [name, render] of Object.entries(renderers)) {
          const marker = `<!-- ${name} -->`;
          if (!html.includes(marker)) continue;
          const rendered = await render({ importModule });
          html = html.replace(marker, () => rendered);
        }
        return html;
      },
    },
  };
}
