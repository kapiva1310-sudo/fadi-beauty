import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X, Sparkles } from 'lucide-react';
import { FadiLogo } from '../brand/FadiLogo';
import { useCart } from '../../context/CartContext';
import { useProfile } from '../../context/ProfileContext';
import { DEPTH_LABELS } from '../../data/skinTones';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { to: '/', label: 'Início' },
  { to: '/descubra-seu-tom', label: 'Descubra seu tom' },
  { to: '/teste-virtual', label: 'Teste virtual' },
  { to: '/loja', label: 'Maquiagens' },
  { to: '/colecoes', label: 'Coleções' },
  { to: '/sobre', label: 'Sobre a FADI' },
];

export const Header: React.FC = () => {
  const { totalCount, openDrawer } = useCart();
  const { skinProfile } = useProfile();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#D4AF6A]/30 bg-[#FFFCFF]/90 backdrop-blur-lg">
        {/* Barra superior de manifesto */}
        <div className="bg-[#342344] px-4 py-1.5 text-center text-[11px] sm:text-xs font-medium tracking-wide text-[#FFFCFF]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            <span>
              Beleza sem limites de tonalidade — Do alabastro ao ébano profundo.
            </span>
            {skinProfile && (
              <Link
                to="/descubra-seu-tom"
                className="ml-2 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFFCFF]/15 px-2.5 py-0.5 text-[11px] text-[#DCCBFF] hover:bg-[#FFFCFF]/25"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#FFFCFF]"
                  style={{ backgroundColor: skinProfile.estimatedHex }}
                />
                Seu tom: {DEPTH_LABELS[skinProfile.depth].label}
              </Link>
            )}
          </span>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Página inicial FADI" className="shrink-0">
            <FadiLogo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DCCBFF]/55 text-[#342344] font-semibold'
                      : 'text-[#342344]/80 hover:bg-[#F7DDEB]/45 hover:text-[#342344]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Pesquisar produtos"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCCBFF] bg-[#FFFCFF] px-3 py-2 text-xs font-medium text-[#342344] transition hover:border-[#D4AF6A] hover:bg-[#FDF8F4]"
            >
              <Search className="h-4 w-4 text-[#6A4D86]" />
              <span className="hidden sm:inline">Pesquisa</span>
            </button>

            <Link
              to="/conta"
              aria-label="Minha conta"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCCBFF] bg-[#FFFCFF] px-3 py-2 text-xs font-medium text-[#342344] transition hover:border-[#D4AF6A] hover:bg-[#FDF8F4]"
            >
              <User className="h-4 w-4 text-[#6A4D86]" />
              <span className="hidden sm:inline">Conta</span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Abrir carrinho com ${totalCount} itens`}
              className="relative inline-flex items-center gap-1.5 rounded-full bg-[#342344] px-3.5 py-2 text-xs font-semibold text-[#FFFCFF] shadow-sm transition hover:bg-[#4A3260]"
            >
              <ShoppingBag className="h-4 w-4 text-[#D4AF6A]" />
              <span className="hidden sm:inline">Carrinho</span>
              {totalCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F7DDEB] px-1 text-[11px] font-bold text-[#342344]">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex rounded-full border border-[#DCCBFF] p-2 text-[#342344] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {mobileOpen && (
          <nav
            className="border-t border-[#DCCBFF]/70 bg-[#FFFCFF] px-4 py-4 lg:hidden"
            aria-label="Navegação mobile"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#DCCBFF]/55 text-[#342344] font-semibold'
                        : 'text-[#342344]/85 hover:bg-[#F7DDEB]/45'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
