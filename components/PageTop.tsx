import Image from 'next/image';
import { photos, type PhotoName } from '@/lib/photos';

/** The wide photo with a title that opens an inner page. */
export default function PageTop({ photo, title, children }: { photo: PhotoName; title: string; children: string }) {
  return (
    <section className="top">
      <Image src={photos[photo]} alt="" sizes="100vw" placeholder="blur" preload />
      <div><h1>{title}</h1><p>{children}</p></div>
    </section>
  );
}
