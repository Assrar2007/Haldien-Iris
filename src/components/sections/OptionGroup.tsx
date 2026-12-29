'use client';

import React from 'react';
import { OptionItem } from '@/content/options';
import { ModelId } from '@/content/models';
import { formatCurrencyINR } from '@/lib/product/pricing';

interface OptionGroupProps<T extends string> {
  /** Step number shown before the legend, e.g. 2. */
  step: number;
  legend: string;
  options: OptionItem<T>[];
  selected: T;
  model: ModelId;
  onSelect: (id: T) => void;
  /** Secondary line under the option name, when there is one. */
  describe?: (option: OptionItem<T>) => string | undefined;
}

/**
 * One configurator step rendered as a radio group. Unavailable options stay
 * in the list and keep their reason visible — removing them would make the
 * selection silently change shape as the model changes.
 */
export function OptionGroup<T extends string>({
  step,
  legend,
  options,
  selected,
  model,
  onSelect,
  describe,
}: OptionGroupProps<T>) {
  const groupName = `config-step-${step}`;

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
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--accent-text)',
            marginRight: '8px',
          }}
        >
          {step}.
        </span>
        {legend}
      </legend>

      <div role="radiogroup" aria-label={legend} style={{ display: 'grid', gap: '12px' }}>
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          const isAvailable = opt.availableModels.includes(model);
          const description = describe?.(opt);
          const reasonId = !isAvailable && opt.disabledReason ? `${groupName}-${opt.id}-why` : undefined;

          return (
            <button
              key={opt.id}
              type="button"
              className="option"
              role="radio"
              aria-checked={isSelected}
              aria-describedby={reasonId}
              /* Disabled controls are skipped by the keyboard, so an
                 unavailable option stays focusable and explains itself. */
              aria-disabled={!isAvailable}
              onClick={() => {
                if (isAvailable) onSelect(opt.id);
              }}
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
                cursor: isAvailable ? 'pointer' : 'not-allowed',
                opacity: isAvailable ? 1 : 0.55,
              }}
            >
              <span style={{ display: 'block' }}>
                <strong
                  style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--text)' }}
                >
                  {opt.name}
                </strong>
                {description && (
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>
                    {description}
                  </span>
                )}
                {!isAvailable && opt.disabledReason && (
                  <span
                    id={reasonId}
                    style={{ display: 'block', fontSize: '0.75rem', color: 'var(--accent-text)' }}
                  >
                    {opt.disabledReason}
                  </span>
                )}
              </span>

              <span
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem',
                  color: 'var(--text-2)',
                  whiteSpace: 'nowrap',
                }}
              >
                {opt.priceDelta === 0 ? 'Included' : `+${formatCurrencyINR(opt.priceDelta)}`}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
