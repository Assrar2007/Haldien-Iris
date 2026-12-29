'use client';

import React, { useState } from 'react';
import { Eyebrow } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { PortDiagram } from '@/components/art/PortDiagram';
import { CANONICAL_HOTSPOTS } from '@/content/hotspots';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';

export function ConnectivitySection() {
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];
  const [activeHotspotId, setActiveHotspotId] = useState<string>(CANONICAL_HOTSPOTS[0]?.id || 'data-port');

  const activeSpot = CANONICAL_HOTSPOTS.find((h) => h.id === activeHotspotId) || CANONICAL_HOTSPOTS[0];

  return (
    <section id="connectivity" data-theme="light-2">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
          <Eyebrow>{SECTION_COPY.connectivity.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '16px', color: 'var(--text)' }}>
            {SECTION_COPY.connectivity.title}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)' }}>
            Direct physical connectivity architecture for studio tethering, video feeds, and high-throughput offload.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center' }}>
          {/* Interactive diagram */}
          <div>
            <PortDiagram
              model={state.model}
              activeHotspotId={activeHotspotId}
              onSelectHotspot={setActiveHotspotId}
            />
          </div>

          {/* Active hotspot detail card */}
          <div
            aria-live="polite"
            style={{
              padding: 'clamp(20px, 4vw, 36px)',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-lg)',
              border: '1px solid var(--line)',
              boxShadow: 'var(--shadow)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-text)',
                fontWeight: 600,
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Interface 0{activeSpot?.number} · {currentModel.name}
            </span>
            <h3 style={{ fontSize: '1.375rem', marginBottom: '12px', color: 'var(--text)' }}>
              {activeSpot?.label}
            </h3>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: '24px' }}>
              {activeSpot?.getDescription(state.model)}
            </p>

            <div
              role="group"
              aria-label="Choose an interface"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
            >
              {CANONICAL_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  className="option"
                  aria-pressed={activeHotspotId === spot.id}
                  onClick={() => setActiveHotspotId(spot.id)}
                  style={{
                    padding: '10px 14px',
                    minHeight: '40px',
                    borderRadius: 'var(--r-pill)',
                    border: `1px solid ${activeHotspotId === spot.id ? 'var(--c-ember)' : 'var(--line)'}`,
                    backgroundColor: activeHotspotId === spot.id ? 'var(--c-ember)' : 'var(--surface-2)',
                    color: activeHotspotId === spot.id ? 'var(--c-void)' : 'var(--text-2)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  {spot.number}. {spot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
