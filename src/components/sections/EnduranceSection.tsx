'use client';

import React from 'react';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { ENDURANCE_CONTENT } from '@/content/endurance';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';
import { Counter } from '@/components/ui/Counter';

export function EnduranceSection() {
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];

  return (
    <section id="endurance" data-theme="dark">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <Eyebrow>{SECTION_COPY.endurance.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '16px', color: 'var(--text)' }}>
            {SECTION_COPY.endurance.title}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)' }}>
            {ENDURANCE_CONTENT.subheading}
          </p>
        </div>

        {/* Big Numbers Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          <div
            style={{
              padding: '36px 32px',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-md)',
              border: '1px solid var(--line)',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--fs-numeral)',
                lineHeight: 1,
                fontWeight: 700,
                color: 'var(--accent-text)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              <Counter value={currentModel.batteryShots} />
            </span>
            <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text)' }}>
              CIPA-rated shots per charge <FootnoteRef id={8} />
            </span>
            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '4px' }}>
              Measured on {currentModel.name}
            </span>
          </div>

          <div
            style={{
              padding: '36px 32px',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-md)',
              border: '1px solid var(--line)',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--fs-numeral)',
                lineHeight: 1,
                fontWeight: 700,
                color: 'var(--c-amber)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              <Counter value={currentModel.chargeTimeMin} format={(v) => `${Math.round(v)}m`} />
            </span>
            <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text)' }}>
              Fast-charge to 60% capacity
            </span>
            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '4px' }}>
              Via standard PD 3.1 USB-C brick
            </span>
          </div>
        </div>

        {/* Feature pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {ENDURANCE_CONTENT.features.map((feat) => (
            <div
              key={feat.title}
              style={{
                padding: '24px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-sm)',
                border: '1px solid var(--line)',
              }}
            >
              <h3 style={{ fontSize: '1.0625rem', marginBottom: '8px', color: 'var(--text)' }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
