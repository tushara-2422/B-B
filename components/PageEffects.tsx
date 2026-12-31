'use client';

import { useEffect, useLayoutEffect } from 'react';
import { fitSections, raiseColumns, revealBlocks } from '@/lib/page-effects';

export default function PageEffects() {
  useLayoutEffect(() => fitSections(), []);
  useEffect(() => {
    const undo = [raiseColumns(), revealBlocks()];
    return () => undo.forEach((fn) => fn());
  }, []);
  return null;
}
