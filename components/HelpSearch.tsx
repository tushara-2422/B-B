'use client';

import { useState } from 'react';
import { site } from '@/site.config';
import { Question } from './Faqs';

/** The search box narrows the list of questions. */
export default function HelpSearch() {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = site.faqs.filter((faq) => words.every((w) => faq.join(' ').toLowerCase().includes(w)));
  // Two separate columns on a wide screen, so opening one answer never moves the questions beside it.
  const half = Math.ceil(found.length / 2);
  const columns = [found.slice(0, half), found.slice(half)].filter((c) => c.length);

  return (
    <>
      <section className="seek wrap">
        <h1 className="title">Help</h1>
        <p>Answers about cost, time, approvals and payment.</p>
        <div className="find">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="M16 16l5 5" /></svg>
          <input id="ask" type="search" aria-label="Search the questions" placeholder="Search, for example payment" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </section>
      <section className="answers wrap">
        {/* Read out by screen readers only. */}
        <p id="found" role="status">{found.length === 1 ? '1 question' : `${found.length} questions`}</p>
        <div id="answers">
          {columns.map((column, i) => (
            <div key={i} className="col" data-faqs="0">
              {column.map(([q, a]) => <Question key={q} question={q} answer={a} />)}
            </div>
          ))}
          {!found.length && <p className="none">No question matches that. Try a shorter word, or call us and ask.</p>}
        </div>
      </section>
    </>
  );
}
