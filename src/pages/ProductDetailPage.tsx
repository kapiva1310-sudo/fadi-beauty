import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  Eye,
  Gift,
  Heart,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
  Wand2,
} from 'lucide-react';
import { CATEGORY_LABELS, PRODUCTS, getProductById } from '../data/products';
import { getCollectionBySlug } from '../data/collections';
import { DEPTH_LABELS, UNDERTONE_LABELS } from '../data/skinTones';
import { useCart } from '../context/CartContext';
import { useProfile } from '../context/ProfileContext';
import { findBestShadeForProduct } from '../services/recommendationEngine';
import { ProductPackaging } from '../components/packaging/ProductPackaging';
import { ProductCard, formatPrice } from '../components/features/ProductCard';
import { CHRISTMAS, getEffectivePrice, isOnChristmasSale } from '../data/christmas';
import { ProductCategory } from '../types';

/** Modo de uso sugerido por categoria */
const HOW_TO_USE: Record<ProductCategory, string[]> = {
  bases: [
    'Prepare a pele com hidratante e aguarde um minuto.',
    'Aplique pequenos pontos do centro do rosto para fora.',
    'Espalhe com pincel denso ou esponja úmida em movimentos de batidinha.',
    'Construa a cobertura em camadas finas onde precisar.',
  ],
  corretivos: [
    'Aplique pouca quantidade em formato de pétala abaixo dos olhos.',
    'Esfume com a ponta do dedo anelar ou esponja úmida.',
    'Para manchas, aplique pontualmente e esfume só as bordas.',
  ],
  pos: [
    'Pressione o pó com esponja ou pincel macio nas áreas de brilho.',
    'Para acabamento natural, use pouca quantidade e retire o excesso.',
  ],
  blushes: [
    'Sorria e aplique nas maçãs do rosto com pincel arredondado.',
    'Esfume em direção às têmporas.',
    'Construa a intensidade em camadas leves.',
  ],
  contornos: [
    'Aplique abaixo das maçãs do rosto, na linha do maxilar e nas laterais do nariz.',
    'Esfume para cima com pincel angulado até não haver linhas marcadas.',
  ],
  iluminadores: [
    'Aplique no topo das maçãs do rosto, ponte do nariz e arco do cupido.',
    'Use com pincel leque para efeito suave ou com o dedo para brilho intenso.',
  ],
  sombras: [
    'Aplique o tom claro em toda a pálpebra móvel.',
    'Use o tom médio no côncavo e esfume em movimentos circulares.',
    'Intensifique o canto externo com o tom mais profundo.',
  ],
  batons: [
    'Comece pelo centro dos lábios e siga para os cantos.',
    'Para acabamento mais leve, aplique com a ponta do dedo.',
  ],
  mascaras: [
    'Posicione a escova na raiz dos cílios e faça movimentos de zigue-zague.',
    'Aplique uma segunda camada antes da primeira secar.',
  ],
  sobrancelhas: [
    'Desenhe fios curtos com o lápis nas falhas, sempre no sentido do crescimento.',
    'Finalize penteando com o gel para fixar.',
  ],
  kits: [
    'Siga a ordem sugerida no cartão do kit: preparação, pele, cor e finalização.',
  ],
  'caixas-presente': [
    'Pronta para presentear — inclui cartão para mensagem personalizada.',
  ],
};

const KEY_INGREDIENTS: Partial<Record<ProductCategory, string>> = {
  bases: 'Esqualano vegetal, ácido hialurônico, extrato de íris e pigmentos de alta pureza.',
  corretivos: 'Camomila silvestre, peptídeos botânicos e niacinamida.',
  pos: 'Amido de arroz, mica sem talco e extrato de lavanda.',
  blushes: 'Óleo de jojoba, extrato de pétalas de rosa e pigmentos minerais.',
  contornos: 'Manteiga de karité, extrato de alecrim e pigmentos minerais.',
  iluminadores: 'Pérolas sintéticas biodegradáveis, óleo de camélia e vitamina E.',
  sombras: 'Óleo de semente de uva, mica e pigmentos de alta fixação.',
  batons: 'Manteiga de manga, óleo de rosa-mosqueta e vitamina E.',
  mascaras: 'Cera de carnaúba, pró-vitamina B5 e fibras vegetais.',
  sobrancelhas: 'Cera de candelila e extrato de chá-verde.',
};

const Accordion: React.FC<{ title: string; defaultOpen?: boolean; children: React.ReactNode }> = ({
  title,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#1E1428]/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1E1428]">
          {title}
        </span>
        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>
      {open && <div className="pb-6 text-sm leading-relaxed text-[#1E1428]/85">{children}</div>}
    </div>
  );
};

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;

  const { addItem } = useCart();
  const { skinProfile, favorites, toggleFavorite } = useProfile();

  const [selectedShadeId, setSelectedShadeId] = useState<string>('');
  const [openView, setOpenView] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    if (skinProfile) {
      const best = findBestShadeForProduct(
        product,
        skinProfile.depth,
        skinProfile.undertone,
        skinProfile.estimatedHex
      );
      setSelectedShadeId(best.shade.id);
    } else {
      setSelectedShadeId(product.shades[0].id);
    }
    setOpenView(false);
    setQuantity(1);
  }, [product, skinProfile]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-28 text-center">
        <p className="fadi-eyebrow justify-center">Erro 404</p>
        <h1 className="mt-4 font-headline text-4xl font-medium text-[#1E1428]">
          Produto não encontrado
        </h1>
        <p className="mt-3 text-sm text-[#1E1428]/80">
          Este item pode ter sido movido ou atualizado no catálogo.
        </p>
        <Link to="/loja" className="fadi-btn-primary mt-8">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  const selectedShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];
  const collection = getCollectionBySlug(product.collection);
  const isFav = favorites.includes(product.id);
  const recommended =
    skinProfile &&
    findBestShadeForProduct(product, skinProfile.depth, skinProfile.undertone, skinProfile.estimatedHex)
      .shade;
  const supportsOpenToggle = ['pos', 'blushes', 'contornos', 'iluminadores', 'sombras'].includes(
    product.category
  );

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)
  ).slice(0, 4);

  const onSale = isOnChristmasSale(product);
  const price = getEffectivePrice(product);

  const handleAdd = () => {
    addItem(product.id, selectedShade.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const claims = [
    product.isVegan && { icon: Leaf, label: 'Vegano' },
    product.isCrueltyFree && { icon: Heart, label: 'Cruelty-free' },
    product.isDermatologicallyTested && { icon: ShieldCheck, label: 'Dermatologicamente testado' },
  ].filter(Boolean) as { icon: typeof Leaf; label: string }[];

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav className="text-xs text-[#1E1428]/70" aria-label="Trilha de navegação">
          <Link to="/" className="hover:text-[#1E1428]">Início</Link>
          <span className="mx-2">/</span>
          <Link to={`/loja?categoria=${product.category}`} className="hover:text-[#1E1428]">
            {CATEGORY_LABELS[product.category]}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#1E1428]/90">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Galeria */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <div className={`grain relative flex ${product.image ? 'aspect-[4/5]' : 'aspect-square'} items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EEE7F6] via-[#F7E3EC] to-[#F5EBDA]`}>
              <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />
              {collection && (
                <Link
                  to={`/colecoes/${collection.slug}`}
                  className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1E1428] backdrop-blur hover:bg-white"
                >
                  {collection.name}
                </Link>
              )}
              {product.image ? (
                <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <ProductPackaging
                  category={product.category}
                  collection={product.collection}
                  shade={selectedShade}
                  allShades={product.shades}
                  size="lg"
                  openView={openView}
                  className="relative sm:!h-96 sm:!w-96"
                />
              )}
              {supportsOpenToggle && !product.image && (
                <button
                  type="button"
                  onClick={() => setOpenView((v) => !v)}
                  className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#1E1428] shadow-soft backdrop-blur transition hover:bg-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {openView ? 'Ver fechado' : 'Ver por dentro'}
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Informações */}
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-luxe text-[#A67C37]">
            {product.brand}
          </p>
          <h1 className="mt-3 font-headline text-3xl font-medium leading-[1.05] text-[#1E1428] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#1E1428]/85">
            {product.shortDescription}
          </p>

          <div className="mt-6 flex items-end gap-3">
            {onSale ? (
              <p className="flex items-baseline gap-2 text-2xl font-semibold text-[#8C2F39]">
                {formatPrice(price)}
                <span className="text-base font-normal text-[#1E1428]/60 line-through">
                  {formatPrice(product.price)}
                </span>
              </p>
            ) : (
              <p className="text-2xl font-semibold text-[#1E1428]">{formatPrice(price)}</p>
            )}
            <p className="pb-0.5 text-sm text-[#1E1428]/70">
              ou 3x de {formatPrice(price / 3)} sem juros
            </p>
          </div>
          <p className="mt-1 text-xs text-[#1E1428]/70">
            {product.finish} · {product.volume}
          </p>
          {onSale && (
            <p className="mt-3 inline-flex items-center rounded-full bg-[#8C2F39]/[0.08] px-3 py-1 text-xs font-medium text-[#8C2F39]">
              Oferta de Natal: {Math.round(CHRISTMAS.discount * 100)}% OFF até 25/12
            </p>
          )}

          {/* Tom */}
          <div className="mt-8 border-t border-[#1E1428]/10 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm">
                <span className="font-semibold text-[#1E1428]">Tom:</span>{' '}
                <span className="text-[#1E1428]/85">
                  {selectedShade.code} · {selectedShade.name}
                </span>
              </p>
              <span className="text-xs text-[#1E1428]/65">{product.shades.length} tons</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.shades.map((sh) => {
                const active = sh.id === selectedShade.id;
                const isRecommended = recommended?.id === sh.id;
                return (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setSelectedShadeId(sh.id)}
                    aria-pressed={active}
                    title={`${sh.code} — ${sh.name}`}
                    aria-label={`Selecionar ${sh.code} ${sh.name}`}
                    className={`relative h-10 w-10 rounded-full transition ${
                      active
                        ? 'ring-2 ring-[#1E1428] ring-offset-2 ring-offset-[#FBF7F2]'
                        : 'ring-1 ring-[#1E1428]/10 hover:scale-110'
                    }`}
                    style={{ backgroundColor: sh.hex }}
                  >
                    {isRecommended && (
                      <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF6A] text-[#1E1428]">
                        <Sparkles className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-white p-4 shadow-soft">
              <div className="flex flex-wrap gap-2">
                {selectedShade.depth && (
                  <span className="rounded-full bg-[#F7E3EC] px-3 py-1 text-[11px] font-semibold text-[#1E1428]">
                    {DEPTH_LABELS[selectedShade.depth].label}
                  </span>
                )}
                {selectedShade.undertone && (
                  <span className="rounded-full bg-[#EEE7F6] px-3 py-1 text-[11px] font-semibold text-[#1E1428]">
                    Subtom {UNDERTONE_LABELS[selectedShade.undertone].label} ·{' '}
                    {UNDERTONE_LABELS[selectedShade.undertone].badge}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#1E1428]/85">{selectedShade.description}</p>
              {recommended ? (
                <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#6A4D86]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A67C37]" />
                  {recommended.id === selectedShade.id
                    ? 'Este é o tom recomendado para o seu perfil.'
                    : `Recomendado para você: ${recommended.code} · ${recommended.name}`}
                </p>
              ) : (
                <Link
                  to="/descubra-seu-tom"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#6A4D86] underline underline-offset-4"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#A67C37]" />
                  Em dúvida? Descubra seu tom em 2 minutos
                </Link>
              )}
            </div>
          </div>

          {/* Compra */}
          <div className="mt-6 flex gap-3">
            <div className="inline-flex items-center rounded-full border border-[#1E1428]/15 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="inline-flex h-[50px] w-11 items-center justify-center text-[#1E1428]/85 hover:text-[#1E1428]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="inline-flex h-[50px] w-11 items-center justify-center text-[#1E1428]/85 hover:text-[#1E1428]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button type="button" onClick={handleAdd} className="fadi-btn-primary flex-1">
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Adicionado
                </>
              ) : (
                <>Adicionar<span className="hidden sm:inline">&nbsp;à sacola · {formatPrice(price * quantity)}</span></>
              )}
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              aria-pressed={isFav}
              className={`inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border transition ${
                isFav
                  ? 'border-[#B0506C] bg-[#F7E3EC] text-[#B0506C]'
                  : 'border-[#1E1428]/15 bg-white text-[#1E1428] hover:border-[#1E1428]/40'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} strokeWidth={1.6} />
            </button>
          </div>

          {product.tryOnZone && (
            <Link
              to={`/teste-virtual?product=${product.id}&shade=${selectedShade.id}`}
              className="fadi-btn-secondary mt-3 w-full"
            >
              <Wand2 className="h-4 w-4" />
              Experimentar virtualmente
            </Link>
          )}

          {/* Benefícios de serviço */}
          <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] text-[#1E1428]/80">
            {[
              { icon: Truck, t: 'Frete grátis acima de R$ 249' },
              { icon: RotateCcw, t: 'Troca de tom em 30 dias' },
              { icon: Gift, t: 'Amostra grátis no pedido' },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex flex-col items-center gap-2 rounded-xl bg-[#F1E9DF]/60 px-2 py-3">
                <Icon className="h-4 w-4 text-[#A67C37]" strokeWidth={1.6} />
                {t}
              </li>
            ))}
          </ul>

          {/* Detalhes */}
          <div className="mt-8 border-t border-[#1E1428]/10">
            <Accordion title="Descrição" defaultOpen>
              <p>{product.description}</p>
              <ul className="mt-4 space-y-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C37]" />
                    {h}
                  </li>
                ))}
              </ul>
              {claims.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {claims.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1E1428]/10 px-3 py-1 text-[11px] font-medium text-[#1E1428]/85"
                    >
                      <Icon className="h-3 w-3 text-[#9DB8A0]" />
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </Accordion>
            <Accordion title="Como usar">
              <ol className="space-y-3">
                {HOW_TO_USE[product.category].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-display text-xl text-[#A67C37]">{i + 1}</span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </Accordion>
            {KEY_INGREDIENTS[product.category] && (
              <Accordion title="Ingredientes-chave">
                <p>{KEY_INGREDIENTS[product.category]}</p>
                <p className="mt-3 text-xs text-[#1E1428]/70">
                  Fórmula vegana, sem parabenos e sem fragrância adicionada. Consulte a lista completa
                  de ingredientes na embalagem.
                </p>
              </Accordion>
            )}
            <Accordion title="A embalagem">
              <p>{product.packagingNote}</p>
              {collection && (
                <p className="mt-3">
                  Parte da coleção{' '}
                  <Link to={`/colecoes/${collection.slug}`} className="font-semibold underline underline-offset-4">
                    {collection.name}
                  </Link>{' '}
                  — {collection.tagline}
                </p>
              )}
            </Accordion>
            <Accordion title="Entrega e trocas">
              <p>
                Envio em até 2 dias úteis. Frete grátis para todo o Brasil em compras acima de
                R$ 249. Se o tom não ficar perfeito, você pode trocar em até 30 dias, mesmo com o
                produto aberto.
              </p>
              <Link to="/ajuda#trocas" className="mt-3 inline-block font-semibold underline underline-offset-4">
                Ver política completa
              </Link>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="fadi-eyebrow">Complete o look</span>
              <h2 className="fadi-section-title mt-4">Combina com</h2>
            </div>
            <Link to="/loja" className="fadi-link hidden sm:inline-flex">
              Ver loja
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
