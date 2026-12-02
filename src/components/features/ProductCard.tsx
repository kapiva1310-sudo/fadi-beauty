import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles, Wand2 } from 'lucide-react';
import { Product } from '../../types';
import { CATEGORY_LABELS } from '../../data/products';
import { getCollectionBySlug } from '../../data/collections';
import { UNDERTONE_LABELS } from '../../data/skinTones';
import { useCart } from '../../context/CartContext';
import { useProfile } from '../../context/ProfileContext';
import { findBestShadeForProduct } from '../../services/recommendationEngine';
import { ProductPackaging } from '../packaging/ProductPackaging';

interface ProductCardProps {
  product: Product;
  initialShadeId?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, initialShadeId }) => {
  const { addItem } = useCart();
  const { skinProfile, favorites, toggleFavorite } = useProfile();

  const [selectedShadeId, setSelectedShadeId] = useState<string>(() => {
    if (initialShadeId && product.shades.some((s) => s.id === initialShadeId)) {
      return initialShadeId;
    }
    if (skinProfile) {
      return findBestShadeForProduct(
        product,
        skinProfile.depth,
        skinProfile.undertone,
        skinProfile.estimatedHex
      ).shade.id;
    }
    return product.shades[0].id;
  });

  useEffect(() => {
    if (initialShadeId && product.shades.some((s) => s.id === initialShadeId)) {
      setSelectedShadeId(initialShadeId);
    }
  }, [initialShadeId, product.shades]);

  const selectedShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];
  const collectionInfo = getCollectionBySlug(product.collection);
  const isFav = favorites.includes(product.id);

  return (
    <article className="fadi-card group flex flex-col justify-between p-4 sm:p-5 hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              collectionInfo?.badgeColor || 'bg-[#DCCBFF]/50 text-[#342344]'
            }`}
          >
            {collectionInfo?.name}
          </span>
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={isFav ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
            className={`rounded-full p-1.5 transition ${
              isFav
                ? 'bg-[#F7DDEB] text-[#A4425B]'
                : 'text-[#342344]/45 hover:bg-[#F7DDEB]/50 hover:text-[#342344]'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Embalagem FADI personalizada */}
        <Link
          to={`/produto/${product.id}`}
          className="relative my-2 flex items-center justify-center rounded-2xl bg-gradient-to-b from-[#FDF8F4] to-[#F7DDEB]/35 py-4 transition group-hover:from-[#DCCBFF]/25 group-hover:to-[#F7DDEB]/45"
        >
          <ProductPackaging
            category={product.category}
            collection={product.collection}
            shade={selectedShade}
            allShades={product.shades}
            size="md"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-2 right-2 rounded-full bg-[#FFFCFF]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#342344]/80 border border-[#D4AF6A]/40">
            {CATEGORY_LABELS[product.category]}
          </span>
        </Link>

        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6A4D86]">
            <span>{product.brand}</span>
            <span>{product.finish}</span>
          </div>

          <Link to={`/produto/${product.id}`} className="block">
            <h3 className="font-display text-xl font-bold leading-snug text-[#342344] group-hover:text-[#6A4D86]">
              {product.name}
            </h3>
          </Link>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#342344]/75">
            {product.shortDescription}
          </p>
        </div>

        {/* Seletor de tonalidades com leitura não-dependente apenas da cor */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#342344]">
              {selectedShade.code} • {selectedShade.name}
            </span>
            {selectedShade.undertone && (
              <span className="rounded-full bg-[#DCCBFF]/45 px-2 py-0.5 text-[10px] font-medium text-[#342344]">
                Subtom {UNDERTONE_LABELS[selectedShade.undertone].label}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {product.shades.slice(0, 8).map((shade) => {
              const active = shade.id === selectedShade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => setSelectedShadeId(shade.id)}
                  title={`${shade.code} — ${shade.name}`}
                  aria-label={`Selecionar tom ${shade.code} ${shade.name}`}
                  aria-pressed={active}
                  className={`h-6 w-6 rounded-full border transition ${
                    active
                      ? 'scale-110 border-[#342344] ring-2 ring-[#D4AF6A]'
                      : 'border-[#342344]/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: shade.hex }}
                />
              );
            })}
            {product.shades.length > 8 && (
              <Link
                to={`/produto/${product.id}`}
                className="inline-flex h-6 items-center rounded-full bg-[#FDF8F4] px-2 text-[11px] font-semibold text-[#342344] border border-[#D4AF6A]/45 hover:bg-[#DCCBFF]/40"
              >
                +{product.shades.length - 8} tons
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-[#DCCBFF]/60 pt-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-[#342344]">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            <span className="ml-1.5 text-[11px] text-[#342344]/60">{product.volume}</span>
          </div>
          {skinProfile && selectedShade.depth === skinProfile.depth && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6A4D86]">
              <Sparkles className="h-3 w-3 text-[#D4AF6A]" />
              Seu tom
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {product.tryOnZone ? (
            <Link
              to={`/teste-virtual?product=${product.id}&shade=${selectedShade.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B69AE8]/70 bg-[#FFFCFF] px-3 py-2 text-xs font-semibold text-[#342344] transition hover:border-[#D4AF6A] hover:bg-[#F7DDEB]/45"
            >
              <Wand2 className="h-3.5 w-3.5 text-[#6A4D86]" />
              Testar
            </Link>
          ) : (
            <Link
              to={`/produto/${product.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B69AE8]/70 bg-[#FFFCFF] px-3 py-2 text-xs font-semibold text-[#342344] transition hover:border-[#D4AF6A] hover:bg-[#F7DDEB]/45"
            >
              Detalhes
            </Link>
          )}

          <button
            type="button"
            onClick={() => addItem(product.id, selectedShade.id, 1)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#342344] px-3 py-2 text-xs font-semibold text-[#FFFCFF] transition hover:bg-[#4A3260]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D4AF6A]" />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
};
