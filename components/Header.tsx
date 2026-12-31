'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { company } from '@/lib/navigation';
import logoMark from '@/public/images/logo-mark.png';
import logoName from '@/public/images/logo-name.png';
import { site } from '@/site.config';
import NavLinks from './NavLinks';

export default function Header() {
  const here = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip" href={here === '/' ? '#plans' : '#main'}>Skip to content</a>
      <header>
        <Link className="logo" href="/">
          <Image src={logoMark} alt="" sizes="82px" loading="eager" />
          <Image src={logoName} alt={`${site.name} ${site.tagline}`} sizes="188px" loading="eager" />
        </Link>
        <nav id="nav" aria-label="Main" className={open ? 'open' : undefined} onClick={(e) => { if ((e.target as Element).closest('a')) setOpen(false); }}>
          <NavLinks items={company} />
          <Link className="btn" href="/contact">Book a site visit</Link>
        </nav>
        <Link className="btn book" href="/contact">Book a site visit</Link>
        <button id="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
      </header>
    </>
  );
}
