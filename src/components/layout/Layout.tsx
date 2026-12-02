import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { useSmoothScroll } from '../effects/SmoothScroll';
import { SeoManager } from './SeoManager';
import { ChristmasLights } from '../features/ChristmasDecor';
import { isChristmasActive } from '../../data/christmas';

const REVEAL_SELECTOR = '.fadi-eyebrow, .fadi-section-title, [data-reveal]';

/** Anima títulos e cartões com um leve "fade up" quando entram na tela. */
const useScrollReveal = (key: string) => {
  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (el.dataset.revealBound) return;
        el.dataset.revealBound = '1';
        const rect = el.getBoundingClientRect();
        // Elementos já visíveis no carregamento não são escondidos
        if (rect.top < window.innerHeight * 0.92) return;
        el.classList.add('reveal-init');
        io.observe(el);
      });
    };

    observeAll();
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [key]);
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  useSmoothScroll();
  useScrollReveal(pathname);

  return (
    <div className="min-h-screen flex flex-col enchanted-bg">
      <SeoManager />
      <Header />
      {isChristmasActive() && <ChristmasLights />}
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
};
