'use client';

import { getImageProps } from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { startFilm } from '@/lib/film';
import { clamp, goTo, onScroll, progress } from '@/lib/scroll';

// from: where the stage begins in the rendered sequence. stop: where its button scrolls to.
const STAGES = [
  { name: 'Land', from: 0, stop: 0, title: 'From bare land to a finished home', text: 'One team for the whole job, from the first survey peg to the last coat of paint.' },
  { name: 'Foundation', from: 0.13, stop: 0.22, title: 'First, a base that never moves', text: 'Excavation, steel cages, footings and plinth beams, sized to your soil.' },
  { name: 'Structure', from: 0.285, stop: 0.4, title: 'Then the frame goes up', text: 'Columns, beams and slabs, poured floor by floor and cured properly.' },
  { name: 'Walls', from: 0.475, stop: 0.55, title: 'Walls give it shape', text: 'Brickwork, wiring and pipes, then plaster and stone.' },
  { name: 'Finishing', from: 0.635, stop: 0.755, title: 'Finishing makes it yours', text: 'Glass, floors, lighting and furniture, fitted with care.' },
  { name: 'Ready', from: 0.82, stop: 1, title: 'Ready for you to move in', text: 'Garden planted, pool filled, lights on. Here are your keys.' },
];
const END = 1.001;

/** The first frame as an optimised picture, so something is on screen before the film has loaded. */
function Poster() {
  const { props: phone } = getImageProps({ src: '/frames/phone/000.webp', alt: '', width: 720, height: 1280, sizes: '100vw' });
  const { props: desktop } = getImageProps({ src: '/frames/desktop/000.webp', alt: '', width: 1600, height: 900, sizes: '100vw', loading: 'eager', fetchPriority: 'high' });
  return (
    <picture>
      <source media="(max-aspect-ratio: 19/20)" srcSet={phone.srcSet} sizes={phone.sizes} />
      <img {...desktop} alt="" className="poster" />
    </picture>
  );
}

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = hero.current!;
    const film = startFilm(canvas.current!);
    const stopScroll = onScroll(() => {
      const p = progress(el);
      const i = STAGES.findLastIndex((s) => p >= s.from);
      const { from } = STAGES[i];
      const to = STAGES[i + 1]?.from ?? END;
      film.set(p);
      film.visible(el.getBoundingClientRect().bottom > 0);
      bar.current!.style.transform = `scaleX(${clamp((i + (p - from) / (to - from)) / STAGES.length)})`;
      setStage(i);
    });
    return () => {
      stopScroll();
      film.stop();
    };
  }, []);

  return (
    <section id="home" ref={hero} aria-label="A house being built, from land to finished home">
      <div className="stage">
        <Poster />
        <canvas id="scene" ref={canvas} aria-hidden="true" />
        <div className="copies">
          {STAGES.map(({ name, title, text }, i) => (
            <div key={name} className={i === stage ? 'copy on' : 'copy'} inert={i !== stage}>
              {i ? <h2>{title}</h2> : <h1>{title}</h1>}
              <p>{text}</p>
              {i === STAGES.length - 1 && <p className="acts"><Link className="btn" href="/contact">Book a site visit</Link></p>}
            </div>
          ))}
        </div>
        <div id="stages">
          <i id="stagebar" ref={bar} />
          {STAGES.map(({ name, stop }, i) => (
            <button key={name} type="button" className={i <= stage ? 'done' : undefined} aria-current={i === stage ? 'step' : undefined} onClick={() => goTo(hero.current!, stop)}>{name}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
