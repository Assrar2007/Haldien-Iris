'use client';

import React from 'react';
import { HeroDriver } from '@/components/motion/HeroDriver.client';
import { IrisAperture } from '@/components/art/IrisAperture';
import { ProductArt } from '@/components/art/ProductArt';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Primitives';
import { useReserve } from '@/providers/ReserveProvider';
import { useProductState } from '@/providers/ProductStateProvider';
import { SECTION_COPY } from '@/content/copy';

export function Hero() {
  const { openReserve } = useReserve();
  const { state } = useProductState();

  return (
    <section
      id="overview"
      data-theme="dark"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <HeroDriver>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: 'var(--nav-h) var(--gutter) 48px',
          }}
        >
          {/* Centered Iris Aperture + Camera Art Assembly */}
          <div
            style={{
              position: 'relative',
              width: 'min(78vmin, 620px)',
              height: 'min(78vmin, 620px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* The 9-blade Iris Aperture with 3 Sectors */}
            <div style={{ position: 'absolute', inset: 0 }}>
              <IrisAperture />
            </div>

            {/* Product Camera Art */}
            <div
              id="hero-product-art"
              style={{
                position: 'relative',
                width: '75%',
                height: '75%',
                zIndex: 2,
              }}
            >
              <ProductArt model={state.model} finish={state.finish} view="front" />
            </div>
          </div>

          {/* Headline and CTAs Block */}
          <div
            id="hero-headline-block"
            style={{
              position: 'relative',
              zIndex: 3,
              textAlign: 'center',
              maxWidth: '820px',
              marginTop: '24px',
            }}
          >
            <Eyebrow>{SECTION_COPY.hero.eyebrow}</Eyebrow>
            <h1
              style={{
                fontSize: 'var(--fs-display-xl)',
                lineHeight: 'var(--lh-xl)',
                letterSpacing: 'var(--ls-xl)',
                marginBottom: '16px',
                color: 'var(--c-ivory)',
              }}
            >
              {SECTION_COPY.hero.title}
            </h1>
            <p
              style={{
                fontSize: 'var(--fs-body-l)',
                color: 'var(--text-2)',
                margin: '0 auto 28px',
                maxWidth: '540px',
              }}
            >
              {SECTION_COPY.hero.subtitle}
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <Button size="lg" variant="primary" onClick={openReserve}>
                {SECTION_COPY.hero.ctaReserve}
              </Button>
              <Button size="lg" variant="ghost" onClick={() => {
                const el = document.getElementById('explore');
                el?.scrollIntoView({ behavior: 'auto' });
              }}>
                {SECTION_COPY.hero.ctaExplore}
              </Button>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            id="hero-scroll-cue"
            style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6875rem',
              letterSpacing: '0.1em',
              color: 'var(--text-3)',
              textTransform: 'uppercase',
            }}
          >
            ↓ Scroll to explore
          </div>
        </div>
      </HeroDriver>
    </section>
  );
}
