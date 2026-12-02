import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { FadiLogo } from '../brand/FadiLogo';
import { useCart } from '../../context/CartContext';
import { CATEGORY_LABELS } from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import { ProductCategory } from '../../types';
import { SearchModal } from './SearchModal';


const MENU_GROUPS: { title: string; items: ProductCategory[] }[] = [
  { title: 'Pele', items: ['bases', 'corretivos', 'pos'] },
  { title: 'Bochechas', items: ['blushes', 'contornos', 'iluminadores'] },
  { title: 'Olhos & Lábios', items: ['sombras', 'mascaras', 'sobrancelhas', 'batons'] },
  { title: 'Presentes', items: ['kits', 'caixas-presente'] },
];

const NAV_LINKS = [
  { to: '/descubra-seu-tom', label: 'Descubra seu tom' },
  { to: '/teste-virtual', label: 'Teste virtual' },
  { to: '/colecoes', label: 'Coleções' },
  { to: '/sobre', label: 'Nossa história' },
];

export const Header: React.FC = () => {
  const { totalCount, openDrawer } = useCart();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-[#1E1428] after:transition-transform after:duration-300 ${
      isActive
        ? 'text-[#1E1428] after:scale-x-100'
        : 'text-[#1E1428]/85 hover:text-[#1E1428] after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF7F2] shadow-[0_1px_0_rgba(30,20,40,0.08)] lg:bg-[#FBF7F2]/90 lg:backdrop-blur-xl'
            : 'bg-[#FBF7F2]'
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        {/* Linha principal */}
        <div className="border-b border-[#1E1428]/[0.08]">
          <div className="mx-auto grid h-[72px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
            {/* Esquerda: navegação */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menu"
                className="-ml-2 inline-flex p-2 text-[#1E1428] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
                <button
                  type="button"
                  onMouseEnter={() => setMegaOpen(true)}
                  onClick={() => setMegaOpen((v) => !v)}
                  aria-expanded={megaOpen}
                  className={`inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    megaOpen || pathname.startsWith('/loja') || pathname.startsWith('/produto')
                      ? 'text-[#1E1428]'
                      : 'text-[#1E1428]/85 hover:text-[#1E1428]'
                  }`}
                >
                  Maquiagem
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {NAV_LINKS.slice(0, 3).map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={navLinkClass}
                    onMouseEnter={() => setMegaOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Centro: logo */}
            <Link to="/" aria-label="Página inicial FADI" className="justify-self-center">
              <FadiLogo size="sm" />
            </Link>

            {/* Direita: ações */}
            <div className="flex items-center justify-end gap-0.5 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Pesquisar produtos"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1E1428] transition hover:bg-[#1E1428]/[0.05]"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </button>
              <Link
                to="/conta"
                aria-label="Minha conta"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-[#1E1428] transition hover:bg-[#1E1428]/[0.05] sm:inline-flex"
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </Link>
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Abrir sacola com ${totalCount} itens`}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1E1428] transition hover:bg-[#1E1428]/[0.05]"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
                {totalCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#1E1428] px-1 text-[10px] font-bold text-[#FBF7F2]">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden origin-top border-b border-[#1E1428]/[0.08] bg-[#FBF7F2] shadow-lift transition-all duration-300 lg:block ${
            megaOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
          onMouseEnter={() => setMegaOpen(true)}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-10">
            <div className="col-span-7 grid grid-cols-4 gap-6">
              {MENU_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-luxe text-[#A67C37]">
                    {group.title}
                  </p>
                  <ul className="space-y-2.5">
                    {group.items.map((cat) => (
                      <li key={cat}>
                        <Link
                          to={`/loja?categoria=${cat}`}
                          className="text-sm text-[#1E1428]/90 transition hover:text-[#1E1428] hover:underline underline-offset-4"
                        >
                          {CATEGORY_LABELS[cat]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-4 mt-2 flex items-center gap-6 border-t border-[#1E1428]/[0.08] pt-5">
                <Link to="/loja" className="fadi-link">
                  Ver todos os produtos <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/ajuda" className="text-sm text-[#1E1428]/80 hover:text-[#1E1428]">
                  Trocas & entregas
                </Link>
              </div>
            </div>

            <div className="col-span-5 grid grid-cols-3 gap-3">
              {COLLECTIONS.map((c) => (
                <Link
                  key={c.slug}
                  to={`/colecoes/${c.slug}`}
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-xl p-4"
                  style={{
                    background: `linear-gradient(160deg, ${c.palette[1]?.hex ?? '#DCCBFF'} 0%, ${
                      c.palette[0]?.hex ?? '#B69AE8'
                    } 55%, ${c.palette[2]?.hex ?? '#342344'} 130%)`,
                  }}
                >
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1E1428]/55 via-transparent to-transparent transition-opacity group-hover:opacity-80" />
                  <span className="relative text-[10px] font-semibold uppercase tracking-luxe text-white/80">
                    Coleção
                  </span>
                  <span className="relative font-display text-xl font-medium leading-tight text-white">
                    {c.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile em gaveta */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? 'visible' : 'invisible'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-[#1E1428]/40 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-[#FBF7F2] shadow-lift transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label="Navegação mobile"
        >
          <div className="flex items-center justify-between border-b border-[#1E1428]/[0.08] px-5 py-4">
            <FadiLogo size="sm" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="p-2 text-[#1E1428]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <Link
              to="/loja"
              className="flex items-center justify-between border-b border-[#1E1428]/[0.08] py-4 font-display text-2xl"
            >
              Todos os produtos <ArrowRight className="h-4 w-4" />
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between border-b border-[#1E1428]/[0.08] py-4 font-display text-2xl"
              >
                {item.label} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6">
              {MENU_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-luxe text-[#A67C37]">
                    {group.title}
                  </p>
                  <ul className="space-y-2">
                    {group.items.map((cat) => (
                      <li key={cat}>
                        <Link
                          to={`/loja?categoria=${cat}`}
                          className="text-sm text-[#1E1428]/90"
                        >
                          {CATEGORY_LABELS[cat]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#1E1428]/[0.08] text-center text-xs font-medium">
            <Link to="/conta" className="py-4">Minha conta</Link>
            <Link to="/ajuda" className="border-x border-[#1E1428]/[0.08] py-4">Ajuda</Link>
            <button type="button" onClick={() => { setMobileOpen(false); openDrawer(); }} className="py-4">
              Sacola ({totalCount})
            </button>
          </div>
        </nav>
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
