'use client';

import React from 'react';
import { Eyebrow, ConflictNotice } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { CANONICAL_MODELS, MODEL_ORDER, ModelId } from '@/content/models';
import { FINISH_OPTIONS, KIT_OPTIONS, CARD_OPTIONS, FinishId, KitId, CardId } from '@/content/options';
import { useProductState } from '@/providers/ProductStateProvider';
import { useReserve } from '@/providers/ReserveProvider';
import { calculateBuildPrice, formatCurrencyINR } from '@/lib/product/pricing';
import { ProductArt } from '@/components/art/ProductArt';
import { Button } from '@/components/ui/Button';

export function Configurator() {
  const { state, setModel, setFinish, setKit, setCard } = useProductState();
  const { openReserve } = useReserve();

  const totalPrice = calculateBuildPrice(state);
  const currentModel = CANONICAL_MODELS[state.model];

  return (
    <section id="build" data-theme="light">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Eyebrow>{SECTION_COPY.build.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
            {SECTION_COPY.build.title}
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '48px', alignItems: 'start' }}>
          {/* Left Column: Live Visual & Sticky Summary */}
          <div
            style={{
              position: 'sticky',
              top: '120px',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-lg)',
              border: '1px solid var(--line)',
              padding: '36px',
              boxShadow: 'var(--shadow)',
            }}
          >
            <div style={{ width: '100%', height: '260px', marginBottom: '24px' }}>
              <ProductArt model={state.model} finish={state.finish} view="front" />
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>Model:</span>
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>{currentModel.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>Finish:</span>
                <span style={{ fontWeight: 600, color: 'var(--text)', textTransform: 'capitalize' }}>{state.finish}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>Optics:</span>
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                  {KIT_OPTIONS.find((k) => k.id === state.kit)?.name}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>Storage:</span>
                <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                  {CARD_OPTIONS.find((c) => c.id === state.card)?.name}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                  marginBottom: '24px',
                }}
              >
                <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)' }}>Total:</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--c-ember)' }}>
                  {formatCurrencyINR(totalPrice)}
                </span>
              </div>

              <Button size="lg" variant="primary" onClick={openReserve} style={{ width: '100%' }}>
                Reserve this build
              </Button>
            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div>
            {/* 1. Model Selection */}
            <div style={{ marginBottom: '36px' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', color: 'var(--text)' }}>
                1. Select Camera Platform
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {MODEL_ORDER.map((id) => {
                  const m = CANONICAL_MODELS[id];
                  const isSelected = state.model === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setModel(id)}
                      style={{
                        padding: '16px 20px',
                        borderRadius: 'var(--r-md)',
                        border: `2px solid ${isSelected ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isSelected ? 'var(--surface-2)' : 'var(--surface)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--text)' }}>{m.name}</strong>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>{m.sensor}</span>
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text)' }}>
                        {formatCurrencyINR(m.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Finish Selection */}
            <div style={{ marginBottom: '36px' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', color: 'var(--text)' }}>
                2. Select Exterior Finish
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {FINISH_OPTIONS.map((opt) => {
                  const isSelected = state.finish === opt.id;
                  const isAvailable = opt.availableModels.includes(state.model);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => setFinish(opt.id as FinishId)}
                      style={{
                        padding: '14px 20px',
                        borderRadius: 'var(--r-md)',
                        border: `2px solid ${isSelected ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isSelected ? 'var(--surface-2)' : 'var(--surface)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        textAlign: 'left',
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        opacity: isAvailable ? 1 : 0.45,
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--text)' }}>{opt.name}</strong>
                        {!isAvailable && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--c-ember-hi)' }}>{opt.disabledReason}</span>
                        )}
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--text-2)' }}>
                        {opt.priceDelta === 0 ? 'Included' : `+${formatCurrencyINR(opt.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Kit Selection */}
            <div style={{ marginBottom: '36px' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', color: 'var(--text)' }}>
                3. Select Optical Kit
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {KIT_OPTIONS.map((opt) => {
                  const isSelected = state.kit === opt.id;
                  const isAvailable = opt.availableModels.includes(state.model);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => setKit(opt.id as KitId)}
                      style={{
                        padding: '14px 20px',
                        borderRadius: 'var(--r-md)',
                        border: `2px solid ${isSelected ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isSelected ? 'var(--surface-2)' : 'var(--surface)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        textAlign: 'left',
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        opacity: isAvailable ? 1 : 0.45,
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--text)' }}>{opt.name}</strong>
                        {!isAvailable && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--c-ember-hi)' }}>{opt.disabledReason}</span>
                        )}
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--text-2)' }}>
                        {opt.priceDelta === 0 ? 'Included' : `+${formatCurrencyINR(opt.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Card Storage Selection */}
            <div style={{ marginBottom: '36px' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', color: 'var(--text)' }}>
                4. Select High-Speed Storage
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {CARD_OPTIONS.map((opt) => {
                  const isSelected = state.card === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCard(opt.id as CardId)}
                      style={{
                        padding: '14px 20px',
                        borderRadius: 'var(--r-md)',
                        border: `2px solid ${isSelected ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isSelected ? 'var(--surface-2)' : 'var(--surface)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      <strong style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>{opt.name}</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--text-2)' }}>
                        {opt.priceDelta === 0 ? 'Included' : `+${formatCurrencyINR(opt.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
