import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Package, Sparkles, Trash2, User } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { DEPTH_LABELS, UNDERTONE_LABELS } from '../data/skinTones';
import { useProfile } from '../context/ProfileContext';
import { ProductCard } from '../components/features/ProductCard';

export const AccountPage: React.FC = () => {
  const { skinProfile, clearSkinProfile, favorites, orders, user, updateUser } = useProfile();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [savedNotice, setSavedNotice] = useState(false);

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ ...user, name, email });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-2">
        <span className="fadi-badge">
          <User className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Espaço Pessoal (Local)
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#342344]">
          Minha conta FADI
        </h1>
        <p className="text-sm text-[#342344]/75">
          Seus dados demonstrativos, tonalidade salva, favoritos e pedidos ficam armazenados
          apenas no navegador deste dispositivo.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Dados pessoais */}
        <form onSubmit={handleSaveProfile} className="lg:col-span-5 fadi-card p-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#342344]">
            Preferências da conta
          </h2>
          <label className="block text-xs">
            <span className="font-semibold text-[#342344]">Nome</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-[#FFFCFF] px-3.5 py-2.5 text-sm text-[#342344]"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[#342344]">E-mail</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DCCBFF] bg-[#FFFCFF] px-3.5 py-2.5 text-sm text-[#342344]"
            />
          </label>
          <button type="submit" className="fadi-btn-primary text-xs py-2.5 px-5">
            Salvar preferências
          </button>
          {savedNotice && (
            <p className="text-xs font-semibold text-[#6A4D86]">
              Preferências salvas localmente com sucesso!
            </p>
          )}
        </form>

        {/* Tonalidade de pele salva */}
        <div className="lg:col-span-7 fadi-ornate-frame p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#342344]">
              Minha tonalidade de pele
            </h2>
            {skinProfile && (
              <button
                type="button"
                onClick={clearSkinProfile}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remover perfil salvo
              </button>
            )}
          </div>

          {skinProfile ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#D4AF6A]/45 bg-[#FFFCFF] p-5">
              <div className="flex items-center gap-4">
                <div
                  className="h-16 w-16 rounded-2xl border-2 border-[#D4AF6A]"
                  style={{ backgroundColor: skinProfile.estimatedHex }}
                />
                <div>
                  <p className="font-display text-2xl font-bold text-[#342344]">
                    {DEPTH_LABELS[skinProfile.depth].label} •{' '}
                    {UNDERTONE_LABELS[skinProfile.undertone].label}
                  </p>
                  <p className="text-xs text-[#342344]/75">
                    {UNDERTONE_LABELS[skinProfile.undertone].badge} • Origem:{' '}
                    {skinProfile.source === 'photo' ? 'Fotografia local' : 'Escala manual'}
                  </p>
                </div>
              </div>
              <Link to="/descubra-seu-tom" className="fadi-btn-secondary text-xs py-2 px-4">
                Atualizar tom
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FFFCFF]/80 p-5 space-y-3">
              <p className="text-sm text-[#342344]/80">
                Você ainda não salvou uma tonalidade de pele. Descubra seu tom para receber
                recomendações exatas em toda a loja.
              </p>
              <Link to="/descubra-seu-tom" className="fadi-btn-primary text-xs py-2.5 px-5">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
                Descobrir meu tom agora
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Favoritos */}
      <section className="space-y-5">
        <h2 className="font-display text-3xl font-bold text-[#342344] flex items-center gap-2">
          <Heart className="h-6 w-6 text-[#C9899B]" />
          Meus favoritos ({favoriteProducts.length})
        </h2>
        {favoriteProducts.length === 0 ? (
          <p className="text-sm text-[#342344]/75">
            Você ainda não favoritou nenhum produto. Clique no coração em qualquer item da loja.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {favoriteProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Pedidos demonstrativos */}
      <section className="space-y-5">
        <h2 className="font-display text-3xl font-bold text-[#342344] flex items-center gap-2">
          <Package className="h-6 w-6 text-[#6A4D86]" />
          Pedidos demonstrativos ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="rounded-3xl border border-[#DCCBFF] bg-[#FFFCFF] p-6 text-sm text-[#342344]/75">
            Nenhum pedido demonstrativo realizado ainda.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {orders.map((ord) => (
              <div key={ord.id} className="fadi-card p-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#342344]">{ord.id}</span>
                  <span className="rounded-full bg-[#DCCBFF]/55 px-3 py-0.5 font-semibold text-[#342344]">
                    {ord.status}
                  </span>
                </div>
                <p className="text-[#342344]/70">
                  {new Date(ord.createdAt).toLocaleDateString('pt-BR')} • {ord.shippingCity}
                </p>
                <ul className="space-y-1 border-t border-[#DCCBFF]/60 pt-2">
                  {ord.items.map((it, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>
                        {it.quantity}x {it.productName} ({it.shadeName})
                      </span>
                      <span className="font-semibold">
                        R$ {(it.unitPrice * it.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between border-t border-[#DCCBFF]/60 pt-2 text-sm font-bold text-[#342344]">
                  <span>Total</span>
                  <span>R$ {ord.total.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
