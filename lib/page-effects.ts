/* Finishing touches that measure the page after it is drawn. Each function returns another that undoes its listeners. */
import { isCalm } from './scroll';

const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];

const SCREENS = '#who,#track,#plans,#process,#guarantee,#testimonials,#estimate,#faqs.qa,#map,#construction,#packages';
const BLOCKS = '.say,.does,.hero-man,.tell,.lede,#brandlist,#planlist,.six,.core,.packs,.whys,.phases,.versus,#covers,.vows,#words,.duo,[data-faqs],.cta,.story,#mosaic';

/** One section, one screen: on a computer each section is scaled a little so it fills the space under the menu without running past it. */
export function fitSections() {
  const screens = all(SCREENS);
  const toHash = () => {
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  };
  if (!screens.length) return () => {};

  const wide = matchMedia('(min-width:1001px)');
  const off = new AbortController();
  let width = 0;
  let height = 0;
  let moved = false;

  const fit = () => {
    if (innerWidth === width && innerHeight === height) return;
    width = innerWidth;
    height = innerHeight;
    const room = innerHeight - document.querySelector('header')!.offsetHeight;
    for (const s of screens) {
      // The questions are measured with the longest answer open, so opening one never pushes the section past the screen.
      s.classList.toggle('sizing', wide.matches && (s.matches('.qa') || s.id === 'process'));
      s.style.zoom = '';
      s.style.setProperty('--z', '1');
      s.style.minHeight = '0';
      if (!wide.matches) {
        s.style.minHeight = '';
        continue;
      }
      const most = Math.max(1, Math.min(1.25, innerWidth / 1300));
      let z = Math.min(most, room / s.offsetHeight);
      // Scaling changes the line breaks, so check the result and trim more if needed.
      for (let k = 0; k < 4; k++) {
        z = Math.max(0.78, z);
        s.style.zoom = String(z);
        s.style.setProperty('--z', String(z));
        const h = s.getBoundingClientRect().height;
        if (h <= room + 1) break;
        z *= room / h;
      }
      s.style.minHeight = `${room / z}px`;
      s.classList.remove('sizing');
    }
  };
  // Web fonts change the heights, so measure again once they arrive, and return to a linked section if the page was opened on one.
  const again = () => {
    if (off.signal.aborted) return;
    width = 0;
    fit();
    if (!moved) toHash();
  };

  fit();
  toHash();
  addEventListener('resize', fit, { signal: off.signal });
  addEventListener('load', again, { signal: off.signal });
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    addEventListener(type, () => { moved = true; }, { once: true, passive: true, signal: off.signal });
  }
  document.fonts.ready.then(again);
  return () => off.abort();
}

/** The milestone and project columns rise one after another the first time they come into view. */
export function raiseColumns() {
  if (isCalm()) return () => {};
  const seen = new IntersectionObserver((list) => {
    for (const e of list.filter((x) => x.isIntersecting)) {
      seen.unobserve(e.target);
      e.target.classList.remove('waits');
    }
  }, { rootMargin: '0px 0px -30% 0px' });
  for (const el of all('#growth,#wall')) {
    el.classList.add('waits');
    seen.observe(el);
  }
  return () => seen.disconnect();
}

/** Blocks below the first screen rise into place once. Without script, or with reduced motion, they are simply there. */
export function revealBlocks() {
  if (isCalm()) return () => {};
  const seen = new IntersectionObserver((list) => {
    for (const e of list.filter((x) => x.isIntersecting)) {
      seen.unobserve(e.target);
      e.target.classList.add('risen');
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of all(BLOCKS)) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('rise');
    el.addEventListener('transitionend', (e) => {
      if (e.target === el && e.propertyName === 'transform') el.classList.remove('rise', 'risen');
    });
    seen.observe(el);
  }
  return () => seen.disconnect();
}
