import React from 'react';

interface FadiLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FadiLogo: React.FC<FadiLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const primaryText = variant === 'light' ? '#FFFCFF' : '#342344';
  const secondaryText = variant === 'light' ? '#DCCBFF' : '#6A4D86';
  const scaleClass =
    size === 'sm' ? 'h-9' : size === 'lg' ? 'h-16 sm:h-20' : 'h-11 sm:h-12';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 110 100"
        className={`${scaleClass} w-auto shrink-0 overflow-visible`}
        role="img"
        aria-label="Emblema FADI com fada aplicando maquiagem, asas luminosas e flores"
      >
        <defs>
          <linearGradient id={`gold-${uid}`} x1="10" y1="8" x2="98" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4E3BC" />
            <stop offset="50%" stopColor="#D4AF6A" />
            <stop offset="100%" stopColor="#A67C37" />
          </linearGradient>
          <linearGradient id={`wingA-${uid}`} x1="12" y1="14" x2="54" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DCCBFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#B69AE8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F7DDEB" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={`wingB-${uid}`} x1="14" y1="48" x2="52" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7DDEB" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#DCCBFF" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id={`glow-${uid}`} cx="55%" cy="48%" r="46%">
            <stop offset="0%" stopColor="#DCCBFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#DCCBFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Aura mística */}
        <circle cx="56" cy="50" r="44" fill={`url(#glow-${uid})`} />

        {/* Moldura botânica oval / arco celestial */}
        <path
          d="M24 78C14 66 12 46 21 30C30 14 52 8 72 15C89 21 98 39 95 58"
          stroke={`url(#gold-${uid})`}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M32 86C48 93 70 91 84 78"
          stroke={`url(#gold-${uid})`}
          strokeWidth="1.1"
          strokeDasharray="2 3"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* Lua crescente e estrelas discretas */}
        <path
          d="M84 16C80 18.5 79 23.5 82 27C85 30 90 29.5 92.5 27C88.5 28 84.5 25.5 84 21.5C83.7 19.3 84.4 17.4 84 16Z"
          fill={`url(#gold-${uid})`}
        />
        <path d="M22 19L23.3 22.2L26.5 23.5L23.3 24.8L22 28L20.7 24.8L17.5 23.5L20.7 22.2Z" fill="#EDD8AA" />
        <circle cx="94" cy="40" r="1.4" fill="#F7DDEB" />
        <circle cx="15" cy="54" r="1.3" fill="#DCCBFF" />

        {/* Asas delicadas da fada com veios dourados e brilho */}
        <path
          d="M47 46C34 26 14 14 10 25C7 34 21 47 43 51Z"
          fill={`url(#wingA-${uid})`}
          stroke={`url(#gold-${uid})`}
          strokeWidth="1.05"
        />
        <path
          d="M45 52C30 51 16 62 20 71C24 79 38 72 47 57Z"
          fill={`url(#wingB-${uid})`}
          stroke={`url(#gold-${uid})`}
          strokeWidth="1"
        />
        <path
          d="M19 29C28 34 36 41 44 48M22 65C30 62 38 58 45 54"
          stroke="#FFFCFF"
          strokeWidth="0.7"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        {/* Pontos de brilho nas asas */}
        <circle cx="21" cy="27" r="1.3" fill="#FFFCFF" />
        <circle cx="29" cy="36" r="1" fill="#EDD8AA" />
        <circle cx="26" cy="66" r="1.1" fill="#FFFCFF" />

        {/* Silhueta original e elegante da fada se maquiando */}
        {/* Cabelo fluindo */}
        <path
          d="M52 25C43 26 39 36 43 45C45 40 47 36 51 35C52 32 54 27 52 25Z"
          fill={variant === 'light' ? '#DCCBFF' : '#4C3563'}
        />
        <path
          d="M53 23C61 20 69 25 68 33C64 29 58 28 53 29Z"
          fill={variant === 'light' ? '#E9DCFF' : '#342344'}
        />
        {/* Coroa floral discreta */}
        <circle cx="54" cy="23.5" r="2.2" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
        <circle cx="59" cy="24" r="1.8" fill="#DCCBFF" stroke={`url(#gold-${uid})`} strokeWidth="0.6" />

        {/* Rosto e pescoço em perfil elegante */}
        <path
          d="M55 27C62 27 67 32 67.2 38.5C67.3 41.5 65.8 44 63.6 45.2C61.5 46.3 58 46.4 55.8 45.2L55 52C52 52.2 49.5 51.2 48.5 49.4L49.5 42C49.5 34 51 27 55 27Z"
          fill={variant === 'light' ? '#F9EAE4' : '#F4DFD8'}
          stroke={variant === 'light' ? '#EDD8AA' : '#342344'}
          strokeWidth="0.85"
        />
        {/* Olho delicado e cílios */}
        <path
          d="M61.5 35.6C62.8 35 64.2 35.2 65.2 36"
          stroke="#342344"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Rubor suave de blush na bochecha */}
        <ellipse cx="62" cy="39.8" rx="2.6" ry="1.6" fill="#E89CB4" fillOpacity="0.65" />

        {/* Busto / vestido etéreo */}
        <path
          d="M46 54C49 50.5 55 50.5 58 53.5L63 76C56 79 47 78 42 74Z"
          fill={variant === 'light' ? '#B69AE8' : '#4C3563'}
          stroke={`url(#gold-${uid})`}
          strokeWidth="0.9"
        />
        <path
          d="M47 56C51 59 56 59 59 56"
          stroke={`url(#gold-${uid})`}
          strokeWidth="0.85"
          fill="none"
        />

        {/* Braço erguido e mão delicada segurando pincel próximo ao rosto */}
        <path
          d="M56 57C63 59 69 55 72 48"
          stroke={variant === 'light' ? '#F9EAE4' : '#F4DFD8'}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M56 57C63 59 69 55 72 48"
          stroke={variant === 'light' ? '#EDD8AA' : '#342344'}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Pincel de maquiagem dourado tocando suavemente a bochecha */}
        <line
          x1="77"
          y1="56"
          x2="66.5"
          y2="42.5"
          stroke={`url(#gold-${uid})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Cerdas macias do pincel com pó rosado */}
        <path
          d="M66.5 42.5C64.2 41.2 63.2 38.8 64.5 37.8C65.8 36.8 68.1 38.3 68 41Z"
          fill="#F7DDEB"
          stroke="#B69AE8"
          strokeWidth="0.7"
        />
        {/* Pó mágico / brilho do pincel */}
        <circle cx="63.5" cy="37" r="1" fill="#EDD8AA" />
        <circle cx="67.5" cy="36.2" r="0.8" fill="#F7DDEB" />

        {/* Flores ornamentais na base da moldura */}
        <g transform="translate(74, 73)">
          <circle cx="0" cy="-4" r="3.4" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
          <circle cx="4" cy="0" r="3.2" fill="#DCCBFF" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
          <circle cx="-4" cy="0" r="3.2" fill="#DCCBFF" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
          <circle cx="0" cy="4" r="3.4" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
          <circle cx="0" cy="0" r="2" fill={`url(#gold-${uid})`} />
        </g>
        <path
          d="M65 76C68 78 70 80 71 83M82 76C86 73 89 70 90 66"
          stroke={`url(#gold-${uid})`}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className="font-display text-2xl sm:text-3xl font-bold tracking-[0.26em]"
            style={{ color: primaryText }}
          >
            FADI
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A]" aria-hidden="true" />
        </div>
        {showTagline && (
          <span
            className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em]"
            style={{ color: secondaryText }}
          >
            Jardim de Beleza Inclusiva
          </span>
        )}
      </div>
    </div>
  );
};
