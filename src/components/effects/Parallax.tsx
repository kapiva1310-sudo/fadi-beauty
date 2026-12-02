import React, { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Celulares e tablets: os efeitos de rolagem em JavaScript ficam desligados
 * para a página rolar lisa (o layout continua igual, só sem o movimento extra).
 */
export const isMobileViewport = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(max-width: 1023px), (pointer: coarse)').matches;

const motionDisabled = () => prefersReducedMotion() || isMobileViewport();

/* --------------------------------------------------------------------------
   Gerenciador único de rolagem: um só listener + requestAnimationFrame
   para todas as camadas de parallax da página (leve e sem travamentos).
   -------------------------------------------------------------------------- */
type Layer = { el: HTMLElement; apply: (rect: DOMRect, vh: number) => void; useSelf?: boolean };
const layers = new Set<Layer>();
let ticking = false;
let listening = false;

const update = () => {
  ticking = false;
  const vh = window.innerHeight;
  layers.forEach(({ el, apply, useSelf }) => {
    const ref = useSelf ? el : el.parentElement ?? el;
    const rect = ref.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) return; // fora da tela: não calcula
    apply(rect, vh);
  });
};

const onScroll = () => {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(update);
  }
};

const register = (layer: Layer) => {
  layers.add(layer);
  if (!listening) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    listening = true;
  }
  onScroll();
  return () => {
    layers.delete(layer);
    if (layers.size === 0 && listening) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      listening = false;
    }
  };
};

interface ParallaxProps {
  /** Velocidade relativa à rolagem. Positivo sobe mais rápido, negativo desce. Ex.: 0.15 */
  speed?: number;
  axis?: 'y' | 'x';
  /** Rotação em graus por pixel rolado (efeito sutil). Ex.: 0.01 */
  rotate?: number;
  /** Aumento de escala máximo quando centralizado. Ex.: 0.06 */
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Camada que se move em velocidade diferente da página durante a rolagem. */
export const Parallax: React.FC<ParallaxProps> = ({
  speed = 0.15,
  axis = 'y',
  rotate = 0,
  scale = 0,
  className = '',
  style,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionDisabled()) return;
    return register({
      el,
      apply: (rect, vh) => {
        // Distância do centro do bloco até o centro da janela
        const delta = rect.top + rect.height / 2 - vh / 2;
        const move = -delta * speed;
        const translate = axis === 'y' ? `0, ${move.toFixed(1)}px, 0` : `${move.toFixed(1)}px, 0, 0`;
        const rot = rotate ? ` rotate(${(-delta * rotate).toFixed(2)}deg)` : '';
        const sc = scale
          ? ` scale(${(1 + Math.max(0, 1 - Math.abs(delta) / vh) * scale).toFixed(3)})`
          : '';
        el.style.transform = `translate3d(${translate})${rot}${sc}`;
      },
    });
  }, [speed, axis, rotate, scale]);

  return (
    <div ref={ref} className={`${motionDisabled() ? '' : 'will-change-transform'} ${className}`} style={style}>
      {children}
    </div>
  );
};

interface RevealProps {
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li';
  children?: React.ReactNode;
}

/** Revela o conteúdo com um leve “fade up” quando entra na tela. */
export const Reveal: React.FC<RevealProps> = ({ delay = 0, className = '', as = 'div', children }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={`transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

interface ScrollZoomProps {
  /** Escala inicial quando o bloco aparece na parte de baixo da tela. Ex.: 0.88 */
  from?: number;
  /** Arredondamento inicial dos cantos, em px, que diminui até `toRadius` */
  fromRadius?: number;
  toRadius?: number;
  className?: string;
  children?: React.ReactNode;
}

/** “Zoom-in” ao rolar: o bloco cresce suavemente até o tamanho real ao entrar na tela. */
export const ScrollZoom: React.FC<ScrollZoomProps> = ({
  from = 0.88,
  fromRadius = 48,
  toRadius = 32,
  className = '',
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionDisabled()) return;
    return register({
      el,
      useSelf: true,
      apply: (rect, vh) => {
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
        const eased = 1 - Math.pow(1 - progress, 3);
        const scale = from + (1 - from) * eased;
        const radius = fromRadius + (toRadius - fromRadius) * eased;
        el.style.transform = `scale(${scale.toFixed(4)})`;
        el.style.borderRadius = `${radius.toFixed(1)}px`;
      },
    });
  }, [from, fromRadius, toRadius]);

  return (
    <div
      ref={ref}
      className={`origin-center overflow-hidden ${motionDisabled() ? '' : 'will-change-transform'} ${className}`}
    >
      {children}
    </div>
  );
};
