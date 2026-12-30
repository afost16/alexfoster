// Side navigation for case studies: highlights the current section and eases the scroll to it.

const links = document.querySelectorAll('nav.side li a[href^="#"]');
const items = Array.from(links).map(l => l.parentElement);
const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href')));

function onScroll() {
  let idx = 0;
  const pos = window.scrollY + 120;
  sections.forEach((sec, i) => { if (sec && sec.offsetTop <= pos) idx = i; });
  // The last section may be too short to reach the top of a tall window.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) idx = sections.length - 1;
  items.forEach((item, i) => {
    item.classList.toggle('active', i === idx);
    if (i === idx) links[i].setAttribute('aria-current', 'true');
    else links[i].removeAttribute('aria-current');
  });
}

document.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();

// Slow, eased scroll when clicking a nav link
const SCROLL_DURATION = 1400; // milliseconds: raise for slower, lower for faster
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

let scrollFrame = 0;

function stopScroll() { cancelAnimationFrame(scrollFrame); }

// Hand control back as soon as the visitor scrolls, taps or presses a key.
['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(type => {
  window.addEventListener(type, stopScroll, { passive: true });
});

function smoothScrollTo(targetY, duration) {
  stopScroll();
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) scrollFrame = requestAnimationFrame(step);
  }
  scrollFrame = requestAnimationFrame(step);
}

links.forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const targetY = Math.max(0, target.offsetTop - 100);
    if (reduceMotion) {
      window.scrollTo(0, targetY);
    } else {
      smoothScrollTo(targetY, SCROLL_DURATION);
    }
    // Move focus too, so the next Tab continues from the section instead of the menu.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', link.getAttribute('href'));
  });
});
