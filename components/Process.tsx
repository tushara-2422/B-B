'use client';

import Image from 'next/image';
import { useState } from 'react';
import { photos, type PhotoName } from '@/lib/photos';

// Each step comes with the check that closes it.
const PHASES: { name: string; photo: PhotoName; steps: [step: string, check: string][] }[] = [
  { name: 'Base', photo: 'stage-base', steps: [['Survey and soil test', 'You get a site report and soil bearing value'], ['Design and approvals', 'You sign off drawings before any digging'], ['Excavation and footings', 'Steel is checked against the drawing before each pour'], ['Plinth and damp proofing', 'Levels are checked at every corner']] },
  { name: 'Structure', photo: 'stage-structure', steps: [['Columns, beams and slabs', 'Concrete cubes are tested at 7 and 28 days'], ['Brickwork', 'Walls are checked for line, level and plumb']] },
  { name: 'Services and plaster', photo: 'stage-walls', steps: [['Electrical and plumbing', 'Pipes are pressure tested before plastering'], ['Plaster and waterproofing', 'Wet areas are flooded and watched for leaks']] },
  { name: 'Finishing', photo: 'stage-ready', steps: [['Flooring, doors and windows', 'Every tile is tapped to find hollow spots'], ['Paint, kitchen and fittings', 'You approve colour patches on the real wall'], ['Snag list and handover', 'You receive drawings, warranties and manuals']] },
];

/** Numbered stops. Choosing one shows the house at that phase with its steps beside it. */
export default function Process() {
  const [phase, setPhase] = useState(0);
  return (
    <section id="process">
      <div className="say"><h2>Watch it go from base to finishing</h2><p>Work moves on only when every check in the last phase is done.</p></div>
      <div className="dots" role="group" aria-label="Choose a phase">
        {PHASES.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === phase} onClick={() => setPhase(i)}><i>{i + 1}</i>{name}</button>)}
      </div>
      <div className="phases" aria-live="polite">
        {PHASES.map(({ name, photo, steps }, i) => (
          <div key={name} className="phase" hidden={i !== phase}>
            <Image src={photos[photo]} alt="The house at the end of this phase" sizes="(min-width: 1001px) 680px, 100vw" />
            <div><h3>{name}</h3><ol>{steps.map(([step, check]) => <li key={step}><b>{step}</b>{check}</li>)}</ol></div>
          </div>
        ))}
      </div>
    </section>
  );
}
