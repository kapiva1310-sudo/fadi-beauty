import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CATEGORY_LABELS, PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { DEPTH_LABELS, UNDERTONE_LABELS } from '../data/skinTones';
import { useProfile } from '../context/ProfileContext';
import {
  CollectionSlug,
  ProductCategory,
  ProductFinish,
  SkinDepth,
  SkinUndertone,
} from '../types';
import { ProductCard } from '../components/features/ProductCard';
import { IdealMakeupSection } from '../components/features/IdealMakeupSection';

type PriceRange = 'all' | 'ate-120' | '121-200' | 'acima-200';
type SortKey = 'destaque' | 'menor-preco' | 'maior-preco' | 'mais-tons' | 'nome';

const SORT_LABELS: Record<SortKey, string> = {
  destaque: 'Em destaque',
  'menor-preco': 'Menor preço',
  'maior-preco': 'Maior preço',
  'mais-tons': 'Mais tons',
  nome: 'Nome (A–Z)',
};

const PRICE_LABELS: Record<Exclude<PriceRange, 'all'>, string> = {
  'ate-120': 'Até R$ 120',
  '121-200': 'R$ 121 a R$ 200',
  'acima-200': 'Acima de R$ 200',
};

const CATEGORY_KEYS = Object.keys(CATEGORY_LABELS) as ProductCategory[];

const isCategory = (v: string | null): v is ProductCategory =>
  !!v && (CATEGORY_KEYS as string[]).includes(v);
const isCollection = (v: string | null): v is CollectionSlug =>
  !!v && COLLECTIONS.some((c) => c.slug === v);

/** Grupo de filtro recolhível com opções em lista */
const FilterGroup: React.FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#1E1428]/[0.08] py-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-[11px] font-semibold uppercase tracking-luxe text-[#1E1428]">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-[#1E1428]/70 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="mt-4 space-y-1">{children}</div>}
    </div>
  );
};

const FilterOption: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  swatch?: string;
}> = ({ active, onClick, children, swatch }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition ${
      active ? 'font-semibold text-[#1E1428]' : 'text-[#1E1428]/80 hover:text-[#1E1428]'
    }`}
  >
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
        active ? 'border-[#1E1428] bg-[#1E1428]' : 'border-[#1E1428]/25'
      }`}
    >
      {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
    </span>
    {swatch && (
      <span className="h-3.5 w-3.5 rounded-full ring-1 ring-[#1E1428]/10" style={{ backgroundColor: swatch }} />
    )}
    <span className="truncate">{children}</span>
  </button>
);

export const ShopPage: React.FC = () => {
  const { skinProfile, saveSkinProfile } = useProfile();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCategory = searchParams.get('categoria');
  const paramCollection = searchParams.get('colecao');

  const [category, setCategoryState] = useState<ProductCategory | 'all'>(
    isCategory(paramCategory) ? paramCategory : 'all'
  );
  const [collection, setCollectionState] = useState<CollectionSlug | 'all'>(
    isCollection(paramCollection) ? paramCollection : 'all'
  );
  const [depth, setDepth] = useState<SkinDepth | 'all'>('all');
  const [undertone, setUndertone] = useState<SkinUndertone | 'all'>('all');
  const [finish, setFinish] = useState<ProductFinish | 'all'>('all');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sort, setSort] = useState<SortKey>('destaque');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Mantém a URL e o estado sincronizados (links do menu e do rodapé)
  useEffect(() => {
    setCategoryState(isCategory(paramCategory) ? paramCategory : 'all');
  }, [paramCategory]);
  useEffect(() => {
    setCollectionState(isCollection(paramCollection) ? paramCollection : 'all');
  }, [paramCollection]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const setCategory = (v: ProductCategory | 'all') => {
    setCategoryState(v);
    updateParam('categoria', v);
  };
  const setCollection = (v: CollectionSlug | 'all') => {
    setCollectionState(v);
    updateParam('colecao', v);
  };

  const uniqueFinishes = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.finish))),
    []
  );

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (collection !== 'all' && p.collection !== collection) return false;
      if (finish !== 'all' && p.finish !== finish) return false;
      if (priceRange === 'ate-120' && p.price > 120) return false;
      if (priceRange === '121-200' && (p.price <= 120 || p.price > 200)) return false;
      if (priceRange === 'acima-200' && p.price <= 200) return false;
      if (depth !== 'all' && !p.shades.some((s) => s.depth === depth)) return false;
      if (undertone !== 'all' && !p.shades.some((s) => s.undertone === undertone)) return false;
      return true;
    });

    const sorted = [...list];
    if (sort === 'menor-preco') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'maior-preco') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'mais-tons') sorted.sort((a, b) => b.shades.length - a.shades.length);
    if (sort === 'nome') sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    return sorted;
  }, [category, collection, finish, priceRange, depth, undertone, sort]);

  const resetFilters = () => {
    setDepth('all');
    setUndertone('all');
    setFinish('all');
    setPriceRange('all');
    setCategoryState('all');
    setCollectionState('all');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const applyMySkinFilter = () => {
    if (!skinProfile) return;
    setDepth(skinProfile.depth);
    setUndertone(skinProfile.undertone);
  };

  const activeChips: { label: string; clear: () => void }[] = [];
  if (collection !== 'all')
    activeChips.push({
      label: COLLECTIONS.find((c) => c.slug === collection)?.name ?? collection,
      clear: () => setCollection('all'),
    });
  if (depth !== 'all') activeChips.push({ label: DEPTH_LABELS[depth].label, clear: () => setDepth('all') });
  if (undertone !== 'all')
    activeChips.push({ label: `Subtom ${UNDERTONE_LABELS[undertone].label}`, clear: () => setUndertone('all') });
  if (finish !== 'all') activeChips.push({ label: finish, clear: () => setFinish('all') });
  if (priceRange !== 'all') activeChips.push({ label: PRICE_LABELS[priceRange], clear: () => setPriceRange('all') });

  const heading = category === 'all' ? 'Todos os produtos' : CATEGORY_LABELS[category];

  const filtersPanel = (
    <>
      <FilterGroup title="Coleção">
        <FilterOption active={collection === 'all'} onClick={() => setCollection('all')}>
          Todas as coleções
        </FilterOption>
        {COLLECTIONS.map((c) => (
          <FilterOption
            key={c.slug}
            active={collection === c.slug}
            onClick={() => setCollection(c.slug)}
            swatch={c.palette[0]?.hex}
          >
            {c.name}
          </FilterOption>
        ))}
      </FilterGroup>

      <FilterGroup title="Profundidade do tom">
        <FilterOption active={depth === 'all'} onClick={() => setDepth('all')}>
          Todas
        </FilterOption>
        {(Object.keys(DEPTH_LABELS) as SkinDepth[]).map((d) => (
          <FilterOption key={d} active={depth === d} onClick={() => setDepth(d)}>
            {DEPTH_LABELS[d].label}
          </FilterOption>
        ))}
      </FilterGroup>

      <FilterGroup title="Subtom">
        <FilterOption active={undertone === 'all'} onClick={() => setUndertone('all')}>
          Todos
        </FilterOption>
        {(Object.keys(UNDERTONE_LABELS) as SkinUndertone[]).map((u) => (
          <FilterOption key={u} active={undertone === u} onClick={() => setUndertone(u)}>
            {UNDERTONE_LABELS[u].label}
            <span className="ml-1 text-[#1E1428]/60">· {UNDERTONE_LABELS[u].badge}</span>
          </FilterOption>
        ))}
      </FilterGroup>

      <FilterGroup title="Acabamento" defaultOpen={false}>
        <FilterOption active={finish === 'all'} onClick={() => setFinish('all')}>
          Todos
        </FilterOption>
        {uniqueFinishes.map((f) => (
          <FilterOption key={f} active={finish === f} onClick={() => setFinish(f)}>
            {f}
          </FilterOption>
        ))}
      </FilterGroup>

      <FilterGroup title="Preço" defaultOpen={false}>
        <FilterOption active={priceRange === 'all'} onClick={() => setPriceRange('all')}>
          Qualquer valor
        </FilterOption>
        {(Object.keys(PRICE_LABELS) as Exclude<PriceRange, 'all'>[]).map((p) => (
          <FilterOption key={p} active={priceRange === p} onClick={() => setPriceRange(p)}>
            {PRICE_LABELS[p]}
          </FilterOption>
        ))}
      </FilterGroup>
    </>
  );

  return (
    <div>
      {/* Cabeçalho da loja */}
      <section className="border-b border-[#1E1428]/[0.08]">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-14">
          <nav className="text-xs text-[#1E1428]/70" aria-label="Trilha de navegação">
            <Link to="/" className="hover:text-[#1E1428]">Início</Link>
            <span className="mx-2">/</span>
            <Link to="/loja" className="hover:text-[#1E1428]">Loja</Link>
            {category !== 'all' && (
              <>
                <span className="mx-2">/</span>
                <span className="text-[#1E1428]/90">{heading}</span>
              </>
            )}
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-headline text-4xl font-medium leading-[1.08] text-[#1E1428] sm:text-5xl">
                {heading}
              </h1>
            </div>

            {skinProfile ? (
              <button
                type="button"
                onClick={applyMySkinFilter}
                className="inline-flex items-center gap-3 self-start rounded-full border border-[#1E1428]/10 bg-white py-2 pl-2 pr-5 text-sm font-medium text-[#1E1428] shadow-soft transition hover:shadow-lift lg:self-auto"
              >
                <span
                  className="h-8 w-8 rounded-full ring-2 ring-white"
                  style={{ backgroundColor: skinProfile.estimatedHex }}
                />
                Mostrar o que combina com meu tom
              </button>
            ) : (
              <Link
                to="/descubra-seu-tom"
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#1E1428]/10 bg-white px-5 py-3 text-sm font-medium text-[#1E1428] shadow-soft transition hover:shadow-lift lg:self-auto"
              >
                <Sparkles className="h-4 w-4 text-[#A67C37]" />
                Não sabe seu tom? Descubra em 2 minutos
              </Link>
            )}
          </div>

          {/* Categorias */}
          <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                category === 'all'
                  ? 'bg-[#1E1428] text-white'
                  : 'border border-[#1E1428]/15 bg-white text-[#1E1428]/85 hover:border-[#1E1428]/40'
              }`}
            >
              Todos
            </button>
            {CATEGORY_KEYS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  category === cat
                    ? 'bg-[#1E1428] text-white'
                    : 'border border-[#1E1428]/15 bg-white text-[#1E1428]/85 hover:border-[#1E1428]/40'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Filtros — desktop */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <div className="flex items-center justify-between pb-2">
                <p className="font-display text-2xl font-medium">Filtrar</p>
                {activeChips.length > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-medium text-[#1E1428]/80 underline underline-offset-4 hover:text-[#1E1428]"
                  >
                    Limpar tudo
                  </button>
                )}
              </div>
              {filtersPanel}
            </div>
          </aside>

          {/* Produtos */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E1428]/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E1428]/15 bg-white px-4 py-2 text-xs font-semibold lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filtros {activeChips.length > 0 && `(${activeChips.length})`}
                </button>
                <p className="text-sm text-[#1E1428]/80">
                  <strong className="font-semibold text-[#1E1428]">{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'produto' : 'produtos'}
                </p>
              </div>

              <label className="flex items-center gap-2 text-sm text-[#1E1428]/80">
                Ordenar por
                <span className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="appearance-none rounded-full border border-[#1E1428]/15 bg-white py-2 pl-4 pr-9 text-sm font-medium text-[#1E1428] focus:outline-none focus:ring-2 focus:ring-[#DCCBFF]"
                  >
                    {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                      <option key={k} value={k}>
                        {SORT_LABELS[k]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E1428]/70" />
                </span>
              </label>
            </div>

            {activeChips.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1428]/[0.06] px-3 py-1.5 text-xs font-medium text-[#1E1428] transition hover:bg-[#1E1428]/10"
                  >
                    {chip.label}
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-[#1E1428]/15 p-14 text-center">
                <p className="font-display text-3xl font-medium text-[#1E1428]">
                  Nenhum produto com essa combinação.
                </p>
                <p className="mt-2 text-sm text-[#1E1428]/80">
                  Remova alguns filtros para explorar toda a linha FADI.
                </p>
                <button type="button" onClick={resetFilters} className="fadi-btn-primary mt-6">
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>

        {skinProfile && (
          <div className="mt-24">
            <IdealMakeupSection profile={skinProfile} onChangeProfile={saveSkinProfile} compact />
          </div>
        )}
      </div>

      {/* Gaveta de filtros — mobile */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawerOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-[#1E1428]/40 transition-opacity ${drawerOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-[#FBF7F2] transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#1E1428]/[0.08] px-5 py-4">
            <p className="font-display text-2xl font-medium">Filtrar</p>
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Fechar filtros" className="p-2">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5">{filtersPanel}</div>
          <div className="grid grid-cols-2 gap-3 border-t border-[#1E1428]/[0.08] p-4">
            <button type="button" onClick={resetFilters} className="fadi-btn-secondary !px-4">
              Limpar
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className="fadi-btn-primary !px-4">
              Ver {filteredProducts.length}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
