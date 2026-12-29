import React from 'react';
import { Eyebrow } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { OWNERSHIP_CARDS } from '@/content/ownership';

export function OwnershipGrid() {
  return (
    <section id="why-halden" data-theme="light">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <Eyebrow>{SECTION_COPY.ownership.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
            {SECTION_COPY.ownership.title}
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {OWNERSHIP_CARDS.map((card) => (
            <div
              key={card.id}
              style={{
                padding: '32px 28px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--text)' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                  {card.body}
                </p>
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  color: 'var(--accent-text)',
                  marginTop: '20px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Concept illustration only
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
