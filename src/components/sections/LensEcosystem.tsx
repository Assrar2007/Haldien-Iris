import React from 'react';

import { LensDriver } from '@/components/motion/LensDriver.client';
import { CANONICAL_LENSES } from '@/content/lenses';
import { LensArt } from '@/components/art/LensArt';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';

export function LensEcosystem() {
  return (
    <section id="lenses" data-theme="dark">
      <div className="container" style={{ marginBottom: 'var(--sp-6)' }}>
        <Eyebrow>{SECTION_COPY.lenses.eyebrow}</Eyebrow>
        <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
          {SECTION_COPY.lenses.title}
        </h2>
        <p
          className="rail-hint"
          style={{ marginTop: 'var(--sp-3)' }}
        >
          {CANONICAL_LENSES.length} native lenses · scroll the rail horizontally
        </p>
      </div>

      <LensDriver>
        <ul
          className="rail"
          /* A keyboard user must be able to reach the overflow; a scroll
             container is only focusable if it is given a tabindex. */
          tabIndex={0}
          role="list"
          aria-label="Iris mount lens range"
          style={{
            padding: '4px var(--gutter) var(--sp-6)',
            listStyle: 'none',
            margin: 0,
          }}
        >
          {CANONICAL_LENSES.map((lens) => (
            <li
              key={lens.id}
              className="card"
              style={{
                flex: '0 0 min(320px, 78vw)',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line)',
                padding: 'var(--sp-5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '180px', marginBottom: 'var(--sp-4)' }}>
                <LensArt lens={lens} />
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    color: 'var(--accent-text)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  {lens.weight}
                </span>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '6px', color: 'var(--text)' }}>
                  {lens.name}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-2)', lineHeight: 1.45 }}>
                  {lens.useCase}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </LensDriver>
    </section>
  );
}
