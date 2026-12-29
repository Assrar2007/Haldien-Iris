import React from 'react';
import Link from 'next/link';
import { CANONICAL_FOOTNOTES } from '@/content/footnotes';
import { SITE_METADATA } from '@/content/site';
import { NAV_ITEMS } from '@/content/nav';

export function Footer() {
  return (
    <footer
      data-theme="light-2"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        padding: 'var(--sp-9) 0 var(--sp-7)',
        borderTop: '1px solid var(--line)',
      }}
    >
      <div className="container">
        {/* Concept notice first: it frames everything below it */}
        <aside
          style={{
            padding: 'var(--sp-4) var(--sp-5)',
            /* A neutral wash: an ember tint here drops the label's
               contrast against its own accent colour below 4.5:1. */
            backgroundColor: 'rgba(18, 18, 20, 0.035)',
            borderRadius: 'var(--r-sm)',
            border: '1px solid rgba(255, 90, 44, 0.3)',
            marginBottom: 'var(--sp-7)',
            fontSize: '0.8125rem',
            color: 'var(--text-2)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: '10px',
          }}
        >
          <strong
            style={{
              color: 'var(--accent-text)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontSize: '0.75rem',
            }}
          >
            Notice
          </strong>
          <span style={{ flex: '1 1 320px' }}>{SITE_METADATA.conceptNotice}</span>
        </aside>

        <nav
          aria-label="Footer"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--sp-4) var(--sp-6)',
            paddingBottom: 'var(--sp-6)',
            marginBottom: 'var(--sp-6)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          {NAV_ITEMS.map((item) =>
            item.sectionId === null ? (
              <Link key={item.href} href={item.href} className="footer-link">
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} className="footer-link">
                {item.label}
              </a>
            )
          )}
        </nav>

        <section
          aria-labelledby="footnotes-heading"
          style={{ marginBottom: 'var(--sp-7)' }}
        >
          <h2
            id="footnotes-heading"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
              marginBottom: 'var(--sp-4)',
            }}
          >
            Footnotes &amp; methodology
          </h2>
          <ol
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '12px var(--sp-5)',
              paddingLeft: '20px',
              fontSize: '0.75rem',
              color: 'var(--text-2)',
              lineHeight: 1.55,
            }}
          >
            {CANONICAL_FOOTNOTES.map((fn) => (
              <li key={fn.id} id={`fn-${fn.id}`}>
                {fn.text}
              </li>
            ))}
          </ol>
        </section>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--sp-4)',
            fontSize: '0.8125rem',
            color: 'var(--text-3)',
          }}
        >
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} {SITE_METADATA.brand}. All concepts and
            specifications are illustrative.
          </p>
          <a href="#main" className="footer-link">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
