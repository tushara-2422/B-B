import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { EmailLink, PhoneLinks } from '@/components/ContactDetails';
import HelpSearch from '@/components/HelpSearch';
import { photos } from '@/lib/photos';
import { site } from '@/site.config';

export const metadata: Metadata = {
  title: 'Help',
  description: 'Answers about cost, time, approvals, payments, materials and support after handover.',
};

export default function Help() {
  return (
    <>
      <HelpSearch />
      <section className="talk">
        <Image src={photos.lounge} alt="" sizes="(min-width: 1001px) 760px, 100vw" placeholder="blur" />
        <div>
          <h2>Easier to talk it through?</h2>
          <p>Tell us about your plot and we will call you back.</p>
          <dl>
            <div><dt>Phone</dt><dd><PhoneLinks /></dd></div>
            <div><dt>Email</dt><dd><EmailLink /></dd></div>
            <div><dt>Hours</dt><dd>{site.hours}</dd></div>
          </dl>
          <Link className="btn" href="/contact">Book a site visit</Link>
        </div>
      </section>
    </>
  );
}
