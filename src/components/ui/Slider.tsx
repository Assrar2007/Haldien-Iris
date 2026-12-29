'use client';

import React from 'react';

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  ariaLabel: string;
  ariaValueText: string;
  /** Optional named stops rendered as a clickable scale under the track. */
  stops?: string[];
  className?: string;
}

/**
 * A native range input. `appearance: none` strips the platform thumb, so the
 * thumb and track are drawn back in components.css under `.range` — without
 * those rules the control renders as an invisible strip in Chromium.
 */
export function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  ariaLabel,
  ariaValueText,
  stops,
  className = '',
}: SliderProps) {
  const percentage = max === min ? 0 : ((value - min) / (max - min)) * 100;
  const trackBackground =
    `linear-gradient(to right, var(--c-ember) 0%, var(--c-ember) ${percentage}%,` +
    ` var(--line) ${percentage}%, var(--line) 100%)`;

  return (
    <div className={className} style={{ width: '100%' }}>
      <input
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        style={{ '--range-track': trackBackground } as React.CSSProperties}
      />

      {stops && stops.length > 0 && (
        <div className="range-scale">
          {stops.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => onChange(min + idx * (step || 1))}
              aria-current={idx === value ? 'true' : undefined}
              aria-label={`Set ${ariaLabel} to ${label}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
