'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

interface ViewerDriverProps {
  children: (stageIndex: number) => React.ReactNode;
}

export function ViewerDriver({ children }: { children: (stageIndex: number) => React.ReactNode }) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (!isGatePassed || typeof window === 'undefined') return;

    let ctx: any;

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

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
              const stage = Math.min(Math.floor(self.progress * 5), 4);
              setActiveStage(stage);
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
    <div ref={rootRef} className="viewer-motion-host">
      {children(activeStage)}
    </div>
  );
}
