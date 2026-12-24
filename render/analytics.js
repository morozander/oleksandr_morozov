// GoatCounter analytics (no cookies, no consent banner needed). The one place the endpoint lives:
// this Vite plugin adds the count script to the <head> of every HTML entry, and turns each tracked
// link's `data-link="name"` into GoatCounter's click event `data-goatcounter-click="name"`.
export const GOATCOUNTER_ENDPOINT = 'https://morozander.goatcounter.com/count';
const SCRIPT = `<script data-goatcounter="${GOATCOUNTER_ENDPOINT}" async src="https://gc.zgo.at/count.js"></script>`;

export default function analytics() {
  return {
    name: 'goatcounter-analytics',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!html.includes('</head>')) throw new Error('analytics: page has no </head>');
        return html
          .replace('</head>', () => `  ${SCRIPT}\n</head>`)
          .replace(/(<a [^>]*?)data-link="([^"]+)"/g, '$1data-link="$2" data-goatcounter-click="$2"');
      },
    },
  };
}
