import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = { title: 'Contact', description: 'Book a site visit in Bangalore.' };

export default function Contact() {
  return <ContactForm />;
}
