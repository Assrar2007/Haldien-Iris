import React from 'react';
import { Eyebrow } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { VALUES_CONTENT } from '@/content/values';

export function ValuesSection() {
  return (
    <section id="values" data-theme="dark">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <Eyebrow>{SECTION_COPY.values.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '16px', color: 'var(--text)' }}>
            {VALUES_CONTENT.heading}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)' }}>
            {VALUES_CONTENT.subheading}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}
        >
          {VALUES_CONTENT.pillars.map((pillar) => (
            <div
              key={pillar.id}
              style={{
                padding: '36px 30px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line)',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text)' }}>
                {pillar.title}
              </h3>
              <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--accent-text)', marginBottom: '12px' }}>
                {pillar.lead}
              </strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                {pillar.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
