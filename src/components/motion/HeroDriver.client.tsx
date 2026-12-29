'use client';

import React, { useEffect, useRef } from 'react';
import { useSceneGate } from '@/hooks/useSceneGate';

export function HeroDriver({ children }: { children: React.ReactNode }) {
  const isGatePassed = useSceneGate();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isGatePassed || typeof window === 'undefined') return;

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const root = rootRef.current;
          if (!root) return;

          // Targeted elements
          const headline = root.querySelector('#hero-headline-block');
          const scrollCue = root.querySelector('#hero-scroll-cue');
          const blade1 = root.querySelector('#iris-blade-sector-1');
          const blade2 = root.querySelector('#iris-blade-sector-2');
          const blade3 = root.querySelector('#iris-blade-sector-3');
          const productArt = root.querySelector('#hero-product-art');
          const emberBloom = root.querySelector('#hero-ember-bloom');

          // Approved decision: Hero Choreography conforming to the <=6 simultaneously animated elements cap
          // 0% - 5%: Scroll cue fades (1 element)
          // 0% - 40%: Headline block scales & recedes (1 element)
          // 20% - 100%: 3 blade sectors rotate/translate (3 elements) + productArt scales/translates (1 element) + bloom (1 element)
          // Peak concurrency is strictly <= 6 at any point in the scrub
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: '+=160vh',
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
            },
          });

          // Phase 1: Scroll cue fadeout (0% - 5%)
          if (scrollCue) {
            tl.to(scrollCue, { opacity: 0, duration: 0.05, ease: 'none' }, 0);
          }

          // Phase 2: Headline recedes (0% - 40%)
          if (headline) {
            tl.to(
              headline,
              {
                opacity: 0,
                scale: 0.94,
                y: -24,
                duration: 0.4,
                ease: 'none',
              },
              0
            );
          }

          // Phase 3: Aperture 3 sectors open, ProductArt scales in, Ember bloom intensifies (20% - 100%)
          const apertureStartTime = 0.2;
          const apertureDuration = 0.8;

          if (blade1) {
            tl.to(
              blade1,
              {
                rotation: 38,
                x: 28,
                y: -28,
                duration: apertureDuration,
                ease: 'none',
              },
              apertureStartTime
            );
          }

          if (blade2) {
            tl.to(
              blade2,
              {
                rotation: 38,
                x: -14,
                y: 32,
                duration: apertureDuration,
                ease: 'none',
              },
              apertureStartTime
            );
          }

          if (blade3) {
            tl.to(
              blade3,
              {
                rotation: 38,
                x: -28,
                y: -14,
                duration: apertureDuration,
                ease: 'none',
              },
              apertureStartTime
            );
          }

          if (productArt) {
            tl.fromTo(
              productArt,
              { scale: 0.82, y: 36 },
              { scale: 1, y: 0, duration: apertureDuration, ease: 'none' },
              apertureStartTime
            );
          }

          if (emberBloom) {
            tl.to(
              emberBloom,
              { opacity: 1, duration: apertureDuration, ease: 'none' },
              apertureStartTime
            );
          }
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
    <div ref={rootRef} className="hero-motion-host" style={{ position: 'relative' }}>
      {children}
    </div>
  );
}
