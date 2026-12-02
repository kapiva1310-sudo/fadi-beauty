import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  ChevronDown,
  Droplets,
  Leaf,
  Palette,
  ScanFace,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { CATEGORY_LABELS, PRODUCTS } from '../data/products';
import { useProfile } from '../context/ProfileContext';
import { ProductCategory } from '../types';
import { ProductVisual } from '../components/packaging/ProductVisual';
import { ProductCard } from '../components/features/ProductCard';
import { IdealMakeupSection } from '../components/features/IdealMakeupSection';
import { Parallax, ScrollZoom } from '../components/effects/Parallax';
import { Snow } from '../components/effects/Snow';
import { ChristmasSection } from '../components/features/ChristmasSection';
import { isChristmasActive } from '../data/christmas';

const HERO_PRODUCT = PRODUCTS.find((p) => p.category === 'bases') ?? PRODUCTS[0];

const pick = (cat: string) => PRODUCTS.find((p) => p.category === cat) ?? PRODUCTS[0];

type SceneItem = {
  product: (typeof PRODUCTS)[number];
  pos: string;
  size: string;
  speed: number;
  rotate: number;
  shade: number;
  opacity: number;
};

const HERO_SCENE: SceneItem[] = [
  { product: pick('iluminadores'), pos: 'left-[4%] top-[14%]', size: '!h-44 !w-44 sm:!h-64 sm:!w-64', speed: 0.12, rotate: 0.006, shade: 1, opacity: 0.55 },
  { product: pick('batons'), pos: 'right-[6%] top-[10%]', size: '!h-40 !w-40 sm:!h-56 sm:!w-56', speed: 0.2, rotate: -0.01, shade: 2, opacity: 0.6 },
  { product: pick('bases'), pos: 'left-1/2 top-[38%] -translate-x-1/2', size: '!h-72 !w-72 sm:!h-[28rem] sm:!w-[28rem]', speed: 0.05, rotate: 0, shade: 9, opacity: 0.35 },
  { product: pick('blushes'), pos: 'left-[10%] bottom-[8%]', size: '!h-40 !w-40 sm:!h-60 sm:!w-60', speed: -0.1, rotate: 0.008, shade: 0, opacity: 0.55 },
  { product: pick('sombras'), pos: 'right-[8%] bottom-[12%]', size: '!h-44 !w-44 sm:!h-64 sm:!w-64', speed: -0.16, rotate: -0.006, shade: 0, opacity: 0.5 },
];

const STRIP_SCENE: SceneItem[] = [
  { product: pick('mascaras'), pos: 'left-[6%] top-[18%]', size: '!h-48 !w-48 sm:!h-72 sm:!w-72', speed: 0.14, rotate: 0.01, shade: 0, opacity: 0.4 },
  { product: pick('kits'), pos: 'right-[4%] top-[30%]', size: '!h-52 !w-52 sm:!h-80 sm:!w-80', speed: -0.12, rotate: -0.006, shade: 0, opacity: 0.35 },
  { product: pick('caixas-presente'), pos: 'left-[38%] bottom-[6%]', size: '!h-40 !w-40 sm:!h-56 sm:!w-56', speed: 0.22, rotate: 0.008, shade: 0, opacity: 0.3 },
];


const CATEGORY_TILES: { cat: ProductCategory; bg: string }[] = [
  { cat: 'bases', bg: '#EEE7F6' },
  { cat: 'corretivos', bg: '#E7EFE8' },
  { cat: 'blushes', bg: '#F7E3EC' },
  { cat: 'iluminadores', bg: '#F5EBDA' },
  { cat: 'batons', bg: '#F3DFE4' },
  { cat: 'sombras', bg: '#EAE3F3' },
];

const BESTSELLER_TABS: { id: string; label: string; filter: (c: ProductCategory) => boolean }[] = [
  { id: 'todos', label: 'Mais amados', filter: () => true },
  { id: 'pele', label: 'Pele', filter: (c) => ['bases', 'corretivos', 'pos', 'contornos'].includes(c) },
  { id: 'cor', label: 'Cor & brilho', filter: (c) => ['blushes', 'iluminadores', 'sombras'].includes(c) },
  { id: 'labios', label: 'Lábios & olhos', filter: (c) => ['batons', 'mascaras', 'sobrancelhas'].includes(c) },
];

const COMMITMENTS = [
  {
    icon: Palette,
    images: [
      '/modelos/modelo-muito-claro.jpg',
      '/modelos/modelo-claro-medio.jpg',
      '/modelos/modelo-medio-escuro.jpg',
      '/modelos/modelo-muito-escuro.jpg',
    ],
    title: 'Tons de verdade',
    text: 'Cada tom é testado nos extremos da escala — porcelana, albinismo, retinta e ébano — antes de chegar à loja.',
  },
  {
    icon: Droplets,
    images: ['/produtos/base-petala-cetim.jpg'],
    title: 'Fórmulas que respiram',
    text: 'Esqualano vegetal, ácido hialurônico e extratos botânicos. Sem parabenos, sem talco nas bases.',
  },
  {
    icon: Leaf,
    images: ['/produtos/corretivo-gota-orvalho.jpg'],
    title: 'Vegana & cruelty-free',
    text: 'Nenhum ingrediente de origem animal e nenhum teste em animais, em nenhuma etapa.',
  },
  {
    icon: ScanFace,
    images: ['/produtos/iluminador-po-de-fada.jpg'],
    title: 'Privacidade primeiro',
    text: 'A análise de tom acontece no seu navegador. Sua foto nunca sai do seu aparelho.',
  },
];

const FAQ_PREVIEW = [
  {
    q: 'Como sei qual é o meu tom antes de comprar?',
    a: 'Use o “Descubra seu tom”: por foto (analisada só no seu navegador) ou escolhendo manualmente entre 14 modelos. Depois, experimente no teste virtual.',
  },
  {
    q: 'E se a cor não ficar perfeita?',
    a: 'Você pode trocar o tom em até 30 dias, mesmo com o produto aberto. A primeira troca de tonalidade é por nossa conta.',
  },
  {
    q: 'Os produtos são veganos?',
    a: 'Sim. Toda a linha FADI é vegana, cruelty-free e dermatologicamente testada.',
  },
];

export const HomePage: React.FC = () => {
  const { skinProfile } = useProfile();
  const [activeShadeIdx, setActiveShadeIdx] = useState(Math.floor(HERO_PRODUCT.shades.length / 2));
  const [tab, setTab] = useState(BESTSELLER_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const bestsellers = useMemo(() => {
    const current = BESTSELLER_TABS.find((t) => t.id === tab) ?? BESTSELLER_TABS[0];
    return PRODUCTS.filter((p) => current.filter(p.category)).slice(0, 4);
  }, [tab]);


  return (
    <div className="overflow-x-clip">
      {/* ================================================================ HERO — imagem em tela cheia com parallax */}
      <section className="relative h-[calc(100svh-72px)] min-h-[560px] overflow-hidden bg-[#2A1C38]">
        {/* Cena de fundo: move mais devagar que a página (parallax) */}
        <Parallax speed={0.35} className="absolute inset-x-0 -top-[20%] h-[140%]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 30% 25%, #B69AE8 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, #C9899B 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, #D4AF6A 0%, transparent 45%), linear-gradient(160deg, #4C3563 0%, #2A1C38 55%, #1E1428 100%)',
            }}
          />
          <div className="grain absolute inset-0" />
          {/* Composição de produtos em camadas */}
          {HERO_SCENE.map((item, i) => (
            <div key={item.product.id + i} className={`absolute ${item.pos} ${i > 2 ? 'hidden sm:block' : ''}`} style={{ opacity: item.opacity }}>
              <Parallax speed={item.speed} rotate={item.rotate}>
                <ProductVisual
                  product={item.product}
                  shade={item.product.shades[Math.min(item.shade, item.product.shades.length - 1)]}
                  allShades={item.product.shades}
                  size="lg"
                  className={item.size}
                />
              </Parallax>
            </div>
          ))}
        </Parallax>

        {/* Véu para leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1428]/45 via-[#1E1428]/25 to-[#1E1428]/60" />
        {isChristmasActive() && <Snow />}

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
          {isChristmasActive() && (
            <Link
              to="/loja?categoria=kits"
              className="mb-6 inline-flex animate-fadeUp items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur transition hover:bg-white/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A]" />
              Natal FADI · até 20% OFF em presentes
            </Link>
          )}
          <h1 className="animate-fadeUp font-headline text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[4rem]">
            Beleza sem limites
            <br />
            de tonalidade
          </h1>
          <p className="mt-6 max-w-xl animate-fadeUp text-base leading-relaxed text-white/80 sm:text-lg">
            Do alabastro ao ébano profundo.
          </p>
          <div className="mt-9 flex animate-fadeUp flex-wrap justify-center gap-3">
            <Link to="/descubra-seu-tom" className="fadi-btn-light">
              Descobrir meu tom <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/loja"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-[#1E1428]"
            >
              Comprar agora
            </Link>
          </div>
        </div>

        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-luxe text-white/80 transition hover:text-white"
        >
          Role para baixo
          <ChevronDown className="h-6 w-6 animate-bounce" strokeWidth={1.4} />
        </a>
      </section>

      {/* ================================================================ INTRO — texto centralizado */}
      <section id="intro" className="scroll-mt-[72px] bg-white">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
          <h2 className="fadi-section-title">Luxo que inclui</h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-[1.9] text-[#1E1428]/80 sm:text-lg">
            Maquiagem de luxo criada a partir dos extremos da escala de tons — para que toda pele
            encontre a sua cor.
          </p>
        </div>
      </section>

      {/* ================================================================ NATAL */}
      <ChristmasSection />

      {/* ================================================================ FAIXA COM PARALLAX — “A FADI oferece” */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-[#1E1428]">
        <Parallax speed={0.3} className="absolute inset-x-0 -top-[20%] h-[140%]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 70% 30%, #C9899B 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, #6A4D86 0%, transparent 55%), linear-gradient(200deg, #3A2850 0%, #1E1428 100%)',
            }}
          />
          <div className="grain absolute inset-0" />
          {STRIP_SCENE.map((item, i) => (
            <div key={item.product.id + i} className={`absolute ${item.pos} ${i > 2 ? 'hidden sm:block' : ''}`} style={{ opacity: item.opacity }}>
              <Parallax speed={item.speed} rotate={item.rotate}>
                <ProductVisual
                  product={item.product}
                  shade={item.product.shades[Math.min(item.shade, item.product.shades.length - 1)]}
                  allShades={item.product.shades}
                  size="lg"
                  className={item.size}
                />
              </Parallax>
            </div>
          ))}
        </Parallax>
        <div className="absolute inset-0 bg-[#1E1428]/45" />

        <div className="relative px-6 py-24 text-center text-white">
          <h2 className="font-headline text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
            A FADI oferece
          </h2>
          <ul className="mx-auto mt-10 max-w-2xl space-y-3 text-base text-white/85 sm:text-xl">
            <li>{HERO_PRODUCT.shades.length} tons · 4 subtons reais</li>
            <li>Teste virtual antes de comprar</li>
          </ul>
          <Link
            to="/loja"
            aria-label="Ver produtos"
            className="mx-auto mt-12 flex h-14 w-14 items-center justify-center rounded-full border border-white/60 transition hover:bg-white hover:text-[#1E1428]"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* ================================================================ CATEGORIAS */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="fadi-eyebrow">Compre por categoria</span>
            <h2 className="fadi-section-title mt-4">Tudo o que sua pele pede.</h2>
          </div>
          <Link to="/loja" className="fadi-link self-start sm:self-auto">
            Ver todos <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {CATEGORY_TILES.map(({ cat, bg }) => {
            const product = PRODUCTS.find((p) => p.category === cat);
            return (
              <Link
                key={cat}
                to={`/loja?categoria=${cat}`}
                className="group w-40 shrink-0 snap-start sm:w-auto"
              >
                <div
                  className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl transition-all duration-500 group-hover:shadow-lift"
                  style={{ backgroundColor: bg }}
                >
                  {product && (
                    <ProductVisual
                      product={product}
                      shade={product.shades[Math.min(2, product.shades.length - 1)]}
                      allShades={product.shades}
                      size="sm"
                      className="absolute inset-0 !h-full !w-full !rounded-none transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <p className="font-display text-xl font-medium text-[#1E1428]">
                    {CATEGORY_LABELS[cat]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================================================================ ESCALA DE TONS */}
      <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="fadi-eyebrow">A escala FADI</span>
            <h2 className="fadi-section-title mt-4">
              Do alabastro ao <em className="font-normal text-[#6A4D86]">ébano profundo</em>.
            </h2>
          </div>
        </div>

        {/* Celular: grade de tons para tocar + cartão do tom escolhido */}
        <div className="mt-10 lg:hidden">
          <div className="grid grid-cols-8 gap-1.5">
            {HERO_PRODUCT.shades.map((sh, i) => (
              <button
                key={sh.id}
                type="button"
                onClick={() => setActiveShadeIdx(i)}
                aria-label={`${sh.code} ${sh.name}`}
                aria-pressed={i === activeShadeIdx}
                className={`aspect-[3/4] rounded-lg transition-transform ${
                  i === activeShadeIdx ? 'scale-105 ring-2 ring-[#1E1428] ring-offset-2 ring-offset-[#FBF7F2]' : ''
                }`}
                style={{ backgroundColor: sh.hex }}
              />
            ))}
          </div>
          <Link
            to={`/produto/${HERO_PRODUCT.id}`}
            className="mt-5 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft"
          >
            <span
              className="h-12 w-12 shrink-0 rounded-full ring-1 ring-[#1E1428]/10"
              style={{ backgroundColor: (HERO_PRODUCT.shades[activeShadeIdx] ?? HERO_PRODUCT.shades[0]).hex }}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold tracking-wider text-[#1E1428]">
                {(HERO_PRODUCT.shades[activeShadeIdx] ?? HERO_PRODUCT.shades[0]).code}
              </span>
              <span className="block truncate text-sm text-[#1E1428]/85">
                {(HERO_PRODUCT.shades[activeShadeIdx] ?? HERO_PRODUCT.shades[0]).name}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#1E1428]/70" />
          </Link>
        </div>

        {/* Computador: barras que se expandem */}
        <div className="mt-12 hidden h-72 gap-1 lg:flex">
          {HERO_PRODUCT.shades.map((s, i) => (
            <Link
              key={s.id}
              to={`/produto/${HERO_PRODUCT.id}`}
              onMouseEnter={() => setActiveShadeIdx(i)}
              className={`group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ${
                i === activeShadeIdx ? 'flex-[3]' : 'hover:flex-[1.6]'
              }`}
              style={{ backgroundColor: s.hex }}
              aria-label={`${s.code} ${s.name}`}
            >
              <span
                className={`absolute bottom-3 left-3 right-3 text-left transition-opacity duration-300 ${
                  i === activeShadeIdx ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="block rounded-lg bg-white/90 px-2.5 py-2 backdrop-blur">
                  <span className="block text-[10px] font-bold tracking-wider text-[#1E1428]">
                    {s.code}
                  </span>
                  <span className="block truncate text-[11px] text-[#1E1428]/85">{s.name}</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3 hidden justify-between text-[11px] uppercase tracking-[0.14em] text-[#1E1428]/65 lg:flex">
          <span>Muito claro</span>
          <span>Médio</span>
          <span>Muito escuro</span>
        </div>
      </section>

      {/* ================================================================ MAIS AMADOS */}
      <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="fadi-eyebrow">Os favoritos</span>
            <h2 className="fadi-section-title mt-4">Mais amados do jardim.</h2>
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-[#1E1428]/10 bg-white p-1">
            {BESTSELLER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  tab === t.id ? 'bg-[#1E1428] text-white' : 'text-[#1E1428]/80 hover:text-[#1E1428]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-5 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ================================================================ TECNOLOGIA */}
      <section className="mt-28 px-4 sm:px-6 lg:px-8">
        <ScrollZoom className="grain relative mx-auto max-w-7xl rounded-[32px] bg-[#1E1428] text-[#FBF7F2]">
          <Parallax speed={0.2} className="absolute -right-32 -top-32">
            <div className="h-96 w-96 rounded-full bg-[#6A4D86]/40 blur-3xl" />
          </Parallax>
          <Parallax speed={-0.15} className="absolute -bottom-40 left-10">
            <div className="h-96 w-96 rounded-full bg-[#A67C37]/20 blur-3xl" />
          </Parallax>

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div className="flex flex-col justify-between gap-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-luxe text-[#D4AF6A]">
                  Tecnologia FADI
                </p>
                <h2 className="mt-4 font-headline text-3xl font-medium leading-[1.05] sm:text-4xl lg:text-5xl">
                  Seu tom exato,
                  <br />
                  <em className="text-[#DCCBFF]">em dois minutos.</em>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-white/80">
                  Análise de tom direto no navegador e provador virtual antes de comprar.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/descubra-seu-tom" className="fadi-btn-gold">
                  Descobrir meu tom <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/teste-virtual"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-[#1E1428]"
                >
                  <Wand2 className="h-4 w-4" /> Teste virtual
                </Link>
              </div>
            </div>

            <ol className="space-y-4">
              {[
                {
                  icon: Camera,
                  t: 'Foto ou escolha manual',
                },
                {
                  icon: ScanFace,
                  t: 'Leitura de profundidade e subtom',
                },
                {
                  icon: Sparkles,
                  t: 'Sua maquiagem ideal',
                },
                {
                  icon: Wand2,
                  t: 'Experimente antes de comprar',
                },
              ].map(({ icon: Icon, t }, i) => (
                <li
                  key={t}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:bg-white/[0.07]"
                >
                  <span className="font-display text-3xl text-[#D4AF6A]/80">0{i + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 font-semibold">
                      <Icon className="h-4 w-4 text-[#DCCBFF]" strokeWidth={1.6} />
                      {t}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </ScrollZoom>
      </section>

      {/* ================================================================ RECOMENDAÇÕES */}
      {skinProfile && (
        <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
          <IdealMakeupSection profile={skinProfile} title="Escolhidos para o seu tom" compact />
        </section>
      )}

      {/* ================================================================ COLEÇÕES (painéis que deslizam um sobre o outro) */}
      <section className="mt-28">
        <div className="mx-auto max-w-7xl px-4 pb-12 text-center sm:px-6 lg:px-8">
          <span className="fadi-eyebrow">Jardins encantados</span>
          <h2 className="fadi-section-title mx-auto mt-4 max-w-3xl">
            Três coleções. Embalagens para guardar para sempre.
          </h2>
        </div>

        <div className="relative">
          {COLLECTIONS.map((c, idx) => {
            const items = PRODUCTS.filter((p) => p.collection === c.slug).slice(0, 3);
            return (
              <div
                key={c.slug}
                className="sticky top-[72px] h-[calc(100svh-72px)] min-h-[600px] overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] lg:h-[calc(100vh-72px)] shadow-[0_-24px_60px_-20px_rgba(30,20,40,0.25)]"
                style={{
                  zIndex: idx + 1,
                  background: `linear-gradient(160deg, ${c.palette[1]?.hex ?? '#DCCBFF'} 0%, ${
                    c.palette[0]?.hex ?? '#B69AE8'
                  } 60%, ${c.palette[2]?.hex ?? '#342344'} 140%)`,
                }}
              >
                <div className="grain absolute inset-0" />
                <Parallax speed={0.16} className="pointer-events-none absolute -right-24 -top-24 hidden lg:block">
                  <div className="h-[28rem] w-[28rem] rounded-full bg-white/30 blur-3xl" />
                </Parallax>

                <div className="relative mx-auto grid h-full max-w-7xl items-center gap-8 px-5 py-8 sm:px-10 sm:py-12 lg:grid-cols-2 lg:px-8">
                  <div className="text-[#1E1428]">
                    <p className="text-[11px] font-semibold uppercase tracking-luxe text-[#1E1428]/80">
                      Coleção {['I', 'II', 'III'][idx] ?? ''} · {c.subtitle.split('•')[1]?.trim() ?? ''}
                    </p>
                    <h3 className="mt-4 font-headline text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl">
                      {c.name}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-[#1E1428]/85 sm:mt-6 sm:text-lg">
                      {c.tagline}
                    </p>
                    <div className="mt-6 flex -space-x-1.5">
                      {c.palette.slice(0, 5).map((pl) => (
                        <span
                          key={pl.hex}
                          title={pl.name}
                          className="h-7 w-7 rounded-full ring-2 ring-white/80"
                          style={{ backgroundColor: pl.hex }}
                        />
                      ))}
                    </div>
                    {/* Celular: produtos da coleção em fileira */}
                    <div className="mt-6 grid grid-cols-3 gap-2.5 sm:hidden">
                      {items.map((item) => (
                        <Link
                          key={item.id}
                          to={`/produto/${item.id}`}
                          aria-label={item.name}
                          className="overflow-hidden rounded-2xl bg-white/60 shadow-soft"
                        >
                          <ProductVisual
                            product={item}
                            shade={item.shades[Math.min(2, item.shades.length - 1)]}
                            size="sm"
                            className="aspect-[4/5] !h-auto !w-full !rounded-none"
                          />
                        </Link>
                      ))}
                    </div>
                    <Link to={`/colecoes/${c.slug}`} className="fadi-btn-primary mt-6 sm:mt-8">
                      Explorar coleção <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="relative hidden h-[420px] sm:block">
                    {items.map((item, i) => (
                      <div
                        key={item.id}
                        className={`absolute ${
                          i === 0
                            ? 'left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2'
                            : i === 1
                            ? 'left-0 top-0'
                            : 'bottom-0 right-0'
                        }`}
                      >
                        <Parallax speed={i === 0 ? 0.05 : i === 1 ? 0.14 : -0.1} scale={i === 0 ? 0.05 : 0}>
                          <Link
                            to={`/produto/${item.id}`}
                            aria-label={item.name}
                            className="block rounded-[28px] bg-white/55 p-3 shadow-lift backdrop-blur transition hover:bg-white/80"
                          >
                            <ProductVisual
                              product={item}
                              shade={item.shades[Math.min(2, item.shades.length - 1)]}
                              allShades={item.shades}
                              size={i === 0 ? 'lg' : 'md'}
                              className={i === 0 ? '!h-60 !w-60' : '!h-36 !w-36'}
                            />
                          </Link>
                        </Parallax>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================ COMPROMISSOS */}
      <section className="mt-36">
        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="fadi-eyebrow">Nossos compromissos</span>
              <h2 className="fadi-section-title mt-5">
                Luxo que inclui. <em className="text-[#6A4D86]">Sem exceções.</em>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#1E1428]/80">
                Peles muito claras e muito escuras ficavam sempre na ponta esquecida da cartela.
                Na FADI, elas são o ponto de partida.
              </p>
            </div>
            <Link to="/sobre" className="fadi-btn-secondary self-start lg:self-auto">
              Nossa história <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {COMMITMENTS.map(({ icon: Icon, title, text, images }, i) => (
              <article
                key={title}
                data-reveal
                className="group flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:w-auto"
              >
                {/* Imagem */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F1E9DF]">
                  {images.length > 1 ? (
                    <div className="grid h-full grid-cols-4">
                      {images.map((src) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-[50%_38%] transition duration-700 group-hover:scale-105"
                        />
                      ))}
                    </div>
                  ) : (
                    <img
                      src={images[0]}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1E1428]/35 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#1E1428] backdrop-blur">
                    0{i + 1}
                  </span>
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1428]/85 text-[#EDD8AA] backdrop-blur transition duration-500 group-hover:bg-[#6A4D86]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                </div>

                {/* Texto */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-[#1E1428]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#1E1428]/80">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Faixa de números */}
        <div className="px-4 sm:px-6 lg:px-8">
          <dl className="grain relative mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-[28px] bg-[#1E1428] text-[#FBF7F2] lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {[
              { n: `${HERO_PRODUCT.shades.length}`, l: 'tons de base' },
              { n: '4', l: 'subtons em cada tom' },
              { n: '100%', l: 'vegana & cruelty-free' },
              { n: '30', l: 'dias para trocar o tom' },
            ].map((s) => (
              <div key={s.l} className="px-2 py-12 text-center lg:px-8">
                <dd className="font-headline text-4xl font-medium text-[#EDD8AA] sm:text-5xl">{s.n}</dd>
                <dt className="mt-2 text-[11px] uppercase tracking-[0.16em] text-white/70">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================================================ FAQ */}
      <section className="mx-auto max-w-7xl px-4 pt-28 pb-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <span className="fadi-eyebrow">Dúvidas frequentes</span>
            <h2 className="fadi-section-title mt-5">Antes de você perguntar.</h2>
            <div className="mt-10 rounded-2xl bg-white p-7 shadow-soft">
              <p className="font-display text-2xl font-medium text-[#1E1428]">Ainda com dúvida?</p>
              <p className="mt-2 text-sm leading-relaxed text-[#1E1428]/80">
                Nossa central de ajuda tem tudo sobre tons, entregas, trocas e pagamento.
              </p>
              <Link to="/ajuda" className="fadi-btn-secondary mt-6 w-full">
                Central de ajuda
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="divide-y divide-[#1E1428]/10 border-y border-[#1E1428]/10">
              {FAQ_PREVIEW.map((item, i) => (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-display text-lg text-[#A67C37]">0{i + 1}</span>
                      <span className="font-display text-2xl font-medium text-[#1E1428] transition group-hover:text-[#6A4D86] sm:text-[1.7rem]">
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                        openFaq === i
                          ? 'rotate-45 border-[#1E1428] bg-[#1E1428] text-white'
                          : 'border-[#1E1428]/15 text-[#1E1428]'
                      }`}
                    >
                      <span className="relative h-3.5 w-3.5">
                        <span className="absolute left-0 top-1/2 h-px w-3.5 bg-current" />
                        <span className="absolute left-1/2 top-0 h-3.5 w-px bg-current" />
                      </span>
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${
                      openFaq === i ? 'grid-rows-[1fr] pb-7 opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <p className="overflow-hidden pl-11 pr-14 text-base leading-relaxed text-[#1E1428]/80">
                      {item.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
