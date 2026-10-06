'use client';

import { useState, useEffect } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useCountTo(targetValue: number, durationMs = 600): number {
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(targetValue);

  useEffect(() => {
    if (reducedMotion) {
      setCurrent(targetValue);
      return;
    }

    const startValue = current;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Expo out easing: progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = startValue + (targetValue - startValue) * ease;
      setCurrent(val);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setCurrent(targetValue);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, durationMs, reducedMotion]);

  return current;
}
