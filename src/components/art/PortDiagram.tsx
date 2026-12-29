import React from 'react';
import { ModelId } from '@/content/models';
import { CANONICAL_HOTSPOTS } from '@/content/hotspots';

interface PortDiagramProps {
  model: ModelId;
  activeHotspotId?: string;
  onSelectHotspot?: (id: string) => void;
  className?: string;
}

export function PortDiagram({
  model,
  activeHotspotId,
  onSelectHotspot,
  className = '',
}: PortDiagramProps) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '540px',
        height: '380px',
        margin: '0 auto',
        background: 'radial-gradient(ellipse at 50% 50%, #1A1A22 0%, #0E0E12 100%)',
        borderRadius: 'var(--r-lg)',
        border: '1.5px solid rgba(255, 255, 255, 0.1)',
        padding: '24px',
        boxShadow: 'var(--shadow-2)',
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 500 340"
        style={{ width: '100%', height: '100%' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Profile silhouette of camera port bay */}
        <rect x="80" y="40" width="340" height="260" rx="20" fill="#141418" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <rect x="95" y="55" width="310" height="230" rx="14" fill="#1C1C22" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Port slots */}
        {/* 1. Data Port (USB-C) */}
        <rect x="130" y="130" width="40" height="18" rx="5" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* 2. Video Out (HDMI) */}
        <rect x="130" y="180" width="45" height="22" rx="4" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* 3. Card Bay */}
        <rect x="330" y="140" width="55" height="30" rx="4" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* 4. Mic in */}
        <circle cx="150" cy="95" r="12" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* 5. Headphone */}
        <circle cx="150" cy="235" r="12" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* 6. Battery door */}
        <rect x="290" y="240" width="70" height="26" rx="4" fill="#0B0B0D" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      </svg>

      {/* Interactive hotspot markers */}
      {CANONICAL_HOTSPOTS.map((spot) => {
        const isActive = activeHotspotId === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectHotspot && onSelectHotspot(spot.id)}
            className="hotspot"
            aria-label={`${spot.label}: ${spot.getDescription(model)}`}
            /* A selection among peers, not a disclosure */
            aria-pressed={isActive}
            style={{
              position: 'absolute',
              top: `${spot.yPercent}%`,
              left: `${spot.xPercent}%`,
              transform: 'translate(-50%, -50%)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: isActive ? 'var(--c-ember)' : 'rgba(28, 28, 33, 0.9)',
              border: `2px solid ${isActive ? 'var(--c-ivory)' : 'var(--c-ember)'}`,
              color: isActive ? 'var(--c-void)' : 'var(--c-ivory)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 600,
              boxShadow: isActive ? 'var(--glow-ember)' : '0 2px 8px rgba(0,0,0,0.5)',
              cursor: 'pointer',
              transition: 'transform var(--dur-fast) var(--ease-standard), background-color var(--dur-fast) var(--ease-standard)',
            }}
          >
            {spot.number}
          </button>
        );
      })}
    </div>
  );
}
