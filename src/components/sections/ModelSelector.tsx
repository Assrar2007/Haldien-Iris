'use client';

import React from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { BenchBar, Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { CANONICAL_MODELS, MODEL_ORDER, ModelId } from '@/content/models';
import { useProductState } from '@/providers/ProductStateProvider';
import { ProductArt } from '@/components/art/ProductArt';
import { ButtonLink } from '@/components/ui/Button';

export function ModelSelector() {
  const { state, setModel } = useProductState();
  const currentModel = CANONICAL_MODELS[state.model];

  const tabs = MODEL_ORDER.map((id) => ({
    id,
    label: CANONICAL_MODELS[id].name,
  }));

  return (
    <section id="models" data-theme="light">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Eyebrow>{SECTION_COPY.models.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)', marginBottom: '24px' }}>
            {SECTION_COPY.models.title}
          </h2>

          {/* Model tabs */}
          <Tabs
            tabs={tabs}
            activeId={state.model}
            onChange={(id) => setModel(id as ModelId)}
            ariaLabel="Camera model selector"
            panelIdFor={(id) => `tabpanel-${id}`}
          />
        </div>

        {/* Selected Model Card */}
        <div
          id={`tabpanel-${state.model}`}
          role="tabpanel"
          aria-labelledby={`tab-${state.model}`}
          tabIndex={0}
          style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--r-lg)',
            border: '1px solid var(--line)',
            padding: '48px 36px',
            boxShadow: 'var(--shadow)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Visual camera art */}
          <div style={{ width: '100%', height: '320px' }}>
            <ProductArt model={state.model} finish={state.finish} view="front" />
          </div>

          {/* Model information & Benchmark Bars */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                color: 'var(--accent-text)',
                fontWeight: 600,
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Target: {currentModel.targetAudience}
            </span>
            <h3 style={{ fontSize: 'var(--fs-title)', marginBottom: '12px', color: 'var(--text)' }}>
              {currentModel.tagline}
            </h3>

            {/* Spec highlights grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                margin: '24px 0',
                padding: '20px',
                backgroundColor: 'var(--surface-2)',
                borderRadius: 'var(--r-sm)',
                border: '1px solid var(--line)',
              }}
            >
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', display: 'block' }}>Sensor</span>
                <strong style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>{currentModel.sensor}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', display: 'block' }}>Burst</span>
                <strong style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                  {currentModel.burst} <FootnoteRef id={5} />
                </strong>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', display: 'block' }}>Stabilisation</span>
                <strong style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                  {currentModel.stabilisation} <FootnoteRef id={7} />
                </strong>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', display: 'block' }}>Video Engine</span>
                <strong style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>{currentModel.video}</strong>
              </div>
            </div>

            {/* Normalised benchmark bars */}
            <div style={{ marginTop: '24px' }}>
              <BenchBar
                value={currentModel.readoutSpeedVsS}
                max={4.5}
                label="Sensor Readout Speed vs S"
                sublabel="Relative scan speed multiplier across the full active photosite array."
              />
              <BenchBar
                value={currentModel.subjectLockVsGen1}
                max={3.5}
                label="Subject Lock Acquisition vs Gen 1"
                sublabel="Calculated neural tracking lock duration under erratic target movement."
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '32px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', display: 'block' }}>Starting price:</span>
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: 'var(--text)' }}>
                  ₹{currentModel.price.toLocaleString('en-IN')}
                </strong>
              </div>
              <ButtonLink href="#build" size="md" variant="primary">
                Configure {currentModel.name}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
