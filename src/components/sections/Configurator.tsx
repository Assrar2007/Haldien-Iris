'use client';

import React from 'react';
import { Eyebrow, ConflictNotice } from '@/components/ui/Primitives';
import { OptionGroup } from '@/components/sections/OptionGroup';
import { SECTION_COPY } from '@/content/copy';
import { CANONICAL_MODELS, MODEL_ORDER } from '@/content/models';
import {
  FINISH_OPTIONS,
  KIT_OPTIONS,
  CARD_OPTIONS,
  OptionItem,
  FinishId,
  KitId,
  CardId,
} from '@/content/options';
import { useProductState } from '@/providers/ProductStateProvider';
import { useReserve } from '@/providers/ReserveProvider';
import { calculateBuildPrice, formatCurrencyINR } from '@/lib/product/pricing';
import { ProductArt } from '@/components/art/ProductArt';
import { Button } from '@/components/ui/Button';

/** Model choice is a price anchor, not a priced add-on, so it has its own list. */
function ModelStep() {
  const { state, setModel } = useProductState();

  return (
    <fieldset style={{ border: 0, padding: 0, margin: '0 0 var(--sp-7)' }}>
      <legend
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.125rem',
          fontWeight: 'var(--fw-semibold)',
          marginBottom: 'var(--sp-4)',
          color: 'var(--text)',
          padding: 0,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-text)', marginRight: '8px' }}>
          1.
        </span>
        Select camera platform
      </legend>

      <div role="radiogroup" aria-label="Camera platform" style={{ display: 'grid', gap: '12px' }}>
        {MODEL_ORDER.map((id) => {
          const m = CANONICAL_MODELS[id];
          const isSelected = state.model === id;
          return (
            <button
              key={id}
              type="button"
              className="option"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setModel(id)}
              style={{
                padding: '16px 20px',
                minHeight: '64px',
                borderRadius: 'var(--r-md)',
                border: `2px solid ${isSelected ? 'var(--c-ember)' : 'var(--line)'}`,
                backgroundColor: isSelected ? 'var(--surface-2)' : 'var(--surface)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 'var(--sp-4)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span>
                <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--text)' }}>
                  {m.name}
                </strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>{m.sensor}</span>
              </span>
              <span
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  color: 'var(--text)',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatCurrencyINR(m.price)}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Configurator() {
  const { state, setFinish, setKit, setCard, conflicts, dismissConflicts } =
    useProductState();
  const { openReserve } = useReserve();

  const totalPrice = calculateBuildPrice(state);
  const currentModel = CANONICAL_MODELS[state.model];
  const finishName = FINISH_OPTIONS.find((f) => f.id === state.finish)?.name ?? state.finish;
  const kitName = KIT_OPTIONS.find((k) => k.id === state.kit)?.name ?? state.kit;
  const cardName = CARD_OPTIONS.find((c) => c.id === state.card)?.name ?? state.card;

  const summaryRows: Array<[string, string]> = [
    ['Model', currentModel.name],
    ['Finish', finishName],
    ['Optics', kitName],
    ['Storage', cardName],
  ];

  return (
    <section id="build" data-theme="light">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', marginBottom: 'var(--sp-7)' }}>
          <Eyebrow>{SECTION_COPY.build.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
            {SECTION_COPY.build.title}
          </h2>
        </div>

        <div className="config-grid">
          {/* Live summary — sticky on desktop, inline above the steps on mobile */}
          <aside
            className="config-summary"
            aria-label="Build summary"
            style={{
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-lg)',
              border: '1px solid var(--line)',
              padding: 'clamp(20px, 3vw, 36px)',
              boxShadow: 'var(--shadow)',
            }}
          >
            <div style={{ width: '100%', height: '240px', marginBottom: 'var(--sp-5)' }}>
              <ProductArt model={state.model} finish={state.finish} view="front" />
            </div>

            <dl style={{ borderTop: '1px solid var(--line)', paddingTop: 'var(--sp-5)', margin: 0 }}>
              {summaryRows.map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-4)',
                    marginBottom: '8px',
                  }}
                >
                  <dt style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>{label}</dt>
                  <dd
                    style={{
                      margin: 0,
                      fontWeight: 600,
                      color: 'var(--text)',
                      textAlign: 'right',
                    }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: 'var(--sp-4)',
                paddingTop: 'var(--sp-4)',
                marginTop: 'var(--sp-4)',
                borderTop: '1px solid var(--line)',
                marginBottom: 'var(--sp-5)',
              }}
            >
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)' }}>Total</span>
              {/* Announced so a price change after an option change is heard */}
              <span
                aria-live="polite"
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--accent-text)',
                }}
              >
                {formatCurrencyINR(totalPrice)}
              </span>
            </div>

            <Button size="lg" variant="primary" onClick={openReserve} style={{ width: '100%' }}>
              Reserve this build
            </Button>

            <ConflictNotice messages={conflicts} onDismiss={dismissConflicts} />
          </aside>

          <div>
            <ModelStep />

            <OptionGroup<FinishId>
              step={2}
              legend="Select exterior finish"
              options={FINISH_OPTIONS as OptionItem<FinishId>[]}
              selected={state.finish}
              model={state.model}
              onSelect={setFinish}
            />

            <OptionGroup<KitId>
              step={3}
              legend="Select optical kit"
              options={KIT_OPTIONS as OptionItem<KitId>[]}
              selected={state.kit}
              model={state.model}
              onSelect={setKit}
            />

            <OptionGroup<CardId>
              step={4}
              legend="Select high-speed storage"
              options={CARD_OPTIONS as OptionItem<CardId>[]}
              selected={state.card}
              model={state.model}
              onSelect={setCard}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
