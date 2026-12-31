'use client';

import Image from 'next/image';
import { useState } from 'react';
import { choosePlan } from '@/lib/draft';
import { rupees } from '@/lib/format';
import { photos } from '@/lib/photos';
import { site } from '@/site.config';

/** The plans as a list; the chosen one shows its room and materials beside it. */
export default function Plans() {
  const { plans, planLines } = site;
  const [chosen, setChosen] = useState(() => Math.max(0, plans.findIndex((p) => p.badge)));
  const plan = plans[chosen];

  return (
    <section id="plans">
      <div className="lede"><h2>Four plans, one standard of building</h2></div>
      <div id="planlist">
        <div id="planpick" role="group" aria-label="Choose a plan">
          {plans.map((p, i) => (
            <button key={p.name} type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
              <span><b>{p.name}</b>{p.badge && <em>{p.badge}</em>}<small>{p.forWho}</small></span>
              <span className="rate"><b>{rupees(p.rate)}</b><small>per sq ft</small></span>
            </button>
          ))}
        </div>
        <div id="planshow">
          <div id="planroom">
            {plans.map((p, i) => (
              <Image key={p.name} src={photos[p.photo]} alt="" className={i === chosen ? 'on' : undefined} sizes="(min-width: 1625px) 880px, (min-width: 1001px) 56vw, 100vw" />
            ))}
          </div>
          <div aria-live="polite">
            <h3>{`What the ${plan.name} plan includes`}</h3>
            <dl>{plan.items.map((item, i) => <div key={item}><dt>{planLines[i]}</dt><dd>{item}</dd></div>)}</dl>
          </div>
          <a className="btn" href="#estimate" onClick={() => choosePlan(chosen)}>{`Estimate with ${plan.name}`}</a>
        </div>
      </div>
      <p className="note">Rates are per sq ft of built-up area. The materials and photos are samples.</p>
    </section>
  );
}
