import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Snowflake } from 'lucide-react';
import { CHRISTMAS, CHRISTMAS_PROMOS, isChristmasActive } from '../../data/christmas';
import { Bauble, ChristmasGift, GoldSparkleField, Holly } from './ChristmasDecor';

const getTimeLeft = () => {
  const diff = Math.max(0, CHRISTMAS.endsAt.getTime() - Date.now());
  return {
    dias: Math.floor(diff / 86_400_000),
    horas: Math.floor((diff / 3_600_000) % 24),
    min: Math.floor((diff / 60_000) % 60),
  };
};


/** Seção da campanha de Natal — some sozinha depois de 25/12. */
export const ChristmasSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!isChristmasActive()) return null;

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[#D4AF6A]/40 bg-white shadow-soft">
        {/* Detalhes discretos */}
        <Snowflake className="absolute right-8 top-8 h-5 w-5 text-[#D4AF6A]/60" strokeWidth={1.2} />
        <Snowflake className="absolute bottom-10 left-[46%] hidden h-4 w-4 text-[#D4AF6A]/40 lg:block" strokeWidth={1.2} />

        <div className="grid lg:grid-cols-12">
          {/* Chamada + contagem regressiva */}
          <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-gradient-to-br from-[#5E1F2A] via-[#7A2633] to-[#3B1420] p-8 text-white sm:p-12 lg:col-span-5">
            <div className="absolute inset-0 opacity-[0.07] embossed-pattern" />
            <GoldSparkleField />
            {/* Bolas penduradas no topo */}
            <div className="pointer-events-none absolute right-4 top-0 flex items-start gap-2 sm:right-6">
              <Bauble color="#D4AF6A" length={46} className="h-[86px] w-8" delay={0} />
              <Bauble color="#1F6B43" length={78} className="h-[118px] w-8" delay={0.8} />
              <Bauble color="#F2E6D0" length={30} className="h-[70px] w-8" delay={1.6} />
            </div>
            {/* Azevinho nos cantos */}
            <Holly className="pointer-events-none absolute -bottom-2 -left-3 w-32 rotate-[18deg] opacity-95" />
            <Holly className="pointer-events-none absolute -right-4 bottom-24 hidden w-24 -rotate-[24deg] opacity-80 sm:block" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-luxe text-[#EDD8AA]">
                <Gift className="h-3.5 w-3.5" /> Natal FADI
              </p>
              <h2 className="font-headline mt-5 max-w-[14ch] pr-10 text-3xl font-medium leading-[1.12] sm:text-4xl">
                Presentes que acertam o tom.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
                Ofertas válidas até 25 de dezembro ou enquanto durarem os estoques.
              </p>
            </div>

            <div className="relative flex justify-center">
              <ChristmasGift className="h-56 w-56 animate-floatSlow drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]" />
            </div>

            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-luxe text-white/70">
                Termina em
              </p>
              <div className="mt-3 flex gap-3">
                {(Object.entries(timeLeft) as [string, number][]).map(([label, value]) => (
                  <div
                    key={label}
                    className="min-w-[72px] rounded-xl border border-white/15 bg-white/[0.06] px-3 py-3 text-center backdrop-blur"
                  >
                    <span className="font-headline block text-2xl font-medium tabular-nums">
                      {String(value).padStart(2, '0')}
                    </span>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-white/70">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Promoções */}
          <ol className="divide-y divide-[#1E1428]/[0.08] lg:col-span-7">
            {CHRISTMAS_PROMOS.map((promo, i) => (
              <li key={promo.id} className="group flex flex-col gap-4 p-8 sm:flex-row sm:items-center sm:gap-8 sm:p-10">
                <span className="font-display text-sm text-[#A67C37]">0{i + 1}</span>
                <div className="flex-1">
                  <span className="inline-block rounded-full bg-[#8C2F39]/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C2F39]">
                    {promo.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#1E1428]">{promo.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1E1428]/80">{promo.text}</p>
                </div>
                <Link
                  to={promo.to}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#1E1428]/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1E1428] transition group-hover:border-[#1E1428] group-hover:bg-[#1E1428] group-hover:text-white sm:self-center"
                >
                  {promo.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
