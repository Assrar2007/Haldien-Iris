'use client';

import React from 'react';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { COMPARE_GROUPS } from '@/content/compare';
import { CANONICAL_MODELS, MODEL_ORDER, ModelId } from '@/content/models';
import { CANONICAL_FAQ } from '@/content/faq';
import { useProductState } from '@/providers/ProductStateProvider';
import { Tabs } from '@/components/ui/Tabs';

export default function SpecsPage() {
  const { state, setModel } = useProductState();

  const tabs = MODEL_ORDER.map((id) => ({
    id,
    label: CANONICAL_MODELS[id].name,
  }));

  return (
    <div style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', backgroundColor: 'var(--c-void)', color: 'var(--c-ivory)' }}>
      {/* Intro Header */}
      <section data-theme="dark" style={{ padding: '64px 0 32px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <Eyebrow>TECHNICAL SPECIFICATIONS</Eyebrow>
          <h1 style={{ fontSize: 'var(--fs-display-l)', marginBottom: '16px' }}>
            Halden Iris Specifications
          </h1>
          <p style={{ fontSize: 'var(--fs-body-l)', color: 'var(--text-2)', maxWidth: '640px', margin: '0 auto 32px' }}>
            Exhaustive physical, computational, and optical specifications across all three camera platforms.
          </p>

          <Tabs
            tabs={tabs}
            activeId={state.model}
            onChange={(id) => setModel(id as ModelId)}
            ariaLabel="Active model switch"
          />
        </div>
      </section>

      {/* Grouped Spec Tables */}
      <section data-theme="dark-2" style={{ padding: '32px 0 64px' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--r-lg)',
              border: '1px solid var(--line)',
              overflowX: 'auto',
            }}
          >
            <table style={{ width: '100%', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--line)' }}>
                  <th scope="col" style={{ padding: '20px', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--text-3)', width: '30%' }}>
                    SPECIFICATION
                  </th>
                  {MODEL_ORDER.map((id) => {
                    const m = CANONICAL_MODELS[id];
                    const isSelected = state.model === id;
                    return (
                      <th
                        key={id}
                        scope="col"
                        style={{
                          padding: '20px',
                          backgroundColor: isSelected ? 'rgba(255, 90, 44, 0.08)' : 'transparent',
                          borderLeft: isSelected ? '2px solid var(--c-ember)' : '1px solid var(--line)',
                          borderRight: isSelected ? '2px solid var(--c-ember)' : 'none',
                          width: '23%',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '1.125rem', color: 'var(--text)' }}>{m.name}</strong>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--c-ember-hi)' }}>
                          ₹{m.price.toLocaleString('en-IN')}
                        </span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {COMPARE_GROUPS.map((group) => (
                  <React.Fragment key={group.groupName}>
                    <tr style={{ backgroundColor: 'var(--surface-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
                      <th
                        colSpan={4}
                        style={{
                          padding: '12px 20px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--c-ember)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {group.groupName}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} style={{ borderBottom: '1px solid var(--line)' }}>
                        <th scope="row" style={{ padding: '14px 20px', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>
                          {row.label}
                          {row.footnoteId && <FootnoteRef id={row.footnoteId} />}
                        </th>
                        {MODEL_ORDER.map((id) => {
                          const isSelected = state.model === id;
                          return (
                            <td
                              key={id}
                              style={{
                                padding: '14px 20px',
                                fontSize: '0.875rem',
                                color: isSelected ? 'var(--text)' : 'var(--text-2)',
                                fontWeight: isSelected ? 600 : 400,
                                backgroundColor: isSelected ? 'rgba(255, 90, 44, 0.08)' : 'transparent',
                                borderLeft: isSelected ? '2px solid var(--c-ember)' : '1px solid var(--line)',
                                borderRight: isSelected ? '2px solid var(--c-ember)' : 'none',
                              }}
                            >
                              {row.getValue(id)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" data-theme="dark" style={{ padding: '64px 0 96px' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', marginBottom: '32px' }}>
            Frequently Asked Questions
          </h2>

          <div style={{ display: 'grid', gap: '20px' }}>
            {CANONICAL_FAQ.map((faq, idx) => (
              <details
                key={faq.id}
                open={idx === 0}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--line)',
                  padding: '20px 24px',
                }}
              >
                <summary
                  style={{
                    fontFamily: 'var(--font-text)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    color: 'var(--text)',
                    listStyle: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{faq.question}</span>
                  <span style={{ color: 'var(--c-ember)', fontSize: '1.25rem' }}>+</span>
                </summary>
                <p style={{ marginTop: '16px', fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
