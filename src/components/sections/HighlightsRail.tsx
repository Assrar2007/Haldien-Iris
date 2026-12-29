import React from 'react';
import { HIGHLIGHTS_DATA } from '@/content/highlights';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';

export function HighlightsRail() {
  return (
    <section id="highlights" data-theme="dark">
      <div className="container">
        <Eyebrow>{SECTION_COPY.highlights.eyebrow}</Eyebrow>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 'var(--sp-3)',
            marginBottom: 'var(--sp-7)',
          }}
        >
          <h2 style={{ fontSize: 'var(--fs-headline)', margin: 0 }}>
            {SECTION_COPY.highlights.title}
          </h2>
          <p className="rail-hint" style={{ margin: 0 }}>
            Scroll for all {HIGHLIGHTS_DATA.length}
          </p>
        </div>

        <ul
          className="rail"
          tabIndex={0}
          role="list"
          aria-label="Product highlights"
          style={{ listStyle: 'none', margin: 0, padding: '4px 0 var(--sp-5)' }}
        >
          {HIGHLIGHTS_DATA.map((card, idx) => (
            <li
              key={card.id}
              className="card"
              style={{
                flex: '0 0 min(340px, 82vw)',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                padding: 'var(--sp-6) var(--sp-5)',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '288px',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent-text)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'block',
                    marginBottom: 'var(--sp-3)',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')} · {card.theme}
                </span>
                <h3
                  style={{
                    fontSize: 'var(--fs-title)',
                    lineHeight: 'var(--lh-title)',
                    marginBottom: 'var(--sp-4)',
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
                className="card__link"
                style={{
                  marginTop: 'var(--sp-5)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--accent-text)',
                  fontWeight: 600,
                }}
              >
                {/* Names the destination for anyone listing links out of context */}
                <span className="visually-hidden">{card.theme}: </span>
                Learn more
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
