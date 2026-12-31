import Link from 'next/link';
import type { ComponentProps } from 'react';

/** A link inside the site. Links to a #section use a plain anchor, so the browser does the jump and the highlight itself. */
export default function SiteLink({ href, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  return href.includes('#') ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;
}
