'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

export function SensorDriver({ children }: { children: (phase: 'a' | 'b' | 'c', isExploded: boolean, scanProgress: number) => React.ReactNode }) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'a' | 'b' | 'c'>('c');
  const [isExploded, setIsExploded] = useState(true);
  const [scanProgress, setScanProgress] = useState(1);

  useEffect(() => {
    if (!isGatePassed || typeof window === 'undefined') {
      setPhase('c');
      setIsExploded(true);
      setScanProgress(1);
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const root = rootRef.current;
          if (!root) return;

          ScrollTrigger.create({
            trigger: root,
            start: 'top top',
            end: '+=400vh',
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.33) {
                setPhase('a');
                setIsExploded(false);
                setScanProgress(0);
              } else if (p < 0.66) {
                setPhase('b');
                setIsExploded(true);
                setScanProgress(0);
              } else {
                setPhase('c');
                setIsExploded(true);
                const scan = Math.min((p - 0.66) / 0.34, 1);
                setScanProgress(scan);
              }
            },
          });
        }, rootRef);
      })
      .catch(() => {
        /* GSAP unavailable: the section keeps its static layout. */
      });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [isGatePassed]);

  return (
    <div ref={rootRef} className="sensor-motion-host">
      {children(phase, isExploded, scanProgress)}
    </div>
  );
}
