// Builds the "Email me" link at runtime, so the address never appears whole in the HTML or the bundle.
// Markup: <a data-email>…</a> without href, inside an element with `hidden`, which is revealed once the link works.

// Kept in pieces, joined at runtime; test/email.test.js checks the bundle never holds the whole address.
const user = ['mopoz', '07'];
const domain = ['gmail', 'com'];

export function emailHref() {
  return `mailto:${user.join('')}@${domain.join('.')}`;
}

export function initEmailLinks(root = document) {
  for (const link of root.querySelectorAll('a[data-email]')) {
    link.href = emailHref();
    link.closest('[hidden]')?.removeAttribute('hidden');
  }
}
