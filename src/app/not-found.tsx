import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Primitives';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
        textAlign: 'center',
        backgroundColor: 'var(--c-void)',
        color: 'var(--c-ivory)',
      }}
    >
      <Eyebrow>404 · NOT FOUND</Eyebrow>
      <h1
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--fs-display-l)',
          color: 'var(--c-ember)',
          margin: '16px 0',
        }}
      >
        Scene Unresolved
      </h1>
      <p
        style={{
          fontSize: 'var(--fs-body-l)',
          color: 'var(--text-2)',
          maxWidth: '480px',
          marginBottom: '32px',
        }}
      >
        The requested pathway or configuration does not exist in the Halden Iris concept showcase.
      </p>

      <Link href="/">
        <Button size="lg" variant="primary">
          Return to Overview
        </Button>
      </Link>
    </div>
  );
}
