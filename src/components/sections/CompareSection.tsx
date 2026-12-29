'use client';

import React from 'react';
import { Eyebrow, FootnoteRef } from '@/components/ui/Primitives';
import { SECTION_COPY } from '@/content/copy';
import { COMPARE_GROUPS } from '@/content/compare';
import { CANONICAL_MODELS, MODEL_ORDER, ModelId } from '@/content/models';
import { useProductState } from '@/providers/ProductStateProvider';
import { Button } from '@/components/ui/Button';

export function CompareSection() {
  const { state, setModel } = useProductState();
  // Spec label column + one column per model; never hard-code this.
  const columnCount = MODEL_ORDER.length + 1;

  return (
    <section id="compare" data-theme="light-2">
      <div className="container">
        <div data-reveal style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Eyebrow>{SECTION_COPY.compare.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-headline)', color: 'var(--text)' }}>
            {SECTION_COPY.compare.title}
          </h2>
        </div>

        {/* Semantic Comparison Table */}
        <p className="rail-hint" style={{ marginBottom: 'var(--sp-3)' }}>
          Scroll the table sideways on narrow screens
        </p>

        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Model comparison table"
          style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--r-lg)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow)',
          }}
        >
          <table className="spec-table">
            <caption className="visually-hidden">
              Comprehensive comparison between Iris S, Iris Pro, and Iris Cine
            </caption>

            {/* Column Headers */}
            <thead>
              <tr style={{ borderBottom: '2px solid var(--line)' }}>
                <th
                  scope="col"
                  style={{
                    padding: '24px 20px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-3)',
                    width: '28%',
                  }}
                >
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
                        padding: '24px 20px',
                        backgroundColor: isSelected ? 'rgba(255, 90, 44, 0.05)' : 'transparent',
                        borderLeft: isSelected ? '2px solid var(--c-ember)' : '1px solid var(--line)',
                        borderRight: isSelected ? '2px solid var(--c-ember)' : 'none',
                        width: '24%',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>
                          {m.name}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', color: 'var(--accent-text)' }}>
                          ₹{m.price.toLocaleString('en-IN')}
                        </span>
                        <Button
                          size="sm"
                          variant={isSelected ? 'primary' : 'ghost'}
                          onClick={() => setModel(id as ModelId)}
                          style={{ marginTop: '8px' }}
                        >
                          {isSelected ? 'Active Model' : `Choose ${m.name}`}
                        </Button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Grouped Spec Rows */}
            <tbody>
              {COMPARE_GROUPS.map((group) => (
                <React.Fragment key={group.groupName}>
                  {/* Group Header Row */}
                  <tr style={{ backgroundColor: 'var(--surface-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
                    <th
                      colSpan={columnCount}
                      style={{
                        padding: '12px 20px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: 'var(--accent-text)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {group.groupName}
                    </th>
                  </tr>

                  {/* Spec Rows inside Group */}
                  {group.rows.map((row) => (
                    <tr
                      key={row.label}
                      style={{ borderBottom: '1px solid var(--line)' }}
                    >
                      <th
                        scope="row"
                        style={{
                          padding: '16px 20px',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          color: 'var(--text)',
                        }}
                      >
                        {row.label}
                        {row.footnoteId && <FootnoteRef id={row.footnoteId} />}
                      </th>

                      {MODEL_ORDER.map((id) => {
                        const isSelected = state.model === id;
                        return (
                          <td
                            key={id}
                            style={{
                              padding: '16px 20px',
                              fontSize: '0.875rem',
                              color: isSelected ? 'var(--text)' : 'var(--text-2)',
                              fontWeight: isSelected ? 600 : 400,
                              backgroundColor: isSelected ? 'rgba(255, 90, 44, 0.05)' : 'transparent',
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
  );
}
