import React from 'react';
import { Link } from 'react-router-dom';
import { Flower2, HeartHandshake, Palette, ShieldCheck, Sparkles } from 'lucide-react';
import { FadiLogo } from '../components/brand/FadiLogo';
import { OrnamentalDivider } from '../components/brand/OrnamentalDivider';
import { SKIN_TONE_MODELS } from '../data/skinTones';
import { InclusiveAvatar } from '../components/brand/InclusiveAvatar';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <div className="fadi-ornate-frame p-8 sm:p-12 text-center space-y-5">
        <div className="flex justify-center">
          <FadiLogo size="lg" showTagline />
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#342344]">
          Beleza sem limites de tonalidade
        </h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#342344]/85">
          “Finalmente, uma maquiagem que entende a sua pele.” A FADI nasceu para unir a magia dos
          jardins encantados à inclusão real para quem tem pele muito clara ou muito escura.
        </p>
        <OrnamentalDivider />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="fadi-card p-6 space-y-3">
          <Palette className="h-7 w-7 text-[#6A4D86]" />
          <h2 className="font-display text-2xl font-bold text-[#342344]">
            Começamos pelos extremos
          </h2>
          <p className="text-sm leading-relaxed text-[#342344]/80">
            Muitas marcas criam 3 ou 4 tons médios e esquecem peles com albinismo, porcelanas
            translúcidas e peles retintas ébano. Na FADI, cada fórmula nasce para brilhar nos
            extremos sem oxidar ou acinzentar.
          </p>
        </div>

        <div className="fadi-card p-6 space-y-3">
          <Flower2 className="h-7 w-7 text-[#D4AF6A]" />
          <h2 className="font-display text-2xl font-bold text-[#342344]">
            Embalagens colecionáveis
          </h2>
          <p className="text-sm leading-relaxed text-[#342344]/80">
            Inspiradas em medalhões antigos, livros de contos de fadas e flores botânicas, nossas
            embalagens transformam o momento de se maquiar em um ritual encantado e colecionável.
          </p>
        </div>

        <div className="fadi-card p-6 space-y-3">
          <HeartHandshake className="h-7 w-7 text-[#C9899B]" />
          <h2 className="font-display text-2xl font-bold text-[#342344]">
            Compra acolhedora & ética
          </h2>
          <p className="text-sm leading-relaxed text-[#342344]/80">
            Fórmulas veganas, cruelty-free e dermatologicamente testadas, acompanhadas de
            tecnologia transparente que ajuda você a provar virtualmente antes de decidir.
          </p>
        </div>
      </div>

      <section className="rounded-[30px] border border-[#D4AF6A]/45 bg-[#FFFCFF] p-7 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
            Toda pele merece encontrar sua cor perfeita
          </h2>
          <p className="text-sm text-[#342344]/75">
            Nossa escala contínua considera profundidade e subtom real (Frio, Neutro, Quente e Oliva).
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
          {SKIN_TONE_MODELS.slice(0, 7).map((m) => (
            <div key={m.id} className="flex flex-col items-center text-center">
              <InclusiveAvatar model={m} size="sm" />
              <span className="mt-1 text-[11px] font-semibold text-[#342344]">{m.name}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
          {SKIN_TONE_MODELS.slice(7).map((m) => (
            <div key={m.id} className="flex flex-col items-center text-center">
              <InclusiveAvatar model={m} size="sm" />
              <span className="mt-1 text-[11px] font-semibold text-[#342344]">{m.name}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Link to="/descubra-seu-tom" className="fadi-btn-primary">
            <Sparkles className="h-4 w-4 text-[#D4AF6A]" />
            Descobrir meu tom
          </Link>
          <Link to="/privacidade" className="fadi-btn-secondary">
            <ShieldCheck className="h-4 w-4" />
            Política de privacidade
          </Link>
        </div>
      </section>
    </div>
  );
};
