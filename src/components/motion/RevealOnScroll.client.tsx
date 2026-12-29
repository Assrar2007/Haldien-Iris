'use client';

import { useEffect } from 'react';

/**
 * Fades elements marked `data-reveal` in as they enter the viewport.
 *
 * Progressive enhancement only: the hiding rule is scoped to the
 * `reveal-ready` class, which is added here. Without JavaScript, without
 * IntersectionObserver, or with reduced motion requested, nothing is ever
 * hidden and the page reads exactly as it does now.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (targets.length === 0) return;

    root.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.dataset.revealed = 'true';
          // One-way: revealed content never hides again on scroll back.
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );

    targets.forEach((el) => {
      // Anything already on screen at load appears immediately, no flash.
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.dataset.revealed = 'true';
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);

  return null;
}
