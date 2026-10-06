'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useProductState } from '@/providers/ProductStateProvider';
import { useReserve } from '@/providers/ReserveProvider';
import { CANONICAL_MODELS } from '@/content/models';
import { Button } from '@/components/ui/Button';

export function ProductBar() {
  const { state } = useProductState();
  const { openReserve } = useReserve();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onScroll = () => {
      // Show product bar once scrolled past 400px (hero exit)
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const currentModel = CANONICAL_MODELS[state.model];

  return (
    <div
      style={{
        position: 'fixed',
        top: 'var(--nav-h)',
        left: 0,
        right: 0,
        height: 'var(--bar-h)',
        zIndex: 'var(--z-bar)',
        backgroundColor: 'rgba(20, 20, 23, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        transition: 'transform var(--dur-fast) var(--ease-out-expo)',
      }}
      className="product-bar"
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600 }}>
            {currentModel.name}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--c-ember-hi)', fontFamily: 'var(--font-mono)' }}>
            ₹{currentModel.price.toLocaleString('en-IN')}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a href="#build" style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>
            Configure
          </a>
          <a href="#compare" style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>
            Compare
          </a>
          <Link href="/specs" style={{ fontSize: '0.8125rem', color: 'var(--text-2)' }}>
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
