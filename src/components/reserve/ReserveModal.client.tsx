'use client';

import React, { useState } from 'react';
import { useReserve } from '@/providers/ReserveProvider';
import { useProductState } from '@/providers/ProductStateProvider';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { CANONICAL_MODELS } from '@/content/models';
import { KIT_OPTIONS, CARD_OPTIONS } from '@/content/options';
import { calculateBuildPrice, formatCurrencyINR } from '@/lib/product/pricing';
import { RESERVE_CONTENT } from '@/content/reserve';
import { SITE_METADATA } from '@/content/site';
import { Button } from '@/components/ui/Button';

export function ReserveModal() {
  const { isOpen, closeReserve } = useReserve();
  const { state } = useProductState();
  const trapRef = useFocusTrap(isOpen, closeReserve);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  const currentModel = CANONICAL_MODELS[state.model];
  const totalPrice = calculateBuildPrice(state);
  const kitName = KIT_OPTIONS.find((k) => k.id === state.kit)?.name;
  const cardName = CARD_OPTIONS.find((c) => c.id === state.card)?.name;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    const endpoint = process.env.NEXT_PUBLIC_RESERVE_ENDPOINT;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            build: {
              model: state.model,
              finish: state.finish,
              kit: state.kit,
              card: state.card,
              price: totalPrice,
            },
            conceptDemo: true,
          }),
        });

        if (res.ok) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
    } else {
      // Direct mailto fallback
      const subject = encodeURIComponent(`Halden Iris Concept Reservation — ${currentModel.name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nBuild Summary:\nModel: ${currentModel.name}\nFinish: ${state.finish}\nKit: ${kitName}\nStorage: ${cardName}\nTotal: ${formatCurrencyINR(totalPrice)}\n\n(Concept Reservation Demonstration)`
      );
      window.location.href = `mailto:${SITE_METADATA.supportEmail}?subject=${subject}&body=${body}`;
      setStatus('success');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={closeReserve}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(11, 11, 13, 0.85)',
          backdropFilter: 'blur(8px)',
        }}
      />

      {/* Modal Dialog Sheet */}
      <div
        ref={trapRef}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '540px',
          backgroundColor: 'var(--c-carbon)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 'var(--r-lg)',
          padding: '40px',
          boxShadow: 'var(--shadow-2)',
          color: 'var(--c-ivory)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <button
          type="button"
          onClick={closeReserve}
          aria-label="Close reservation dialog"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            padding: '8px',
            color: 'var(--c-ivory-2)',
            fontSize: '1.25rem',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>

        <h2 id="reserve-title" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
          {RESERVE_CONTENT.title}
        </h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--c-ivory-2)', marginBottom: '24px' }}>
          {RESERVE_CONTENT.subtitle}
        </p>

        {/* Selected Build Snapshot */}
        <div
          style={{
            backgroundColor: 'var(--c-graphite)',
            borderRadius: 'var(--r-sm)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '16px 20px',
            marginBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--c-ivory-2)' }}>Configured Build:</span>
            <strong style={{ fontSize: '0.875rem', color: 'var(--c-ivory)' }}>
              {currentModel.name} · {state.finish}
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--c-ivory-2)' }}>Optics & Storage:</span>
            <span style={{ fontSize: '0.8125rem', color: 'var(--c-ivory-2)' }}>
              {kitName} · {cardName}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '10px', marginTop: '10px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Total:</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 700, color: 'var(--c-ember-hi)' }}>
              {formatCurrencyINR(totalPrice)}
            </span>
          </div>
        </div>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--c-ember-hi)', marginBottom: '12px' }}>
              {RESERVE_CONTENT.successTitle}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--c-ivory-2)', marginBottom: '24px' }}>
              {RESERVE_CONTENT.successMessage}
            </p>
            <Button size="md" variant="primary" onClick={closeReserve}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label
                htmlFor="reserve-name"
                style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '6px', fontWeight: 500 }}
              >
                {RESERVE_CONTENT.nameLabel} *
              </label>
              <input
                id="reserve-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={RESERVE_CONTENT.namePlaceholder}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--r-xs)',
                  backgroundColor: 'var(--c-void)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: 'var(--c-ivory)',
                  fontFamily: 'var(--font-text)',
                  fontSize: '0.875rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label
                htmlFor="reserve-email"
                style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '6px', fontWeight: 500 }}
              >
                {RESERVE_CONTENT.emailLabel} *
              </label>
              <input
                id="reserve-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={RESERVE_CONTENT.emailPlaceholder}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--r-xs)',
                  backgroundColor: 'var(--c-void)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: 'var(--c-ivory)',
                  fontFamily: 'var(--font-text)',
                  fontSize: '0.875rem',
                  outline: 'none',
                }}
              />
            </div>

            {status === 'error' && (
              <div style={{ marginBottom: '20px', padding: '12px', backgroundColor: 'rgba(217, 63, 20, 0.2)', borderRadius: 'var(--r-xs)', fontSize: '0.8125rem', color: 'var(--c-ember-hi)' }}>
                {RESERVE_CONTENT.errorEndpointText}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              variant="primary"
              disabled={status === 'submitting'}
              style={{ width: '100%', marginBottom: '16px' }}
            >
              {status === 'submitting' ? RESERVE_CONTENT.submittingText : RESERVE_CONTENT.submitButtonText}
            </Button>

            <p style={{ fontSize: '0.75rem', color: 'var(--c-ivory-3)', lineHeight: 1.4, textAlign: 'center' }}>
              {RESERVE_CONTENT.conceptDisclaimer}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
