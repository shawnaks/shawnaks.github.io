import { useEffect } from 'react';

// Ref-counted so a stacked dialog closing never unlocks a still-open one.
let locks = 0;
let previousOverflow = '';
let previousGutter = '';

/** Locks page scroll for a modal; restores the previous inline values on close/unmount. */
export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;

    const body = document.body;
    const root = document.documentElement;

    if (locks === 0) {
      previousOverflow = body.style.overflow;
      previousGutter = root.style.scrollbarGutter;
      body.style.overflow = 'hidden';
      // Reserve the scrollbar gutter so locking does not shift the page.
      root.style.scrollbarGutter = 'stable';
    }
    locks += 1;

    return () => {
      locks -= 1;
      if (locks > 0) return;

      body.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
    };
  }, [active]);
}
