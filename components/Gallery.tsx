'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { photos, type PhotoName } from '@/lib/photos';

const SMALL = '(min-width: 901px) 460px, 75vw';
const WIDE = '(min-width: 901px) 620px, 100vw';

const SHOTS: { photo: PhotoName; text: string; sizes: string }[] = [
  { photo: 'stage-ready', text: 'Finished house with pool at sunset', sizes: '(min-width: 901px) 910px, 150vw' },
  { photo: 'lounge', text: 'Lounge with a round mirror and plants', sizes: SMALL },
  { photo: 'kitchen2', text: 'Dark green kitchen', sizes: SMALL },
  { photo: 'arches', text: 'Living room with arched windows', sizes: SMALL },
  { photo: 'dusk', text: 'Stone and timber house at dusk', sizes: SMALL },
  { photo: 'bath', text: 'White bathroom with a freestanding bath', sizes: SMALL },
  { photo: 'glass', text: 'Glass-fronted house in the evening', sizes: WIDE },
  { photo: 'bedroom', text: 'Bedroom with a red painting', sizes: SMALL },
  { photo: 'poolhouse', text: 'Single-storey house beside a pool', sizes: WIDE },
];

export default function Gallery() {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const turn = (by: number) => setAt((k) => (k + by + SHOTS.length) % SHOTS.length);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') turn(-1);
    if (e.key === 'ArrowRight') turn(1);
  };
  const shot = SHOTS[at];

  return (
    <section id="gallery" className="band">
      <h2>Gallery</h2>
      <div id="mosaic">
        {SHOTS.map(({ photo, text, sizes }, i) => (
          <button key={photo} type="button" aria-label={`Open photo: ${text}`} onClick={() => { setAt(i); box.current!.showModal(); }}>
            <Image src={photos[photo]} alt={text} sizes={sizes} placeholder="blur" />
          </button>
        ))}
      </div>
      <dialog id="lightbox" ref={box} aria-label="Photo" onKeyDown={onKeyDown} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <Image key={shot.photo} src={photos[shot.photo]} alt={shot.text} sizes="(min-width: 1170px) 1100px, 94vw" placeholder="blur" style={{ objectFit: 'contain' }} />
        <div>
          <button id="prev" type="button" aria-label="Previous photo" onClick={() => turn(-1)}>←</button>
          <p>{shot.text}</p>
          <button id="next" type="button" aria-label="Next photo" onClick={() => turn(1)}>→</button>
          <button id="close" type="button" onClick={() => box.current!.close()}>Close</button>
        </div>
      </dialog>
    </section>
  );
}
