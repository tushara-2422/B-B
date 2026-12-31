'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoName } from '@/lib/photos';
import { clamp, goTo, isCalm, onScroll, progress } from '@/lib/scroll';

const ROOMS: { name: string; photo: PhotoName; title: string; text: string }[] = [
  { name: 'Entrance', photo: 'hall', title: 'Come in and look around', text: 'Keep scrolling to walk through a finished home, one doorway at a time.' },
  { name: 'Living', photo: 'living', title: 'The living room', text: 'Lime-washed walls, woven pendants and light from two sides.' },
  { name: 'Kitchen', photo: 'kitchen', title: 'The kitchen', text: 'A stone island set to your height, with sockets and lights where you cook.' },
  { name: 'Dining', photo: 'dining', title: 'The dining room', text: 'Room for eight, close to the kitchen and open to the garden.' },
  { name: 'Bedroom', photo: 'bedroom', title: 'The bedroom', text: 'Quiet walls, soft lighting and storage built into the plan.' },
  { name: 'Bathroom', photo: 'bath', title: 'The bathroom', text: 'Waterproofed and flood tested before a single tile goes down.' },
];

/** Each next room starts as a doorway in the middle of the current one and opens to fill the screen. */
export default function Walkthrough() {
  const tour = useRef<HTMLElement>(null);
  const rooms = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);

  useEffect(() => {
    const calm = isCalm();
    const doors = [...rooms.current!.children] as HTMLElement[];
    const last = doors.length - 1;
    return onScroll(() => {
      const f = progress(tour.current!) * doors.length;
      doors.forEach((door, k) => {
        const o = k ? clamp((f - k + 0.4) / 0.4) : 1;
        const e = o * o * (3 - 2 * o);
        const out = clamp(f - k - 0.6 + (k === last ? -1 : 0)) / 0.4;
        door.style.visibility = o > 0 ? 'visible' : 'hidden';
        door.style.clipPath = e < 1 ? `inset(${(1 - e) * 32}% ${(1 - e) * 44}% ${(1 - e) * 22}%)` : 'none';
        door.style.opacity = String(clamp(o * 5));
        (door.firstElementChild as HTMLElement).style.transform = calm ? 'none' : `scale(${1.12 - 0.12 * e + 0.35 * clamp(out)})`;
      });
      setRoom(Math.min(last, Math.floor(f + 0.15)));
    });
  }, []);

  return (
    <section id="inside" ref={tour} aria-label="Walk through a finished home">
      <div className="stage">
        <div id="rooms" ref={rooms}>
          {ROOMS.map(({ name, photo }) => <div key={name}><Image src={photos[photo]} alt="" sizes="(max-aspect-ratio: 18/11) 164vh, 100vw" /></div>)}
        </div>
        <div id="roomcopy">
          {ROOMS.map(({ name, title, text }, i) => <div key={name} className={i === room ? 'on' : undefined}>{i ? <h3>{title}</h3> : <h2>{title}</h2>}<p>{text}</p></div>)}
        </div>
        <div id="roomnav">
          {ROOMS.map(({ name }, i) => <button key={name} type="button" aria-current={i === room ? 'true' : undefined} onClick={() => goTo(tour.current!, (i + 0.4) / ROOMS.length)}>{name}</button>)}
        </div>
      </div>
    </section>
  );
}
