import React from 'react';

interface FadiLogoMarkProps {
  /** dark: asas lavanda + dourado (fundos claros) · light: para fundos escuros · gold: tudo dourado */
  variant?: 'dark' | 'light' | 'gold';
  className?: string;
}

/**
 * Símbolo FADI “Asa & Pincel”: um pincel de blush cujas laterais se abrem em asas de fada.
 */
export const FadiLogoMark: React.FC<FadiLogoMarkProps> = ({
  variant = 'dark',
  className = 'w-9 h-9',
}) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const gold = `url(#fadi-gold-${uid})`;
  const wing = variant === 'gold' ? gold : `url(#fadi-wing-${uid})`;
  const wingOpacity = variant === 'gold' ? 0.35 : variant === 'light' ? 0.75 : 0.6;

  const wings = (
    <>
      {/* asa superior */}
      <path
        d="M58 54 C 42 33 17 31 17 47 C 17 61 42 61 58 56 Z"
        fill={wing}
        fillOpacity={wingOpacity}
        stroke={gold}
        strokeWidth="1.4"
      />
      <path d="M57 55.5 C 45 51 31 48 21 47.5" stroke={gold} strokeWidth="0.8" fill="none" />
      <path d="M50 52 C 44 44 36 40 28 40" stroke={gold} strokeWidth="0.5" fill="none" opacity="0.7" />
      {/* asa inferior */}
      <path
        d="M58 58.5 C 46 64 33 76 39 82 C 45 88 55 73 58 61 Z"
        fill={wing}
        fillOpacity={wingOpacity * 0.85}
        stroke={gold}
        strokeWidth="1.4"
      />
    </>
  );

  const sparkle = (x: number, y: number, r: number) => (
    <path
      d={`M${x} ${y - r} L${x + r * 0.22} ${y - r * 0.22} L${x + r} ${y} L${x + r * 0.22} ${
        y + r * 0.22
      } L${x} ${y + r} L${x - r * 0.22} ${y + r * 0.22} L${x - r} ${y} L${x - r * 0.22} ${y - r * 0.22} Z`}
      fill={gold}
    />
  );

  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Símbolo FADI">
      <defs>
        <linearGradient id={`fadi-gold-${uid}`} gradientUnits="userSpaceOnUse" x1="10" y1="8" x2="110" y2="112">
          <stop offset="0%" stopColor="#F3DFA6" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#A67C37" />
        </linearGradient>
        <linearGradient id={`fadi-wing-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={variant === 'light' ? '#F4EEFF' : '#E9DDFF'} />
          <stop offset="100%" stopColor={variant === 'light' ? '#CDB8F2' : '#B69AE8'} />
        </linearGradient>
      </defs>

      {/* Asas espelhadas */}
      <g>{wings}</g>
      <g transform="translate(120 0) scale(-1 1)">{wings}</g>

      {/* Pincel: cerdas, virola e cabo */}
      <path
        d="M60 9 C 69.5 23 69.5 38 60 47 C 50.5 38 50.5 23 60 9 Z"
        fill={wing}
        fillOpacity={variant === 'gold' ? 0.5 : 1}
        stroke={gold}
        strokeWidth="1.4"
      />
      <path d="M60 15 C 63 24 63 34 60 42" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
      <rect x="56.3" y="46" width="7.4" height="11" rx="1.6" fill={gold} />
      <path d="M60 57 L60 108" stroke={gold} strokeWidth="3.2" strokeLinecap="round" />

      {/* Brilhos */}
      {sparkle(91, 22, 5)}
      {sparkle(27, 93, 3.5)}
    </svg>
  );
};
