import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart, Mail } from 'lucide-react';
import { FadiLogo } from '../brand/FadiLogo';
import { FadiLogoMark } from '../brand/FadiLogoMark';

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
    <footer className="relative mt-20 border-t border-[#D4AF6A]/40 bg-[#342344] text-[#FFFCFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-1 space-y-4">
            <FadiLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#DCCBFF]/85">
              “Finalmente, uma maquiagem que entende a sua pele.” Tecnologia inclusiva e
              embalagens colecionáveis inspiradas em jardins encantados.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <FadiLogoMark variant="gold" className="h-9 w-9" />
              <span className="text-xs text-[#EDD8AA]">
                Vegana • Cruelty-free • Do alabastro ao ébano profundo
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#EDD8AA] mb-4">
              Experiências FADI
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFCFF]/80">
              <li>
                <Link to="/descubra-seu-tom" className="hover:text-[#F7DDEB]">
                  Descubra seu tom
                </Link>
              </li>
              <li>
                <Link to="/teste-virtual" className="hover:text-[#F7DDEB]">
                  Teste virtual de maquiagem
                </Link>
              </li>
              <li>
                <Link to="/loja" className="hover:text-[#F7DDEB]">
                  Loja de maquiagens
                </Link>
              </li>
              <li>
                <Link to="/colecoes" className="hover:text-[#F7DDEB]">
                  Jardins encantados (Coleções)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#EDD8AA] mb-4">
              Institucional & Cuidado
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFCFF]/80">
              <li>
                <Link to="/sobre" className="hover:text-[#F7DDEB]">
                  Sobre a FADI
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className="hover:text-[#F7DDEB] inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  Privacidade e uso de foto
                </Link>
              </li>
              <li>
                <Link to="/conta" className="hover:text-[#F7DDEB]">
                  Minha conta e tom salvo
                </Link>
              </li>
              <li>
                <Link to="/carrinho" className="hover:text-[#F7DDEB]">
                  Sacola e checkout demonstrativo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#EDD8AA] mb-4">
              Cartas do Jardim Encantado
            </h3>
            <p className="text-sm text-[#DCCBFF]/85 mb-3">
              Receba novidades sobre novas coleções e ampliações da nossa escala inclusiva.
            </p>
            {subscribed ? (
              <div className="rounded-2xl border border-[#D4AF6A]/45 bg-[#FFFCFF]/10 p-3.5 text-xs text-[#F7DDEB]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Sparkles className="h-4 w-4 text-[#D4AF6A]" />
                  Inscrição demonstrativa registrada com carinho!
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Seu e-mail
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full rounded-full border border-[#B69AE8]/50 bg-[#FFFCFF]/10 px-4 py-2 text-sm text-[#FFFCFF] placeholder-[#DCCBFF]/60 focus:border-[#D4AF6A] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Inscrever-se"
                  className="rounded-full bg-[#D4AF6A] px-4 py-2 text-xs font-bold text-[#342344] transition hover:bg-[#EDD8AA]"
                >
                  <Mail className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFFCFF]/15 pt-6 text-xs text-[#DCCBFF]/75 sm:flex-row">
          <p>© {new Date().getFullYear()} FADI Beleza Inclusiva. Projeto web completo demonstrativo.</p>
          <p className="inline-flex items-center gap-1.5">
            Feito com <Heart className="h-3.5 w-3.5 text-[#F7DDEB]" /> para todas as peles do mundo.
          </p>
        </div>
      </div>
    </footer>
  );
};
