import React from 'react';

interface AutofocusSceneProps {
  reticleX: number; // percentage 0 - 100
  reticleY: number; // percentage 0 - 100
  isLocked: boolean;
  className?: string;
}

export function AutofocusScene({
  reticleX = 50,
  reticleY = 45,
  isLocked = true,
  className = '',
}: AutofocusSceneProps) {
  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: '320px',
        position: 'relative',
        borderRadius: 'var(--r-md)',
        background: 'radial-gradient(circle at 50% 50%, #1A1A22 0%, #0E0E12 100%)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        overflow: 'hidden',
      }}
    >
      {/* Viewfinder crosshairs and composition guide marks */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="33.3%" y1="0" x2="33.3%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="66.6%" y1="0" x2="66.6%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="0" y1="33.3%" x2="100%" y2="33.3%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="0" y1="66.6%" x2="100%" y2="66.6%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Framing corner brackets */}
        <path d="M 24 40 L 24 24 L 40 24" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
        <path d="M calc(100% - 24px) 40 L calc(100% - 24px) 24 L calc(100% - 40px) 24" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
        <path d="M 24 calc(100% - 40px) L 24 calc(100% - 24px) L 40 calc(100% - 24px)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
        <path d="M calc(100% - 24px) calc(100% - 40px) L calc(100% - 24px) calc(100% - 24px) L calc(100% - 40px) calc(100% - 24px)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
      </svg>

      {/* Simulated subject silhouette */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '42%',
          width: '120px',
          height: '140px',
          borderRadius: '50% 50% 40% 40%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          pointerEvents: 'none',
        }}
      />

      {/* Dynamic AF reticle target */}
      <div
        style={{
          position: 'absolute',
          top: `${reticleY}%`,
          left: `${reticleX}%`,
          transform: 'translate(-50%, -50%)',
          width: '64px',
          height: '64px',
          border: `2px solid ${isLocked ? 'var(--c-ember)' : 'var(--c-amber)'}`,
          borderRadius: '6px',
          boxShadow: isLocked ? '0 0 16px rgba(255, 90, 44, 0.5)' : 'none',
          transition: 'top var(--dur-fast) var(--ease-standard), left var(--dur-fast) var(--ease-standard)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {/* Center dot and eye tracking indicator */}
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: isLocked ? 'var(--c-ember)' : 'var(--c-amber)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: '-18px',
            left: '0',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.625rem',
            color: 'var(--c-ember-hi)',
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
          }}
        >
          {isLocked ? 'EYE · LOCKED' : 'ACQUIRING'}
        </span>
      </div>
    </div>
  );
}
