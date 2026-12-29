import type { Metadata } from 'next';
import React from 'react';
import { Eyebrow } from '@/components/ui/Primitives';
import { CANONICAL_FAQ } from '@/content/faq';
import { SpecMatrix } from './SpecMatrix.client';

export const metadata: Metadata = {
  title: 'Technical Specifications',
  description:
    'Full physical, computational and optical specifications for Iris S, Iris Pro and Iris Cine, plus frequently asked questions about the Halden Iris concept.',
  alternates: { canonical: '/specs' },
  openGraph: {
    title: 'Halden Iris — Technical Specifications',
    description:
      'Full physical, computational and optical specifications across all three Halden Iris camera platforms.',
    url: '/specs',
  },
};

/**
 * Server component. Only the model-switching matrix needs to be interactive,
 * so it is the single client island on this route; the heading, the FAQ and
 * all of their text are rendered on the server.
 */
export default function SpecsPage() {
  return (
    <div style={{ paddingTop: 'var(--nav-h)', backgroundColor: 'var(--c-void)' }}>
      <section data-theme="dark" style={{ padding: 'var(--sp-8) 0 var(--sp-6)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <Eyebrow>Technical specifications</Eyebrow>
          <h1 style={{ fontSize: 'var(--fs-display-l)', marginBottom: 'var(--sp-4)' }}>
            Halden Iris specifications
          </h1>
          <p
            style={{
              fontSize: 'var(--fs-body-l)',
              color: 'var(--text-2)',
              maxWidth: '640px',
              margin: '0 auto',
            }}
          >
            Physical, computational and optical specifications across all three camera
            platforms. Pick a model to highlight its column.
          </p>
        </div>
      </section>

      <SpecMatrix />

      <section id="faq" data-theme="dark" style={{ padding: 'var(--sp-8) 0 var(--sp-9)' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: 'var(--sp-6)' }}>
            Frequently asked questions
          </h2>

          <div style={{ display: 'grid', gap: 'var(--sp-4)' }}>
            {CANONICAL_FAQ.map((faq, idx) => (
              <details
                key={faq.id}
                className="faq"
                open={idx === 0}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--line)',
                  padding: 'var(--sp-5)',
                }}
              >
                <summary
                  style={{
                    fontFamily: 'var(--font-text)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    color: 'var(--text)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--sp-4)',
                  }}
                >
                  <span>{faq.question}</span>
                  <span className="faq__sign" aria-hidden="true" style={{ color: 'var(--accent-text)', fontSize: '1.25rem' }}>
                    +
                  </span>
                </summary>
                <p
                  style={{
                    marginTop: 'var(--sp-4)',
                    fontSize: '0.9375rem',
                    color: 'var(--text-2)',
                    lineHeight: 1.65,
                  }}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
