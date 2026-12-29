'use client';

import { useEffect } from 'react';

/** How long to keep correcting after a hash change, in ms. */
const SETTLE_WINDOW_MS = 2500;
/** Gap between correction attempts, in ms. */
const RETRY_INTERVAL_MS = 150;

/**
 * Re-resolves the URL hash once the pinned scenes have claimed their space.
 *
 * Several sections are pinned with ScrollTrigger, which inserts spacer
 * elements and therefore changes the document height *after* the browser has
 * already jumped to the hash — so the first jump lands short of the target.
 *
 * The spacers are added over several frames as each driver's GSAP bundle
 * finishes loading, so a single delayed correction is not reliable. This
 * re-checks until the target's offset stops moving, then stops. It also
 * gives up the moment the user scrolls, so it can never fight them.
 *
 * Nothing is animated — it is an instant jump honouring `scroll-margin-top`,
 * so behaviour is identical under `prefers-reduced-motion`.
 */
export function HashScrollFix() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let interval: number | undefined;
    let deadline = 0;
    let lastTop = Number.NaN;
    let userScrolled = false;

    const stop = () => {
      window.clearInterval(interval);
      interval = undefined;
      window.removeEventListener('wheel', onUserScroll);
      window.removeEventListener('touchmove', onUserScroll);
      window.removeEventListener('keydown', onUserScroll);
    };

    function onUserScroll() {
      userScrolled = true;
      stop();
    }

    const resolveTarget = (): HTMLElement | null => {
      const hash = window.location.hash;
      if (!hash || hash.length < 2) return null;
      try {
        return document.querySelector<HTMLElement>(hash);
      } catch {
        return null; // Not a usable selector.
      }
    };

    const tick = () => {
      if (userScrolled || Date.now() > deadline) {
        stop();
        return;
      }

      const target = resolveTarget();
      if (!target) {
        stop();
        return;
      }

      const top = Math.round(target.getBoundingClientRect().top + window.scrollY);

      // Position has settled and we are already there: done.
      if (top === lastTop && Math.abs(window.scrollY - top) < 120) {
        stop();
        return;
      }

      lastTop = top;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    };

    const start = () => {
      stop();
      userScrolled = false;
      lastTop = Number.NaN;
      deadline = Date.now() + SETTLE_WINDOW_MS;

      window.addEventListener('wheel', onUserScroll, { passive: true });
      window.addEventListener('touchmove', onUserScroll, { passive: true });
      window.addEventListener('keydown', onUserScroll);

      interval = window.setInterval(tick, RETRY_INTERVAL_MS);
      tick();
    };

    if (window.location.hash) start();
    window.addEventListener('hashchange', start);

    return () => {
      stop();
      window.removeEventListener('hashchange', start);
    };
  }, []);

  return null;
}
