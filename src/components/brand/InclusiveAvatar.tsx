import React from 'react';
import { SkinToneModel } from '../../types';

interface InclusiveAvatarProps {
  model: Pick<
    SkinToneModel,
    'name' | 'hex' | 'highlightHex' | 'shadowHex' | 'lipHex' | 'hairHex' | 'hairStyle'
  >;
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
  showHalo?: boolean;
  className?: string;
}

/**
 * Ilustração vetorial inclusiva representando diversidade de tonalidades de pele,
 * subtons e traços com consistência artística FADI.
 */
export const InclusiveAvatar: React.FC<InclusiveAvatarProps> = ({
  model,
  size = 'md',
  selected = false,
  showHalo = true,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const sizeClass =
    size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${sizeClass} shrink-0 ${className}`}
      role="img"
      aria-label={`Modelo visual de pele ${model.name}`}
    >
      <defs>
        <radialGradient id={`skin-${uid}`} cx="44%" cy="38%" r="60%">
          <stop offset="0%" stopColor={model.highlightHex} />
          <stop offset="62%" stopColor={model.hex} />
          <stop offset="100%" stopColor={model.shadowHex} />
        </radialGradient>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7DDEB" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#DCCBFF" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="56" fill={`url(#bg-${uid})`} />
      {showHalo && (
        <circle
          cx="60"
          cy="60"
          r="53"
          fill="none"
          stroke={selected ? '#342344' : '#D4AF6A'}
          strokeWidth={selected ? '2.4' : '1.1'}
          strokeDasharray={selected ? undefined : '3 3'}
        />
      )}

      {/* Cabelo de fundo */}
      {model.hairStyle === 'afro' && (
        <>
          <circle cx="60" cy="48" r="36" fill={model.hairHex} />
          <circle cx="34" cy="48" r="14" fill={model.hairHex} />
          <circle cx="86" cy="48" r="14" fill={model.hairHex} />
        </>
      )}
      {model.hairStyle === 'waves' && (
        <path
          d="M26 55C24 30 42 18 60 18C78 18 96 30 94 55C95 72 92 89 83 97L37 97C28 89 25 72 26 55Z"
          fill={model.hairHex}
        />
      )}
      {model.hairStyle === 'curls' && (
        <path
          d="M25 56C22 36 36 18 60 18C84 18 98 36 95 56C97 67 92 78 85 84L35 84C28 78 23 67 25 56Z"
          fill={model.hairHex}
        />
      )}
      {model.hairStyle === 'braids' && (
        <>
          <path d="M30 46C30 26 44 19 60 19C76 19 90 26 90 46L87 96L33 96Z" fill={model.hairHex} />
          <circle cx="33" cy="70" r="4" fill={model.hairHex} />
          <circle cx="33" cy="81" r="4" fill={model.hairHex} />
          <circle cx="87" cy="70" r="4" fill={model.hairHex} />
          <circle cx="87" cy="81" r="4" fill={model.hairHex} />
        </>
      )}
      {model.hairStyle === 'bob' && (
        <path
          d="M28 54C28 28 42 19 60 19C78 19 92 28 92 54C92 67 87 76 80 79L40 79C33 76 28 67 28 54Z"
          fill={model.hairHex}
        />
      )}
      {model.hairStyle === 'sleek' && (
        <path
          d="M31 50C31 27 44 18 60 18C76 18 89 27 89 50L91 96L29 96Z"
          fill={model.hairHex}
        />
      )}

      {/* Ombros e pescoço */}
      <path
        d="M30 107C34 92 46 86 60 86C74 86 86 92 90 107Z"
        fill={`url(#skin-${uid})`}
      />
      <rect x="52" y="74" width="16" height="17" rx="6" fill={model.shadowHex} />

      {/* Decote ornamental */}
      <path
        d="M35 108C40 97 50 93 60 95C70 93 80 97 85 108Z"
        fill="#FFFCFF"
        fillOpacity="0.72"
        stroke="#D4AF6A"
        strokeWidth="0.9"
      />

      {/* Orelhas */}
      <ellipse cx="36.5" cy="57" rx="3.8" ry="6.2" fill={model.shadowHex} />
      <ellipse cx="83.5" cy="57" rx="3.8" ry="6.2" fill={model.shadowHex} />

      {/* Rosto */}
      <path
        d="M38 52C38 36 47 28 60 28C73 28 82 36 82 52C82 68 72 80 60 80C48 80 38 68 38 52Z"
        fill={`url(#skin-${uid})`}
      />

      {/* Franja / contorno superior do cabelo */}
      <path
        d="M37 46C39 32 49 25 60 25C71 25 81 32 83 46C77 37 68 34 60 34C52 34 43 37 37 46Z"
        fill={model.hairHex}
      />

      {/* Sobrancelhas */}
      <path
        d="M45 47C47.5 45.2 51.5 45.2 54.5 46.5"
        stroke={model.hairHex}
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M65.5 46.5C68.5 45.2 72.5 45.2 75 47"
        stroke={model.hairHex}
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Olhos */}
      <ellipse cx="50" cy="52" rx="4.2" ry="2.7" fill="#FFFCFF" />
      <ellipse cx="70" cy="52" rx="4.2" ry="2.7" fill="#FFFCFF" />
      <circle cx="50" cy="52" r="2.1" fill="#342344" />
      <circle cx="70" cy="52" r="2.1" fill="#342344" />
      <circle cx="50.7" cy="51.2" r="0.7" fill="#FFFCFF" />
      <circle cx="70.7" cy="51.2" r="0.7" fill="#FFFCFF" />
      <path d="M45.5 51.2C48 49.4 52 49.4 54.5 51.2" stroke="#342344" strokeWidth="1.2" fill="none" />
      <path d="M65.5 51.2C68 49.4 72 49.4 74.5 51.2" stroke="#342344" strokeWidth="1.2" fill="none" />

      {/* Nariz delicado */}
      <path
        d="M60 51L58.8 60C58.8 61.2 61.2 61.2 61.2 60"
        stroke={model.shadowHex}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Blush suave nas maçãs do rosto */}
      <ellipse cx="45.5" cy="60.5" rx="4.5" ry="2.4" fill={model.lipHex} fillOpacity="0.22" />
      <ellipse cx="74.5" cy="60.5" rx="4.5" ry="2.4" fill={model.lipHex} fillOpacity="0.22" />

      {/* Lábios */}
      <path
        d="M52.5 67.5C55 65.8 57.8 66.2 60 67C62.2 66.2 65 65.8 67.5 67.5C65.2 71.2 62.5 72.2 60 72.2C57.5 72.2 54.8 71.2 52.5 67.5Z"
        fill={model.lipHex}
      />
      <path d="M53.2 67.7C57 68.4 63 68.4 66.8 67.7" stroke="#342344" strokeOpacity="0.22" strokeWidth="0.7" />

      {/* Pequena flor dourada decorativa no cabelo */}
      <circle cx="81" cy="36" r="2.6" fill="#F7DDEB" stroke="#D4AF6A" strokeWidth="0.8" />
      <circle cx="81" cy="36" r="0.9" fill="#D4AF6A" />
    </svg>
  );
};
