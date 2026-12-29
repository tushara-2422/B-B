/* Plays the rendered build sequence in the hero as the page scrolls.
   Frames live in frames/desktop and frames/phone, numbered 000 to 120: bare land to finished home. */
window.Hero = {
  start(canvas) {
    const COUNT = 121, ctx = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Every 30th frame first, then the gaps, so scrolling works almost at once and gets smoother as frames arrive.
    const order = [...Array(COUNT).keys()].sort((a, b) => rank(a) - rank(b) || a - b);
    function rank(i) { return [30, 10, 5, 2, 1].findIndex((s) => i % s === 0); }
    let set = '', frames = [], goal = 0, now = 0, shown = true, dirty = true, run = 0;

    const load = (name) => {
      set = name; frames = []; const id = ++run, queue = [...order];
      const next = () => {
        if (id !== run || !queue.length) return;
        const i = queue.shift(), im = new Image();
        im.onload = () => { if (id === run) { frames[i] = im; dirty = true; } next(); };
        im.onerror = next;
        im.src = `frames/${name}/${String(i).padStart(3, '0')}.webp`;
      };
      for (let k = 0; k < 6; k++) next();
    };
    // Always come to rest on one frame; blending two is only for movement.
    const whole = (p) => Math.round(p * (COUNT - 1)) / (COUNT - 1);
    const near = (i, step) => { while (i >= 0 && i < COUNT && !frames[i]) i += step; return frames[i] ? i : -1; };
    const paint = (im, alpha) => {
      const W = canvas.width, H = canvas.height, s = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(im, (W - w) * (set === 'desktop' ? .72 : .5), (H - h) * .5, w, h);
    };
    const draw = () => {
      const f = now * (COUNT - 1); let a = near(Math.floor(f), -1), b = near(Math.ceil(f), 1);
      if (a < 0) a = b; if (b < 0) b = a; if (a < 0) return;
      paint(frames[a], 1);
      if (b > a) { const t = (f - a) / (b - a); if (b - a === 1) paint(frames[b], t); else if (t > .5) paint(frames[b], 1); }
    };
    const loop = () => {
      requestAnimationFrame(loop);
      if (!shown || document.hidden) return;
      const before = now;
      now = calm ? goal : now + (goal - now) * .14; if (Math.abs(goal - now) < .0004) now = goal;
      if (now !== before || dirty) { dirty = false; draw(); }
    };
    const resize = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * r); canvas.height = Math.round(canvas.clientHeight * r);
      const want = canvas.width / canvas.height < .95 ? 'phone' : 'desktop';
      if (want !== set) load(want);
      dirty = true;
    };
    resize(); requestAnimationFrame(loop);
    return { set(p) { goal = whole(p); }, jump(p) { goal = now = whole(p); dirty = true; }, resize, visible(v) { if (v && !shown) dirty = true; shown = v; }, ready: () => frames.filter(Boolean).length };
  },
};
