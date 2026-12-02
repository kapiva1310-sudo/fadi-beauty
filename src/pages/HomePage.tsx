import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  HeartHandshake,
  Palette,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { SKIN_TONE_MODELS } from '../data/skinTones';
import { useProfile } from '../context/ProfileContext';
import { FadiLogo } from '../components/brand/FadiLogo';
import { OrnamentalDivider } from '../components/brand/OrnamentalDivider';
import { InclusiveAvatar } from '../components/brand/InclusiveAvatar';
import { ProductPackaging } from '../components/packaging/ProductPackaging';
import { ProductCard } from '../components/features/ProductCard';
import { IdealMakeupSection } from '../components/features/IdealMakeupSection';

export const HomePage: React.FC = () => {
  const { skinProfile, saveSkinProfile } = useProfile();

  const heroModels = [
    SKIN_TONE_MODELS[0], // Muito claro alabastro
    SKIN_TONE_MODELS[4], // Claro-médio
    SKIN_TONE_MODELS[8], // Médio-escuro
    SKIN_TONE_MODELS[13], // Muito escuro obsidiana
  ];

  const featuredProducts = [
    PRODUCTS[0], // Base Véu Lunar
    PRODUCTS[4], // Blush Camafeu
    PRODUCTS[7], // Paleta Conto Lunar
    PRODUCTS[9], // Batom Elixir das Pétalas
  ];

  return (
    <div className="space-y-20 pb-10">
      {/* 1. HERO PRINCIPAL */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/50 bg-[#FFFCFF]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#342344] shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
                Beleza sem limites de tonalidade
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-[#342344]">
                Finalmente, uma maquiagem que entende a sua pele.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#342344]/80">
                Descubra seu tom, encontre sua maquiagem ideal e experimente antes de comprar.
                Porque toda pele merece encontrar sua cor perfeita.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link to="/descubra-seu-tom" className="fadi-btn-primary">
                  <Sparkles className="h-4 w-4 text-[#D4AF6A]" />
                  Descobrir meu tom
                </Link>
                <Link to="/loja" className="fadi-btn-secondary">
                  Explorar maquiagens
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Prova visual inclusiva rápida */}
              <div className="pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86] mb-3">
                  Do alabastro ao ébano profundo — cada subtom respeitado
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SKIN_TONE_MODELS.map((m) => (
                    <Link
                      key={m.id}
                      to="/descubra-seu-tom"
                      title={`${m.code} — ${m.name}`}
                      className="group flex flex-col items-center"
                    >
                      <span
                        className="h-7 w-7 rounded-full border border-[#D4AF6A]/70 shadow-sm transition group-hover:scale-110"
                        style={{ backgroundColor: m.hex }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Composição visual encantada: Fada FADI + embalagens + mulheres diversas */}
            <div className="lg:col-span-6">
              <div className="fadi-ornate-frame p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#D4AF6A]/30 pb-4">
                  <FadiLogo size="md" showTagline />
                  <span className="rounded-full bg-[#342344] px-3 py-1 text-[11px] font-semibold text-[#EDD8AA]">
                    Colecionável & Inclusiva
                  </span>
                </div>

                {/* Embalagens das 3 coleções */}
                <div className="mt-6 grid grid-cols-3 gap-3 items-center">
                  <div className="flex flex-col items-center rounded-2xl bg-[#DCCBFF]/25 p-3 border border-[#B69AE8]/35 animate-floatSlow">
                    <ProductPackaging
                      category="bases"
                      collection="jardim-lunar"
                      shade={PRODUCTS[0].shades[0]}
                      size="sm"
                      className="h-24 w-24 sm:h-28 sm:w-28"
                    />
                    <span className="mt-1 text-[11px] font-semibold text-[#342344] text-center">
                      Base 01F Alabastro
                    </span>
                  </div>

                  <div className="flex flex-col items-center rounded-2xl bg-[#F7DDEB]/45 p-3 border border-[#D4AF6A]/45">
                    <ProductPackaging
                      category="blushes"
                      collection="jardim-das-rosas"
                      shade={PRODUCTS[4].shades[2]}
                      size="sm"
                      openView
                      className="h-24 w-24 sm:h-28 sm:w-28"
                    />
                    <span className="mt-1 text-[11px] font-semibold text-[#342344] text-center">
                      Medalhão das Rosas
                    </span>
                  </div>

                  <div className="flex flex-col items-center rounded-2xl bg-[#9DB8A0]/25 p-3 border border-[#9DB8A0]/45 animate-floatSlow">
                    <ProductPackaging
                      category="bases"
                      collection="jardim-lunar"
                      shade={PRODUCTS[0].shades[14]}
                      size="sm"
                      className="h-24 w-24 sm:h-28 sm:w-28"
                    />
                    <span className="mt-1 text-[11px] font-semibold text-[#342344] text-center">
                      Base 23N Obsidiana
                    </span>
                  </div>
                </div>

                {/* Retratos diversos */}
                <div className="mt-6 rounded-2xl border border-[#D4AF6A]/35 bg-[#FFFCFF]/85 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86]">
                      Espelho de diversidade real
                    </span>
                    <Link
                      to="/descubra-seu-tom"
                      className="text-xs font-semibold text-[#342344] underline decoration-[#D4AF6A]"
                    >
                      Escolher meu tom →
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {heroModels.map((model) => (
                      <div key={model.id} className="flex flex-col items-center text-center">
                        <InclusiveAvatar model={model} size="sm" />
                        <span className="mt-1.5 text-[11px] font-semibold text-[#342344] leading-tight">
                          {model.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMO FUNCIONA A IDENTIFICAÇÃO DE TONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="fadi-badge">Tecnologia acolhedora</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
            Como funciona a identificação de tons FADI
          </h2>
          <p className="text-sm sm:text-base text-[#342344]/75">
            Projetada para quem já se frustrou comprando bases ou corretivos online sem saber
            se o fundo é frio, neutro, quente ou oliva.
          </p>
        </div>

        <OrnamentalDivider className="my-4" />

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="fadi-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCCBFF]/60 text-[#342344]">
              <Camera className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#342344]">
              1. Foto local ou escala visual
            </h3>
            <p className="text-sm leading-relaxed text-[#342344]/80">
              Analise uma fotografia no próprio navegador (sem envio a servidores) ou escolha seu
              tom em nossa escala contínua de 14 modelos inclusivos.
            </p>
          </div>

          <div className="fadi-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7DDEB]/80 text-[#342344]">
              <Palette className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#342344]">
              2. Profundidade & subtom
            </h3>
            <p className="text-sm leading-relaxed text-[#342344]/80">
              Identificamos sua profundidade (do Muito claro ao Muito escuro) e seu subtom (Frio,
              Neutro, Quente ou Oliva) com transparência sobre luz e câmera.
            </p>
          </div>

          <div className="fadi-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF6A]/25 text-[#342344]">
              <Wand2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#342344]">
              3. Prove antes de comprar
            </h3>
            <p className="text-sm leading-relaxed text-[#342344]/80">
              Receba recomendações explicadas item a item e experimente base, blush, contorno e
              batons no provador virtual FADI.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO ESPECIAL: CONHEÇA NOSSOS JARDINS ENCANTADOS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="fadi-badge">Universo colecionável</span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#342344]">
            Conheça nossos jardins encantados
          </h2>
          <p className="text-sm sm:text-base text-[#342344]/80">
            Três coleções temáticas autorais com embalagens esculturais e fórmulas pensadas para
            todas as peles.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {COLLECTIONS.map((col) => {
            const sampleProduct =
              PRODUCTS.find((p) => p.collection === col.slug) || PRODUCTS[0];
            return (
              <div
                key={col.slug}
                className={`relative flex flex-col justify-between rounded-[30px] border border-[#D4AF6A]/45 bg-gradient-to-br ${col.accentGradient} p-6 shadow-enchanted transition hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${col.badgeColor}`}>
                      {col.subtitle.split('•')[0].trim()}
                    </span>
                    <div className="flex -space-x-1">
                      {col.palette.map((sw) => (
                        <span
                          key={sw.name}
                          title={sw.name}
                          className="h-4 w-4 rounded-full border border-[#FFFCFF]"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="my-5 flex justify-center rounded-2xl bg-[#FFFCFF]/65 py-4 backdrop-blur-sm">
                    <ProductPackaging
                      category={sampleProduct.category}
                      collection={col.slug}
                      shade={sampleProduct.shades[0]}
                      allShades={sampleProduct.shades}
                      size="md"
                      openView={sampleProduct.category === 'blushes' || sampleProduct.category === 'sombras'}
                    />
                  </div>

                  <h3 className="font-display text-3xl font-bold text-[#342344]">{col.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#6A4D86]">
                    {col.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#342344]/85">
                    {col.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#342344]/10">
                  <Link
                    to={`/colecoes/${col.slug}`}
                    className="fadi-btn-primary w-full justify-center"
                  >
                    Explorar {col.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. RECOMENDAÇÕES PERSONALIZADAS OU DESTAQUES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {skinProfile ? (
          <IdealMakeupSection
            profile={skinProfile}
            onChangeProfile={saveSkinProfile}
            compact
          />
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="fadi-badge">Curadoria FADI</span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#342344]">
                  Produtos recomendados & colecionáveis
                </h2>
                <p className="mt-1 text-sm text-[#342344]/75">
                  Identifique seu tom para ver recomendações exatas no lugar desta vitrine geral.
                </p>
              </div>
              <Link to="/loja" className="fadi-btn-secondary shrink-0">
                Ver catálogo completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5. DEMONSTRAÇÃO DO TESTE VIRTUAL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="fadi-ornate-frame overflow-hidden p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="fadi-badge">
                <Wand2 className="h-3.5 w-3.5 text-[#D4AF6A]" />
                Espelho Mágico FADI
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
                Experimente bases, blushes, sombras e batons antes de comprar
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#342344]/80">
                Compare sua pele original com a tonalidade escolhida, ajuste a intensidade,
                alterne antes e depois e teste em modelos virtuais de peles muito claras a muito
                escuras ou na sua própria foto.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/teste-virtual" className="fadi-btn-primary">
                  <Wand2 className="h-4 w-4 text-[#D4AF6A]" />
                  Abrir Teste Virtual
                </Link>
                <Link to="/privacidade" className="fadi-btn-secondary">
                  <ShieldCheck className="h-4 w-4 text-[#6A4D86]" />
                  Como protegemos sua foto
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#D4AF6A]/40 bg-[#FFFCFF] p-4 text-center">
                <InclusiveAvatar model={SKIN_TONE_MODELS[0]} size="md" className="mx-auto" />
                <p className="mt-2 text-xs font-bold text-[#342344]">Modelo Muito Clara</p>
                <p className="text-[11px] text-[#342344]/70">Base 01F + Blush Peônia</p>
              </div>
              <div className="rounded-2xl border border-[#D4AF6A]/40 bg-[#FFFCFF] p-4 text-center">
                <InclusiveAvatar model={SKIN_TONE_MODELS[13]} size="md" className="mx-auto" />
                <p className="mt-2 text-xs font-bold text-[#342344]">Modelo Muito Escura</p>
                <p className="text-[11px] text-[#342344]/70">Base 23N + Blush Framboesa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DESTAQUE DE INCLUSÃO & MISSÃO DA FADI */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] bg-[#342344] p-7 sm:p-9 text-[#FFFCFF] shadow-enchanted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/50 bg-[#FFFCFF]/10 px-3 py-1 text-xs font-medium text-[#EDD8AA]">
              Inclusão real nos extremos
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold">
              Criada para quem nunca encontrava seu tom nas prateleiras
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#DCCBFF]/90">
              Pessoas com peles extremamente claras (incluindo pessoas com albinismo) e pessoas
              com peles retintas muito escuras são historicamente esquecidas ou resumidas a
              tons que ficam alaranjados ou acinzentados. Na FADI, começamos pelos extremos
              para garantir respeito cromático em toda a escala.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#FFFCFF]/15 px-3 py-1 text-xs">
                01F Alabastro Frio
              </span>
              <span className="rounded-full bg-[#FFFCFF]/15 px-3 py-1 text-xs">
                06O Lírio Oliva
              </span>
              <span className="rounded-full bg-[#FFFCFF]/15 px-3 py-1 text-xs">
                22F Ébano Noturno
              </span>
              <span className="rounded-full bg-[#FFFCFF]/15 px-3 py-1 text-xs">
                24Q Cacau Profundo
              </span>
            </div>
          </div>

          <div className="fadi-card p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7DDEB]/80 text-[#342344]">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
                A Missão da FADI
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#342344]/80">
                Unimos fórmulas veganas e dermatologicamente testadas, embalagens encantadas que
                despertam carinho e tecnologia transparente para que comprar maquiagem online seja
                um momento de confiança e encantamento — nunca de tentativa e erro.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/sobre" className="fadi-btn-secondary">
                Conhecer nossa história
              </Link>
              <Link to="/descubra-seu-tom" className="fadi-btn-gold">
                Começar minha descoberta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
