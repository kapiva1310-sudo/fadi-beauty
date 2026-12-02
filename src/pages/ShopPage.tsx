import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, RotateCcw, Sparkles } from 'lucide-react';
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

export const ShopPage: React.FC = () => {
  const { skinProfile, saveSkinProfile } = useProfile();

  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [depth, setDepth] = useState<SkinDepth | 'all'>('all');
  const [undertone, setUndertone] = useState<SkinUndertone | 'all'>('all');
  const [finish, setFinish] = useState<ProductFinish | 'all'>('all');
  const [brand, setBrand] = useState<string>('all');
  const [collection, setCollection] = useState<CollectionSlug | 'all'>('all');
  const [priceRange, setPriceRange] = useState<'all' | 'ate-120' | '121-200' | 'acima-200'>('all');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const uniqueFinishes = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.finish))),
    []
  );
  const uniqueBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brand))),
    []
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (collection !== 'all' && p.collection !== collection) return false;
      if (finish !== 'all' && p.finish !== finish) return false;
      if (brand !== 'all' && p.brand !== brand) return false;

      if (priceRange === 'ate-120' && p.price > 120) return false;
      if (priceRange === '121-200' && (p.price <= 120 || p.price > 200)) return false;
      if (priceRange === 'acima-200' && p.price <= 200) return false;

      if (depth !== 'all') {
        const hasDepth = p.shades.some((s) => s.depth === depth);
        if (!hasDepth) return false;
      }

      if (undertone !== 'all') {
        const hasUndertone = p.shades.some((s) => s.undertone === undertone);
        if (!hasUndertone) return false;
      }

      return true;
    });
  }, [category, collection, finish, brand, priceRange, depth, undertone]);

  const resetFilters = () => {
    setCategory('all');
    setDepth('all');
    setUndertone('all');
    setFinish('all');
    setBrand('all');
    setCollection('all');
    setPriceRange('all');
  };

  const applyMySkinFilter = () => {
    if (!skinProfile) return;
    setDepth(skinProfile.depth);
    setUndertone(skinProfile.undertone);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCCBFF]/70 pb-6">
        <div className="space-y-2">
          <span className="fadi-badge">Boutique FADI</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#342344]">
            Loja de maquiagens inclusivas
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#342344]/80">
            Embalagens colecionáveis com ampla escala de tons — atenção especial às peles muito
            claras e muito escuras em todas as coleções.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {skinProfile ? (
            <button type="button" onClick={applyMySkinFilter} className="fadi-btn-gold text-xs py-2.5 px-4">
              <Sparkles className="h-3.5 w-3.5" />
              Filtrar para meu tom ({DEPTH_LABELS[skinProfile.depth].label})
            </button>
          ) : (
            <Link to="/descubra-seu-tom" className="fadi-btn-secondary text-xs py-2.5 px-4">
              Descobrir meu tom primeiro
            </Link>
          )}
          <button
            type="button"
            onClick={() => setShowFiltersMobile((v) => !v)}
            className="fadi-btn-secondary text-xs py-2.5 px-4 lg:hidden"
          >
            <Filter className="h-3.5 w-3.5" />
            Filtros
          </button>
        </div>
      </div>

      {/* Categorias rápidas em pílulas */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
            category === 'all'
              ? 'bg-[#342344] text-[#FFFCFF]'
              : 'border border-[#DCCBFF] bg-[#FFFCFF] text-[#342344] hover:bg-[#F7DDEB]/50'
          }`}
        >
          Todas ({PRODUCTS.length})
        </button>
        {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
              category === cat
                ? 'bg-[#342344] text-[#FFFCFF]'
                : 'border border-[#DCCBFF] bg-[#FFFCFF] text-[#342344] hover:bg-[#F7DDEB]/50'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Barra lateral de filtros */}
        <aside
          className={`lg:col-span-3 space-y-5 rounded-3xl border border-[#D4AF6A]/40 bg-[#FFFCFF]/95 p-5 shadow-sm ${
            showFiltersMobile ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#DCCBFF] pb-3">
            <h2 className="font-display text-2xl font-bold text-[#342344]">Filtros</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6A4D86] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Limpar
            </button>
          </div>

          <div className="space-y-4 text-xs">
            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Coleção</span>
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value as CollectionSlug | 'all')}
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Todas as coleções</option>
                {COLLECTIONS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Profundidade de tom</span>
              <select
                value={depth}
                onChange={(e) => setDepth(e.target.value as SkinDepth | 'all')}
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Todas as profundidades</option>
                {(Object.keys(DEPTH_LABELS) as SkinDepth[]).map((d) => (
                  <option key={d} value={d}>
                    {DEPTH_LABELS[d].label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Subtom</span>
              <select
                value={undertone}
                onChange={(e) => setUndertone(e.target.value as SkinUndertone | 'all')}
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Todos os subtons</option>
                {(Object.keys(UNDERTONE_LABELS) as SkinUndertone[]).map((u) => (
                  <option key={u} value={u}>
                    {UNDERTONE_LABELS[u].label} ({UNDERTONE_LABELS[u].badge})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Acabamento</span>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value as ProductFinish | 'all')}
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Todos os acabamentos</option>
                {uniqueFinishes.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Faixa de preço</span>
              <select
                value={priceRange}
                onChange={(e) =>
                  setPriceRange(
                    e.target.value as 'all' | 'ate-120' | '121-200' | 'acima-200'
                  )
                }
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Qualquer valor</option>
                <option value="ate-120">Até R$ 120,00</option>
                <option value="121-200">R$ 121,00 a R$ 200,00</option>
                <option value="acima-200">Acima de R$ 200,00</option>
              </select>
            </label>

            <label className="block">
              <span className="font-semibold text-[#342344] block mb-1.5">Linha / Marca</span>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-xl border border-[#DCCBFF] bg-[#FDF8F4] px-3 py-2 text-[#342344]"
              >
                <option value="all">Todas as linhas FADI</option>
                {uniqueBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </aside>

        {/* Grade de produtos */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#342344]/75">
            <span>
              Exibindo <strong>{filteredProducts.length}</strong> produto(s)
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="fadi-card p-10 text-center space-y-3">
              <p className="font-display text-2xl font-bold text-[#342344]">
                Nenhum produto encontrado com esta combinação
              </p>
              <p className="text-sm text-[#342344]/75">
                Limpe alguns filtros para explorar toda a coleção inclusiva FADI.
              </p>
              <button type="button" onClick={resetFilters} className="fadi-btn-primary">
                Limpar todos os filtros
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {skinProfile && (
        <IdealMakeupSection profile={skinProfile} onChangeProfile={saveSkinProfile} compact />
      )}
    </div>
  );
};
