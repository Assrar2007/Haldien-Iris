'use client';

import React from 'react';
import { useCountTo } from '@/hooks/useCountTo';

interface CounterProps {
  value: number;
  durationMs?: number;
  format?: (n: number) => string;
  className?: string;
}

export function Counter({
  value,
  durationMs = 600,
  format,
  className = '',
}: CounterProps) {
  const animated = useCountTo(value, durationMs);
  const displayVal = format ? format(animated) : Math.round(animated).toString();

  return (
    <span className={`tabular-nums ${className}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {displayVal}
    </span>
  );
}
