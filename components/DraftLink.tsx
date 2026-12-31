'use client';

import type { ReactNode } from 'react';
import { saveDraft, saveField } from '@/lib/draft';
import SiteLink from './SiteLink';

type Props = { href: string; className?: string; children: ReactNode; plan?: number; projectType?: string };

/** A link that remembers a choice, so the next page opens with it already filled in. */
export default function DraftLink({ plan, projectType, ...link }: Props) {
  const remember = () => {
    if (plan !== undefined) saveDraft({ plan });
    if (projectType) saveField('visit-type', projectType);
  };
  return <SiteLink {...link} onClick={remember} />;
}
