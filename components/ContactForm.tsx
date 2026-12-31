'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { readDraft, saveDraft, type FieldId } from '@/lib/draft';
import { isPhone, PHONE_PATTERN } from '@/lib/format';
import { rising } from '@/lib/photos';
import { site } from '@/site.config';
import { EmailLink, PhoneLinks } from './ContactDetails';

const EMPTY: Record<FieldId, string> = { 'visit-name': '', 'visit-type': 'New home', 'visit-place': '', 'visit-phone': '', 'visit-note': '' };
const TYPES = [
  ['New home', 'a new home'],
  ['Structure only', 'only the structure'],
  ['Interiors and finishing', 'interiors and finishing'],
  ['Renovation or extra floor', 'a renovation or extra floor'],
  ['Commercial building', 'a commercial building'],
];

export default function ContactForm() {
  const ready = useRef<HTMLDivElement>(null);
  const nameBox = useRef<HTMLInputElement>(null);
  const [fields, setFields] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy text');
  const sent = message !== '';

  // Keep what was typed if the page reloads in this tab, and bring in the note from the cost estimator.
  useEffect(() => {
    const saved = readDraft();
    const start = { ...EMPTY, ...saved.fields };
    if (saved.note) start['visit-note'] = saved.note;
    saveDraft({ fields: start, note: '' });
    setFields(start);
  }, []);

  useEffect(() => {
    if (sent) ready.current!.focus({ preventScroll: innerWidth > 1000 });
  }, [sent]);

  const bind = (id: FieldId) => ({
    id,
    value: fields[id],
    onChange: (e: { target: { value: string } }) => {
      const next = { ...fields, [id]: e.target.value };
      setFields(next);
      saveDraft({ fields: next });
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = (id: FieldId) => fields[id].trim();
    setCopyLabel('Copy text');
    setMessage([
      `Site visit request for ${site.name} ${site.tagline}`,
      `Name: ${v('visit-name')}`,
      `Phone: ${v('visit-phone')}`,
      `Project: ${v('visit-type')}`,
      v('visit-place') && `Plot location: ${v('visit-place')}`,
      v('visit-note') && `Notes: ${v('visit-note')}`,
    ].filter(Boolean).join('\n'));
  };
  const edit = () => {
    setMessage('');
    requestAnimationFrame(() => nameBox.current?.focus());
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select the text to copy it');
    }
  };

  // The plot starts empty. Each of the three answers adds a stage, and the ready request finishes the home.
  const answers = [fields['visit-name'].trim(), fields['visit-place'].trim(), isPhone(fields['visit-phone']) && fields['visit-phone'].trim()];
  const stage = sent ? rising.length - 1 : answers.filter(Boolean).length;

  return (
    <section id="contact">
      <h1>Show us your plot</h1>
      <p>Fill in the blanks and watch your home go up. Then we visit and measure.</p>
      <form id="visit" className={sent ? 'sent' : undefined} onSubmit={submit}>
        <p className="tale">
          My name is <span><input {...bind('visit-name')} ref={nameBox} aria-label="Your name" placeholder="your name" autoComplete="name" required />.</span>
          {' '}I am planning <select {...bind('visit-type')} aria-label="What are you planning?">{TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          {' '}in <span><input {...bind('visit-place')} aria-label="Plot location" placeholder="area or road" />.</span>
          {' '}You can call me on <span><input {...bind('visit-phone')} aria-label="Phone" type="tel" placeholder="phone number" autoComplete="tel" required pattern={PHONE_PATTERN} title="Digits, spaces, + or -" />.</span>
        </p>
        <div className="note-row">
          <textarea {...bind('visit-note')} rows={1} aria-label="Anything else" placeholder="Anything else we should know?" />
          <button className="btn" type="submit">Prepare my request</button>
        </div>
        <div id="ready" ref={ready} tabIndex={-1} hidden={!sent}>
          <h3>Your request is ready to send</h3>
          <pre id="ready-text">{message}</pre>
          <p>
            {site.whatsapp && <a id="ready-wa" className="btn" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener">Send on WhatsApp</a>}
            <a id="ready-mail" className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent('Site visit request')}&body=${encodeURIComponent(message)}`}>Send by email</a>
            <button id="ready-copy" className="btn ghost" type="button" onClick={copy}>{copyLabel}</button>
            <button id="ready-edit" className="btn ghost" type="button" onClick={edit}>Change it</button>
          </p>
        </div>
      </form>
      <div className="ground">
        <div><h2>Prefer to talk?</h2><p><PhoneLinks /></p><p>{site.hours}</p></div>
        <div id="site" aria-hidden="true">
          {rising.map((picture, i) => <Image key={picture.src} src={picture} alt="" className={i === stage ? 'up' : undefined} sizes="(min-width: 801px) 720px, 100vw" loading="eager" />)}
        </div>
        <div><h2>Visit or write</h2><p>{site.address}</p><p><EmailLink /></p></div>
      </div>
    </section>
  );
}
