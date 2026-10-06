'use client';

import React from 'react';
import { LensDriver } from '@/components/motion/LensDriver.client';
import { CANONICAL_LENSES } from '@/content/lenses';
import { LensArt } from '@/components/art/LensArt';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';

export function LensEcosystem() {
  return (
    <section id="lenses" data-theme="dark" style={{ overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '32px' }}>
        <Eyebrow>{SECTION_COPY.lenses.eyebrow}</Eyebrow>
        <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
          {SECTION_COPY.lenses.title}
        </h2>
      </div>

      <LensDriver>
        <div
          style={{
            display: 'flex',
            gap: '24px',
            padding: '0 var(--gutter) 40px',
            overflowX: 'auto',
          }}
        >
          {CANONICAL_LENSES.map((lens) => (
            <div
              key={lens.id}
              style={{
                flex: '0 0 320px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '180px', marginBottom: '16px' }}>
                <LensArt lens={lens} />
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    color: 'var(--c-ember)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  {lens.weight}
                </span>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '6px', color: 'var(--text)' }}>
                  {lens.name}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-2)', lineHeight: 1.4 }}>
                  {lens.useCase}
                </p>
              </div>
            </div>
          ))}
        </div>
      </LensDriver>
    </section>
  );
}
