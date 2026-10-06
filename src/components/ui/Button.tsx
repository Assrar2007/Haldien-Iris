import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  style = {},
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
    cursor: 'pointer',
    transition: 'all var(--dur-fast) var(--ease-standard)',
    padding:
      size === 'sm'
        ? '6px 14px'
        : size === 'lg'
        ? '14px 32px'
        : '10px 22px',
    fontSize: size === 'sm' ? '0.8125rem' : size === 'lg' ? '1.0625rem' : '0.9375rem',
    backgroundColor: isPrimary
      ? 'var(--c-ember)'
      : isGhost
      ? 'transparent'
      : 'var(--surface)',
    color: isPrimary ? 'var(--c-void)' : 'inherit',
    border: isGhost
      ? '1px solid var(--line)'
      : isPrimary
      ? '1px solid transparent'
      : '1px solid var(--line)',
    boxShadow: isPrimary ? 'var(--glow-ember)' : 'none',
    ...style,
  };

  return (
    <button className={className} style={baseStyle} {...props}>
      {children}
    </button>
  );
}
