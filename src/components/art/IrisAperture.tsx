import React from 'react';

interface IrisApertureProps {
  className?: string;
  isOpenStatic?: boolean;
}

export function IrisAperture({ className = '', isOpenStatic = false }: IrisApertureProps) {
  // 9 blades grouped into 3 sectors (3 blades each) to comply with the <=6 simultaneous animating elements cap
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Iris nine-blade precision aperture"
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <radialGradient id="iris-bloom-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--c-ember)" stopOpacity="0.85" />
          <stop offset="60%" stopColor="var(--c-ember)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--c-ember)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="blade-metal-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A2A32" />
          <stop offset="50%" stopColor="#1E1E24" />
          <stop offset="100%" stopColor="#121215" />
        </linearGradient>
        <linearGradient id="blade-metal-2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#32323C" />
          <stop offset="50%" stopColor="#222228" />
          <stop offset="100%" stopColor="#141418" />
        </linearGradient>
      </defs>

      {/* Outer chassis ring */}
      <circle cx="300" cy="300" r="280" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="270" stroke="rgba(255,90,44,0.3)" strokeWidth="0.75" strokeDasharray="4 8" />

      {/* Ember bloom behind aperture */}
      <circle
        id="hero-ember-bloom"
        cx="300"
        cy="300"
        r="220"
        fill="url(#iris-bloom-glow)"
        opacity={isOpenStatic ? 1 : 0.15}
      />

      {/* Central optical entrance */}
      <circle cx="300" cy="300" r="140" fill="#0B0B0D" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {/* Sector 1: Blades 1, 2, 3 */}
      <g
        id="iris-blade-sector-1"
        className="blade-sector"
        style={{ transformOrigin: '300px 300px' }}
        transform={isOpenStatic ? 'rotate(38 300 300) translate(28, -28)' : 'rotate(0 300 300)'}
      >
        <path
          d="M 300 120 C 370 140 430 200 450 280 C 390 270 320 220 280 160 Z"
          fill="url(#blade-metal-1)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 420 190 C 470 250 480 340 450 410 C 410 370 370 290 360 210 Z"
          fill="url(#blade-metal-2)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 450 320 C 450 410 400 480 320 500 C 330 430 380 360 410 300 Z"
          fill="url(#blade-metal-1)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
      </g>

      {/* Sector 2: Blades 4, 5, 6 */}
      <g
        id="iris-blade-sector-2"
        className="blade-sector"
        style={{ transformOrigin: '300px 300px' }}
        transform={isOpenStatic ? 'rotate(38 300 300) translate(-14, 32)' : 'rotate(0 300 300)'}
      >
        <path
          d="M 360 460 C 290 490 200 480 140 430 C 190 410 270 410 340 440 Z"
          fill="url(#blade-metal-2)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 210 470 C 140 440 90 370 90 290 C 130 330 200 380 260 410 Z"
          fill="url(#blade-metal-1)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 120 350 C 90 280 110 190 170 130 C 160 200 160 290 170 350 Z"
          fill="url(#blade-metal-2)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
      </g>

      {/* Sector 3: Blades 7, 8, 9 */}
      <g
        id="iris-blade-sector-3"
        className="blade-sector"
        style={{ transformOrigin: '300px 300px' }}
        transform={isOpenStatic ? 'rotate(38 300 300) translate(-28, -14)' : 'rotate(0 300 300)'}
      >
        <path
          d="M 140 220 C 150 140 220 80 300 80 C 270 140 220 200 160 240 Z"
          fill="url(#blade-metal-1)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 240 110 C 320 80 410 100 460 160 C 400 160 320 160 250 140 Z"
          fill="url(#blade-metal-2)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
        <path
          d="M 320 90 C 410 110 470 170 490 250 C 430 230 360 200 310 140 Z"
          fill="url(#blade-metal-1)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.75"
        />
      </g>

      {/* Iris center guide ring */}
      <circle
        cx="300"
        cy="300"
        r={isOpenStatic ? 120 : 36}
        stroke="var(--c-ember)"
        strokeWidth="1.5"
        strokeOpacity={isOpenStatic ? 0.3 : 0.8}
      />
    </svg>
  );
}
