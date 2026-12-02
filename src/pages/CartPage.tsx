import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductPackaging } from '../components/packaging/ProductPackaging';

export const CartPage: React.FC = () => {
  const { detailedItems, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCCBFF] pb-5">
        <div>
          <span className="fadi-badge">Sua seleção</span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#342344]">
            Carrinho de compras
          </h1>
        </div>
        <Link to="/loja" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6A4D86] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Continuar comprando
        </Link>
      </div>

      {detailedItems.length === 0 ? (
        <div className="fadi-ornate-frame p-12 text-center space-y-4">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#B69AE8]" />
          <h2 className="font-display text-3xl font-bold text-[#342344]">
            Seu carrinho está vazio no momento
          </h2>
          <p className="mx-auto max-w-md text-sm text-[#342344]/75">
            Descubra sua tonalidade ideal ou explore nossos jardins encantados para escolher suas
            embalagens colecionáveis.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/descubra-seu-tom" className="fadi-btn-primary">
              Descobrir meu tom
            </Link>
            <Link to="/loja" className="fadi-btn-secondary">
              Ir para a loja
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-4">
            {detailedItems.map((item) => (
              <div
                key={`${item.productId}-${item.shadeId}`}
                className="fadi-card flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5"
              >
                <ProductPackaging
                  category={item.product.category}
                  collection={item.product.collection}
                  shade={item.shade}
                  allShades={item.product.shades}
                  size="sm"
                  className="h-24 w-24 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <Link
                    to={`/produto/${item.product.id}`}
                    className="font-display text-2xl font-bold text-[#342344] hover:underline"
                  >
                    {item.product.name}
                  </Link>
                  <div className="flex items-center gap-2 text-xs text-[#342344]/80">
                    <span
                      className="h-4 w-4 rounded-full border border-[#342344]/25"
                      style={{ backgroundColor: item.shade.hex }}
                    />
                    <span>
                      Tonalidade: <strong>{item.shade.code} — {item.shade.name}</strong>
                    </span>
                  </div>
                  <p className="text-xs text-[#6A4D86]">
                    Unitário: R$ {item.product.price.toFixed(2).replace('.', ',')}
                  </p>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-full border border-[#B69AE8] bg-[#FFFCFF]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.shadeId, item.quantity - 1)
                      }
                      aria-label="Diminuir"
                      className="p-2 text-[#342344] hover:bg-[#DCCBFF]/40 rounded-l-full"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-3 text-sm font-bold text-[#342344]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.shadeId, item.quantity + 1)
                      }
                      aria-label="Aumentar"
                      className="p-2 text-[#342344] hover:bg-[#DCCBFF]/40 rounded-r-full"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="min-w-[92px] text-right text-base font-bold text-[#342344]">
                    R$ {item.subtotal.toFixed(2).replace('.', ',')}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.shadeId)}
                    aria-label="Remover item"
                    className="rounded-full p-2 text-[#342344]/50 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 fadi-ornate-frame p-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#342344]">
              Resumo do pedido
            </h2>
            <div className="space-y-2.5 text-sm border-b border-[#DCCBFF] pb-4">
              <div className="flex justify-between text-[#342344]/80">
                <span>Subtotal dos produtos</span>
                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-[#342344]/80">
                <span>Entrega estimada</span>
                <span className="font-semibold text-[#6A4D86]">Grátis (demo)</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-[#342344]">Total</span>
              <span className="text-2xl font-bold text-[#342344]">
                R$ {subtotal.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <div className="rounded-2xl bg-[#FFFCFF]/90 p-3.5 text-xs text-[#342344]/75 flex items-start gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF6A] mt-0.5" />
              <span>
                Finalização demonstrativa: nenhum pagamento real será cobrado.
              </span>
            </div>

            <Link to="/checkout" className="fadi-btn-primary w-full justify-center">
              Ir para finalização demonstrativa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};
