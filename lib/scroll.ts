export const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** True when the visitor has asked their device for less movement. */
export const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How far a tall section has been scrolled through, from 0 to 1. */
export function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - innerHeight));
}

export function goTo(el: HTMLElement, p: number) {
  scrollTo({ top: el.offsetTop + p * (el.offsetHeight - innerHeight), behavior: isCalm() ? 'auto' : 'smooth' });
}

/** Runs fn now and at most once per frame while the page scrolls or resizes. Returns a function that stops it. */
export function onScroll(fn: () => void) {
  let frame = 0;
  const go = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      fn();
    });
  };
  addEventListener('scroll', go, { passive: true });
  addEventListener('resize', go);
  fn();
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('scroll', go);
    removeEventListener('resize', go);
  };
}
