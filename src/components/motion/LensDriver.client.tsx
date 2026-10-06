'use client';

import React, { useEffect, useRef } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

export function LensDriver({ children }: { children: React.ReactNode }) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isGatePassed || typeof window === 'undefined') return;

    let ctx: any;

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const root = rootRef.current;
          const track = trackRef.current;
          if (!root || !track) return;

          const scrollDistance = track.scrollWidth - window.innerWidth + 200;

          gsap.to(track, {
            x: -scrollDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${scrollDistance}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }, rootRef);
      });
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, [isGatePassed]);

  return (
    <div ref={rootRef} className="lens-motion-host" style={{ overflow: 'hidden' }}>
      <div ref={trackRef} className="lens-track-wrapper" style={{ display: 'flex', width: 'max-content' }}>
        {children}
      </div>
    </div>
  );
}
