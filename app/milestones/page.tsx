import type { Metadata } from 'next';
import Image from 'next/image';
import CallToAction from '@/components/CallToAction';
import PageTop from '@/components/PageTop';
import { photos, type PhotoName } from '@/lib/photos';
import { site } from '@/site.config';

export const metadata: Metadata = {
  title: 'Milestones',
  description: 'The eight milestones of a house build and the payment due at each.',
};

const SHOTS: PhotoName[] = ['dusk', 'stage-base', 'rebar', 'stage-structure', 'frame', 'stage-walls', 'stage-finishing', 'stage-ready'];
const paidBy = (i: number) => site.milestones.slice(0, i + 1).reduce((sum, [, share]) => sum + share, 0);

export default function Milestones() {
  return (
    <>
      <PageTop photo="stage-walls" title="Milestones">Eight points where work stops, you look at it, and a payment falls due.</PageTop>
      <section className="band intro"><h2>Pay for what is finished</h2></section>
      <ol id="stones" className="band">
        {site.milestones.map(([stage, share, done], i) => (
          <li key={stage}>
            <Image src={photos[SHOTS[i % SHOTS.length]]} alt="" sizes="(min-width: 901px) 320px, 196px" />
            <div><h2>{stage}</h2><p>{done}</p></div>
            <div className="pay"><b>{`${share}%`}</b><p>{`due now, ${paidBy(i)}% paid in total`}</p></div>
          </li>
        ))}
      </ol>
      <p className="note band tight">Sample payment schedule. Your agreement lists the final stages and shares.</p>
      <CallToAction title="Want dates against these milestones?" text="We prepare a schedule for your plot with the quotation." second={['Estimate the cost', '/cost-estimator']} />
    </>
  );
}
