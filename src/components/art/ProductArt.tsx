import React from 'react';
import { ModelId } from '@/content/models';
import { FinishId } from '@/content/options';

interface ProductArtProps {
  model?: ModelId;
  finish?: FinishId;
  view?: 'front' | 'sensor' | 'grip' | 'top' | 'back';
  className?: string;
}

export function ProductArt({
  model = 'pro',
  finish = 'bone',
  view = 'front',
  className = '',
}: ProductArtProps) {
  // Determine finish color scheme
  const bodyFill =
    finish === 'bone'
      ? 'var(--c-finish-bone)'
      : finish === 'forge'
      ? 'var(--c-finish-forge)'
      : 'var(--c-finish-graphite)';

  const accentColor = 'var(--c-ember)';
  const gripFill = finish === 'bone' ? '#2A2926' : '#101012';
  const strokeColor = finish === 'bone' ? 'rgba(18,18,20,0.18)' : 'rgba(255,255,255,0.15)';

  const modelBadge = model === 's' ? 'IRIS S' : model === 'pro' ? 'IRIS PRO' : 'IRIS CINE';

  return (
    <svg
      viewBox="0 0 680 460"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Halden ${modelBadge} in ${finish} finish - ${view} view`}
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="body-highlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={finish === 'bone' ? 0.35 : 0.12} />
          <stop offset="100%" stopColor="#000000" stopOpacity={finish === 'bone' ? 0.15 : 0.45} />
        </linearGradient>
        <pattern id="grip-texture" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="2" height="2" fill="#000000" fillOpacity="0.4" />
        </pattern>
        <radialGradient id="sensor-active-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2CD9FF" stopOpacity="0.4" />
          <stop offset="70%" stopColor="#0B1A28" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#05080E" />
        </radialGradient>
      </defs>

      {/* Main camera body housing */}
      <rect
        x="90"
        y="120"
        width="500"
        height="300"
        rx="28"
        fill={bodyFill}
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <rect x="90" y="120" width="500" height="300" rx="28" fill="url(#body-highlight)" />

      {/* Viewfinder prism hump */}
      <path
        d="M 270 120 L 290 60 L 390 60 L 410 120 Z"
        fill={bodyFill}
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <path d="M 270 120 L 290 60 L 390 60 L 410 120 Z" fill="url(#body-highlight)" />

      {/* Right-hand grip block */}
      <path
        d="M 500 130 C 560 140 580 180 575 290 C 570 370 540 400 490 410 Z"
        fill={gripFill}
      />
      <path
        d="M 500 130 C 560 140 580 180 575 290 C 570 370 540 400 490 410 Z"
        fill="url(#grip-texture)"
      />

      {/* Model specific detail: Cine top heat radiator vents */}
      {model === 'cine' && (
        <g stroke="rgba(255,90,44,0.4)" strokeWidth="1.5">
          <line x1="295" y1="75" x2="385" y2="75" />
          <line x1="295" y1="85" x2="385" y2="85" />
          <line x1="295" y1="95" x2="385" y2="95" />
        </g>
      )}

      {/* View-specific renderings */}
      {view === 'front' && (
        <>
          {/* Lens bayonet mount ring */}
          <circle cx="340" cy="270" r="115" fill="#141417" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
          <circle cx="340" cy="270" r="102" stroke="#A9A6A0" strokeWidth="3" />
          {/* Stacked sensor glass inside mount */}
          <rect x="295" y="240" width="90" height="60" rx="4" fill="url(#sensor-active-glow)" stroke="var(--c-ember)" strokeWidth="1" />
          {/* Red line alignment index */}
          <circle cx="340" cy="160" r="3" fill={accentColor} />
        </>
      )}

      {view === 'sensor' && (
        <>
          {/* Close up open bayonet showing pure photosite array */}
          <circle cx="340" cy="270" r="130" fill="#0B0B0D" stroke={accentColor} strokeWidth="2" strokeDasharray="6 4" />
          <rect x="260" y="210" width="160" height="120" rx="6" fill="url(#sensor-active-glow)" stroke="#2CD9FF" strokeWidth="1.5" />
          {/* Photosite matrix grid indication */}
          <line x1="260" y1="270" x2="420" y2="270" stroke="rgba(44,217,255,0.4)" strokeWidth="1" strokeDasharray="2 4" />
          <line x1="340" y1="210" x2="340" y2="330" stroke="rgba(44,217,255,0.4)" strokeWidth="1" strokeDasharray="2 4" />
        </>
      )}

      {view === 'grip' && (
        <>
          {/* Side profile emphasizing battery grip and tactile depth */}
          <rect x="200" y="100" width="280" height="330" rx="36" fill={gripFill} stroke={strokeColor} strokeWidth="1.5" />
          <rect x="200" y="100" width="280" height="330" rx="36" fill="url(#grip-texture)" />
          {/* Shutter release button angle */}
          <ellipse cx="440" cy="130" rx="28" ry="14" fill="#32323A" stroke={strokeColor} strokeWidth="1" />
        </>
      )}

      {view === 'top' && (
        <>
          {/* Top plate dials and cold shoe */}
          <rect x="310" y="50" width="60" height="30" rx="4" fill="#1C1C21" stroke={strokeColor} strokeWidth="1" />
          {/* Mode dial left */}
          <rect x="140" y="90" width="70" height="32" rx="6" fill="#24242A" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Shutter button right */}
          <circle cx="520" cy="115" r="24" fill="#32323C" stroke={accentColor} strokeWidth="1.5" />
        </>
      )}

      {view === 'back' && (
        <>
          {/* Articulating rear OLED display glass */}
          <rect x="130" y="150" width="350" height="230" rx="12" fill="#0B0B0D" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          <rect x="145" y="165" width="320" height="200" rx="6" fill="#141418" />
          {/* OLED viewfinder eyecup top center */}
          <ellipse cx="340" cy="100" rx="45" ry="22" fill="#000000" stroke="#32323C" strokeWidth="2" />
        </>
      )}

      {/* Brand logo & model badge typography */}
      <text
        x="130"
        y="170"
        fill={finish === 'bone' ? '#121214' : '#F4F1EC'}
        fontFamily="var(--font-mono)"
        fontSize="14"
        fontWeight="600"
        letterSpacing="2"
      >
        HALDEN
      </text>

      <text
        x="130"
        y="190"
        fill={accentColor}
        fontFamily="var(--font-mono)"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1"
      >
        {modelBadge}
      </text>
    </svg>
  );
}
