'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useProductState } from '@/providers/ProductStateProvider';
import { useReserve } from '@/providers/ReserveProvider';
import { CANONICAL_MODELS } from '@/content/models';
import { formatCurrencyINR } from '@/lib/product/pricing';
import { Button } from '@/components/ui/Button';

const SHOW_AFTER_PX = 420;
/** Hysteresis so a bar sitting on the threshold cannot flicker. */
const HIDE_BELOW_PX = 340;

export function ProductBar() {
  const { state } = useProductState();
  const { openReserve } = useReserve();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let frame = 0;

    const evaluate = () => {
      frame = 0;
      const y = window.scrollY;
      setVisible((wasVisible) =>
        wasVisible ? y > HIDE_BELOW_PX : y > SHOW_AFTER_PX
      );
    };

    const onScroll = () => {
      // One state update per frame instead of one per scroll event.
      if (frame === 0) frame = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const currentModel = CANONICAL_MODELS[state.model];
  const onHome = pathname === '/';

  return (
    <div
      className="product-bar"
      data-visible={visible ? 'true' : 'false'}
      /* Hidden from assistive tech and tab order while off-screen, so the
         bar never becomes an invisible focus trap above the fold. */
      aria-hidden={!visible}
      inert={!visible}
      style={{
        position: 'fixed',
        top: 'var(--nav-h)',
        left: 0,
        right: 0,
        height: 'var(--bar-h)',
        zIndex: 'var(--z-bar)',
        backgroundColor: 'rgba(20, 20, 23, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        color: 'var(--c-ivory)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--sp-4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', minWidth: 0 }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.875rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            {currentModel.name}
          </span>
          <span
            className="tabular-nums"
            style={{
              fontSize: '0.75rem',
              color: 'var(--accent-text)',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
            }}
          >
            {formatCurrencyINR(currentModel.price)}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)' }}>
          {onHome && (
            <>
              <a href="#build" className="product-bar__link product-bar__hide-sm">
                Configure
              </a>
              <a href="#compare" className="product-bar__link product-bar__hide-sm">
                Compare
              </a>
            </>
          )}
          <Link href="/specs" className="product-bar__link product-bar__hide-sm">
            Tech Specs
          </Link>
          <Button size="sm" variant="primary" onClick={openReserve}>
            Reserve
          </Button>
        </div>
      </div>
    </div>
  );
}
