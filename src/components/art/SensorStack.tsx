import React from 'react';
import { SENSOR_LAYERS } from '@/content/sensor';

interface SensorStackProps {
  isExploded?: boolean;
  scanProgress?: number; // 0 to 1
  className?: string;
}

export function SensorStack({
  isExploded = false,
  scanProgress = 0,
  className = '',
}: SensorStackProps) {
  return (
    <div
      className={`sensor-stack ${className}`.trim()}
      style={{
        perspective: '1400px',
        width: '100%',
        maxWidth: '560px',
        height: 'var(--stack-h, 420px)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="sensor-stack__plate"
        style={{
          width: '380px',
          height: '280px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          /* The rotated plate is wider than its 380px box, so the whole
             assembly is scaled down rather than clipped on small screens. */
          transform: 'scale(var(--stack-scale, 1)) rotateX(58deg) rotateZ(-32deg)',
          transition: 'transform var(--dur-slow) var(--ease-out-expo)',
        }}
      >
        {/* Render 4 layers */}
        {SENSOR_LAYERS.map((layer, index) => {
          const translateY = isExploded ? layer.offsetY : 0;
          return (
            <div
              key={layer.id}
              id={`sensor-layer-${index}`}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '16px',
                border: '1.5px solid rgba(255, 255, 255, 0.15)',
                background:
                  index === 0
                    ? 'linear-gradient(135deg, rgba(44,217,255,0.25), rgba(11,26,40,0.85))'
                    : index === 1
                    ? 'linear-gradient(135deg, rgba(255,90,44,0.2), rgba(28,28,33,0.9))'
                    : index === 2
                    ? 'linear-gradient(135deg, rgba(255,200,87,0.2), rgba(20,20,24,0.95))'
                    : 'linear-gradient(135deg, rgba(169,166,160,0.2), rgba(11,11,13,0.98))',
                transform: `translateZ(${-translateY * 1.5}px)`,
                transition: 'transform var(--dur-base) var(--ease-out-expo)',
                boxShadow: isExploded
                  ? '0 24px 48px -12px rgba(0,0,0,0.7)'
                  : '0 8px 16px rgba(0,0,0,0.4)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                padding: '16px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: index === 0 ? 'var(--c-ember-hi)' : 'var(--c-ivory-2)',
                  textTransform: 'uppercase',
                }}
              >
                0{index + 1} · {layer.name}
              </span>

              {/* Photosite pattern overlay on topmost layer */}
              {index === 0 && (
                <svg
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    borderRadius: '16px',
                  }}
                >
                  <defs>
                    <pattern id="photosite-unit" width="12" height="12" patternUnits="userSpaceOnUse">
                      <rect width="10" height="10" rx="1.5" fill="none" stroke="rgba(44,217,255,0.4)" strokeWidth="0.75" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#photosite-unit)" />
                  {/* Scan line effect */}
                  {scanProgress > 0 && (
                    <line
                      x1="0"
                      y1={`${scanProgress * 100}%`}
                      x2="100%"
                      y2={`${scanProgress * 100}%`}
                      stroke="var(--c-ember)"
                      strokeWidth="3"
                      strokeOpacity="0.9"
                    />
                  )}
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
