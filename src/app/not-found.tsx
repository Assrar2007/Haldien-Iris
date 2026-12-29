import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Eyebrow } from '@/components/ui/Primitives';
import { NAV_ITEMS } from '@/content/nav';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '76vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'calc(var(--nav-h) + var(--sp-8)) var(--gutter) var(--sp-8)',
        textAlign: 'center',
        backgroundColor: 'var(--c-void)',
        color: 'var(--c-ivory)',
      }}
    >
      <Eyebrow>404 · Not found</Eyebrow>
      <h1
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--fs-display-l)',
          color: 'var(--accent-text)',
          margin: 'var(--sp-4) 0',
        }}
      >
        Scene unresolved
      </h1>
      <p
        style={{
          fontSize: 'var(--fs-body-l)',
          color: 'var(--text-2)',
          maxWidth: '48ch',
          marginBottom: 'var(--sp-7)',
        }}
      >
        That page is not part of the Halden Iris showcase. Here is where everything
        lives.
      </p>

      <nav
        aria-label="Site sections"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--sp-3) var(--sp-5)',
          justifyContent: 'center',
          marginBottom: 'var(--sp-7)',
        }}
      >
        {NAV_ITEMS.map((item) =>
          item.sectionId === null ? (
            <Link key={item.href} href={item.href} className="footer-link">
              {item.label}
            </Link>
          ) : (
            <Link key={item.href} href={item.href} className="footer-link">
              {item.label}
            </Link>
          )
        )}
      </nav>

      <Link
        href="/"
        className="btn btn--primary"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '44px',
          padding: '14px 32px',
          borderRadius: 'var(--r-pill)',
          backgroundColor: 'var(--c-ember)',
          color: 'var(--c-void)',
          fontWeight: 'var(--fw-medium)',
          fontSize: '1.0625rem',
          boxShadow: 'var(--glow-ember)',
        }}
      >
        Return to overview
      </Link>
    </div>
  );
}
