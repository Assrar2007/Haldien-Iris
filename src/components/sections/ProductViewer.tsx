'use client';

import React from 'react';
import { ViewerDriver } from '@/components/motion/ViewerDriver.client';
import { VIEWER_STAGES } from '@/content/viewer';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';
import { ProductArt } from '@/components/art/ProductArt';
import { useProductState } from '@/providers/ProductStateProvider';
import { FINISH_OPTIONS } from '@/content/options';

type ProductView = 'front' | 'sensor' | 'grip' | 'top' | 'back';

/** One camera view per narrative stage, in order. */
const STAGE_VIEWS: ProductView[] = ['front', 'sensor', 'grip', 'top', 'back'];

export function ProductViewer() {
  const { state, setFinish } = useProductState();
  const stageCount = VIEWER_STAGES.length;

  return (
    <section id="explore" data-theme="dark-2" style={{ padding: 0 }}>
      <ViewerDriver stageCount={stageCount}>
        {({ stage, pinned, setStage }) => {
          const index = Math.min(Math.max(stage, 0), stageCount - 1);
          const currentStage = VIEWER_STAGES[index]!;
          const currentView = STAGE_VIEWS[index] ?? 'front';

          return (
            <div className="scene-stage">
              <div className="container" style={{ textAlign: 'center' }}>
                <Eyebrow>{SECTION_COPY.explore.eyebrow}</Eyebrow>
                <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
                  {SECTION_COPY.explore.title}
                </h2>
              </div>

              <div
                style={{
                  width: 'min(80vw, 560px)',
                  height: 'clamp(220px, 34vh, 360px)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ProductArt model={state.model} finish={state.finish} view={currentView} />
              </div>

              {/* The stage text changes under the user without focus moving */}
              <div style={{ maxWidth: '540px', textAlign: 'center' }} aria-live="polite">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent-text)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 'var(--sp-2)',
                  }}
                >
                  Stage {String(currentStage.index).padStart(2, '0')} /{' '}
                  {String(stageCount).padStart(2, '0')} · {currentStage.label}
                </span>
                <h3 style={{ fontSize: 'var(--fs-title)', marginBottom: 'var(--sp-2)', color: 'var(--text)' }}>
                  {currentStage.heading}
                </h3>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-2)',
                    lineHeight: 'var(--lh-body)',
                    marginInline: 'auto',
                  }}
                >
                  {currentStage.caption}
                </p>
              </div>

              {/*
                When scroll drives the scene these are read-only progress pips.
                When it does not — narrow, short or reduced-motion viewports —
                they become the control, so no stage is unreachable.
              */}
              <div
                role={pinned ? 'presentation' : 'group'}
                aria-label={pinned ? undefined : 'Choose a view'}
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                {VIEWER_STAGES.map((s, i) =>
                  pinned ? (
                    <span
                      key={s.index}
                      aria-hidden="true"
                      style={{
                        width: i === index ? '28px' : '8px',
                        height: '8px',
                        borderRadius: 'var(--r-pill)',
                        backgroundColor: i === index ? 'var(--c-ember)' : 'var(--line)',
                        transition: 'width var(--dur-base) var(--ease-out-expo)',
                      }}
                    />
                  ) : (
                    <button
                      key={s.index}
                      type="button"
                      className="option"
                      onClick={() => setStage(i)}
                      aria-pressed={i === index}
                      style={{
                        minHeight: '40px',
                        padding: '8px 14px',
                        borderRadius: 'var(--r-pill)',
                        border: `1.5px solid ${i === index ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: i === index ? 'var(--c-ember)' : 'transparent',
                        color: i === index ? 'var(--c-void)' : 'var(--text)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      {s.label}
                    </button>
                  )
                )}
              </div>

              <div
                role="group"
                aria-label="Exterior finish"
                style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-3)' }}>
                  Finish:
                </span>
                {FINISH_OPTIONS.map((opt) => {
                  const isActive = state.finish === opt.id;
                  const isAvailable = opt.availableModels.includes(state.model);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className="option"
                      aria-pressed={isActive}
                      aria-disabled={!isAvailable}
                      aria-describedby={
                        !isAvailable && opt.disabledReason ? `finish-${opt.id}-why` : undefined
                      }
                      onClick={() => {
                        if (isAvailable) setFinish(opt.id);
                      }}
                      style={{
                        minHeight: '40px',
                        padding: '8px 16px',
                        borderRadius: 'var(--r-pill)',
                        border: `1.5px solid ${isActive ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isActive ? 'var(--c-ember)' : 'transparent',
                        color: isActive ? 'var(--c-void)' : 'var(--text)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        opacity: isAvailable ? 1 : 0.45,
                      }}
                    >
                      {opt.name}
                      {!isAvailable && opt.disabledReason && (
                        <span id={`finish-${opt.id}-why`} className="visually-hidden">
                          {opt.disabledReason}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }}
      </ViewerDriver>
    </section>
  );
}
