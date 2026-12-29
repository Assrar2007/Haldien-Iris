'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * Reports which of the given sections is currently the primary one on screen.
 * Returns '' until a section qualifies, so nothing is marked current on a
 * route that has none of them.
 *
 * `sectionIds` is compared by value, so callers may pass an inline array
 * without re-subscribing the observer on every render.
 */
export function useSectionSpy(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState<string>('');
  const key = sectionIds.join('|');
  const idsRef = useRef(sectionIds);
  idsRef.current = sectionIds;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const ids = idsRef.current;
    if (ids.length === 0) return;

    // Highest intersection ratio wins, so adjacent sections do not fight.
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let best = '';
        let bestRatio = 0;
        ids.forEach((id) => {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        });

        setActiveSection(best);
      },
      {
        // Discount the area hidden behind the fixed nav and product bar.
        rootMargin: '-112px 0px -40% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.9],
      }
    );

    const observed = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    observed.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [key]);

  return activeSection;
}
