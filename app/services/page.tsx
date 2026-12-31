import type { Metadata } from 'next';
import Image from 'next/image';
import CallToAction from '@/components/CallToAction';
import DraftLink from '@/components/DraftLink';
import Icon from '@/components/Icon';
import Process from '@/components/Process';
import SiteLink from '@/components/SiteLink';
import { rupees } from '@/lib/format';
import { photos } from '@/lib/photos';
import { site } from '@/site.config';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Construction, planning, cost packages and architecture in Bangalore.',
};

const SERVICES = [
  { id: 'planning', icon: 'M10 6h20l8 8v28H10zM30 6v8h8M17 24h14M17 31h14M17 17h6', name: 'Planning', text: 'Site survey, soil test, floor area and a dated schedule.' },
  { id: 'architecture', icon: 'M24 5v6M24 11l-12 31M24 11l12 31M16 32c5 4 11 4 16 0', name: 'Architecture', text: 'Floor plans, elevations and 3D views of the main rooms.' },
  { icon: 'M9 9h30v33H9zM9 18h30M16 5v8M32 5v8M17 30l5 5 9-9', name: 'Approvals', text: 'The drawing set and paperwork for plan approval.' },
  { icon: 'M7 42h34M12 42V9M36 42V9M7 9h34M12 25h24M18 9v16M24 9v16M30 9v16M20 42v-9h8v9', name: 'Construction', text: 'Footings, columns, slabs and walls, checked at every step.' },
  { icon: 'M7 8h27v11H7zM34 13h7v11H23v7M20 31h6v11h-6z', name: 'Interiors', text: 'Floors, kitchen, doors, paint and lights.' },
  { icon: 'M7 33a8 8 0 1 0 16 0a8 8 0 1 0-16 0M21 27L41 7M35 13l6 6M29 19l5 5', name: 'Handover', text: 'Snag list closed, then your keys, drawings and warranties.' },
];
const HOME_STARTS = [
  ['New home', 'I have a plot'],
  ['Structure only', 'Structure only'],
  ['Interiors and finishing', 'Interiors only'],
  ['Renovation or extra floor', 'Renovation or extra floor'],
];
const PLAN_ICONS = ['M8 42V22l16-13 16 13v20zM20 42V30h8v12', 'M9 42V8h30v34zM9 25h30M16 14h6v5h-6zM27 14h6v5h-6zM20 42V32h8v10', 'M6 42V24h16v18M22 42V9h20v33zM28 16h8M28 23h8M28 42V31h8v11M4 24h20', 'M5 42V26h15v16M20 42V7h23v35zM20 18h23M26 12h11M26 42V27h11v15M3 26h17M9 32h6v10'];
const REASONS = [
  { icon: 'M24 23a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 42c0-9 6-14 15-14s15 5 15 14', name: 'One project manager', text: 'The same person from the first survey to the last repair.' },
  { icon: 'M11 5h26v38l-5-4-4 4-4-4-4 4-4-4-5 4zM18 15h12M18 22h12M18 29h7', name: 'Itemised quotation', text: 'Materials, brands and quantities are written down before work starts.' },
  { icon: 'M7 42V30h9v12M20 42V20h9v22M33 42V9h9v33M5 42h39', name: 'Payment by stage', text: 'You pay when a stage is complete and you have seen it.' },
  { icon: 'M14 4h20v40H14zM21 39h6M19 26l4-6 3 4 2-2 2 4z', name: 'Weekly site report', text: 'Photos, progress and what happens next, sent to your phone.' },
  { icon: 'M24 5l17 9v20l-17 9-17-9V14zM7 14l17 10 17-10M24 24v19', name: 'Concrete you can check', text: 'Cubes from each pour are tested at 7 and 28 days. You receive the results.' },
  { icon: 'M24 5l16 6v12c0 10-6 16-16 20C14 39 8 33 8 23V11zM17 23l5 5 9-10', name: 'A written guarantee', text: 'What is covered, and for how long, is part of your agreement.' },
];
const ONE_TEAM = ['One quotation for the whole house', 'One project manager to call', 'Checks before the next stage starts', 'One dated schedule', 'One written guarantee'];
const EACH_TRADE = ['A separate quotation from every trade', 'You pass messages between them', 'Faults can be covered up by the next trade', 'Each trade works to its own dates', 'Separate promises to chase later'];

const coreSizes = '(min-width: 1001px) 740px, 100vw';

export default function Services() {
  return (
    <>
      <section id="services" className="wrap">
        <div className="say"><h1>From the first drawing <em>to your keys</em></h1><p>Six services under one roof. Take all of them, or only the ones you need.</p></div>
        <ul className="six">{SERVICES.map(({ id, icon, name, text }) => <li key={name} id={id}><Icon d={icon} /><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <section id="construction" className="wrap">
        <div className="say"><h2>What we build <em>across Bangalore</em></h2><p>Tell us where you are starting from. We carry it into the site visit form.</p></div>
        <div className="core">
          <article>
            <Image src={photos.villa} alt="A finished villa with a pool" sizes={coreSizes} placeholder="blur" />
            <div>
              <h3>Homes and villas</h3>
              <p>Independent houses and villas, from land to keys or from the stage you have reached.</p>
              <p className="from">{HOME_STARTS.map(([type, label]) => <DraftLink key={type} href="/contact" projectType={type}>{label}</DraftLink>)}</p>
            </div>
          </article>
          <article>
            <Image src={photos.office} alt="The inside of a finished office floor" sizes={coreSizes} placeholder="blur" />
            <div>
              <h3>Commercial buildings</h3>
              <p>Offices, shops, clinics and warehouses, planned around how the space will be used.</p>
              <p className="from"><DraftLink href="/contact" projectType="Commercial building">Start a commercial project</DraftLink><SiteLink href="/projects#commercial">See the building types</SiteLink></p>
            </div>
          </article>
        </div>
      </section>

      <section id="packages" className="wrap">
        <div className="say"><h2>Four plans at a fixed rate</h2><p>Each lists its materials, so two quotations can be compared line by line.</p></div>
        <div className="packs">
          {site.plans.map(({ name, badge, forWho, rate, items }, i) => (
            <article key={name} className={badge ? 'pack best' : 'pack'}>
              {badge && <em>{badge}</em>}
              <Icon d={PLAN_ICONS[i % PLAN_ICONS.length]} />
              <h3>{name}</h3>
              <p>{forWho}</p>
              <p className="rate"><b>{rupees(rate)}</b> per sq ft</p>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              {/* The chosen plan is already picked when the cost estimator opens. */}
              <DraftLink className="btn" href="/cost-estimator" plan={i}>{`Estimate with ${name}`}</DraftLink>
            </article>
          ))}
        </div>
        <p className="note">Rates are per sq ft of built-up area. The materials are samples.</p>
      </section>

      <section id="reasons" className="wrap">
        <div className="say"><h2>Why build with <em>one team</em></h2><p>Six things you can hold us to.</p></div>
        <ul className="whys">{REASONS.map(({ icon, name, text }) => <li key={name}><Icon d={icon} /><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <Process />

      <section id="compare" className="wrap">
        <div className="say"><h2>One team, or five contractors?</h2><p>The same house, managed two ways.</p></div>
        <div className="versus">
          <div><h3>With one team</h3><ul>{ONE_TEAM.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div><h3>Hiring each trade yourself</h3><ul>{EACH_TRADE.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <CallToAction photo="treehouse" title="Not sure which one you need?" text="Show us the plot or the building and we will tell you what it needs." second={['Estimate the cost', '/cost-estimator']} />
    </>
  );
}
