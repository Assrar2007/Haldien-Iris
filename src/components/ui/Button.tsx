import React from 'react';

type ButtonVariant = 'primary' | 'ghost' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, marks the control busy and blocks repeat submits. */
  busy?: boolean;
  children: React.ReactNode;
}

const SIZE_PADDING: Record<ButtonSize, string> = {
  sm: '7px 14px',
  md: '10px 22px',
  lg: '14px 32px',
};

const SIZE_FONT: Record<ButtonSize, string> = {
  sm: '0.8125rem',
  md: '0.9375rem',
  lg: '1.0625rem',
};

/**
 * Visual states (hover / active / disabled) live in components.css under
 * `.btn`; an inline style object cannot express a pseudo-class.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  busy = false,
  children,
  className = '',
  style = {},
  disabled,
  ...props
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: 'var(--r-pill)',
    fontWeight: 'var(--fw-medium)',
    fontFamily: 'var(--font-text)',
    lineHeight: 1.2,
    /* 44px minimum pointer target on the two sizes used in body content */
    minHeight: size === 'sm' ? '36px' : '44px',
    padding: SIZE_PADDING[size],
    fontSize: SIZE_FONT[size],
    backgroundColor: isPrimary
      ? 'var(--c-ember)'
      : isGhost
      ? 'transparent'
      : 'var(--surface)',
    color: isPrimary ? 'var(--c-void)' : 'inherit',
    border: isPrimary ? '1px solid transparent' : '1px solid var(--line)',
    boxShadow: isPrimary ? 'var(--glow-ember)' : 'none',
    ...style,
  };

  return (
    <button
      className={`btn btn--${variant} ${className}`.trim()}
      style={baseStyle}
      disabled={disabled || busy}
      data-busy={busy ? 'true' : undefined}
      aria-busy={busy || undefined}
      {...props}
    >
      {busy && <span className="btn__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

/**
 * A link that looks like a button. Used for in-page jumps so the control
 * works before hydration and supports open-in-new-tab — behaviour a
 * `<button onClick={scrollIntoView}>` cannot offer.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  style = {},
  ...props
}: ButtonLinkProps) {
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';

  return (
    <a
      className={`btn btn--${variant} ${className}`.trim()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        borderRadius: 'var(--r-pill)',
        fontWeight: 'var(--fw-medium)',
        fontFamily: 'var(--font-text)',
        lineHeight: 1.2,
        minHeight: size === 'sm' ? '36px' : '44px',
        padding: SIZE_PADDING[size],
        fontSize: SIZE_FONT[size],
        backgroundColor: isPrimary
          ? 'var(--c-ember)'
          : isGhost
          ? 'transparent'
          : 'var(--surface)',
        color: isPrimary ? 'var(--c-void)' : 'inherit',
        border: isPrimary ? '1px solid transparent' : '1px solid var(--line)',
        boxShadow: isPrimary ? 'var(--glow-ember)' : 'none',
        ...style,
      }}
      {...props}
    >
      {children}
    </a>
  );
}
