import React from 'react';

interface FadiLogoMarkProps {
  variant?: 'dark' | 'light' | 'gold';
  className?: string;
}

/**
 * Versão simplificada da logo FADI para espaços reduzidos, selos de embalagem e ícones.
 */
export const FadiLogoMark: React.FC<FadiLogoMarkProps> = ({
  variant = 'dark',
  className = 'w-9 h-9',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const strokeMain =
    variant === 'light' ? '#FFFCFF' : variant === 'gold' ? '#D4AF6A' : '#342344';
  const fillWing = variant === 'light' ? '#DCCBFF' : '#B69AE8';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Selo simplificado FADI"
    >
      <defs>
        <linearGradient id={`markGold-${uid}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EDD8AA" />
          <stop offset="50%" stopColor="#D4AF6A" />
          <stop offset="100%" stopColor="#A67C37" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" stroke={`url(#markGold-${uid})`} strokeWidth="1.5" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke={`url(#markGold-${uid})`}
        strokeWidth="0.7"
        strokeDasharray="2 2.5"
      />
      <path
        d="M19 22C13 18 11 26 17 30C13 34 15 41 22 37"
        fill={fillWing}
        fillOpacity="0.45"
        stroke={`url(#markGold-${uid})`}
        strokeWidth="1"
      />
      <path
        d="M45 22C51 18 53 26 47 30C51 34 49 41 42 37"
        fill={fillWing}
        fillOpacity="0.45"
        stroke={`url(#markGold-${uid})`}
        strokeWidth="1"
      />
      <path
        d="M28.5 17C26.8 19.8 28 22.8 32 22.8C36 22.8 37.2 19.8 35.5 17C34.2 18.8 29.8 18.8 28.5 17Z"
        fill={`url(#markGold-${uid})`}
      />
      <text
        x="32"
        y="41.5"
        textAnchor="middle"
        fill={strokeMain}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="1.8"
      >
        FADI
      </text>
      <circle cx="32" cy="12" r="1.4" fill="#D4AF6A" />
      <circle cx="32" cy="51" r="1.4" fill="#D4AF6A" />
    </svg>
  );
};
