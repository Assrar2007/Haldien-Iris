'use client';

import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Eases a displayed number towards `targetValue`.
 *
 * The animation starts from whatever is on screen, but that value is read
 * from a ref rather than from state: including it in the dependency list
 * would restart the tween on every frame it produces.
 */
export function useCountTo(targetValue: number, durationMs = 600): number {
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(targetValue);
  const currentRef = useRef(targetValue);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      currentRef.current = targetValue;
      setCurrent(targetValue);
      return;
    }

    const startValue = currentRef.current;
    if (startValue === targetValue) return;

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Expo-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value = startValue + (targetValue - startValue) * eased;
      currentRef.current = value;
      setCurrent(value);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        currentRef.current = targetValue;
        setCurrent(targetValue);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, durationMs, reducedMotion]);

  return current;
}
