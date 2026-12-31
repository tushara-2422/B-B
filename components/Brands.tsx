import Image from 'next/image';
import type { Brand } from '@/lib/types';
import { site } from '@/site.config';

function Logo({ brand }: { brand: Brand }) {
  if (brand.logo) return <li><Image src={brand.logo} alt={brand.name} width={160} height={56} /></li>;
  return <li>{brand.mark && <Image src={brand.mark} alt="" width={34} height={34} />}<span>{brand.name}</span></li>;
}

export default function Brands({ strip = false }: { strip?: boolean }) {
  const { brands } = site;
  const heading = <h2>Brands that trust us</h2>;
  const note = (!brands.length || brands.some((b) => b.sample)) && <p className="note">Sample logos.</p>;
  const list = (
    <ul id="brandlist">
      {brands.length ? brands.map((b) => <Logo key={b.name} brand={b} />) : Array.from({ length: 6 }, (_, i) => <li key={i} className="empty">Client logo</li>)}
    </ul>
  );
  return strip
    ? <section id="brands" className="strip"><div>{heading}{note}</div>{list}</section>
    : <section id="brands" className="band">{heading}{list}{note}</section>;
}
