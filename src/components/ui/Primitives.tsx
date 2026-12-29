import React from 'react';

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={className}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-eyebrow)',
        letterSpacing: 'var(--ls-eyebrow)',
        fontWeight: 600,
        textTransform: 'uppercase',
        color: 'var(--accent-text)',
        marginBottom: 'var(--sp-2)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }} />
      {children}
    </div>
  );
}

export function FootnoteRef({ id }: { id: number }) {
  return (
    <sup style={{ fontSize: '0.6875em', lineHeight: 0, paddingLeft: '2px' }}>
      <a
        href={`#fn-${id}`}
        aria-label={`Footnote ${id}`}
        style={{
          color: 'var(--accent-text)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        [{id}]
      </a>
    </sup>
  );
}

export function BenchBar({
  value,
  max = 5.0,
  label,
  sublabel,
}: {
  value: number;
  max?: number;
  label: string;
  sublabel?: string;
}) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontFamily: 'var(--font-text)', fontSize: '0.875rem', fontWeight: 500 }}>
          {label}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--accent-text)', fontWeight: 600 }}>
          {value.toFixed(1)}×
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: '8px',
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderRadius: 'var(--r-pill)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: 'var(--c-ember)',
            borderRadius: 'var(--r-pill)',
            transition: 'width var(--dur-slow) var(--ease-out-expo)',
          }}
        />
      </div>
      {sublabel && (
        <span style={{ display: 'block', marginTop: '4px', fontSize: '0.75rem', color: 'var(--text-3)' }}>
          {sublabel}
        </span>
      )}
    </div>
  );
}

export function ConflictNotice({
  messages,
  onDismiss,
}: {
  messages: string[];
  onDismiss?: () => void;
}) {
  return (
    /* Always rendered so the live region exists before the text arrives —
       a region inserted at the same moment as its text is often not read. */
    <div role="status" aria-live="polite" style={{ marginTop: '12px' }}>
      {messages.length > 0 && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(255, 90, 44, 0.12)',
            border: '1px solid var(--c-ember)',
            borderRadius: 'var(--r-sm)',
            color: 'var(--accent-text)',
            fontSize: '0.8125rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
          }}
        >
          <span style={{ fontWeight: 700, flex: '0 0 auto' }} aria-hidden="true">
            !
          </span>
          <div style={{ flex: 1 }}>
            <strong style={{ display: 'block', marginBottom: messages.length > 1 ? '4px' : 0 }}>
              Configuration adjusted
            </strong>
            {messages.map((m) => (
              <p key={m} style={{ margin: 0, color: 'inherit', maxWidth: 'none' }}>
                {m}
              </p>
            ))}
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss configuration notice"
              style={{ color: 'inherit', flex: '0 0 auto', padding: '0 4px', fontWeight: 700 }}
            >
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
