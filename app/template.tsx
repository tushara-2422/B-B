import type { ReactNode } from 'react';
import PageEffects from '@/components/PageEffects';

/** Unlike the layout, this is made fresh for every page, so each page gets measured when it opens. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main">{children}</main>
      <PageEffects />
    </>
  );
}
