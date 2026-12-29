'use client';

import React, { useState } from 'react';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { VIEWFINDER_STOPS } from '@/content/viewfinder';
import { Slider } from '@/components/ui/Slider';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';

/** Ambient backdrop per lighting stop, dimmest to brightest. */
const STOP_BACKDROP = ['#101015', '#2E2D33', '#6A6870'];

export function ViewfinderSection() {
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];
  const [sliderIndex, setSliderIndex] = useState(1);

  const safeIndex = Math.min(Math.max(sliderIndex, 0), VIEWFINDER_STOPS.length - 1);
  const currentStop = VIEWFINDER_STOPS[safeIndex]!;
  const verdict = currentStop.verdicts[state.model];

  return (
    <section id="viewfinder" data-theme="dark-2">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto var(--sp-7)' }}>
          <Eyebrow>{SECTION_COPY.viewfinder.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: 'var(--sp-4)', color: 'var(--text)' }}>
            {SECTION_COPY.viewfinder.title}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)', margin: '0 auto' }}>
            Move through three field lighting conditions and see how each model&rsquo;s
            viewfinder holds up.
          </p>
        </div>

        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--r-lg)',
            border: '1px solid var(--line)',
            padding: 'clamp(20px, 4vw, 36px)',
            boxShadow: 'var(--shadow)',
          }}
        >
          <div
            style={{
              aspectRatio: '16 / 9',
              maxHeight: '260px',
              borderRadius: 'var(--r-sm)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: STOP_BACKDROP[safeIndex],
              transition: 'background-color var(--dur-base) var(--ease-standard)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '16px',
                right: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                color: '#FFFFFF',
                textShadow: '0 1px 3px rgba(0,0,0,0.9)',
              }}
            >
              <span>{currentModel.viewfinder}</span>
              <span className="tabular-nums">
                PEAK: {currentModel.viewfinderNits} NITS
                <FootnoteRef id={9} />
              </span>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(0.9375rem, 2.6vw, 1.125rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                textShadow: '0 2px 6px rgba(0,0,0,0.9)',
                textAlign: 'center',
                padding: '0 16px',
              }}
            >
              {currentStop.displayText}
            </span>
          </div>

          <div style={{ marginTop: 'var(--sp-6)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: 'var(--sp-2)',
              }}
            >
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>
                Ambient illumination
              </span>
              <span
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8125rem',
                  color: 'var(--accent-text)',
                  fontWeight: 600,
                }}
              >
                {currentStop.lux.toLocaleString('en-IN')} lux
              </span>
            </div>
            <Slider
              min={0}
              max={VIEWFINDER_STOPS.length - 1}
              step={1}
              value={safeIndex}
              onChange={setSliderIndex}
              ariaLabel="Ambient lighting"
              ariaValueText={currentStop.displayText}
              stops={VIEWFINDER_STOPS.map((s) => s.label)}
            />
          </div>

          {/* Announced because the verdict changes without the focus moving */}
          <div
            aria-live="polite"
            style={{
              marginTop: 'var(--sp-6)',
              padding: 'var(--sp-4) var(--sp-5)',
              backgroundColor: 'var(--surface-2)',
              borderRadius: 'var(--r-sm)',
              border: '1px solid var(--line)',
              borderLeft: '3px solid var(--c-ember)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-text)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              {currentModel.name} · {currentStop.label}
            </span>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text)', fontWeight: 500, margin: 0 }}>
              {verdict}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
