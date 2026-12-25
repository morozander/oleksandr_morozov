// Testimonials carousel on work.html. The track already scrolls sideways with scroll-snap
// (swipe, trackpad, scrollbar) without JS; this adds prev/next buttons, dots and arrow keys,
// and keeps the controls in step with whatever slide is in view.
//
// Autoplay: moves on every `data-interval` ms (set by render/testimonials.js). With `data-loop`,
// next on the last slide goes to the first and prev on the first goes to the last.
// Autoplay pauses while the pointer is over the carousel, while focus is inside it, and while the
// tab is hidden; the pause button stops it until pressed again. It starts paused for visitors who
// ask their system to reduce motion.

export function initTestimonialsCarousel(root = document) {
  const section = root.querySelector('.testimonials');
  const track = section?.querySelector('.testimonials__track');
  const nav = section?.querySelector('.testimonials__nav');
  if (!track || !nav) return;

  const slides = [...track.querySelectorAll('.testimonial')];
  if (slides.length < 2) return;
  const dots = [...nav.querySelectorAll('.testimonials__dot')];
  const [prev, next] = nav.querySelectorAll('.testimonials__arrow');
  const pause = nav.querySelector('.testimonials__pause');
  const loop = section.hasAttribute('data-loop');
  const interval = Number(section.dataset.interval) || 0;
  const last = slides.length - 1;

  // Slide positions relative to the track's own scroll origin.
  const offset = (i) => slides[i].offsetLeft - slides[0].offsetLeft;

  const current = () => {
    const x = track.scrollLeft;
    let best = 0;
    slides.forEach((_, i) => {
      if (Math.abs(offset(i) - x) < Math.abs(offset(best) - x)) best = i;
    });
    return best;
  };

  // Shows slide i as current. Buttons pass their target, so the controls change at once
  // (a smooth scroll is still moving); scrolls and swipes pass nothing and read the position.
  const update = (i = current()) => {
    dots.forEach((dot, d) => {
      if (d === i) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    prev.disabled = !loop && i === 0;
    next.disabled = !loop && i === last;
  };

  // Clicking prev/next while a smooth scroll is still moving goes on from where it is heading.
  let target = 0;
  const goTo = (i) => {
    target = loop ? (i + slides.length) % slides.length : Math.max(0, Math.min(last, i));
    track.scrollTo({ left: offset(target) });
    update(target);
  };

  // --- Autoplay ---------------------------------------------------------------------------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stopped = !interval || reduceMotion; // the visitor's choice, via the pause button
  let hovered = false;
  let focused = false;
  let timer = 0;

  const running = () => !stopped && !hovered && !focused && !document.hidden;

  // Restarts the countdown, so a slide always gets the full interval after any move.
  const schedule = () => {
    clearTimeout(timer);
    // Screen readers announce slide changes only when the visitor is driving.
    track.setAttribute('aria-live', running() ? 'off' : 'polite');
    if (running()) timer = setTimeout(() => goTo(target + 1), interval);
  };

  const showPauseState = () => {
    pause.setAttribute('aria-label', stopped ? 'Start automatic rotation' : 'Pause automatic rotation');
    pause.classList.toggle('is-stopped', stopped);
  };

  if (interval) {
    pause.addEventListener('click', () => {
      stopped = !stopped;
      showPauseState();
      schedule();
    });
    section.addEventListener('pointerenter', () => { hovered = true; schedule(); });
    section.addEventListener('pointerleave', () => { hovered = false; schedule(); });
    // Keyboard focus only: a mouse click also focuses a button, and hover already covers that.
    section.addEventListener('focusin', (event) => {
      if (!event.target.matches(':focus-visible')) return;
      focused = true;
      schedule();
    });
    section.addEventListener('focusout', (event) => {
      if (section.contains(event.relatedTarget)) return;
      focused = false;
      schedule();
    });
    document.addEventListener('visibilitychange', schedule);
    showPauseState();
  } else {
    pause.hidden = true;
  }

  // --- Controls ---------------------------------------------------------------------------
  const move = (i) => {
    goTo(i);
    schedule();
  };
  prev.addEventListener('click', () => move(target - 1));
  next.addEventListener('click', () => move(target + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => move(i)));

  track.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(target + step);
  });

  // After a swipe or trackpad scroll, the slide that ends up in view becomes the target.
  // update() only compares a handful of offsets, so it runs on every scroll event.
  const sync = () => {
    target = current();
    update(target);
  };
  track.addEventListener('scrollend', () => {
    sync();
    schedule();
  });
  track.addEventListener('scroll', () => update(), { passive: true });
  window.addEventListener('resize', sync);

  nav.hidden = false;
  sync();
  schedule();
}
