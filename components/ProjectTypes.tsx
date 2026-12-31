'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoName } from '@/lib/photos';

const TYPES: { id: string; photo: PhotoName; name: string; text: string }[] = [
  { id: 'residential', photo: 'white', name: 'Residential', text: 'Independent houses and duplexes' },
  { id: 'commercial', photo: 'office', name: 'Commercial', text: 'Offices, shops, clinics and warehouses' },
  { id: 'villas', photo: 'villa', name: 'Villas', text: 'Large plots, pools and gardens' },
  { id: 'apartments', photo: 'apartment', name: 'Apartments', text: 'Builder floors and small blocks' },
];

export default function ProjectTypes() {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(TYPES[0].id);

  // A link such as /projects#villas opens that panel.
  useEffect(() => {
    const fromHash = () => {
      const linked = TYPES.find((t) => `#${t.id}` === location.hash);
      setOpen((linked ?? TYPES[0]).id);
      if (linked) box.current!.scrollIntoView();
    };
    fromHash();
    addEventListener('hashchange', fromHash);
    return () => removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <div id="homes" ref={box}>
      {TYPES.map(({ id, photo, name, text }) => (
        <button key={id} id={id} type="button" className={id === open ? 'on' : undefined} aria-pressed={id === open} onClick={() => setOpen(id)} onFocus={() => setOpen(id)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(id); }}>
          <Image src={photos[photo]} alt="" sizes="(min-width: 901px) 1080px, 210vw" />
          <span><b>{name}</b><i>{text}</i></span>
        </button>
      ))}
    </div>
  );
}
