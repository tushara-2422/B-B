import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms and conditions', description: 'Terms for using this website.' };

export default function Terms() {
  return (
    <article className="band legal">
      <h1>Terms and conditions</h1>
      <p className="note">Draft for review. Have a lawyer check it before you publish.</p>
      <p>These terms cover the use of this website. Building work is covered by a separate signed agreement.</p>
      <h2>Estimates</h2>
      <p>The cost estimator multiplies area by a standard rate. It is guidance, not an offer. The price is the one in your signed quotation.</p>
      <h2>Plans and materials</h2>
      <p>Plans on this website describe typical specifications. The specification attached to your agreement is the one that applies.</p>
      <h2>Guarantee</h2>
      <p>Guarantee periods and conditions are those written in your agreement.</p>
      <h2>Pictures</h2>
      <p>Some pictures are computer renderings or stock photos that show a style of building.</p>
      <h2>Links</h2>
      <p>We are not responsible for the content of other websites we link to.</p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of India, and the courts in Bangalore have jurisdiction.</p>
    </article>
  );
}
