'use client';

import React from 'react';
import { HeroDriver } from '@/components/motion/HeroDriver.client';
import { IrisAperture } from '@/components/art/IrisAperture';
import { ProductArt } from '@/components/art/ProductArt';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Primitives';
import { useReserve } from '@/providers/ReserveProvider';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';
import { SECTION_COPY } from '@/content/copy';
import { formatCurrencyINR } from '@/lib/product/pricing';

export function Hero() {
  const { openReserve } = useReserve();
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];

  return (
    <section
      id="overview"
      data-theme="dark"
      style={{ padding: 0, overflow: 'hidden', position: 'relative' }}
    >
      <HeroDriver>
        <div className="hero-stage">
          {/* Headline leads, so the purpose and the primary action are
              readable before the art on every viewport. */}
          <div id="hero-headline-block" className="hero-copy">
            <Eyebrow>{SECTION_COPY.hero.eyebrow}</Eyebrow>
            <h1
              style={{
                fontSize: 'var(--fs-display-xl)',
                lineHeight: 'var(--lh-xl)',
                letterSpacing: 'var(--ls-xl)',
                marginBottom: 'var(--sp-4)',
                color: 'var(--c-ivory)',
              }}
            >
              {SECTION_COPY.hero.title}
            </h1>
            <p
              style={{
                fontSize: 'var(--fs-body-l)',
                color: 'var(--text-2)',
                margin: '0 0 var(--sp-6)',
                maxWidth: '46ch',
              }}
            >
              {SECTION_COPY.hero.subtitle}
            </p>

            <div className="hero-actions">
              <Button size="lg" variant="primary" onClick={openReserve}>
                {SECTION_COPY.hero.ctaReserve}
              </Button>
              {/* A real anchor: it works before hydration and can be opened
                  in a new tab, unlike a scripted scrollIntoView. */}
              <a href="#explore" className="hero-secondary-cta">
                {SECTION_COPY.hero.ctaExplore}
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="hero-meta">
              {currentModel.name} · from {formatCurrencyINR(currentModel.price)} ·
              concept showcase
            </p>
          </div>

          <div className="hero-art">
            <div style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
              <IrisAperture />
            </div>

            <div
              id="hero-product-art"
              style={{ position: 'relative', width: '75%', height: '75%', zIndex: 2 }}
            >
              <ProductArt model={state.model} finish={state.finish} view="front" />
            </div>
          </div>

          <p id="hero-scroll-cue" className="hero-cue" aria-hidden="true">
            ↓ Scroll to explore
          </p>
        </div>
      </HeroDriver>
    </section>
  );
}
