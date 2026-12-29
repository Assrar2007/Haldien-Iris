'use client';

import React from 'react';
import { FootnoteRef } from '@/components/ui/Primitives';
import { COMPARE_GROUPS } from '@/content/compare';
import { CANONICAL_MODELS, MODEL_ORDER, ModelId } from '@/content/models';
import { useProductState } from '@/providers/ProductStateProvider';
import { formatCurrencyINR } from '@/lib/product/pricing';
import { Tabs } from '@/components/ui/Tabs';

const MATRIX_ID = 'spec-matrix';

/**
 * The only interactive part of /specs: choosing which model column is
 * highlighted. The surrounding page stays a server component.
 */
export function SpecMatrix() {
  const { state, setModel } = useProductState();
  const columnCount = MODEL_ORDER.length + 1;

  const tabs = MODEL_ORDER.map((id) => ({ id, label: CANONICAL_MODELS[id].name }));

  const highlight = (isSelected: boolean): React.CSSProperties =>
    isSelected
      ? {
          backgroundColor: 'rgba(255, 90, 44, 0.08)',
          borderLeft: '2px solid var(--c-ember)',
          borderRight: '2px solid var(--c-ember)',
        }
      : { borderLeft: '1px solid var(--line)' };

  return (
    <section data-theme="dark-2" style={{ padding: 'var(--sp-6) 0 var(--sp-8)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--sp-5)' }}>
          <Tabs
            tabs={tabs}
            activeId={state.model}
            onChange={(id) => setModel(id as ModelId)}
            ariaLabel="Highlight a model column"
            panelIdFor={() => MATRIX_ID}
          />
        </div>

        <p className="rail-hint" style={{ textAlign: 'center', marginBottom: 'var(--sp-3)' }}>
          Scroll the table sideways on narrow screens
        </p>

        <div
          id={MATRIX_ID}
          className="table-scroll"
          role="region"
          aria-label="Specification matrix"
          tabIndex={0}
          style={{
            backgroundColor: 'var(--surface)',
            borderRadius: 'var(--r-lg)',
            border: '1px solid var(--line)',
          }}
        >
          <table className="spec-table">
            <caption className="visually-hidden">
              Full specifications for Iris S, Iris Pro and Iris Cine
            </caption>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--line)' }}>
                <th
                  scope="col"
                  style={{
                    padding: '20px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-3)',
                    width: '30%',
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
                      aria-current={isSelected ? 'true' : undefined}
                      style={{ padding: '20px', width: '23%', ...highlight(isSelected) }}
                    >
                      <strong style={{ display: 'block', fontSize: '1.125rem', color: 'var(--text)' }}>
                        {m.name}
                      </strong>
                      <span
                        className="tabular-nums"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8125rem',
                          color: 'var(--accent-text)',
                        }}
                      >
                        {formatCurrencyINR(m.price)}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {COMPARE_GROUPS.map((group) => (
                <React.Fragment key={group.groupName}>
                  <tr
                    style={{
                      backgroundColor: 'var(--surface-2)',
                      borderTop: '1px solid var(--line)',
                      borderBottom: '1px solid var(--line)',
                    }}
                  >
                    <th
                      colSpan={columnCount}
                      scope="colgroup"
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
                  {group.rows.map((row) => (
                    <tr key={row.label} style={{ borderBottom: '1px solid var(--line)' }}>
                      <th
                        scope="row"
                        style={{
                          padding: '14px 20px',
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
                              padding: '14px 20px',
                              fontSize: '0.875rem',
                              color: isSelected ? 'var(--text)' : 'var(--text-2)',
                              fontWeight: isSelected ? 600 : 400,
                              ...highlight(isSelected),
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
