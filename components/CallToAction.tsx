import Image from 'next/image';
import { photos, type PhotoName } from '@/lib/photos';
import SiteLink from './SiteLink';

type Props = { title: string; text: string; photo?: PhotoName; second: [label: string, href: string] };

/** The closing panel, with a photo behind it when one is given. */
export default function CallToAction({ title, text, photo, second: [label, href] }: Props) {
  return (
    <section className={photo ? 'cta band over' : 'cta band'}>
      {photo && <Image src={photos[photo]} alt="" sizes="(min-width: 1280px) 1240px, 100vw" placeholder="blur" />}
      <h2>{title}</h2>
      <p>{text}</p>
      <p><SiteLink className="btn" href="/contact">Book a site visit</SiteLink><SiteLink className="btn ghost" href={href}>{label}</SiteLink></p>
    </section>
  );
}
