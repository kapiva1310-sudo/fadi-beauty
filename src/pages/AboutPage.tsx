import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flower2, HeartHandshake, Leaf, Palette, ScanFace, ShieldCheck } from 'lucide-react';
import { SKIN_TONE_MODELS } from '../data/skinTones';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { InclusiveAvatar } from '../components/brand/InclusiveAvatar';
import { FadiLogoMark } from '../components/brand/FadiLogoMark';

const PILLARS = [
  {
    icon: Palette,
    title: 'Começamos pelos extremos',
    text: 'Muitas marcas criam alguns tons médios e esquecem peles com albinismo, porcelanas translúcidas e peles retintas. Na FADI, cada fórmula nasce para funcionar nos extremos — sem oxidar e sem acinzentar.',
  },
  {
    icon: Flower2,
    title: 'Embalagens para colecionar',
    text: 'Inspiradas em medalhões antigos, livros de contos e flores botânicas, nossas embalagens transformam o momento de se maquiar em um pequeno ritual.',
  },
  {
    icon: HeartHandshake,
    title: 'Compra acolhedora',
    text: 'Tecnologia transparente para você descobrir seu tom e provar virtualmente antes de decidir — e troca de tonalidade garantida se não acertar.',
  },
];

const COMMITMENTS = [
  { icon: Leaf, title: '100% vegana', text: 'Nenhum ingrediente de origem animal em toda a linha.' },
  { icon: HeartHandshake, title: 'Cruelty-free', text: 'Nenhum teste em animais, em nenhuma etapa da produção.' },
  { icon: ShieldCheck, title: 'Testada na pele', text: 'Todas as fórmulas são dermatologicamente testadas.' },
  { icon: ScanFace, title: 'Sua foto é sua', text: 'A análise de tom acontece no seu navegador, sem envio de imagens.' },
];

export const AboutPage: React.FC = () => {
  const foundationShades = PRODUCTS.find((p) => p.category === 'bases')?.shades ?? [];

  return (
    <div className="overflow-hidden">
      {/* Abertura */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24">
        <span className="fadi-eyebrow">Nossa história</span>
        <h1 className="mt-6 max-w-5xl font-headline text-4xl font-medium leading-[1.08] text-[#1E1428] sm:text-5xl lg:text-6xl">
          Finalmente, uma maquiagem que <em className="font-normal text-[#6A4D86]">entende</em> a sua pele.
        </h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <p className="text-lg leading-relaxed text-[#1E1428]/85 lg:col-span-6">
            A FADI nasceu de uma frustração comum: procurar a base certa e encontrar só tons do
            meio da cartela. Quem tem a pele muito clara ou muito escura sabe o que é sair da loja
            com um tom “quase” — alaranjado, acinzentado ou que oxida em uma hora.
          </p>
          <p className="text-lg leading-relaxed text-[#1E1428]/85 lg:col-span-5 lg:col-start-8">
            Decidimos inverter a lógica: desenvolver a partir dos extremos e chegar ao centro. O
            resultado é uma escala contínua que considera profundidade e subtom real — frio,
            neutro, quente e oliva — envolta na magia de jardins encantados.
          </p>
        </div>
      </section>

      {/* Faixa de tons */}
      <div className="flex h-24 sm:h-32" aria-hidden="true">
        {foundationShades.map((s) => (
          <span key={s.id} className="flex-1" style={{ backgroundColor: s.hex }} />
        ))}
      </div>

      {/* Números */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#1E1428]/[0.08] bg-[#1E1428]/[0.08] lg:grid-cols-4">
          {[
            { n: `${foundationShades.length}`, l: 'tons de base' },
            { n: '4', l: 'subtons em cada profundidade' },
            { n: `${SKIN_TONE_MODELS.length}`, l: 'modelos de referência' },
            { n: `${COLLECTIONS.length}`, l: 'coleções colecionáveis' },
          ].map((s) => (
            <div key={s.l} className="bg-[#FBF7F2] p-8">
              <dd className="font-display text-6xl font-medium text-[#1E1428]">{s.n}</dd>
              <dt className="mt-2 text-xs uppercase tracking-[0.14em] text-[#1E1428]/75">{s.l}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Pilares */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="border-t border-[#1E1428] pt-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-[#A67C37]">0{i + 1}</span>
                <Icon className="h-5 w-5 text-[#1E1428]/80" strokeWidth={1.5} />
              </div>
              <h2 className="mt-6 font-display text-3xl font-medium text-[#1E1428]">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1E1428]/80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modelos */}
      <section className="mt-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-white p-8 shadow-soft sm:p-14">
          <div className="text-center">
            <span className="fadi-eyebrow">Toda pele</span>
            <h2 className="fadi-section-title mx-auto mt-4 max-w-2xl">
              Toda pele merece encontrar a sua cor.
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-4 gap-x-3 gap-y-8 sm:grid-cols-7">
            {SKIN_TONE_MODELS.map((m) => (
              <div key={m.id} className="flex flex-col items-center text-center">
                <InclusiveAvatar model={m} size="md" showHalo={false} className="!h-16 !w-16 sm:!h-20 sm:!w-20" />
                <span className="mt-2 text-[11px] font-medium text-[#1E1428]/85">{m.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link to="/descubra-seu-tom" className="fadi-btn-primary">
              Descobrir meu tom <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/loja" className="fadi-btn-secondary">
              Ver produtos
            </Link>
          </div>
        </div>
      </section>

      {/* Compromissos */}
      <section id="compromissos" className="mx-auto mt-28 max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8">
        <div className="grain relative overflow-hidden rounded-[32px] bg-[#1E1428] p-8 text-[#FBF7F2] sm:p-14">
          <FadiLogoMark variant="gold" className="absolute -right-10 -top-10 h-64 w-64 opacity-[0.07]" />
          <p className="text-[11px] font-semibold uppercase tracking-luxe text-[#D4AF6A]">
            Nossos compromissos
          </p>
          <h2 className="mt-4 max-w-2xl font-headline text-3xl font-medium leading-tight sm:text-4xl">
            Beleza que não deixa ninguém — nem nada — de fora.
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-[#DCCBFF]" strokeWidth={1.4} />
                <h3 className="mt-4 font-display text-2xl font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
              </div>
            ))}
          </div>
          <Link
            to="/privacidade"
            className="mt-12 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#EDD8AA] hover:text-white"
          >
            Política de privacidade <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
