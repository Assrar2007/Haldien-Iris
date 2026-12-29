'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

export interface ViewerDriverApi {
  stage: number;
  /** True while the section is pinned and scroll drives the stage. */
  pinned: boolean;
  /** Manual stage control, used when scroll is not driving the scene. */
  setStage: (index: number) => void;
}

export function ViewerDriver({
  stageCount,
  children,
}: {
  stageCount: number;
  children: (api: ViewerDriverApi) => React.ReactNode;
}) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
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
          if (!root) return;

          ScrollTrigger.create({
            trigger: root,
            start: 'top top',
            end: '+=500vh',
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => {
              const stage = Math.min(
                Math.floor(self.progress * stageCount),
                stageCount - 1
              );
              setActiveStage(stage);
            },
          });
        }, rootRef);
      })
      .catch(() => {
        // GSAP unavailable: fall back to the manual stage controls.
        if (!cancelled) setPinned(false);
      });

    return () => {
      cancelled = true;
      setPinned(false);
      ctx?.revert();
    };
  }, [isGatePassed, stageCount]);

  return (
    <div ref={rootRef} className="viewer-motion-host" data-pinned={pinned ? 'true' : 'false'}>
      {children({ stage: activeStage, pinned, setStage: setActiveStage })}
    </div>
  );
}
