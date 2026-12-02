import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Sparkles, Wand2 } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useProfile } from '../../context/ProfileContext';
import { findBestShadeForProduct } from '../../services/recommendationEngine';
import { CHRISTMAS, getEffectivePrice, isOnChristmasSale } from '../../data/christmas';
import { ProductPackaging } from '../packaging/ProductPackaging';

interface ProductCardProps {
  product: Product;
  initialShadeId?: string;
}

const COLLECTION_TINT: Record<string, string> = {
  'jardim-lunar': 'from-[#EEE7F6] to-[#F6F2FA]',
  'jardim-das-rosas': 'from-[#F7E3EC] to-[#FBF2F5]',
  'jardim-secreto': 'from-[#E7EFE8] to-[#F4F7F2]',
};

export const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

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
  const isFav = favorites.includes(product.id);
  const isMyShade = !!skinProfile && selectedShade.depth === skinProfile.depth;
  const visibleShades = product.shades.slice(0, 7);

  return (
    <article data-reveal className="group flex flex-col">
      {/* Imagem */}
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b ${
          COLLECTION_TINT[product.collection] ?? 'from-[#F1E9DF] to-[#FBF7F2]'
        }`}
      >
        <Link
          to={`/produto/${product.id}`}
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Ver ${product.name}`}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <ProductPackaging
              category={product.category}
              collection={product.collection}
              shade={selectedShade}
              allShades={product.shades}
              size="md"
              className="!h-[82%] !w-[82%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          )}
        </Link>

        {/* Selos */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {isOnChristmasSale(product) && (
            <span className="rounded-full bg-[#8C2F39] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              Natal −{Math.round(CHRISTMAS.discount * 100)}%
            </span>
          )}
          {isMyShade && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1E1428] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#EDD8AA]">
              <Sparkles className="h-3 w-3" /> Seu tom
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFav ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          aria-pressed={isFav}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105 ${
            isFav ? 'text-[#B0506C]' : 'text-[#1E1428]/85 hover:text-[#1E1428]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} strokeWidth={1.7} />
        </button>

        {/* Ações rápidas */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 gap-2 opacity-100 transition-all duration-300 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-within:translate-y-0 sm:focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addItem(product.id, selectedShade.id, 1)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1E1428] py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#342344]"
          >
            <Plus className="h-3.5 w-3.5" /> Adicionar
          </button>
          {product.tryOnZone && (
            <Link
              to={`/teste-virtual?product=${product.id}&shade=${selectedShade.id}`}
              aria-label={`Testar ${product.name} virtualmente`}
              title="Teste virtual"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[#1E1428] transition hover:bg-[#EEE7F6]"
            >
              <Wand2 className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          )}
        </div>
      </div>

      {/* Informações */}
      <div className="mt-4 flex flex-1 flex-col">
        <Link to={`/produto/${product.id}`}>
          <h3 className="font-display text-[1.2rem] font-medium leading-tight text-[#1E1428] transition group-hover:text-[#6A4D86]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center gap-1.5">
          {visibleShades.map((shade) => {
            const active = shade.id === selectedShade.id;
            return (
              <button
                key={shade.id}
                type="button"
                onClick={() => setSelectedShadeId(shade.id)}
                title={`${shade.code} — ${shade.name}`}
                aria-label={`Selecionar tom ${shade.code} ${shade.name}`}
                aria-pressed={active}
                className={`h-[18px] w-[18px] rounded-full transition ${
                  active
                    ? 'ring-1 ring-[#1E1428] ring-offset-2 ring-offset-[#FBF7F2]'
                    : 'ring-1 ring-[#1E1428]/10 hover:scale-110'
                }`}
                style={{ backgroundColor: shade.hex }}
              />
            );
          })}
          {product.shades.length > visibleShades.length && (
            <Link
              to={`/produto/${product.id}`}
              className="ml-1 text-[11px] font-medium text-[#1E1428]/75 hover:text-[#1E1428]"
            >
              +{product.shades.length - visibleShades.length}
            </Link>
          )}
        </div>

        <div className="mt-auto pt-3">
          {isOnChristmasSale(product) ? (
            <p className="flex items-baseline gap-2 text-[15px] font-medium text-[#8C2F39]">
              {formatPrice(getEffectivePrice(product))}
              <span className="text-xs font-normal text-[#1E1428]/60 line-through">
                {formatPrice(product.price)}
              </span>
            </p>
          ) : (
            <p className="text-[15px] font-medium text-[#1E1428]">{formatPrice(product.price)}</p>
          )}
        </div>
      </div>
    </article>
  );
};
