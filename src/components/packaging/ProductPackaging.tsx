import React from 'react';
import { CollectionSlug, ProductCategory, ProductShade } from '../../types';

interface ProductPackagingProps {
  category: ProductCategory;
  collection: CollectionSlug;
  shade?: ProductShade;
  allShades?: ProductShade[];
  size?: 'sm' | 'md' | 'lg';
  openView?: boolean;
  /** 'studio' aplica iluminação, volume e sombra realista; 'illustration' mantém o traço chapado */
  variant?: 'studio' | 'illustration';
  className?: string;
}

const COLLECTION_THEME: Record<
  CollectionSlug,
  {
    primary: string;
    secondary: string;
    accent: string;
    metallic: string;
    metallicLight: string;
    bgGlow: string;
    motif: 'moon' | 'rose' | 'botanical';
  }
> = {
  'jardim-lunar': {
    primary: '#B69AE8',
    secondary: '#DCCBFF',
    accent: '#4A3260',
    metallic: '#D4AF6A',
    metallicLight: '#EFE6F9',
    bgGlow: '#DCCBFF',
    motif: 'moon',
  },
  'jardim-das-rosas': {
    primary: '#E6A9BD',
    secondary: '#F7DDEB',
    accent: '#9C4866',
    metallic: '#D4AF6A',
    metallicLight: '#FFF3F7',
    bgGlow: '#F7DDEB',
    motif: 'rose',
  },
  'jardim-secreto': {
    primary: '#9DB8A0',
    secondary: '#DCCBFF',
    accent: '#4F315B',
    metallic: '#C39A52',
    metallicLight: '#F3EFE6',
    bgGlow: '#DDE9DF',
    motif: 'botanical',
  },
};

/** Altura do "chão" (base da embalagem) por categoria, para a sombra de contato */
const CONTACT_Y: Record<ProductCategory, number> = {
  bases: 195,
  corretivos: 197,
  pos: 199,
  blushes: 199,
  contornos: 199,
  iluminadores: 199,
  sombras: 191,
  batons: 195,
  mascaras: 195,
  sobrancelhas: 197,
  kits: 183,
  'caixas-presente': 185,
};

/** Limites horizontais/verticais e tipo de volume, para o sombreamento realista */
const VOLUME: Record<ProductCategory, { x0: number; x1: number; y0: number; y1: number; shape: 'cyl' | 'disc' | 'box' }> = {
  bases: { x0: 66, x1: 154, y0: 20, y1: 192, shape: 'cyl' },
  corretivos: { x0: 88, x1: 132, y0: 22, y1: 194, shape: 'cyl' },
  pos: { x0: 36, x1: 184, y0: 27, y1: 195, shape: 'disc' },
  blushes: { x0: 36, x1: 184, y0: 27, y1: 195, shape: 'disc' },
  contornos: { x0: 36, x1: 184, y0: 27, y1: 195, shape: 'disc' },
  iluminadores: { x0: 36, x1: 184, y0: 27, y1: 195, shape: 'disc' },
  sombras: { x0: 48, x1: 172, y0: 32, y1: 188, shape: 'box' },
  batons: { x0: 82, x1: 138, y0: 25, y1: 192, shape: 'cyl' },
  mascaras: { x0: 85, x1: 135, y0: 25, y1: 192, shape: 'cyl' },
  sobrancelhas: { x0: 94, x1: 126, y0: 24, y1: 194, shape: 'cyl' },
  kits: { x0: 38, x1: 182, y0: 58, y1: 180, shape: 'box' },
  'caixas-presente': { x0: 36, x1: 184, y0: 43, y1: 182, shape: 'box' },
};

export const ProductPackaging: React.FC<ProductPackagingProps> = ({
  category,
  collection,
  shade,
  allShades = [],
  size = 'md',
  openView = false,
  variant = 'studio',
  className = '',
}) => {
  const studio = variant === 'studio';
  const vol = VOLUME[category];
  const uid = React.useId().replace(/:/g, '');
  const theme = COLLECTION_THEME[collection];
  const shadeHex = shade?.hex || '#E8C5B0';
  const shadeCode = shade?.code || '01';
  const sizeClass =
    size === 'sm' ? 'w-28 h-28' : size === 'lg' ? 'w-64 h-64 sm:w-72 sm:h-72' : 'w-44 h-44';

  const renderCollectionMotif = (cx: number, cy: number, scale = 1) => {
    if (theme.motif === 'moon') {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
          <path
            d="M0 -10C-4.5 -7 -5.5 -1 -2.5 3.5C0.5 7.5 6 7 8.8 4.2C4.5 5 0 2.2 -0.5 -2.2C-0.9 -5.5 -0.2 -8 0 -10Z"
            fill={`url(#gold-${uid})`}
          />
          <circle cx="-7" cy="-6" r="1.4" fill="#FFFCFF" />
          <circle cx="8" cy="-5" r="1.2" fill="#EDD8AA" />
          <circle cx="4" cy="9" r="1" fill="#DCCBFF" />
        </g>
      );
    }
    if (theme.motif === 'rose') {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
          <circle cx="0" cy="0" r="8" fill={theme.secondary} stroke={`url(#gold-${uid})`} strokeWidth="0.9" />
          <path
            d="M-4 0C-4 -3.5 0 -5.5 3 -3.5C5.5 -1.8 4.5 3.2 0.5 4C-2.8 4.5 -5 2 -3 -1C-1.5 -3 1.5 -2.5 2 -0.5"
            fill="none"
            stroke={theme.accent}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M-9 -4C-6 -6 -4 -4 -6 -1Z" fill="#9DB8A0" opacity="0.8" />
          <path d="M9 4C6 6 4 4 6 1Z" fill="#9DB8A0" opacity="0.8" />
        </g>
      );
    }
    return (
      <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        <path d="M0 9V-7" stroke={`url(#gold-${uid})`} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M0 3C-5 2 -7 -2 -4 -5C-1 -4 0 -1 0 3Z" fill="#9DB8A0" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
        <path d="M0 1C5 0 7 -4 4 -7C1 -6 0 -3 0 1Z" fill="#B69AE8" stroke={`url(#gold-${uid})`} strokeWidth="0.7" />
        <circle cx="0" cy="-8" r="2.6" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="0.8" />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 220 220"
      className={`${sizeClass} select-none ${studio ? 'drop-shadow-[0_18px_22px_rgba(30,20,40,0.16)]' : 'drop-shadow-[0_14px_24px_rgba(52,35,68,0.14)]'} ${className}`}
      role="img"
      aria-label={`Embalagem FADI categoria ${category} da coleção ${collection}`}
    >
      <defs>
        <linearGradient id={`gold-${uid}`} x1="20" y1="20" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E7C4" />
          <stop offset="45%" stopColor="#D4AF6A" />
          <stop offset="100%" stopColor="#9C7330" />
        </linearGradient>
        <linearGradient id={`shell-${uid}`} x1="40" y1="20" x2="180" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFCFF" />
          <stop offset="45%" stopColor={theme.secondary} />
          <stop offset="100%" stopColor={theme.primary} />
        </linearGradient>
        <radialGradient id={`halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={theme.bgGlow} stopOpacity="0.55" />
          <stop offset="100%" stopColor={theme.bgGlow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`glass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFCFF" stopOpacity="0.55" />
          <stop offset="28%" stopColor="#FFFCFF" stopOpacity="0.1" />
          <stop offset="75%" stopColor="#342344" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFCFF" stopOpacity="0.35" />
        </linearGradient>
        {/* Iluminação de estúdio: volume difuso + brilho especular nas bordas */}
        <filter id={`studio-${uid}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="bump" />
          <feDiffuseLighting in="bump" surfaceScale="3.5" diffuseConstant="1.12" lightingColor="#FFFFFF" result="diffuse">
            <feDistantLight azimuth="235" elevation="58" />
          </feDiffuseLighting>
          <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseIn" />
          <feBlend in="SourceGraphic" in2="diffuseIn" mode="multiply" result="shaded" />
          <feSpecularLighting in="bump" surfaceScale="4" specularConstant="0.8" specularExponent="28" lightingColor="#FFFFFF" result="spec">
            <feDistantLight azimuth="235" elevation="52" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="shaded" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" />
        </filter>
        {/* Silhueta da embalagem (para aplicar luz e volume só sobre ela) */}
        <filter id={`white-${uid}`}>
          <feFlood floodColor="#FFFFFF" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <mask id={`sil-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="220">
          <use href={`#prod-${uid}`} filter={`url(#white-${uid})`} />
        </mask>
        <filter id={`soft-${uid}`} x="-200%" y="-10%" width="500%" height="120%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        {vol.shape === 'disc' ? (
          <radialGradient id={`vol-${uid}`} cx={vol.x0 + (vol.x1 - vol.x0) * 0.36} cy={vol.y0 + (vol.y1 - vol.y0) * 0.3} r={(vol.x1 - vol.x0) * 0.78} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#1E1428" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1E1428" stopOpacity="0.22" />
          </radialGradient>
        ) : vol.shape === 'cyl' ? (
          <linearGradient id={`vol-${uid}`} x1={vol.x0} y1="0" x2={vol.x1} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1428" stopOpacity="0.22" />
            <stop offset="10%" stopColor="#1E1428" stopOpacity="0.04" />
            <stop offset="26%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="78%" stopColor="#1E1428" stopOpacity="0.1" />
            <stop offset="92%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1E1428" stopOpacity="0.24" />
          </linearGradient>
        ) : (
          <linearGradient id={`vol-${uid}`} x1={vol.x0} y1={vol.y0} x2={vol.x1} y2={vol.y1} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.36" />
            <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#1E1428" stopOpacity="0.26" />
          </linearGradient>
        )}
        <linearGradient id={`top-${uid}`} x1="0" y1={vol.y0} x2="0" y2={vol.y1} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#1E1428" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id={`contact-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1E1428" stopOpacity="0.38" />
          <stop offset="60%" stopColor="#1E1428" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1E1428" stopOpacity="0" />
        </radialGradient>
      </defs>

      {studio ? (
        /* Sombra de contato no "chão" do estúdio */
        <ellipse cx="110" cy={CONTACT_Y[category]} rx="58" ry="7" fill={`url(#contact-${uid})`} />
      ) : (
        <>
          {/* Halo encantado ao fundo */}
          <circle cx="110" cy="112" r="92" fill={`url(#halo-${uid})`} />
          <circle
            cx="110"
            cy="112"
            r="86"
            fill="none"
            stroke={`url(#gold-${uid})`}
            strokeWidth="0.8"
            strokeDasharray="2 5"
            opacity="0.55"
          />
        </>
      )}

      <g id={`prod-${uid}`} filter={studio ? `url(#studio-${uid})` : undefined}>
      {/* 1. BASES — Frasco de vidro luxuoso com leitura nítida da cor */}
      {category === 'bases' && (
        <g>
          {/* Tampa escultural floral / coroa */}
          <path
            d="M84 36C84 26 96 20 110 20C124 20 136 26 136 36L134 62H86Z"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="1.8"
          />
          <path d="M93 26C100 18 120 18 127 26" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="1.4" />
          {/* Colarinho dourado */}
          <rect x="82" y="60" width="56" height="12" rx="4" fill={`url(#gold-${uid})`} />
          <path d="M90 66H130" stroke="#FFFCFF" strokeOpacity="0.55" strokeWidth="1" />

          {/* Corpo de vidro translúcido mostrando fielmente a tonalidade da base */}
          <rect
            x="66"
            y="72"
            width="88"
            height="120"
            rx="20"
            fill={shadeHex}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.2"
          />
          <rect x="66" y="72" width="88" height="120" rx="20" fill={`url(#glass-${uid})`} />

          {/* Base espessa de cristal */}
          <path
            d="M68 174H152V178C152 186 145 192 136 192H84C75 192 68 186 68 178Z"
            fill="#FFFCFF"
            fillOpacity="0.45"
          />

          {/* Rótulo frontal de alto contraste (informação sempre legível!) */}
          <rect
            x="78"
            y="95"
            width="64"
            height="68"
            rx="12"
            fill="#FFFCFF"
            fillOpacity="0.93"
            stroke={`url(#gold-${uid})`}
            strokeWidth="1.4"
          />
          {renderCollectionMotif(110, 108, 0.72)}
          <text
            x="110"
            y="129"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="3"
          >
            FADI
          </text>
          {/* Janela de identificação rápida da tonalidade */}
          <rect x="85" y="137" width="50" height="19" rx="9.5" fill="#342344" />
          <circle cx="95" cy="146.5" r="5.5" fill={shadeHex} stroke="#D4AF6A" strokeWidth="1" />
          <text
            x="118"
            y="150"
            textAnchor="middle"
            fill="#FFFCFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9.5"
            fontWeight="700"
          >
            {shadeCode}
          </text>
        </g>
      )}

      {/* 2. CORRETIVOS — Tubo facetado elegante com identificação clara do tom */}
      {category === 'corretivos' && (
        <g>
          <path
            d="M92 26C92 20 128 20 128 26L130 68H90Z"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="1.7"
          />
          {renderCollectionMotif(110, 44, 0.72)}
          <rect x="88" y="66" width="44" height="10" rx="3" fill={`url(#gold-${uid})`} />
          <rect
            x="84"
            y="76"
            width="52"
            height="118"
            rx="14"
            fill={shadeHex}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2"
          />
          <rect x="84" y="76" width="52" height="118" rx="14" fill={`url(#glass-${uid})`} />
          <rect
            x="90"
            y="108"
            width="40"
            height="54"
            rx="10"
            fill="#FFFCFF"
            fillOpacity="0.93"
            stroke={`url(#gold-${uid})`}
            strokeWidth="1.2"
          />
          <text
            x="110"
            y="126"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="2.2"
          >
            FADI
          </text>
          <rect x="94" y="135" width="32" height="18" rx="9" fill="#342344" />
          <text
            x="110"
            y="147.5"
            textAnchor="middle"
            fill="#FFFCFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9"
            fontWeight="700"
          >
            {shadeCode}
          </text>
        </g>
      )}

      {/* 3-6. COMPACTOS / MEDALHÕES (Pós, Blushes, Contornos, Iluminadores) */}
      {(category === 'pos' ||
        category === 'blushes' ||
        category === 'contornos' ||
        category === 'iluminadores') && (
        <g>
          {openView ? (
            <>
              {/* Tampa superior aberta com espelho */}
              <circle
                cx="110"
                cy="70"
                r="50"
                fill={`url(#shell-${uid})`}
                stroke={`url(#gold-${uid})`}
                strokeWidth="2.4"
              />
              <circle cx="110" cy="70" r="41" fill="#F3EEFA" stroke={`url(#gold-${uid})`} strokeWidth="1.2" />
              <path d="M84 52L126 94M95 44L134 83" stroke="#FFFCFF" strokeOpacity="0.65" strokeWidth="3" />
              {/* Dobradiça dourada */}
              <rect x="96" y="114" width="28" height="8" rx="4" fill={`url(#gold-${uid})`} />
              {/* Base inferior com o pó / blush em relevo */}
              <circle
                cx="110"
                cy="158"
                r="50"
                fill={`url(#shell-${uid})`}
                stroke={`url(#gold-${uid})`}
                strokeWidth="2.4"
              />
              <circle cx="110" cy="158" r="39" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1.5" />
              {/* Relevo floral gravado no próprio pó */}
              <circle cx="110" cy="158" r="24" fill="none" stroke="#FFFCFF" strokeOpacity="0.38" strokeWidth="1.1" />
              {renderCollectionMotif(110, 158, 0.9)}
            </>
          ) : (
            <>
              {/* Medalhão fechado com fecho de joia */}
              <circle cx="110" cy="34" r="7" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
              <circle
                cx="110"
                cy="115"
                r="74"
                fill={`url(#shell-${uid})`}
                stroke={`url(#gold-${uid})`}
                strokeWidth="3.2"
              />
              <circle
                cx="110"
                cy="115"
                r="63"
                fill="none"
                stroke={`url(#gold-${uid})`}
                strokeWidth="1.3"
                strokeDasharray="3 2.5"
              />
              <circle cx="110" cy="115" r="52" fill="#FFFCFF" fillOpacity="0.48" stroke={`url(#gold-${uid})`} strokeWidth="1.2" />
              {/* Aro interno exibindo a tonalidade do compacto */}
              <circle cx="110" cy="115" r="42" fill={shadeHex} fillOpacity="0.92" stroke={`url(#gold-${uid})`} strokeWidth="1.4" />
              <circle cx="110" cy="115" r="28" fill="#FFFCFF" fillOpacity="0.88" stroke={`url(#gold-${uid})`} strokeWidth="1" />
              {renderCollectionMotif(110, 104, 0.82)}
              <text
                x="110"
                y="129"
                textAnchor="middle"
                fill="#342344"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                FADI
              </text>
              {/* Fecho inferior */}
              <circle cx="110" cy="189" r="5.5" fill={`url(#gold-${uid})`} />
            </>
          )}
        </g>
      )}

      {/* 7. PALETA DE SOMBRAS — Livro encantado de contos de fadas */}
      {category === 'sombras' && (
        <g>
          {openView ? (
            <>
              {/* Livro aberto com espelho à esquerda e sombras à direita */}
              <rect
                x="22"
                y="54"
                width="176"
                height="116"
                rx="12"
                fill={`url(#shell-${uid})`}
                stroke={`url(#gold-${uid})`}
                strokeWidth="2.4"
              />
              <line x1="110" y1="56" x2="110" y2="168" stroke={`url(#gold-${uid})`} strokeWidth="2.4" />
              {/* Espelho ornamental */}
              <rect x="33" y="66" width="66" height="92" rx="10" fill="#F2ECF9" stroke={`url(#gold-${uid})`} strokeWidth="1.3" />
              <path d="M44 82L84 128M56 75L90 114" stroke="#FFFCFF" strokeWidth="3.5" strokeOpacity="0.7" />
              {/* Pans de sombra */}
              {(allShades.length ? allShades.slice(0, 6) : [
                { id: '1', hex: shadeHex, code: '01', name: '', description: '' },
                { id: '2', hex: '#DCCBFF', code: '02', name: '', description: '' },
                { id: '3', hex: '#D4AF6A', code: '03', name: '', description: '' },
                { id: '4', hex: '#C9899B', code: '04', name: '', description: '' },
                { id: '5', hex: '#6E4C85', code: '05', name: '', description: '' },
                { id: '6', hex: '#342344', code: '06', name: '', description: '' },
              ]).map((s, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const px = 123 + col * 34;
                const py = 70 + row * 30;
                return (
                  <g key={s.id || idx}>
                    <rect
                      x={px}
                      y={py}
                      width="26"
                      height="22"
                      rx="6"
                      fill={s.hex}
                      stroke={`url(#gold-${uid})`}
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}
            </>
          ) : (
            <>
              {/* Lombada e capa dura estilo livro mágico */}
              <rect
                x="48"
                y="32"
                width="124"
                height="156"
                rx="14"
                fill={`url(#shell-${uid})`}
                stroke={`url(#gold-${uid})`}
                strokeWidth="2.6"
              />
              <rect x="48" y="32" width="16" height="156" rx="6" fill={theme.accent} fillOpacity="0.85" />
              <rect
                x="72"
                y="44"
                width="88"
                height="132"
                rx="10"
                fill="none"
                stroke={`url(#gold-${uid})`}
                strokeWidth="1.2"
              />
              {/* Moldura central com cor principal da paleta */}
              <ellipse cx="116" cy="100" rx="28" ry="34" fill="#FFFCFF" fillOpacity="0.88" stroke={`url(#gold-${uid})`} strokeWidth="1.5" />
              {renderCollectionMotif(116, 94, 1.05)}
              <text
                x="116"
                y="122"
                textAnchor="middle"
                fill="#342344"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="14"
                fontWeight="700"
                letterSpacing="2.4"
              >
                FADI
              </text>
              {/* Pequenas pedras/swatches na base da capa */}
              <circle cx="96" cy="154" r="5" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1" />
              <circle cx="116" cy="154" r="5" fill={theme.primary} stroke={`url(#gold-${uid})`} strokeWidth="1" />
              <circle cx="136" cy="154" r="5" fill={theme.accent} stroke={`url(#gold-${uid})`} strokeWidth="1" />
            </>
          )}
        </g>
      )}

      {/* 8. BATONS — Tubo escultural dourado com arabescos e bala em formato pétala */}
      {category === 'batons' && (
        <g>
          {/* Bala do batom na cor escolhida */}
          <path
            d="M93 66L95 36C97 24 114 20 123 32L127 66Z"
            fill={shadeHex}
            stroke="#342344"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <path d="M101 32C108 26 118 28 122 36" fill="none" stroke="#FFFCFF" strokeOpacity="0.5" strokeWidth="1.8" />
          {/* Colar dourado */}
          <rect x="88" y="64" width="44" height="34" rx="4" fill={`url(#gold-${uid})`} />
          <path d="M94 74H126M94 88H126" stroke="#FFFCFF" strokeOpacity="0.45" strokeWidth="1" />
          {/* Base escultural com arabescos */}
          <rect
            x="82"
            y="98"
            width="56"
            height="94"
            rx="12"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.1"
          />
          <rect x="86" y="106" width="48" height="78" rx="8" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="1" />
          {renderCollectionMotif(110, 128, 0.85)}
          <text
            x="110"
            y="160"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="2.4"
          >
            FADI
          </text>
          <rect x="94" y="167" width="32" height="12" rx="6" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1" />
        </g>
      )}

      {/* 9. MÁSCARAS DE CÍLIOS — Varinha encantada com asas no topo */}
      {category === 'mascaras' && (
        <g>
          {/* Asas delicadas no topo da tampa */}
          <path d="M108 32C94 20 82 24 85 33C88 40 100 40 108 37Z" fill={theme.secondary} stroke={`url(#gold-${uid})`} strokeWidth="1.1" />
          <path d="M112 32C126 20 138 24 135 33C132 40 120 40 112 37Z" fill={theme.secondary} stroke={`url(#gold-${uid})`} strokeWidth="1.1" />
          <rect x="95" y="34" width="30" height="44" rx="8" fill={`url(#gold-${uid})`} />
          <rect
            x="91"
            y="78"
            width="38"
            height="114"
            rx="14"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2"
          />
          {renderCollectionMotif(110, 114, 0.8)}
          <text
            x="110"
            y="148"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="2.2"
          >
            FADI
          </text>
          <circle cx="110" cy="168" r="6" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1.2" />
        </g>
      )}

      {/* 10. PRODUTOS PARA SOBRANCELHAS — Lápis/gel fino floral dourado */}
      {category === 'sobrancelhas' && (
        <g>
          <polygon points="110,24 103,48 117,48" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1" />
          <rect x="99" y="48" width="22" height="122" rx="6" fill={`url(#shell-${uid})`} stroke={`url(#gold-${uid})`} strokeWidth="1.8" />
          <rect x="99" y="74" width="22" height="16" fill={`url(#gold-${uid})`} />
          {renderCollectionMotif(110, 112, 0.65)}
          <text
            x="110"
            y="144"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.6"
          >
            FADI
          </text>
          <rect x="101" y="170" width="18" height="24" rx="4" fill="#342344" stroke={`url(#gold-${uid})`} strokeWidth="1" />
        </g>
      )}

      {/* 11. KITS ESPECIAIS — Coffret tesouro com trio de itens */}
      {category === 'kits' && (
        <g>
          <rect
            x="38"
            y="58"
            width="144"
            height="122"
            rx="16"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.4"
          />
          <rect x="48" y="68" width="124" height="102" rx="10" fill="#FFFCFF" fillOpacity="0.65" stroke={`url(#gold-${uid})`} strokeWidth="1" />
          {/* Mini frasco + mini compacto + mini batom dentro do coffret */}
          <rect x="60" y="92" width="26" height="58" rx="7" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1.3" />
          <rect x="65" y="78" width="16" height="14" rx="4" fill={`url(#gold-${uid})`} />
          <circle cx="114" cy="122" r="22" fill={theme.secondary} stroke={`url(#gold-${uid})`} strokeWidth="1.6" />
          <circle cx="114" cy="122" r="14" fill={shadeHex} stroke={`url(#gold-${uid})`} strokeWidth="1" />
          <rect x="144" y="102" width="18" height="46" rx="5" fill={`url(#gold-${uid})`} />
          <path d="M147 102L149 86C151 82 157 82 159 88L160 102Z" fill={theme.accent} />
          <text
            x="110"
            y="161"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="12"
            fontWeight="700"
            letterSpacing="2.4"
          >
            FADI COFFRET
          </text>
        </g>
      )}

      {/* 12. CAIXAS DE PRESENTE — Caixa tesouro colecionável com laço e selo */}
      {category === 'caixas-presente' && (
        <g>
          <rect
            x="42"
            y="72"
            width="136"
            height="110"
            rx="14"
            fill={`url(#shell-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.4"
          />
          {/* Tampa da caixa */}
          <rect
            x="36"
            y="56"
            width="148"
            height="30"
            rx="10"
            fill={theme.primary}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.2"
          />
          {/* Fita de cetim vertical */}
          <rect x="100" y="56" width="20" height="126" fill={theme.secondary} stroke={`url(#gold-${uid})`} strokeWidth="1.1" />
          {/* Laço no topo */}
          <path d="M110 56C94 36 74 42 82 54C88 60 102 58 110 56Z" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="1.2" />
          <path d="M110 56C126 36 146 42 138 54C132 60 118 58 110 56Z" fill="#F7DDEB" stroke={`url(#gold-${uid})`} strokeWidth="1.2" />
          {/* Selo dourado FADI */}
          <circle cx="110" cy="128" r="24" fill="#FFFCFF" stroke={`url(#gold-${uid})`} strokeWidth="1.8" />
          {renderCollectionMotif(110, 120, 0.72)}
          <text
            x="110"
            y="141"
            textAnchor="middle"
            fill="#342344"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="2"
          >
            FADI
          </text>
        </g>
      )}
      </g>

      {studio && (
        <g mask={`url(#sil-${uid})`} style={{ pointerEvents: 'none' }}>
          {/* Volume: sombreamento conforme o formato da embalagem */}
          <rect x="0" y="0" width="220" height="220" fill={`url(#vol-${uid})`} />
          {/* Luz de estúdio vinda de cima */}
          <rect x="0" y="0" width="220" height="220" fill={`url(#top-${uid})`} />
          {/* Reflexo de softbox */}
          {vol.shape !== 'disc' && (
            <rect
              x={vol.x0 + (vol.x1 - vol.x0) * 0.16}
              y={vol.y0}
              width={Math.max(3, (vol.x1 - vol.x0) * 0.07)}
              height={vol.y1 - vol.y0}
              fill="#FFFFFF"
              opacity="0.32"
              filter={`url(#soft-${uid})`}
            />
          )}
        </g>
      )}
    </svg>
  );
};
