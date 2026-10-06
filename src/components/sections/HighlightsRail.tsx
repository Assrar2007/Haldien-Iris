import React from 'react';
import { HIGHLIGHTS_DATA } from '@/content/highlights';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';

export function HighlightsRail() {
  return (
    <section id="highlights" data-theme="dark">
      <div className="container">
        <Eyebrow>{SECTION_COPY.highlights.eyebrow}</Eyebrow>
        <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '40px' }}>
          {SECTION_COPY.highlights.title}
        </h2>

        {/* Horizontal Rail */}
        <div
          role="region"
          aria-label="Highlights"
          tabIndex={0}
          style={{
            display: 'flex',
            gap: '24px',
            overflowX: 'auto',
            paddingBottom: '24px',
            outline: 'none',
          }}
        >
          {HIGHLIGHTS_DATA.map((card, idx) => (
            <div
              key={card.id}
              style={{
                flex: '0 0 340px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                padding: '32px 28px',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '280px',
                transition: 'transform var(--dur-fast) var(--ease-standard), border-color var(--dur-fast)',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--c-ember)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'block',
                    marginBottom: '12px',
                  }}
                >
                  0{idx + 1} · {card.theme}
                </span>
                <h3
                  style={{
                    fontSize: 'var(--fs-title)',
                    lineHeight: 'var(--lh-title)',
                    marginBottom: '16px',
                    color: 'var(--text)',
                  }}
                >
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 'var(--lh-body)' }}>
                  {card.description}
                </p>
              </div>

              <a
                href={card.targetId}
                style={{
                  marginTop: '24px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--c-ember-hi)',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
