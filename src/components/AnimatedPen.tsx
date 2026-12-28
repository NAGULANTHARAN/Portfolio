import { forwardRef } from 'react';
import { Lang } from '../data/portfolioData';

interface AnimatedPenProps {
  lang: Lang;
}

/**
 * Single continuous ballpoint pen controlled by GSAP + ScrollTrigger.
 * Tip coordinates are anchored at (0, 0) in transform-origin so moving the
 * element places the metallic nib directly on the active ink stroke.
 */
export const AnimatedPen = forwardRef<HTMLDivElement, AnimatedPenProps>(function AnimatedPen(
  { lang },
  ref
) {
  const accent = lang === 'es' ? '#07BCB4' : '#F1501B';

  return (
    <div ref={ref} className="royal-pen-overlay" aria-hidden="true">
      <svg
        className="royal-pen-svg"
        viewBox="0 0 220 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="penBarrel" x1="28" y1="16" x2="210" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1d2f52" />
            <stop offset="50%" stopColor="#192C50" />
            <stop offset="100%" stopColor="#0f1b33" />
          </linearGradient>
          <linearGradient id="penTrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5e6c8" />
            <stop offset="50%" stopColor="#c9a563" />
            <stop offset="100%" stopColor="#8d6e35" />
          </linearGradient>
          <filter id="penShadow" x="-10%" y="-20%" width="130%" height="160%">
            <feDropShadow dx="4" dy="8" stdDeviation="4" floodColor="#192C50" floodOpacity="0.22" />
          </filter>
        </defs>

        <g filter="url(#penShadow)">
          {/* Precision Ballpoint Tip (anchored at bottom-left tip x=6, y=32) */}
          <circle cx="4.5" cy="32" r="1.9" fill={accent} />
          <path d="M5 32 L26 25.5 L26 38.5 Z" fill="url(#penTrim)" />
          <path d="M26 24.5 L38 23.5 L38 40.5 L26 39.5 Z" fill="#e5e1d8" stroke="#192C50" strokeWidth="0.6" />

          {/* Knurled Ink Grip */}
          <rect x="38" y="23" width="44" height="18" rx="2" fill="#13223e" />
          <line x1="46" y1="24" x2="46" y2="40" stroke={accent} strokeWidth="1" opacity="0.65" />
          <line x1="54" y1="24" x2="54" y2="40" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <line x1="62" y1="24" x2="62" y2="40" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <line x1="70" y1="24" x2="70" y2="40" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

          {/* Accent Collar Ring */}
          <rect x="82" y="22" width="6" height="20" rx="1" fill={accent} />

          {/* Main Lacquered Barrel */}
          <rect x="88" y="22.5" width="110" height="19" rx="4" fill="url(#penBarrel)" />
          <path d="M92 26.5 H192" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />

          {/* Pocket Clip */}
          <path
            d="M138 22.5 L186 22.5 L186 18 L142 18 C136 18 134 22.5 138 22.5 Z"
            fill="url(#penTrim)"
          />
          <circle cx="139" cy="19.5" r="2.2" fill={accent} />

          {/* Click Knock Cap */}
          <rect x="198" y="25" width="14" height="14" rx="3" fill="url(#penTrim)" />
        </g>
      </svg>
    </div>
  );
});
