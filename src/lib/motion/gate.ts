export const SCENE_MQ = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

export function checkSceneGate(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(SCENE_MQ).matches;
}
