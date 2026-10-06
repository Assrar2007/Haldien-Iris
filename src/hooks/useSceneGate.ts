'use client';

import { useState, useEffect } from 'react';

export const SCENE_MQ = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

export function useSceneGate(): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(SCENE_MQ);
    setMatches(mql.matches);

    const handler = (e: MediaQueryListEvent) => {
      setMatches(e.matches);
    };

    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return matches;
}
