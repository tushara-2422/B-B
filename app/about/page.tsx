import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Brands from '@/components/Brands';
import CallToAction from '@/components/CallToAction';
import Icon from '@/components/Icon';
import { photos, rising } from '@/lib/photos';
import { site } from '@/site.config';

export const metadata: Metadata = {
  title: 'About us',
  description: 'A Bangalore construction company that takes the whole house from soil test to handover.',
};

const VOWS = [
  { icon: 'M9 4h15l7 7v25H9zM24 4v7h7M14 18h12M14 24h12M14 30h7', name: 'Itemised quotation', text: 'Materials, brands and quantities are written down before work starts.' },
  { icon: 'M4 35h32M7 35V25h7v10M17 35V17h7v18M27 35V7h7v28', name: 'Payment by stage', text: 'You pay when a stage is complete and you have seen it.' },
  { icon: 'M12 3h16a2 2 0 0 1 2 2v30a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 30h20M15 22l4-6 3 4 2-2 2 4zM18 33.5h4', name: 'Weekly site report', text: 'Photos, progress and what happens next, sent to your phone.' },
];

// The first three covers are drawn on the house: structure, roof, then doors and fittings. The fourth sits below.
const covers = site.guarantee.slice(0, 3);
const helper = site.guarantee[3];

export default function About() {
  return (
    <>
      <section className="begin wrap">
        <div><h1 className="title">About us</h1><p>The people who build your home, from soil test to handover.</p><Link className="btn" href="/contact">Book a site visit</Link></div>
        <div className="arcs">
          <Image src={photos.dig} alt="Excavators clearing a site" sizes="(min-width: 786px) 440px, 56vw" placeholder="blur" loading="eager" />
          <Image src={photos.rebar} alt="Workers tying steel for tall columns" sizes="(min-width: 786px) 574px, 72vw" placeholder="blur" loading="eager" />
          <Image src={photos.villa} alt="A finished villa with a pool" sizes="(min-width: 786px) 850px, 106vw" placeholder="blur" loading="eager" />
        </div>
      </section>
      {/* Add your own story here: when you started, who runs the company and how many homes you have built. */}
      <section className="whole wrap">
        <h2>We take the house from soil test to snag list, so nothing falls between two contractors.</h2>
        <div><p>We are a construction company in Bangalore. Our architects, engineers and site teams plan, build and finish homes and commercial buildings.</p><p>One project manager runs your job from the first survey to the last repair on the snag list. You always know who to call, what is happening this week and what the next payment is for.</p></div>
        <ul className="vows">{VOWS.map(({ icon, name, text }) => <li key={name}><Icon d={icon} box={40} /><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>
      <section id="guarantee">
        <div className="say"><h2>We stay responsible after you move in</h2><p>The cover starts on the day you get the keys, and it is written into your agreement.</p></div>
        <div id="covers">
          <div className="cover">
            <div className="house">
              <Image src={rising[4]} alt="A finished two-storey house" sizes="(min-width: 1001px) 890px, 100vw" />
              <svg viewBox="0 0 1800 756" aria-hidden="true"><path d="M-95 610H640M1390 262L1560 115H1895M1485 640H1895" /><circle cx="640" cy="610" r="17" /><circle cx="1390" cy="262" r="17" /><circle cx="1485" cy="640" r="17" /></svg>
            </div>
            {covers.map(([period, title, text]) => <article key={title}><b>{period}</b><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          {helper && <div className="helper"><b>{helper[0]}</b><div><h3>{helper[1]}</h3><p>{helper[2]}</p></div><Link className="btn" href="/contact">Contact us</Link></div>}
        </div>
        <p className="note">Sample terms. The signed agreement states the final cover.</p>
      </section>
      <Brands />
      <CallToAction photo="stage-walls" title="Come and see a site" text="The best way to judge a builder is to walk through a house that is half finished." second={['Estimate the cost', '/cost-estimator']} />
    </>
  );
}
