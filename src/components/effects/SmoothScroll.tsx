import { useEffect } from 'react';

/**
 * Rolagem suave com inércia (estilo “Lenis”), só para mouse/trackpad no desktop.
 * Mantém a rolagem nativa da janela — então `position: sticky`, âncoras e
 * leitores de tela continuam funcionando normalmente.
 */
export const useSmoothScroll = () => {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    const EASE = 0.1; // quanto menor, mais “macio”
    let target = window.scrollY;
    let current = window.scrollY;
    let animating = false;
    let rafId = 0;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    /** Se o mouse está sobre algo com rolagem própria (gaveta, modal, lista), não interfere */
    const hasOwnScroll = (el: Element | null, deltaY: number): boolean => {
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const canScroll = /(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight;
        if (canScroll) {
          const atTop = el.scrollTop <= 0;
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const loop = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        animating = false;
      }
      window.scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
      if (animating) rafId = window.requestAnimationFrame(loop);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return; // zoom do navegador
      if (document.body.style.overflow === 'hidden') return; // menu/gaveta aberto
      if (hasOwnScroll(e.target as Element, e.deltaY)) return;

      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (!animating) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      if (!animating) {
        animating = true;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    // Teclado, barra de rolagem, links de âncora: sincroniza sem brigar
    const onScroll = () => {
      if (!animating) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    // Troca de página: interrompe a inércia para não “puxar” a nova página
    const stop = () => {
      window.cancelAnimationFrame(rafId);
      animating = false;
      current = window.scrollY;
      target = window.scrollY;
    };

    window.addEventListener('fadi:stop-smooth-scroll', stop);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('fadi:stop-smooth-scroll', stop);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);
};
