import React from 'react';
import Link from 'next/link';
import { CANONICAL_FOOTNOTES } from '@/content/footnotes';
import { SITE_METADATA } from '@/content/site';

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
        {/* Footnotes Ordered List */}
        <div style={{ marginBottom: '48px', paddingBottom: '32px', borderBottom: '1px solid var(--line)' }}>
          <h3
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
              marginBottom: '16px',
            }}
          >
            Footnotes & Methodology
          </h3>
          <ol
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '12px 24px',
              paddingLeft: '20px',
              fontSize: '0.75rem',
              color: 'var(--text-2)',
              lineHeight: 1.5,
            }}
          >
            {CANONICAL_FOOTNOTES.map((fn) => (
              <li key={fn.id} id={`fn-${fn.id}`}>
                {fn.text}
              </li>
            ))}
          </ol>
        </div>

        {/* Prominent Concept Notice */}
        <div
          style={{
            padding: '16px 20px',
            backgroundColor: 'rgba(18, 18, 20, 0.04)',
            borderRadius: 'var(--r-sm)',
            border: '1px solid var(--line)',
            marginBottom: '40px',
            fontSize: '0.8125rem',
            color: 'var(--text-2)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span style={{ color: 'var(--c-ember)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
            NOTICE:
          </span>
          <span>{SITE_METADATA.conceptNotice}</span>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            fontSize: '0.8125rem',
            color: 'var(--text-3)',
          }}
        >
          <div>
            © {new Date().getFullYear()} {SITE_METADATA.brand}. All concepts and specifications are illustrative.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link href="/specs">Tech Specs</Link>
            <a href="/#overview">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
