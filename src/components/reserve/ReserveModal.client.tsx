'use client';

import React, { useEffect, useId, useState } from 'react';
import { useReserve } from '@/providers/ReserveProvider';
import { useProductState } from '@/providers/ProductStateProvider';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { CANONICAL_MODELS } from '@/content/models';
import { FINISH_OPTIONS, KIT_OPTIONS, CARD_OPTIONS } from '@/content/options';
import { calculateBuildPrice, formatCurrencyINR } from '@/lib/product/pricing';
import { RESERVE_CONTENT } from '@/content/reserve';
import { SITE_METADATA } from '@/content/site';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
}

/** Deliberately permissive: enough to catch typos, not to police addresses. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(name: string, email: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) {
    errors.name = 'Enter the name the reservation should be held under.';
  }
  if (!email.trim()) {
    errors.email = 'Enter an email address so the concept summary can be sent.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'That address looks incomplete — check for a typo.';
  }
  return errors;
}

export function ReserveModal() {
  const { isOpen, closeReserve } = useReserve();
  const { state } = useProductState();
  const trapRef = useFocusTrap(isOpen, closeReserve);
  const titleId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  // Lock the page behind the dialog so the background cannot scroll away.
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    document.body.dataset.scrollLocked = 'true';
    return () => {
      delete document.body.dataset.scrollLocked;
    };
  }, [isOpen]);

  // A fresh open starts a fresh form.
  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentModel = CANONICAL_MODELS[state.model];
  const totalPrice = calculateBuildPrice(state);
  const finishName = FINISH_OPTIONS.find((f) => f.id === state.finish)?.name ?? state.finish;
  const kitName = KIT_OPTIONS.find((k) => k.id === state.kit)?.name ?? state.kit;
  const cardName = CARD_OPTIONS.find((c) => c.id === state.card)?.name ?? state.card;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const found = validate(name, email);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move the user to the first problem rather than just colouring it.
      const firstKey = found.name ? 'reserve-name' : 'reserve-email';
      document.getElementById(firstKey)?.focus();
      return;
    }

    setStatus('submitting');
    const endpoint = process.env.NEXT_PUBLIC_RESERVE_ENDPOINT;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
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
        setStatus(res.ok ? 'success' : 'error');
      } catch {
        setStatus('error');
      }
      return;
    }

    // No endpoint configured: hand the summary to the user's mail client.
    const subject = encodeURIComponent(
      `Halden Iris Concept Reservation — ${currentModel.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        '',
        'Build summary:',
        `Model: ${currentModel.name}`,
        `Finish: ${finishName}`,
        `Kit: ${kitName}`,
        `Storage: ${cardName}`,
        `Total: ${formatCurrencyINR(totalPrice)}`,
        '',
        '(Concept reservation demonstration — no order is placed.)',
      ].join('\n')
    );
    window.location.href = `mailto:${SITE_METADATA.supportEmail}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  const showError = (key: keyof FieldErrors) => submitted && errors[key];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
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
      <div className="dialog-backdrop" onClick={closeReserve} aria-hidden="true" />

      <div
        ref={trapRef}
        className="dialog-sheet"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '540px',
          backgroundColor: 'var(--c-carbon)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 'var(--r-lg)',
          padding: 'clamp(24px, 5vw, 40px)',
          boxShadow: 'var(--shadow-2)',
          color: 'var(--c-ivory)',
          maxHeight: '90dvh',
          overflowY: 'auto',
        }}
      >
        <button
          type="button"
          className="dialog-close"
          onClick={closeReserve}
          aria-label="Close reservation dialog"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            color: 'var(--c-ivory-2)',
            fontSize: '1.125rem',
          }}
        >
          <span aria-hidden="true">✕</span>
        </button>

        <h2 id={titleId} style={{ fontSize: '1.5rem', marginBottom: '8px', paddingRight: '40px' }}>
          {RESERVE_CONTENT.title}
        </h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--c-ivory-2)', marginBottom: 'var(--sp-5)' }}>
          {RESERVE_CONTENT.subtitle}
        </p>

        <div
          style={{
            backgroundColor: 'var(--c-graphite)',
            borderRadius: 'var(--r-sm)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: 'var(--sp-4) var(--sp-5)',
            marginBottom: 'var(--sp-5)',
          }}
        >
          <dl style={{ margin: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '6px' }}>
              <dt style={{ fontSize: '0.8125rem', color: 'var(--c-ivory-2)' }}>Configured build</dt>
              <dd style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, textAlign: 'right' }}>
                {currentModel.name} · {finishName}
              </dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <dt style={{ fontSize: '0.8125rem', color: 'var(--c-ivory-2)' }}>Optics &amp; storage</dt>
              <dd style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--c-ivory-2)', textAlign: 'right' }}>
                {kitName} · {cardName}
              </dd>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '10px',
                marginTop: '10px',
              }}
            >
              <dt style={{ fontSize: '0.875rem', fontWeight: 600 }}>Total</dt>
              <dd
                className="tabular-nums"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--accent-text)',
                }}
              >
                {formatCurrencyINR(totalPrice)}
              </dd>
            </div>
          </dl>
        </div>

        {status === 'success' ? (
          <div role="status" style={{ textAlign: 'center', padding: 'var(--sp-5) 0' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-text)', marginBottom: '12px' }}>
              {RESERVE_CONTENT.successTitle}
            </h3>
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--c-ivory-2)',
                marginBottom: 'var(--sp-5)',
                marginInline: 'auto',
              }}
            >
              {RESERVE_CONTENT.successMessage}
            </p>
            <Button size="md" variant="primary" onClick={closeReserve}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="reserve-name">
                {RESERVE_CONTENT.nameLabel} <span aria-hidden="true">*</span>
                <span className="visually-hidden">(required)</span>
              </label>
              <input
                className="field__input"
                id="reserve-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setErrors(validate(e.target.value, email));
                }}
                placeholder={RESERVE_CONTENT.namePlaceholder}
                aria-invalid={showError('name') ? true : undefined}
                aria-describedby={showError('name') ? 'reserve-name-error' : undefined}
              />
              {showError('name') && (
                <span className="field__error" id="reserve-name-error">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="field" style={{ marginBottom: 'var(--sp-5)' }}>
              <label className="field__label" htmlFor="reserve-email">
                {RESERVE_CONTENT.emailLabel} <span aria-hidden="true">*</span>
                <span className="visually-hidden">(required)</span>
              </label>
              <input
                className="field__input"
                id="reserve-email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setErrors(validate(name, e.target.value));
                }}
                placeholder={RESERVE_CONTENT.emailPlaceholder}
                aria-invalid={showError('email') ? true : undefined}
                aria-describedby={showError('email') ? 'reserve-email-error' : undefined}
              />
              {showError('email') && (
                <span className="field__error" id="reserve-email-error">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Assertive: a failed submit must interrupt, not queue */}
            <div role="alert" aria-live="assertive">
              {status === 'error' && (
                <p
                  style={{
                    marginBottom: 'var(--sp-5)',
                    padding: '12px 16px',
                    backgroundColor: 'rgba(217, 63, 20, 0.2)',
                    border: '1px solid var(--c-ember-lo)',
                    borderRadius: 'var(--r-xs)',
                    fontSize: '0.8125rem',
                    color: 'var(--accent-text)',
                  }}
                >
                  {RESERVE_CONTENT.errorEndpointText}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              variant="primary"
              busy={status === 'submitting'}
              style={{ width: '100%', marginBottom: 'var(--sp-4)' }}
            >
              {status === 'submitting'
                ? RESERVE_CONTENT.submittingText
                : RESERVE_CONTENT.submitButtonText}
            </Button>

            <p
              style={{
                fontSize: '0.75rem',
                color: 'var(--c-ivory-3)',
                lineHeight: 1.45,
                textAlign: 'center',
                marginInline: 'auto',
              }}
            >
              {RESERVE_CONTENT.conceptDisclaimer}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
