import React, { useMemo } from 'react';
import { isMobileViewport } from './Parallax';

interface SnowProps {
  /** Quantidade de flocos (poucos = mais elegante) */
  count?: number;
  className?: string;
}

/** Neve suave em CSS puro — leve, sem canvas, e desligada para quem prefere menos movimento. */
export const Snow: React.FC<SnowProps> = ({ count = 34, className = '' }) => {
  const flakes = useMemo(() => {
    // Pseudo-aleatório determinístico: a neve fica igual a cada visita
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const total = isMobileViewport() ? Math.round(count * 0.4) : count;
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: rand() * 100,
      size: 2 + rand() * 4,
      duration: 9 + rand() * 10,
      delay: -rand() * 18,
      drift: (rand() - 0.5) * 60,
      opacity: 0.35 + rand() * 0.5,
    }));
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="fadi-snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
