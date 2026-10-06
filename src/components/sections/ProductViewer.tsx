'use client';

import React from 'react';
import { ViewerDriver } from '@/components/motion/ViewerDriver.client';
import { VIEWER_STAGES } from '@/content/viewer';
import { SECTION_COPY } from '@/content/copy';
import { Eyebrow } from '@/components/ui/Primitives';
import { ProductArt } from '@/components/art/ProductArt';
import { useProductState } from '@/providers/ProductStateProvider';
import { FINISH_OPTIONS, FinishId } from '@/content/options';

export function ProductViewer() {
  const { state, setFinish } = useProductState();

  const views: Array<'front' | 'sensor' | 'grip' | 'top' | 'back'> = [
    'front',
    'sensor',
    'grip',
    'top',
    'back',
  ];

  return (
    <section id="explore" data-theme="dark-2" style={{ padding: 0 }}>
      <ViewerDriver>
        {(stageIndex) => {
          const currentStage = VIEWER_STAGES[stageIndex] || VIEWER_STAGES[0];
          const currentView = views[stageIndex] || 'front';

          return (
            <div
              style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 'var(--nav-h) var(--gutter) 48px',
                position: 'relative',
              }}
            >
              <div className="container" style={{ textAlign: 'center', marginBottom: '24px' }}>
                <Eyebrow>{SECTION_COPY.explore.eyebrow}</Eyebrow>
                <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
                  {SECTION_COPY.explore.title}
                </h2>
              </div>

              {/* Stage Camera Art Host */}
              <div
                style={{
                  width: 'min(80vw, 560px)',
                  height: '360px',
                  position: 'relative',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ProductArt
                  model={state.model}
                  finish={state.finish}
                  view={currentView}
                />
              </div>

              {/* Stage Caption and Counter */}
              <div
                style={{
                  maxWidth: '540px',
                  textAlign: 'center',
                  marginTop: '24px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--c-ember)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '8px',
                  }}
                >
                  Stage 0{currentStage.index} / 05 · {currentStage.label}
                </span>
                <h3 style={{ fontSize: 'var(--fs-title)', marginBottom: '8px', color: 'var(--text)' }}>
                  {currentStage.heading}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 'var(--lh-body)' }}>
                  {currentStage.caption}
                </p>
              </div>

              {/* Swatch Picker (P1) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginTop: '32px',
                }}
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
                      disabled={!isAvailable}
                      onClick={() => setFinish(opt.id as FinishId)}
                      aria-label={`${opt.name} finish`}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--r-pill)',
                        border: `1.5px solid ${isActive ? 'var(--c-ember)' : 'var(--line)'}`,
                        backgroundColor: isActive ? 'var(--c-ember)' : 'transparent',
                        color: isActive ? 'var(--c-void)' : isAvailable ? 'var(--text)' : 'var(--text-3)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        opacity: isAvailable ? 1 : 0.4,
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      {opt.name}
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
