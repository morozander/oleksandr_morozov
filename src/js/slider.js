import quotes from './slides.js';

// Responsive WebP versions generated at build time by vite-imagetools.
const srcsets = import.meta.glob('../img/slides/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '800;1600', format: 'webp', as: 'srcset' },
});
const srcs = import.meta.glob('../img/slides/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '1600', format: 'webp' },
});

const INTERVAL = 7000;
const FADE = 1000;

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function collectSlides() {
  return Object.keys(srcsets)
    .map((path) => {
      const name = path.split('/').pop();
      return quotes[name] && { ...quotes[name], srcset: srcsets[path], src: srcs[path] };
    })
    .filter(Boolean);
}

export function initSlider(root, quoteEl) {
  const slides = shuffle(collectSlides());
  if (!root || !slides.length) return;

  const textEl = quoteEl.querySelector('.quote__text');
  const citeEl = quoteEl.querySelector('.quote__cite');

  const imgs = slides.map((slide) => {
    const img = document.createElement('img');
    img.className = 'slider__img';
    img.alt = '';
    img.decoding = 'async';
    img.sizes = '100vw';
    if (slide.position) img.style.objectPosition = slide.position;
    root.append(img);
    return img;
  });

  // Images load only when they are about to be shown.
  const load = (i) => {
    const img = imgs[i];
    if (!img.srcset) {
      img.srcset = slides[i].srcset;
      img.src = slides[i].src;
    }
    return img;
  };

  let current = 0;
  const show = (i) => {
    const img = load(i);
    const reveal = () => {
      imgs.forEach((el, n) => el.classList.toggle('is-active', n === i));
      textEl.textContent = slides[i].quote;
      citeEl.textContent = `${slides[i].film} (${slides[i].year})`;
      quoteEl.classList.add('is-visible');
    };
    if (img.complete && img.naturalWidth) reveal();
    else img.addEventListener('load', reveal, { once: true });
    current = i;
    if (slides.length > 1) load((i + 1) % slides.length);
  };

  show(0);

  if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let timer;
  const next = () => {
    quoteEl.classList.remove('is-visible');
    setTimeout(() => show((current + 1) % slides.length), FADE / 2);
  };
  const start = () => { clearInterval(timer); timer = setInterval(next, INTERVAL); };
  const stop = () => clearInterval(timer);

  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
}
