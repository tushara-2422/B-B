import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import Estimator from '@/components/Estimator';
import PageTop from '@/components/PageTop';
import Plans from '@/components/Plans';

export const metadata: Metadata = {
  title: 'Cost estimator',
  description: 'Work out what your home will cost: set the area and package of each floor, and compare the four plans.',
};

export default function CostEstimator() {
  return (
    <>
      <PageTop photo="stage-structure" title="Cost estimator">Set the area and package of each floor to see what your building may cost.</PageTop>
      <Estimator />
      <Plans />
      <section className="band story">
        <h2>What can change the price</h2>
        <div className="facts">
          <div><h3>Your soil and plot</h3><p>Deeper footings or a retaining wall are added when the plot needs them. The soil test tells us.</p></div>
          <div><h3>The materials you pick</h3><p>Swap any material in a plan and pay only the difference in price.</p></div>
          <div><h3>Costs outside the building</h3><p>Land, government fees and taxes are not part of the estimate.</p></div>
        </div>
      </section>
      <CallToAction title="Want the exact figure?" text="We visit the plot, then prepare an itemised quotation." second={['See when you pay', '/milestones']} />
    </>
  );
}
