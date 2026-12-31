import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import Brands from '@/components/Brands';
import Estimator from '@/components/Estimator';
import Faqs from '@/components/Faqs';
import Hero from '@/components/Hero';
import Icon from '@/components/Icon';
import Plans from '@/components/Plans';
import SiteLink from '@/components/SiteLink';
import Testimonials from '@/components/Testimonials';
import { photos } from '@/lib/photos';
import { site } from '@/site.config';

export const metadata: Metadata = {
  title: 'Brick & Block Constructions',
  description: 'Home and commercial construction in Bangalore, from base to finishing: what we build, a cost estimator, common questions and completed projects.',
  other: {
    'claude:search': 'Landing page of a construction company in Bangalore. Scrolling plays a rendered villa being built from bare land to finished home, followed by a comparison of four building plans, six kinds of work, a sample site report, a cost estimator, customer reviews, common questions and a dark band with a city map of projects. White and cream pages, serif headings, charcoal and gold; a home builder website.',
  },
};

type Work = { href: string; icon: string; name: string; text: string };

const DESIGN: Work[] = [
  { href: '/services#planning', icon: 'M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h8M17 37l3 3 6-7', name: 'Planning and approvals', text: 'Soil test, setbacks, schedule and municipal permissions.' },
  { href: '/services#architecture', icon: 'M24 6v6M24 12l-12 30M24 12l12 30M16 31c5 4 11 4 16 0M24 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0', name: 'Architecture and design', text: 'Floor plans, elevations and 3D views you can picture.' },
  { href: '/services#construction', icon: 'M8 42h32M12 42V10M36 42V10M8 10h32M12 24h24M18 10v14M24 10v14M30 10v14M20 42v-8h8v8', name: 'Structure and foundation', text: 'Footings, columns, beams and slabs, tested as they are poured.' },
];
const BUILD: Work[] = [
  { href: '/services#construction', icon: 'M6 8h28v11H6zM34 13h7v11H23v7M20 31h6v11h-6zM12 8v5M18 8v5', name: 'Interiors and finishing', text: 'Floors, kitchen, paint and lights, fitted with care.' },
  { href: '/projects#residential', icon: 'M5 24L24 8l19 16M10 20v20h28V20M20 40V28h8v12M34 16V9h4v10', name: 'Homes and villas', text: 'Independent houses and villas, built from land to keys.' },
  { href: '/projects#commercial', icon: 'M6 42h36M10 42V18l12-6v30M22 42V6l16 8v28M15 22v0M15 29v0M15 36v0M28 18h4M28 25h4M28 32h4', name: 'Commercial buildings', text: 'Offices, shops, clinics and warehouses.' },
];

// Moments from the opening film, one for each milestone.
const MOMENTS = ['000', '034', '048', '060', '066', '072', '078', '120'];
const moment = (i: number) => `/frames/desktop/${MOMENTS[Math.min(i, MOMENTS.length - 1)]}.webp`;

const WorkLinks = ({ items }: { items: Work[] }) => items.map(({ href, icon, name, text }) => (
  <SiteLink key={name} href={href}><Icon d={icon} /><span><b>{name}</b>{text}</span></SiteLink>
));

export default function Home() {
  return (
    <>
      <Hero />
      <Brands strip />
      <Plans />

      <section id="who" aria-label="What we do">
        <div className="say"><h2>Engineering excellence. <em>Delivered.</em></h2><p>One team for the drawings, the concrete and the last coat of paint.</p></div>
        <div className="does left"><WorkLinks items={DESIGN} /></div>
        <div className="hero-man"><Image id="engineer" src={photos.engineer} alt="An engineer in a white helmet, seen from behind, with a building site at sunrise showing through their jacket" sizes="(min-width: 1001px) 475px, 400px" /></div>
        <div className="does"><WorkLinks items={BUILD} /></div>
      </section>

      <section id="track">
        <div className="tell"><h2>Pay step by step, as your home grows</h2><p>Each share falls due only when that stage is finished and you have seen it. A site report with photos reaches your phone every week.</p></div>
        <div id="growth" style={{ '--n': site.milestones.length } as CSSProperties}>
          <ol>
            {site.milestones.map(([stage, share], i) => (
              <li key={stage} style={{ '--i': i } as CSSProperties}>
                <Image src={moment(i)} alt="" width={1600} height={900} sizes="(min-width: 1001px) 270px, 110px" />
                <h3>{stage}</h3>
                <p>{`${share}%`}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <Estimator />

      <section id="faqs" className="qa">
        <svg className="curve" viewBox="0 0 170 440" aria-hidden="true"><path d="M0 6C44 34 52 92 84 136C110 172 166 192 166 246C166 300 118 336 84 374C56 404 34 426 0 436" /></svg>
        <svg className="curve" viewBox="0 0 280 490" aria-hidden="true"><path d="M278 2C226 54 226 128 184 190C130 268 32 312 8 400C0 430 4 460 12 490" /></svg>
        <h2>FAQs</h2>
        <p>What people ask us before they build. There are more answers on the <Link href="/help">Help page</Link>.</p>
        <Faqs count={5} />
      </section>

      <section id="map">
        <div className="built"><h2>Major projects</h2><p>Homes, apartments and offices across Bangalore, from the smallest to the largest.</p></div>
        <ol id="wall" style={{ '--n': site.projects.length } as CSSProperties}>
          {site.projects.map(({ title, place, size, photo }, i) => (
            <li key={title} style={{ '--i': i } as CSSProperties}>
              <div className="pic"><Image src={photos[photo]} alt="" sizes="(min-width: 1001px) 640px, 110px" /></div>
              <h3>{title}</h3>
              <p>{place}</p>
              <p className="big-as">{size}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
