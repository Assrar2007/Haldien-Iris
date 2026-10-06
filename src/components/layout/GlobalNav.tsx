'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useReserve } from '@/providers/ReserveProvider';
import { Button } from '@/components/ui/Button';

export function GlobalNav() {
  const { openReserve } = useReserve();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--nav-h)',
        zIndex: 'var(--z-nav)',
        backgroundColor: 'rgba(11, 11, 13, 0.82)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand logo */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'var(--c-ivory)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--c-ember)' }} />
          HALDEN IRIS
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
          className="desktop-nav"
        >
          <a href="/#overview" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Overview
          </a>
          <a href="/#highlights" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Highlights
          </a>
          <a href="/#explore" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Explore
          </a>
          <a href="/#models" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Models
          </a>
          <a href="/#build" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Build
          </a>
          <a href="/#compare" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Compare
          </a>
          <Link href="/specs" style={{ fontSize: '0.875rem', color: 'var(--text-2)', transition: 'color var(--dur-fast)' }}>
            Tech Specs
          </Link>
        </nav>

        {/* Action button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Button size="sm" variant="primary" onClick={openReserve}>
            Reserve
          </Button>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            style={{
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <span style={{ width: '20px', height: '2px', backgroundColor: 'var(--c-ivory)' }} />
            <span style={{ width: '20px', height: '2px', backgroundColor: 'var(--c-ivory)' }} />
            <span style={{ width: '20px', height: '2px', backgroundColor: 'var(--c-ivory)' }} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--nav-h)',
            left: 0,
            right: 0,
            backgroundColor: 'var(--c-graphite)',
            borderBottom: '1px solid var(--line)',
            padding: '24px var(--gutter)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: 'var(--shadow-2)',
          }}
        >
          <a href="/#overview" onClick={() => setMobileMenuOpen(false)}>Overview</a>
          <a href="/#highlights" onClick={() => setMobileMenuOpen(false)}>Highlights</a>
          <a href="/#explore" onClick={() => setMobileMenuOpen(false)}>Explore</a>
          <a href="/#models" onClick={() => setMobileMenuOpen(false)}>Models</a>
          <a href="/#build" onClick={() => setMobileMenuOpen(false)}>Build</a>
          <a href="/#compare" onClick={() => setMobileMenuOpen(false)}>Compare</a>
          <Link href="/specs" onClick={() => setMobileMenuOpen(false)}>Tech Specs</Link>
        </div>
      )}
    </header>
  );
}
