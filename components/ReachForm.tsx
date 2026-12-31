'use client';

import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { saveField } from '@/lib/draft';
import { PHONE_PATTERN } from '@/lib/format';

/** The number typed here is carried into the site visit form. */
export default function ReachForm() {
  const router = useRouter();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveField('visit-phone', String(new FormData(e.currentTarget).get('phone')).trim());
    router.push('/contact');
  };
  return (
    <form id="reach" onSubmit={submit}>
      <label htmlFor="reach-phone">Start with your phone number</label>
      <p>
        <input id="reach-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required pattern={PHONE_PATTERN} title="Digits, spaces, + or -" />
        <button className="btn dark">Continue</button>
      </p>
    </form>
  );
}
