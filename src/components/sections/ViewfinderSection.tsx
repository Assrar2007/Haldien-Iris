'use client';

import React, { useState } from 'react';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { VIEWFINDER_STOPS } from '@/content/viewfinder';
import { Slider } from '@/components/ui/Slider';
import { useProductState } from '@/providers/ProductStateProvider';
import { CANONICAL_MODELS } from '@/content/models';

export function ViewfinderSection() {
  const { state } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];
  const [sliderIndex, setSliderIndex] = useState(1); // 0 = studio, 1 = overcast, 2 = noon

  const currentStop = VIEWFINDER_STOPS[sliderIndex] || VIEWFINDER_STOPS[1];
  const verdict = currentStop.verdicts[state.model];

  return (
    <section id="viewfinder" data-theme="dark-2">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
          <Eyebrow>{SECTION_COPY.viewfinder.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '16px', color: 'var(--text)' }}>
            {SECTION_COPY.viewfinder.title}
          </h2>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)' }}>
            Experience ambient illumination simulation across varying field lighting environments.
          </p>
        </div>

        {/* Viewfinder simulation viewport */}
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--r-lg)',
            border: '1px solid var(--line)',
            padding: '36px',
            boxShadow: 'var(--shadow)',
          }}
        >
          {/* Simulated ambient EVF pane */}
          <div
            style={{
              height: '240px',
              borderRadius: 'var(--r-sm)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor:
                sliderIndex === 0 ? '#101015' : sliderIndex === 1 ? '#2E2D33' : '#6A6870',
              transition: 'background-color var(--dur-fast)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {/* Viewfinder metadata overlay */}
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '16px',
                right: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                color: '#F4F1EC',
                textShadow: '0 1px 3px rgba(0,0,0,0.8)',
              }}
            >
              <span>{currentModel.viewfinder}</span>
              <span>PEAK: {currentModel.viewfinderNits} NITS <FootnoteRef id={9} /></span>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.125rem',
                fontWeight: 600,
                color: '#F4F1EC',
                textShadow: '0 2px 6px rgba(0,0,0,0.8)',
              }}
            >
              {currentStop.displayText}
            </span>
          </div>

          {/* Interactive Light Slider */}
          <div style={{ marginTop: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>Ambient Illumination</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--c-ember-hi)', fontWeight: 600 }}>
                {currentStop.displayText}
              </span>
            </div>
            <Slider
              min={0}
              max={2}
              step={1}
              value={sliderIndex}
              onChange={setSliderIndex}
              ariaLabel="Ambient lighting slider"
              ariaValueText={currentStop.displayText}
            />
          </div>

          {/* Model Verdict Box */}
          <div
            style={{
              marginTop: '28px',
              padding: '16px 20px',
              backgroundColor: 'var(--surface-2)',
              borderRadius: 'var(--r-sm)',
              border: '1px solid var(--line)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--c-ember)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              {currentModel.name} Verdict
            </span>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text)', fontWeight: 500 }}>
              {verdict}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
