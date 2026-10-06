'use client';

import React from 'react';
import { SensorDriver } from '@/components/motion/SensorDriver.client';
import { SensorStack } from '@/components/art/SensorStack';
import { SECTION_COPY } from '@/content/copy';
import { SENSOR_CAPTIONS } from '@/content/sensor';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';
import { Counter } from '@/components/ui/Counter';

export function SensorStory() {
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];

  return (
    <section id="sensor" data-theme="dark" style={{ padding: 0 }}>
      <SensorDriver>
        {(phase, isExploded, scanProgress) => {
          const caption =
            phase === 'a'
              ? SENSOR_CAPTIONS[0]
              : phase === 'b'
              ? SENSOR_CAPTIONS[1]
              : SENSOR_CAPTIONS[2];

          return (
            <div
              style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 'var(--nav-h) var(--gutter) 48px',
              }}
            >
              <div className="container" style={{ textAlign: 'center', marginBottom: '32px' }}>
                <Eyebrow>{SECTION_COPY.sensor.eyebrow}</Eyebrow>
                <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
                  {SECTION_COPY.sensor.title}
                </h2>
              </div>

              {/* Exploded 4-layer 3D sensor graphic */}
              <SensorStack isExploded={isExploded} scanProgress={scanProgress} />

              {/* Readout meter and active caption */}
              <div
                style={{
                  textAlign: 'center',
                  marginTop: '40px',
                  maxWidth: '540px',
                }}
              >
                <p
                  style={{
                    fontSize: 'var(--fs-body-l)',
                    color: 'var(--text)',
                    fontWeight: 500,
                    marginBottom: '16px',
                  }}
                >
                  {caption}
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: '8px',
                    padding: '8px 24px',
                    backgroundColor: 'var(--surface)',
                    borderRadius: 'var(--r-sm)',
                    border: '1px solid var(--line)',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
                    Full-frame Readout:
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--c-ember-hi)',
                    }}
                  >
                    <Counter value={currentModel.readoutMs} format={(v) => `${v.toFixed(1)} ms`} />
                  </span>
                  <FootnoteRef id={4} />
                </div>
              </div>
            </div>
          );
        }}
      </SensorDriver>
    </section>
  );
}
