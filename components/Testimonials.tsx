'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Testimonial } from '@/lib/types';
import { site } from '@/site.config';

// The column needs at least five cards to turn smoothly, so a short list repeats.
const cards: Testimonial[] = [];
while (site.testimonials.length && cards.length < 5) cards.push(...site.testimonials);

/** Three reviews show at once. The gold bar on the middle one fills up, then the column moves on by one. */
export default function Testimonials() {
  const words = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const n = cards.length;

  useEffect(() => {
    if (!words.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    watch.observe(words.current);
    return () => watch.disconnect();
  }, []);

  if (!n) return null;

  const turn = (by: number) => setAt((k) => (k + by + n) % n);
  const place = (k: number) => {
    const d = (k - at + n) % n;
    return d > n / 2 ? d - n : d;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (by) {
      e.preventDefault();
      turn(by);
    }
  };

  return (
    <section id="testimonials" className={!held && seen ? 'run' : undefined} aria-roledescription="carousel" aria-label="Customer reviews">
      <div><h2>What our<br />customers say</h2><p>From people who planned a home, watched it go up and moved in. Choose a card to read it.</p></div>
      {/* It waits while someone points at it, touches it or moves through it with the keyboard. */}
      <div
        id="words" ref={words} tabIndex={0} role="group" aria-label="Reviews. Use the up and down arrow keys to move."
        onKeyDown={onKeyDown}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); }}
        onPointerLeave={() => setHeld(false)}
        onAnimationEnd={(e) => { if (e.animationName === 'fill') turn(1); }}
      >
        {cards.map((t, i) => {
          const d = place(i);
          return (
            <figure key={i} className={d === 0 ? 'on' : Math.abs(d) > 1 ? 'off' : undefined} aria-hidden={d !== 0} style={{ '--d': d } as CSSProperties} onClick={() => setAt(i)}>
              {t.photo
                ? <Image src={t.photo} alt="" width={98} height={98} />
                : <svg className="who" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="33" r="15" /><path d="M12 84c1-20 13-30 30-30s29 10 30 30z" /></svg>}
              <div><figcaption><b>{t.name}</b> {t.place}</figcaption><blockquote>{t.words}</blockquote></div>
              <svg className="marks" viewBox="0 0 96 76" aria-hidden="true"><path d="M40 0v14C28 16 22 24 22 36h18v40H0V40C0 16 14 2 40 0zM96 0v14C84 16 78 24 78 36h18v40H56V40C56 16 70 2 96 0z" /></svg>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
