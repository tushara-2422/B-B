/* Plays the rendered build sequence in the hero as the page scrolls.
   Frames live in public/frames/desktop and public/frames/phone, numbered 000 to 120: bare land to finished home. */
import { isCalm } from './scroll';

const COUNT = 121;

export function startFilm(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const calm = isCalm();
  // Every 30th frame first, then the gaps, so scrolling works almost at once and gets smoother as frames arrive.
  const rank = (i: number) => [30, 10, 5, 2, 1].findIndex((s) => i % s === 0);
  const order = [...Array(COUNT).keys()].sort((a, b) => rank(a) - rank(b) || a - b);
  let set = '';
  let frames: HTMLImageElement[] = [];
  let goal = 0;
  let now = 0;
  let shown = true;
  let dirty = true;
  let run = 0;
  let raf = 0;
  let paused: (() => void)[] = [];

  const load = (name: string) => {
    set = name;
    frames = [];
    const id = ++run;
    const queue = [...order];
    const next = () => {
      // While the film is off screen its frames wait, so the photos further down the page load first.
      if (!shown) {
        paused.push(next);
        return;
      }
      const i = queue.shift();
      if (id !== run || i === undefined) return;
      const im = new Image();
      im.onload = () => {
        if (id === run) {
          frames[i] = im;
          dirty = true;
        }
        next();
      };
      im.onerror = next;
      im.src = `/frames/${name}/${String(i).padStart(3, '0')}.webp`;
    };
    for (let k = 0; k < 6; k++) next();
  };

  // Always come to rest on one frame; blending two is only for movement.
  const whole = (p: number) => Math.round(p * (COUNT - 1)) / (COUNT - 1);
  const near = (i: number, step: number) => {
    while (i >= 0 && i < COUNT && !frames[i]) i += step;
    return frames[i] ? i : -1;
  };
  const paint = (im: HTMLImageElement, alpha: number) => {
    const { width: W, height: H } = canvas;
    const s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
    const w = im.naturalWidth * s;
    const h = im.naturalHeight * s;
    ctx.globalAlpha = alpha;
    ctx.drawImage(im, (W - w) * (set === 'desktop' ? 0.72 : 0.5), (H - h) * 0.5, w, h);
  };
  const draw = () => {
    const f = now * (COUNT - 1);
    let a = near(Math.floor(f), -1);
    let b = near(Math.ceil(f), 1);
    if (a < 0) a = b;
    if (b < 0) b = a;
    if (a < 0) return;
    paint(frames[a], 1);
    if (b > a) {
      const t = (f - a) / (b - a);
      if (b - a === 1) paint(frames[b], t);
      else if (t > 0.5) paint(frames[b], 1);
    }
  };
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!shown || document.hidden) return;
    const before = now;
    now = calm ? goal : now + (goal - now) * 0.14;
    if (Math.abs(goal - now) < 0.0004) now = goal;
    if (now !== before || dirty) {
      dirty = false;
      draw();
    }
  };
  const resize = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * r);
    canvas.height = Math.round(canvas.clientHeight * r);
    const want = canvas.width / canvas.height < 0.95 ? 'phone' : 'desktop';
    if (want !== set) load(want);
    dirty = true;
  };

  resize();
  addEventListener('resize', resize);
  raf = requestAnimationFrame(loop);

  return {
    set(p: number) {
      goal = whole(p);
    },
    visible(v: boolean) {
      if (v === shown) return;
      shown = v;
      if (!v) return;
      dirty = true;
      const waiting = paused;
      paused = [];
      waiting.forEach((next) => next());
    },
    stop() {
      run++;
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
    },
  };
}
