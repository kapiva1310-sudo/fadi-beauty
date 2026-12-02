import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Gift,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { FadiLogo } from '../brand/FadiLogo';

const SERVICE_ITEMS = [
  { icon: Truck, title: 'Frete grátis', text: 'Em compras acima de R$ 249 para todo o Brasil.' },
  { icon: RotateCcw, title: 'Troca de tom em 30 dias', text: 'Não acertou a cor? Trocamos sem custo.' },
  { icon: Gift, title: 'Embrulho de presente', text: 'Caixa colecionável e cartão escrito à mão.' },
  { icon: ShieldCheck, title: 'Compra segura', text: 'Dados protegidos e checkout criptografado.' },
];

const FOOTER_COLUMNS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: 'Comprar',
    links: [
      { to: '/loja', label: 'Todos os produtos' },
      { to: '/loja?categoria=bases', label: 'Bases' },
      { to: '/loja?categoria=batons', label: 'Batons' },
      { to: '/loja?categoria=kits', label: 'Kits & presentes' },
      { to: '/colecoes', label: 'Coleções' },
    ],
  },
  {
    title: 'Experiências',
    links: [
      { to: '/descubra-seu-tom', label: 'Descubra seu tom' },
      { to: '/teste-virtual', label: 'Teste virtual' },
      { to: '/conta', label: 'Minha conta' },
      { to: '/carrinho', label: 'Sacola' },
    ],
  },
  {
    title: 'Ajuda',
    links: [
      { to: '/ajuda', label: 'Perguntas frequentes' },
      { to: '/ajuda#entregas', label: 'Prazos e entregas' },
      { to: '/ajuda#trocas', label: 'Trocas e devoluções' },
      { to: '/privacidade', label: 'Privacidade' },
    ],
  },
  {
    title: 'FADI',
    links: [
      { to: '/sobre', label: 'Nossa história' },
      { to: '/sobre#compromissos', label: 'Compromissos' },
      { to: '/colecoes', label: 'Jardins encantados' },
    ],
  },
];

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-24">
      {/* Faixa de serviços */}
      <div className="border-y border-[#1E1428]/[0.08] bg-[#F1E9DF]/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {SERVICE_ITEMS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1E1428]/10 bg-white">
                <Icon className="h-[18px] w-[18px] text-[#A67C37]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1E1428]">{title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#1E1428]/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grain bg-[#1E1428] text-[#FBF7F2]">
        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
          {/* Newsletter */}
          <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-luxe text-[#D4AF6A]">
                Clube FADI
              </p>
              <h2 className="mt-3 font-headline text-3xl font-medium leading-tight sm:text-4xl">
                Lançamentos, tons novos e <em className="text-[#DCCBFF]">segredos do jardim</em>.
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/75">
                Receba primeiro as novas tonalidades e ganhe 10% na sua primeira compra.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="w-full lg:justify-self-end lg:max-w-md">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-full border border-[#D4AF6A]/40 px-5 py-4 text-sm text-[#EDD8AA]">
                  <Check className="h-4 w-4" />
                  Inscrição confirmada. Bem-vinda ao jardim!
                </div>
              ) : (
                <div className="flex items-center rounded-full border border-white/20 bg-white/[0.04] p-1.5 focus-within:border-[#D4AF6A]/70">
                  <label htmlFor="footer-email" className="sr-only">
                    Seu e-mail
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Seu melhor e-mail"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E1428] transition hover:bg-[#EDD8AA]"
                  >
                    Assinar <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <p className="mt-3 px-2 text-[11px] text-white/55">
                Ao assinar, você concorda com a nossa{' '}
                <Link to="/privacidade" className="underline hover:text-white/85">
                  política de privacidade
                </Link>
                .
              </p>
            </form>
          </div>

          {/* Colunas */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-6">
            <div className="col-span-2 space-y-5">
              <FadiLogo variant="light" />
              <p className="max-w-xs text-sm leading-relaxed text-white/75">
                Maquiagem de luxo criada para todas as peles — do alabastro ao ébano profundo,
                com quatro subtons reais em cada tom.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-luxe text-white/60">
                  {col.title}
                </p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-white/80 transition hover:text-[#EDD8AA]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Base */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} FADI Beauty. Todos os direitos reservados.</p>
            <p className="md:text-right">
              Loja demonstrativa — nenhuma cobrança real é realizada.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
