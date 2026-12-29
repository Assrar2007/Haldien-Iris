'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

/**
 * On a wide, motion-friendly viewport the lens rail becomes a pinned
 * horizontal scrub. Everywhere else it stays an ordinary scrollable rail —
 * `data-pinned` tells components.css which of the two layouts applies, so
 * the cards are never clipped out of reach.
 */
export function LensDriver({ children }: { children: React.ReactNode }) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (!isGatePassed || typeof window === 'undefined') {
      setPinned(false);
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        setPinned(true);

        ctx = gsap.context(() => {
          const root = rootRef.current;
          const track = trackRef.current;
          if (!root || !track) return;

          const distance = () =>
            Math.max(track.scrollWidth - window.innerWidth + 200, 1);

          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }, rootRef);
      })
      .catch(() => {
        // GSAP failed to load: stay on the scrollable-rail fallback.
        if (!cancelled) setPinned(false);
      });

    return () => {
      cancelled = true;
      setPinned(false);
      ctx?.revert();
    };
  }, [isGatePassed]);

  return (
    <div ref={rootRef} className="lens-motion-host" data-pinned={pinned ? 'true' : 'false'}>
      <div ref={trackRef} className="lens-track-wrapper">
        {children}
      </div>
    </div>
  );
}
