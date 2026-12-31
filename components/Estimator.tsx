'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { onPlanChosen, readDraft, saveDraft } from '@/lib/draft';
import { number, parseNumber, rupees } from '@/lib/format';
import { photos } from '@/lib/photos';
import { site } from '@/site.config';
import { PhoneLinks } from './ContactDetails';

const FLOORS = ['Ground floor', 'First floor', 'Second floor', 'Third floor', 'Fourth floor'];
const LOW = 100;
const HIGH = 20000;
const { plans, whatsapp } = site;
const SPLIT = Object.entries(site.split);
const BEST = Math.max(0, plans.findIndex((p) => p.badge));

type Row = { area: string; plan: number };

const tidy = (text: string) => (parseNumber(text) ? number(parseNumber(text)) : '');
const startArea = (floor: number) => (floor < 2 ? 1200 : 0);

/** The same sheet we fill in by hand: area x package rate for each floor, plus miscellaneous. */
export default function Estimator() {
  const [rows, setRows] = useState<Row[]>(() => FLOORS.map((_, i) => ({ area: tidy(String(startArea(i))), plan: BEST })));
  const [misc, setMisc] = useState('');
  const [loaded, setLoaded] = useState(false);

  // Bring back the last estimate from this tab. A package chosen on the Services page is used for every floor.
  useEffect(() => {
    const saved = readDraft();
    setRows(FLOORS.map((_, i) => {
      const [area, plan] = saved.sheet?.[i] ?? [startArea(i), BEST];
      const chosen = saved.plan ?? plan;
      return { area: tidy(String(area)), plan: plans[chosen] ? chosen : BEST };
    }));
    setMisc(tidy(String(saved.misc ?? '')));
    setLoaded(true);
    return onPlanChosen((plan) => setRows((all) => all.map((row) => ({ ...row, plan }))));
  }, []);

  const lines = rows.map(({ area, plan }, i) => {
    const size = parseNumber(area);
    const good = !size || (size >= LOW && size <= HIGH);
    return { name: FLOORS[i], plan, good, size: good ? size : 0, cost: good ? size * plans[plan].rate : 0 };
  });
  const built = lines.reduce((sum, l) => sum + l.size, 0);
  const work = lines.reduce((sum, l) => sum + l.cost, 0);
  const extra = Math.round(parseNumber(misc));
  const total = work + extra;
  const wrong = lines.findLast((l) => !l.good);
  const parts = [...SPLIT.map(([name, share]) => [name, (work * share) / 100] as const), ['Miscellaneous', extra] as const];

  const listed = lines.filter((l) => l.cost).map((l) => `${l.name} ${number(l.size)} sq ft (${plans[l.plan].name})`);
  if (extra) listed.push(`Miscellaneous ${rupees(extra)}`);
  const said = total ? `${listed.join(', ')}. Tentative total ${rupees(total)}.` : '';

  const sheet = JSON.stringify(lines.map((l) => [l.size, l.plan]));
  useEffect(() => {
    if (loaded) saveDraft({ sheet: JSON.parse(sheet), misc: extra, plan: null });
  }, [loaded, sheet, extra]);

  const change = (i: number, part: Partial<Row>) => setRows((all) => all.map((row, k) => (k === i ? { ...row, ...part } : row)));

  return (
    <section id="estimate">
      <div className="say"><h2>Tentative calculation</h2><p>Enter the area of each floor and choose a package. Leave a floor empty if you are not building it.</p></div>
      <div className="duo">
        <div className="sheet">
          <table role="table">
            <thead role="rowgroup">
              <tr role="row">{['No.', 'Floor', 'Area', 'Package', 'Total'].map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr>
            </thead>
            <tbody id="est-rows" role="rowgroup">
              {lines.map(({ name, good, cost }, i) => (
                <tr key={name} role="row" className={cost ? undefined : 'unbuilt'}>
                  <td role="cell">{i + 1}</td>
                  <th role="rowheader" scope="row">{name}</th>
                  <td role="cell" data-label="Area">
                    <span className="typed">
                      <input className="area" type="text" inputMode="numeric" autoComplete="off" maxLength={7} placeholder="0" value={rows[i].area} aria-label={`${name}, area in sq ft`} aria-describedby="est-hint" aria-invalid={!good} onChange={(e) => change(i, { area: e.target.value })} onBlur={() => change(i, { area: tidy(rows[i].area) })} />
                      <span>sq ft</span>
                    </span>
                  </td>
                  <td role="cell" data-label="Package">
                    <select aria-label={`${name}, package`} value={rows[i].plan} onChange={(e) => change(i, { plan: Number(e.target.value) })}>
                      {plans.map((p, k) => <option key={p.name} value={k}>{`${p.name}, ${rupees(p.rate)}`}</option>)}
                    </select>
                  </td>
                  <td role="cell" data-label="Total" className="due">{cost ? rupees(cost) : '–'}</td>
                </tr>
              ))}
              <tr role="row" className="misc">
                <td role="cell">{FLOORS.length + 1}</td>
                <th role="rowheader" scope="row">Miscellaneous</th>
                <td role="cell" colSpan={2}>Compound wall, sump, lift or other extras</td>
                <td role="cell" data-label="Total">
                  <span className="typed">
                    <span>₹</span>
                    <input id="est-misc" type="text" inputMode="numeric" autoComplete="off" maxLength={11} placeholder="0" value={misc} aria-label="Miscellaneous, amount in rupees" onChange={(e) => setMisc(e.target.value)} onBlur={() => setMisc(tidy(misc))} />
                  </span>
                </td>
              </tr>
            </tbody>
            <tfoot role="rowgroup">
              <tr role="row">
                <th role="rowheader" scope="row" colSpan={2}>Total</th>
                <td role="cell" id="est-built">{`${number(built)} sq ft`}</td>
                <td role="cell" />
                <td role="cell" id="est-foot">{rupees(total)}</td>
              </tr>
            </tfoot>
          </table>
          <p id="est-hint" role="status">{wrong && `${wrong.name}: enter an area from ${LOW} to ${number(HIGH)} sq ft.`}</p>
        </div>
        <div className="sum">
          <Image src={photos['stage-ready']} alt="" sizes="(min-width: 1001px) 640px, 100vw" />
          <div aria-live="polite"><h3>Total estimated cost</h3><p id="est-total">{rupees(total)}</p></div>
          <ul id="est-out">
            {parts.map(([name, cost]) => <li key={name}><span>{name}</span><b>{rupees(cost)}</b><i><u style={{ width: `${total ? (cost / total) * 100 : 0}%` }} /></i></li>)}
          </ul>
          {/* With a WhatsApp number in site.config.ts the button opens a chat with the calculation written in. Without one it opens the site visit form. */}
          {whatsapp
            ? <a id="est-use" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Please send me a full quotation. ${said}`)}`} target="_blank" rel="noopener">Get full quote on WhatsApp</a>
            : <Link id="est-use" href="/contact" onClick={() => saveDraft({ note: said })}>Get an exact quotation</Link>}
          <p className="ring">Or call <PhoneLinks /></p>
        </div>
      </div>
      <p className="note">For guidance only. Land, government fees and taxes are not included.</p>
    </section>
  );
}
