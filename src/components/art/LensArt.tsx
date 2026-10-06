import React from 'react';
import { LensItem } from '@/content/lenses';

interface LensArtProps {
  lens: LensItem;
  className?: string;
}

export function LensArt({ lens, className = '' }: LensArtProps) {
  const isTele = lens.id.includes('tele');
  const isZoom = lens.id.includes('zoom');
  const barrelLength = isTele ? 320 : isZoom ? 260 : 200;

  return (
    <svg
      viewBox="0 0 380 260"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${lens.name} optical blueprint`}
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="lens-barrel-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2A32" />
          <stop offset="40%" stopColor="#1E1E24" />
          <stop offset="100%" stopColor="#101014" />
        </linearGradient>
        <radialGradient id="front-element-coat" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5A2C" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#0B1A28" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#05080E" />
        </radialGradient>
      </defs>

      {/* Main lens barrel silhouette */}
      <rect
        x={190 - barrelLength / 2}
        y="50"
        width={barrelLength}
        height="160"
        rx="16"
        fill="url(#lens-barrel-metal)"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.5"
      />

      {/* Rubber focus ring with ribbed grooves */}
      <rect
        x={190 - barrelLength / 4}
        y="52"
        width={barrelLength / 3}
        height="156"
        fill="#121215"
      />
      <line x1={190} y1="52" x2={190} y2="208" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Front glass optical coating reflection */}
      <rect
        x={190 - barrelLength / 2}
        y="60"
        width="16"
        height="140"
        rx="8"
        fill="url(#front-element-coat)"
        stroke="var(--c-ember)"
        strokeWidth="1"
      />

      {/* Rear bayonet metal flange */}
      <rect
        x={190 + barrelLength / 2 - 12}
        y="75"
        width="18"
        height="110"
        rx="4"
        fill="#A9A6A0"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1"
      />

      {/* Engraved focal distance markings */}
      <text
        x="190"
        y="135"
        fill="#F4F1EC"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fontWeight="600"
        textAnchor="middle"
        letterSpacing="1"
      >
        {lens.focalLength}
      </text>
      <text
        x="190"
        y="155"
        fill="var(--c-ember)"
        fontFamily="var(--font-mono)"
        fontSize="10"
        textAnchor="middle"
      >
        {lens.aperture}
      </text>
    </svg>
  );
}
