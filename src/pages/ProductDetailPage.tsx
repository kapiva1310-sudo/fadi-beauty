import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Heart,
  Package,
  ShoppingBag,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { CATEGORY_LABELS, PRODUCTS, getProductById } from '../data/products';
import { getCollectionBySlug } from '../data/collections';
import { DEPTH_LABELS, UNDERTONE_LABELS } from '../data/skinTones';
import { useCart } from '../context/CartContext';
import { useProfile } from '../context/ProfileContext';
import { findBestShadeForProduct } from '../services/recommendationEngine';
import { FadiLogoMark } from '../components/brand/FadiLogoMark';
import { ProductPackaging } from '../components/packaging/ProductPackaging';
import { ProductCard } from '../components/features/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;

  const { addItem } = useCart();
  const { skinProfile, favorites, toggleFavorite } = useProfile();

  const [selectedShadeId, setSelectedShadeId] = useState<string>('');
  const [openView, setOpenView] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    if (skinProfile) {
      const best = findBestShadeForProduct(
        product,
        skinProfile.depth,
        skinProfile.undertone,
        skinProfile.estimatedHex
      );
      setSelectedShadeId(best.shade.id);
    } else {
      setSelectedShadeId(product.shades[0].id);
    }
    setOpenView(false);
    setQuantity(1);
  }, [product, skinProfile]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-[#342344]">
          Produto não encontrado
        </h1>
        <p className="text-sm text-[#342344]/75">
          Este item pode ter sido movido ou atualizado no catálogo.
        </p>
        <Link to="/loja" className="fadi-btn-primary">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  const selectedShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];
  const collection = getCollectionBySlug(product.collection);
  const isFav = favorites.includes(product.id);
  const supportsOpenToggle =
    product.category === 'pos' ||
    product.category === 'blushes' ||
    product.category === 'contornos' ||
    product.category === 'iluminadores' ||
    product.category === 'sombras';

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      <Link
        to="/loja"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#6A4D86] hover:text-[#342344]"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para Maquiagens
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Galeria visual da embalagem FADI */}
        <div className="lg:col-span-6 space-y-4">
          <div className="fadi-ornate-frame flex flex-col items-center justify-center p-8 sm:p-12">
            <div className="flex w-full items-center justify-between mb-4">
              <FadiLogoMark className="h-9 w-9" />
              {collection && (
                <Link
                  to={`/colecoes/${collection.slug}`}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${collection.badgeColor}`}
                >
                  {collection.name}
                </Link>
              )}
            </div>

            <ProductPackaging
              category={product.category}
              collection={product.collection}
              shade={selectedShade}
              allShades={product.shades}
              size="lg"
              openView={openView}
            />

            {supportsOpenToggle && (
              <button
                type="button"
                onClick={() => setOpenView((v) => !v)}
                className="mt-6 fadi-btn-secondary py-2 px-4 text-xs"
              >
                <Eye className="h-3.5 w-3.5" />
                {openView ? 'Ver embalagem fechada' : 'Abrir estojo / livro interno'}
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF] p-4 flex items-start gap-3 text-xs text-[#342344]/80">
            <Package className="h-4 w-4 shrink-0 text-[#D4AF6A] mt-0.5" />
            <div>
              <strong className="text-[#342344]">Design colecionável da embalagem:</strong>{' '}
              {product.packagingNote}
            </div>
          </div>
        </div>

        {/* Informações & Seletor de Tonalidade */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6A4D86]">
                {product.brand} • {CATEGORY_LABELS[product.category]}
              </span>
              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  isFav
                    ? 'border-[#C9899B] bg-[#F7DDEB] text-[#342344]'
                    : 'border-[#DCCBFF] bg-[#FFFCFF] text-[#342344]/75'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current text-[#A4425B]' : ''}`} />
                {isFav ? 'Favoritado' : 'Favoritar'}
              </button>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#342344]">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-2xl font-bold text-[#342344]">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              <span className="rounded-full bg-[#DCCBFF]/45 px-3 py-1 text-xs font-medium text-[#342344]">
                {product.finish}
              </span>
              <span className="text-xs text-[#342344]/65">{product.volume}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#342344]/85">
            {product.description}
          </p>

          {/* Seletor detalhado de tonalidades */}
          <div className="rounded-3xl border border-[#D4AF6A]/45 bg-[#FFFCFF] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86]">
                  Tonalidade selecionada
                </p>
                <p className="font-display text-2xl font-bold text-[#342344]">
                  {selectedShade.code} — {selectedShade.name}
                </p>
              </div>
              <span
                className="h-10 w-10 rounded-2xl border-2 border-[#D4AF6A]"
                style={{ backgroundColor: selectedShade.hex }}
              />
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {selectedShade.depth && (
                <span className="rounded-full bg-[#F7DDEB] px-3 py-1 font-semibold text-[#342344]">
                  Profundidade: {DEPTH_LABELS[selectedShade.depth].label}
                </span>
              )}
              {selectedShade.undertone && (
                <span className="rounded-full bg-[#DCCBFF]/60 px-3 py-1 font-semibold text-[#342344]">
                  Subtom: {UNDERTONE_LABELS[selectedShade.undertone].label} (
                  {UNDERTONE_LABELS[selectedShade.undertone].badge})
                </span>
              )}
            </div>

            <p className="text-xs text-[#342344]/80">{selectedShade.description}</p>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1">
              {product.shades.map((sh) => {
                const active = sh.id === selectedShade.id;
                return (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setSelectedShadeId(sh.id)}
                    aria-pressed={active}
                    className={`flex flex-col items-center rounded-2xl border p-2 transition ${
                      active
                        ? 'border-[#342344] bg-[#FDF8F4] ring-2 ring-[#D4AF6A]'
                        : 'border-[#DCCBFF]/60 bg-[#FFFCFF] hover:border-[#D4AF6A]'
                    }`}
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-[#342344]/25"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span className="mt-1 text-[10px] font-bold text-[#342344]">{sh.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantidade + Botões */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="inline-flex items-center justify-between rounded-full border border-[#B69AE8] bg-[#FFFCFF] px-4 py-2 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-lg font-bold text-[#342344]"
                aria-label="Diminuir quantidade"
              >
                −
              </button>
              <span className="text-sm font-bold text-[#342344]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="text-lg font-bold text-[#342344]"
                aria-label="Aumentar quantidade"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => addItem(product.id, selectedShade.id, quantity)}
              className="fadi-btn-primary flex-1"
            >
              <ShoppingBag className="h-4 w-4 text-[#D4AF6A]" />
              Adicionar ao carrinho
            </button>

            {product.tryOnZone && (
              <Link
                to={`/teste-virtual?product=${product.id}&shade=${selectedShade.id}`}
                className="fadi-btn-secondary"
              >
                <Wand2 className="h-4 w-4 text-[#6A4D86]" />
                Testar virtualmente
              </Link>
            )}
          </div>

          {/* Diferenciais da fórmula */}
          <div className="rounded-3xl border border-[#DCCBFF] bg-[#FDF8F4]/70 p-5 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6A4D86] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
              Destaques da fórmula
            </p>
            <ul className="space-y-1.5 text-sm text-[#342344]/85">
              {product.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6A4D86] mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Produtos relacionados */}
      {related.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#DCCBFF]/70">
          <h2 className="font-display text-3xl font-bold text-[#342344]">
            Complete seu ritual encantado
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
