import React, { useId, useMemo } from 'react';

/* ==========================================================================
   Decoração de Natal FADI — presente, azevinho, bolas e pisca-pisca.
   Tudo em SVG leve, sem imagens externas.
   ========================================================================== */

const uidOf = (raw: string) => raw.replace(/[^a-zA-Z0-9]/g, '');

/** Caixa de presente clássica: vermelha, com fita e laço dourados */
export const ChristmasGift: React.FC<{ className?: string }> = ({ className = '' }) => {
  const id = uidOf(useId());
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Caixa de presente de Natal">
      <defs>
        <linearGradient id={`front-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9E1B22" />
          <stop offset="45%" stopColor="#D0262E" />
          <stop offset="100%" stopColor="#8A161C" />
        </linearGradient>
        <linearGradient id={`lid-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0353C" />
          <stop offset="100%" stopColor="#A81C23" />
        </linearGradient>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF1C2" />
          <stop offset="40%" stopColor="#E3B85A" />
          <stop offset="100%" stopColor="#A9792B" />
        </linearGradient>
        <linearGradient id={`goldV-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B8862F" />
          <stop offset="45%" stopColor="#F6D88A" />
          <stop offset="100%" stopColor="#A9792B" />
        </linearGradient>
        <radialGradient id={`shadow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sombra */}
      <ellipse cx="120" cy="214" rx="78" ry="9" fill={`url(#shadow-${id})`} />

      {/* Corpo */}
      <rect x="50" y="100" width="140" height="110" rx="6" fill={`url(#front-${id})`} />
      {/* Sombra da tampa sobre o corpo */}
      <rect x="50" y="100" width="140" height="10" fill="#000" opacity="0.18" />
      {/* Fita vertical */}
      <rect x="110" y="100" width="20" height="110" fill={`url(#goldV-${id})`} />

      {/* Tampa */}
      <rect x="42" y="78" width="156" height="28" rx="5" fill={`url(#lid-${id})`} />
      <rect x="42" y="78" width="156" height="6" rx="3" fill="#FFFFFF" opacity="0.18" />
      <rect x="108" y="78" width="24" height="28" fill={`url(#goldV-${id})`} />

      {/* Laço */}
      <path
        d="M120 80 C 96 46, 58 52, 70 74 C 78 88, 104 84, 120 80 Z"
        fill={`url(#gold-${id})`}
        stroke="#9C6F24"
        strokeWidth="1.2"
      />
      <path
        d="M120 80 C 144 46, 182 52, 170 74 C 162 88, 136 84, 120 80 Z"
        fill={`url(#gold-${id})`}
        stroke="#9C6F24"
        strokeWidth="1.2"
      />
      <path d="M118 82 L 100 112 L 108 110 L 112 118 L 122 84 Z" fill="#C99A45" />
      <path d="M122 82 L 140 112 L 132 110 L 128 118 L 118 84 Z" fill="#D9AE58" />
      <ellipse cx="120" cy="80" rx="11" ry="9" fill={`url(#gold-${id})`} stroke="#9C6F24" strokeWidth="1.2" />
      <ellipse cx="116" cy="77" rx="4" ry="2.5" fill="#FFF6D8" opacity="0.8" />

      {/* Brilho lateral */}
      <rect x="58" y="114" width="6" height="88" rx="3" fill="#FFFFFF" opacity="0.14" />

      {/* Etiqueta */}
      <g transform="rotate(-12 165 150)">
        <path d="M150 140 h28 a4 4 0 0 1 4 4 v20 a4 4 0 0 1 -4 4 h-28 l-8 -14 z" fill="#FBF7F2" />
        <circle cx="151" cy="154" r="2" fill="#B8862F" />
        <text x="166" y="158" textAnchor="middle" fontSize="9" fontFamily="Jost, sans-serif" fill="#1E1428">
          FADI
        </text>
      </g>
    </svg>
  );
};

/** Raminho de azevinho (folhas verdes + frutinhas vermelhas) */
export const Holly: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
    <path
      d="M58 46 C 44 30, 22 34, 6 20 C 10 30, 4 34, 10 40 C 6 46, 12 50, 10 56 C 26 52, 44 58, 58 46 Z"
      fill="#1F5C3A"
    />
    <path d="M58 46 C 40 42, 24 40, 8 24" fill="none" stroke="#D4AF6A" strokeWidth="1" opacity="0.7" />
    <path
      d="M62 46 C 76 28, 98 30, 114 14 C 110 24, 116 30, 110 36 C 114 42, 108 46, 112 52 C 96 50, 78 58, 62 46 Z"
      fill="#2A7048"
    />
    <path d="M62 46 C 80 40, 96 34, 112 18" fill="none" stroke="#D4AF6A" strokeWidth="1" opacity="0.7" />
    <circle cx="54" cy="54" r="8" fill="#C8202A" />
    <circle cx="66" cy="56" r="8" fill="#B0161F" />
    <circle cx="60" cy="44" r="8" fill="#D62A33" />
    <circle cx="57" cy="41" r="2.4" fill="#FFFFFF" opacity="0.7" />
    <circle cx="51" cy="51" r="2" fill="#FFFFFF" opacity="0.6" />
    <circle cx="63" cy="53" r="2" fill="#FFFFFF" opacity="0.6" />
  </svg>
);

/** Bola de Natal pendurada num fio dourado (balança suavemente) */
export const Bauble: React.FC<{ color: string; length?: number; className?: string; delay?: number }> = ({
  color,
  length = 60,
  className = '',
  delay = 0,
}) => {
  const id = uidOf(useId());
  return (
    <svg
      viewBox={`0 0 40 ${length + 40}`}
      className={`fadi-bauble ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`b-${id}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="18%" stopColor={color} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <line x1="20" y1="0" x2="20" y2={length} stroke="#D4AF6A" strokeWidth="1" />
      <rect x="15" y={length} width="10" height="6" rx="1.5" fill="#D4AF6A" />
      <circle cx="20" cy={length + 22} r="16" fill={color} />
      <circle cx="20" cy={length + 22} r="16" fill={`url(#b-${id})`} />
    </svg>
  );
};

/** Estrelinhas e flocos dourados espalhados no fundo */
export const GoldSparkleField: React.FC<{ className?: string }> = ({ className = '' }) => {
  const points = useMemo(() => {
    let seed = 11;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: 26 }, (_, i) => ({
      i,
      x: rand() * 100,
      y: rand() * 100,
      s: 0.5 + rand() * 1.1,
      star: rand() > 0.55,
      o: 0.25 + rand() * 0.5,
    }));
  }, []);

  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      {points.map((p) => (
        <svg key={p.i} x={`${p.x}%`} y={`${p.y}%`} overflow="visible">
          {p.star ? (
            <path
              d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"
              fill="#EDD8AA"
              opacity={p.o}
              transform={`scale(${p.s})`}
              className="fadi-twinkle"
              style={{ animationDelay: `${(p.i % 7) * 0.6}s` }}
            />
          ) : (
            <circle r={1.2 * p.s} fill="#FFFFFF" opacity={p.o * 0.8} />
          )}
        </svg>
      ))}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   Pisca-pisca “fio de fada”: fio dourado fininho com luzinhas quentes,
   em meia-lua no canto superior direito da tela
   -------------------------------------------------------------------------- */
const FAIRY_COLORS = ['#FFD66B', '#FFC94A', '#FFE7A0', '#FFB84D'];

export const ChristmasLights: React.FC = () => {
  const size = 280;
  const cx = size; // canto direito
  const cy = 0; // topo

  const strands = useMemo(() => {
    // Dois fios levemente entrelaçados, como um cordão de luzes de fada
    const make = (R: number, count: number, sagAmp: number, phase: number) => {
      const pts = Array.from({ length: count }, (_, i) => {
        const t = (i / (count - 1)) * (Math.PI / 2);
        return { x: cx - R * Math.cos(t), y: cy + R * Math.sin(t), t };
      });
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const tm = (pts[i - 1].t + pts[i].t) / 2;
        const sag = R + sagAmp * (i % 2 === phase ? 1 : -0.4);
        const mx = cx - sag * Math.cos(tm);
        const my = cy + sag * Math.sin(tm);
        d += ` Q ${mx.toFixed(1)} ${my.toFixed(1)} ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
      }
      return { d, pts: pts.slice(1, -1) };
    };
    return [make(236, 15, 10, 0), make(226, 13, 9, 1)];
  }, [cx, cy]);

  const lights = useMemo(() => {
    let seed = 3;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return strands.flatMap((st, si) =>
      st.pts.map((p, i) => ({
        key: `${si}-${i}`,
        x: p.x,
        y: p.y,
        r: 1.6 + rand() * 1.1,
        color: FAIRY_COLORS[Math.floor(rand() * FAIRY_COLORS.length)],
        delay: rand() * 3,
        duration: 1.8 + rand() * 2.4,
      }))
    );
  }, [strands]);

  return (
    <div
      className="pointer-events-none absolute right-0 top-[72px] z-30 lg:fixed h-[110px] w-[110px] sm:h-[180px] sm:w-[180px] lg:h-[250px] lg:w-[250px]"
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="fadi-fairy-wire" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3DFA6" />
            <stop offset="50%" stopColor="#C99A45" />
            <stop offset="100%" stopColor="#E8C878" />
          </linearGradient>
          <radialGradient id="fadi-fairy-glow">
            <stop offset="0%" stopColor="#FFC94A" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#FFB23C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFB23C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {strands.map((st, i) => (
          <path
            key={i}
            d={st.d}
            fill="none"
            stroke="url(#fadi-fairy-wire)"
            strokeWidth={i === 0 ? 1.1 : 0.8}
            strokeLinecap="round"
            opacity={i === 0 ? 0.95 : 0.7}
          />
        ))}

        {lights.map((l) => (
          <g key={l.key} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)})`}>
            <circle
              r={l.r * 5.5}
              fill="url(#fadi-fairy-glow)"
              className="fadi-fairy-glow"
              style={{ animationDelay: `${l.delay}s`, animationDuration: `${l.duration}s` }}
            />
            <circle
              r={l.r}
              fill={l.color}
              stroke="#B8862F"
              strokeOpacity="0.55"
              strokeWidth="0.5"
              className="fadi-fairy-core"
              style={{ animationDelay: `${l.delay}s`, animationDuration: `${l.duration}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
