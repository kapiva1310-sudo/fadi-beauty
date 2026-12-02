import React, { useState } from 'react';
import { CHRISTMAS, isChristmasActive } from '../data/christmas';
import { Link } from 'react-router-dom';
import { CheckCircle2, Gift, Info, Lock, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProfile } from '../context/ProfileContext';
import { paymentAdapter } from '../services/paymentAdapter';
import { DemoOrder } from '../types';

export const CheckoutPage: React.FC = () => {
  const { detailedItems, subtotal, clearCart } = useCart();
  const { user, addDemoOrder } = useProfile();

  const [customerName, setCustomerName] = useState(user.name);
  const [customerEmail, setCustomerEmail] = useState(user.email);
  const [shippingAddress, setShippingAddress] = useState('Rua das Orquídeas, 240');
  const [shippingCity, setShippingCity] = useState('São Paulo — SP');
  const [shippingZip, setShippingZip] = useState('01420-000');
  const [paymentMethod, setPaymentMethod] = useState<'pix-demo' | 'cartao-demo' | 'boleto-demo'>(
    'pix-demo'
  );
  const [giftWrap, setGiftWrap] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const giftWrapPrice = isChristmasActive() && CHRISTMAS.freeGiftWrap ? 0 : 15;
  const finalTotal = subtotal + (giftWrap ? giftWrapPrice : 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (detailedItems.length === 0) return;
    setSubmitting(true);
    try {
      const order = await paymentAdapter.processOrder({
        customerName,
        customerEmail,
        shippingAddress,
        shippingCity,
        shippingZip,
        paymentMethod,
        giftWrap,
        items: detailedItems.map((i) => ({
          productName: i.product.name,
          shadeName: `${i.shade.code} — ${i.shade.name}`,
          shadeHex: i.shade.hex,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
        total: finalTotal,
      });
      addDemoOrder(order);
      clearCart();
      setConfirmedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="fadi-ornate-frame p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCCBFF]/60 text-[#1E1428]">
            <CheckCircle2 className="h-9 w-9 text-[#6A4D86]" />
          </div>
          <span className="fadi-badge">Pedido Demonstrativo Registrado</span>
          <h1 className="font-headline text-3xl font-medium text-[#1E1428]">
            Obrigada por experimentar a FADI!
          </h1>
          <p className="text-sm text-[#1E1428]/90">
            Código simulado: <strong>{confirmedOrder.id}</strong>. Nenhuma cobrança financeira
            real foi realizada. O histórico demonstrativo já está disponível em Minha Conta.
          </p>

          <div className="rounded-2xl border border-[#DCCBFF] bg-white p-5 text-left space-y-2 text-xs">
            {confirmedOrder.items.map((it, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#342344]/25"
                    style={{ backgroundColor: it.shadeHex }}
                  />
                  {it.quantity}x {it.productName} ({it.shadeName})
                </span>
                <span className="font-bold">
                  R$ {(it.unitPrice * it.quantity).toFixed(2).replace('.', ',')}
                </span>
              </div>
            ))}
            <div className="border-t border-[#DCCBFF] pt-2 flex justify-between text-sm font-bold text-[#1E1428]">
              <span>Total demonstrativo</span>
              <span>R$ {confirmedOrder.total.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/conta" className="fadi-btn-primary">
              Ver em Minha Conta
            </Link>
            <Link to="/loja" className="fadi-btn-secondary">
              Continuar explorando
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <h1 className="font-headline text-3xl font-medium text-[#1E1428]">
          Nenhum item para finalizar
        </h1>
        <p className="text-sm text-[#1E1428]/85">
          Adicione maquiagens ao carrinho antes de acessar a finalização demonstrativa.
        </p>
        <Link to="/loja" className="fadi-btn-primary">
          Explorar maquiagens
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2">
        <span className="fadi-badge">
          <Lock className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Finalização Demonstrativa
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-medium text-[#1E1428]">
          Finalizar pedido (simulação)
        </h1>
      </div>

      <div className="rounded-2xl border border-[#D4AF6A]/60 bg-[#FDF8F4] p-4 flex items-start gap-3 text-xs text-[#1E1428]/85">
        <Info className="h-4 w-4 shrink-0 text-[#D4AF6A] mt-0.5" />
        <div>
          <strong>Ambiente demonstrativo:</strong> Nenhum cartão de crédito ou pagamento real é
          processado aqui. Este fluxo está estruturado via{' '}
          <code className="rounded bg-[#DCCBFF]/50 px-1">PaymentGatewayAdapter</code> para futura
          conexão segura com Stripe, Mercado Pago ou Pagar.me.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 fadi-card p-6 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#1E1428]">
            1. Dados de entrega demonstrativos
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 text-sm">
            <label className="block">
              <span className="text-xs font-semibold text-[#1E1428]">Nome completo</span>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-white px-3.5 py-2.5 text-[#1E1428]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#1E1428]">E-mail</span>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-white px-3.5 py-2.5 text-[#1E1428]"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[#1E1428]">Endereço</span>
              <input
                type="text"
                required
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-white px-3.5 py-2.5 text-[#1E1428]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#1E1428]">Cidade / UF</span>
              <input
                type="text"
                required
                value={shippingCity}
                onChange={(e) => setShippingCity(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-white px-3.5 py-2.5 text-[#1E1428]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#1E1428]">CEP</span>
              <input
                type="text"
                required
                value={shippingZip}
                onChange={(e) => setShippingZip(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-white px-3.5 py-2.5 text-[#1E1428]"
              />
            </label>
          </div>

          <div className="pt-2 space-y-3">
            <h2 className="font-display text-2xl font-medium text-[#1E1428]">
              2. Método de pagamento simulado
            </h2>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              {[
                { id: 'pix-demo', label: 'Pix (Simulação)' },
                { id: 'cartao-demo', label: 'Cartão (Simulação)' },
                { id: 'boleto-demo', label: 'Boleto (Simulação)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() =>
                    setPaymentMethod(m.id as 'pix-demo' | 'cartao-demo' | 'boleto-demo')
                  }
                  className={`rounded-2xl border p-3.5 font-semibold text-left transition ${
                    paymentMethod === m.id
                      ? 'border-[#342344] bg-[#DCCBFF]/40 ring-2 ring-[#D4AF6A]'
                      : 'border-[#DCCBFF] bg-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-2xl border border-[#D4AF6A]/45 bg-[#FDF8F4] p-4 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#B69AE8]"
            />
            <div>
              <p className="font-bold text-[#1E1428] inline-flex items-center gap-1.5">
                <Gift className="h-4 w-4 text-[#D4AF6A]" />
                Adicionar Caixa Tesouro Jardim Encantado{' '}
                {giftWrapPrice === 0 ? '(cortesia de Natal)' : '(+ R$ 15,00)'}
              </p>
              <p className="text-[#1E1428]/85 mt-0.5">
                Caixa colecionável com fita de cetim lavanda, papel de seda botânico e cartão FADI.
              </p>
            </div>
          </label>
        </div>

        <aside className="lg:col-span-5 fadi-ornate-frame p-6 space-y-5">
          <h2 className="font-display text-2xl font-medium text-[#1E1428]">
            Resumo da sacola
          </h2>
          <div className="space-y-3 text-xs max-h-64 overflow-y-auto pr-1">
            {detailedItems.map((i) => (
              <div
                key={`${i.productId}-${i.shadeId}`}
                className="flex items-center justify-between gap-2 border-b border-[#DCCBFF]/60 pb-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#1E1428] truncate">{i.product.name}</p>
                  <p className="text-[#1E1428]/85">
                    {i.quantity}x {i.shade.code} — {i.shade.name}
                  </p>
                </div>
                <span className="font-bold text-[#1E1428]">
                  R$ {i.subtotal.toFixed(2).replace('.', ',')}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-[#1E1428]/90">
              <span>Produtos</span>
              <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            {giftWrap && (
              <div className="flex justify-between text-[#1E1428]/90">
                <span>Caixa colecionável</span>
                <span>{giftWrapPrice === 0 ? 'Grátis' : 'R$ 15,00'}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#DCCBFF] text-lg font-bold text-[#1E1428]">
              <span>Total demonstrativo</span>
              <span>R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="fadi-btn-primary w-full justify-center"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF6A]" />
            {submitting ? 'Confirmando pedido demo...' : 'Confirmar pedido demonstrativo'}
          </button>
        </aside>
      </form>
    </div>
  );
};
