import type { Metadata } from 'next';
import { EmailLink } from '@/components/ContactDetails';

export const metadata: Metadata = { title: 'Privacy policy', description: 'What this website does with your information.' };

export default function PrivacyPolicy() {
  return (
    <article className="band legal">
      <h1>Privacy policy</h1>
      <p className="note">Draft for review. Have a lawyer check it before you publish.</p>
      <p>This page explains what happens to the information you enter on this website.</p>
      <h2>What you enter</h2>
      <p>The site visit form asks for your name, phone number, project type, plot location and notes. The website turns them into a message on your own device. We receive it only if you send that message by email or WhatsApp.</p>
      <h2>How we use it</h2>
      <p>To call you back, visit your plot and prepare a quotation. We do not sell your details.</p>
      <h2>What stays in your browser</h2>
      <p>Your browser tab remembers what you typed and your last estimate, so a refresh does not lose them. This is cleared when you close the tab. The site sets no advertising or tracking cookies.</p>
      <h2>Other services</h2>
      <p>Email and WhatsApp messages are handled by those providers under their own policies.</p>
      <h2>Your choices</h2>
      <p>You can ask us to show, correct or delete the details we hold about you. Write to <EmailLink />.</p>
    </article>
  );
}
