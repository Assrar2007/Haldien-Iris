'use client';

import React, { useState } from 'react';
import { Eyebrow } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { INTELLIGENCE_CONTENT } from '@/content/intelligence';
import { AutofocusScene } from '@/components/art/AutofocusScene';

export function IntelligenceSection() {
  const [activeMode, setActiveMode] = useState(0);

  // Position reticle depending on active mode
  const reticlePositions = [
    { x: 49, y: 40 },
    { x: 55, y: 35 },
    { x: 44, y: 48 },
  ];

  const pos = reticlePositions[activeMode] || reticlePositions[0];

  return (
    <section id="intelligence" data-theme="dark-2">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
          <Eyebrow>{SECTION_COPY.intelligence.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '16px', color: 'var(--text)' }}>
            {SECTION_COPY.intelligence.title}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)' }}>
            {INTELLIGENCE_CONTENT.subheading}
          </p>
        </div>

        {/* Interactive AF Canvas */}
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <AutofocusScene reticleX={pos.x} reticleY={pos.y} isLocked={true} />

          <div
            role="group"
            aria-label="Autofocus mode"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              marginTop: '24px',
            }}
          >
            {INTELLIGENCE_CONTENT.modes.map((mode, idx) => {
              const isActive = activeMode === idx;
              return (
                <button
                  key={mode.id}
                  type="button"
                  className="option"
                  aria-pressed={isActive}
                  onClick={() => setActiveMode(idx)}
                  style={{
                    padding: '20px',
                    borderRadius: 'var(--r-md)',
                    backgroundColor: isActive ? 'var(--surface-2)' : 'var(--surface)',
                    border: `1.5px solid ${isActive ? 'var(--c-ember)' : 'var(--line)'}`,
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--dur-fast)',
                  }}
                >
                  <strong
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8125rem',
                      color: isActive ? 'var(--c-ember-hi)' : 'var(--text)',
                      display: 'block',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {mode.label}
                  </strong>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-2)', lineHeight: 1.4 }}>
                    {mode.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
