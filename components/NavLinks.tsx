'use client';

import { usePathname } from 'next/navigation';
import type { NavItem } from '@/lib/navigation';
import SiteLink from './SiteLink';

export default function NavLinks({ items }: { items: NavItem[] }) {
  const here = usePathname();
  return items.map(([label, href]) => (
    <SiteLink key={href} href={href} aria-current={href === here ? 'page' : undefined}>{label}</SiteLink>
  ));
}
