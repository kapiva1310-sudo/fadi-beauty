import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { ProductPackaging } from '../packaging/ProductPackaging';

export const CartDrawer: React.FC = () => {
  const {
    detailedItems,
    totalCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#342344]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras FADI"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF6A]/40 bg-[#FFFCFF] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DCCBFF]/70 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#342344]" />
            <h2 className="font-display text-2xl font-bold text-[#342344]">
              Sua Sacola ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar sacola"
            className="rounded-full p-2 text-[#342344]/70 hover:bg-[#F7DDEB]/50 hover:text-[#342344]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 rounded-full bg-[#F7DDEB]/60 p-5">
                <Sparkles className="h-8 w-8 text-[#342344]" />
              </div>
              <p className="font-display text-2xl font-semibold text-[#342344]">
                Sua sacola encantada está vazia
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#342344]/70">
                Descubra sua tonalidade ideal ou explore nossas coleções colecionáveis.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 w-full max-w-xs">
                <Link to="/descubra-seu-tom" onClick={closeDrawer} className="fadi-btn-primary">
                  Descobrir meu tom
                </Link>
                <Link to="/loja" onClick={closeDrawer} className="fadi-btn-secondary">
                  Explorar maquiagens
                </Link>
              </div>
            </div>
          ) : (
            detailedItems.map((item) => (
              <div
                key={`${item.productId}-${item.shadeId}`}
                className="flex gap-3.5 rounded-2xl border border-[#DCCBFF]/70 bg-[#FDF8F4]/70 p-3.5"
              >
                <ProductPackaging
                  category={item.product.category}
                  collection={item.product.collection}
                  shade={item.shade}
                  allShades={item.product.shades}
                  size="sm"
                  className="h-20 w-20 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/produto/${item.product.id}`}
                      onClick={closeDrawer}
                      className="font-display text-lg font-bold leading-tight text-[#342344] hover:underline"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.shadeId)}
                      aria-label={`Remover ${item.product.name}`}
                      className="text-[#342344]/45 hover:text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-[#342344]/75">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full border border-[#342344]/25"
                      style={{ backgroundColor: item.shade.hex }}
                    />
                    <span className="truncate">
                      {item.shade.code} — {item.shade.name}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-[#B69AE8]/60 bg-[#FFFCFF]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.shadeId, item.quantity - 1)
                        }
                        aria-label="Diminuir quantidade"
                        className="p-1.5 text-[#342344] hover:bg-[#DCCBFF]/40 rounded-l-full"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-[#342344]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.shadeId, item.quantity + 1)
                        }
                        aria-label="Aumentar quantidade"
                        className="p-1.5 text-[#342344] hover:bg-[#DCCBFF]/40 rounded-r-full"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#342344]">
                      R$ {item.subtotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="border-t border-[#DCCBFF]/70 bg-[#FDF8F4] px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm text-[#342344]/80">
              <span>Subtotal</span>
              <span className="text-lg font-bold text-[#342344]">
                R$ {subtotal.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p className="text-xs text-[#342344]/65">
              Embalagem colecionável FADI inclusa • Checkout demonstrativo sem cobrança real.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link to="/carrinho" onClick={closeDrawer} className="fadi-btn-secondary px-4 text-center">
                Ver carrinho
              </Link>
              <Link to="/checkout" onClick={closeDrawer} className="fadi-btn-primary px-4 text-center">
                Finalizar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
