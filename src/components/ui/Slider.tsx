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
  className?: string;
}

export function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  ariaLabel,
  ariaValueText,
  className = '',
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={className} style={{ width: '100%', position: 'relative' }}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        style={{
          width: '100%',
          height: '6px',
          borderRadius: 'var(--r-pill)',
          background: `linear-gradient(to right, var(--c-ember) 0%, var(--c-ember) ${percentage}%, var(--line) ${percentage}%, var(--line) 100%)`,
          appearance: 'none',
          outline: 'none',
          cursor: 'pointer',
        }}
      />
    </div>
  );
}
