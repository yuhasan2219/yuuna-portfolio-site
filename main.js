const principles = document.querySelector('.principles');
const dream = document.querySelector('#dream');
const openDream = principles.querySelector('button');
const closeDream = dream.querySelector('button');

function toggleDream(expanded) {
  const about = document.querySelector('#about');
  const previousTop = about.getBoundingClientRect().top;
  principles.hidden = expanded;
  dream.hidden = !expanded;
  openDream.setAttribute('aria-expanded', String(expanded));
  (expanded ? closeDream : openDream).focus({ preventScroll: true });
  if (previousTop < 0 || about.getBoundingClientRect().top !== previousTop) {
    about.scrollIntoView({ block: 'start' });
  }
}

openDream.addEventListener('click', () => toggleDream(true));
closeDream.addEventListener('click', () => toggleDream(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !dream.hidden) toggleDream(false);
});

// Invert the x coordinate of Figma's cubic-bezier(0, 0, 1, .26344).
function scrollProgress(time) {
  const t = 0.5 - Math.sin(Math.asin(1 - 2 * time) / 3);
  return 3 * (1 - t) * t * t * 0.26344 + t ** 3;
}

let frame;
function stopScrolling() {
  cancelAnimationFrame(frame);
}

for (const event of ['wheel', 'touchstart', 'keydown', 'popstate']) {
  window.addEventListener(event, stopScrolling, { passive: true });
}

document.querySelectorAll('.cover nav a, .category-nav a, .back-top').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = document.querySelector(link.hash);
    if (!target) return;
    event.preventDefault();
    stopScrolling();
    const start = scrollY;
    const distance = target.getBoundingClientRect().top;
    const duration = { '#about': 800, '#work': 600, '#connect': 800, '#top': 1022 }[link.hash];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    function advance(now) {
      const t = reduce ? 1 : Math.min(1, Math.max(0, (now - started) / duration));
      const progress = link.hash === '#top' ? t * t * (3 - 2 * t) : scrollProgress(t);
      window.scrollTo(0, start + distance * progress);
      if (t < 1) {
        frame = requestAnimationFrame(advance);
      } else {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    frame = requestAnimationFrame(advance);
  });
});
