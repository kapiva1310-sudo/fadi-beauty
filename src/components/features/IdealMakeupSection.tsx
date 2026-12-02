import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, SlidersHorizontal, Sparkles, Wand2 } from 'lucide-react';
import { DEPTH_LABELS, SKIN_TONE_MODELS, UNDERTONE_LABELS } from '../../data/skinTones';
import { CATEGORY_LABELS } from '../../data/products';
import { useProfile } from '../../context/ProfileContext';
import { useCart } from '../../context/CartContext';
import { getPersonalizedRecommendations } from '../../services/recommendationEngine';
import { SkinDepth, SkinProfile, SkinUndertone } from '../../types';
import { ProductPackaging } from '../packaging/ProductPackaging';

interface IdealMakeupSectionProps {
  profile: SkinProfile;
  onChangeProfile?: (nextProfile: SkinProfile) => void;
  title?: string;
  compact?: boolean;
}

const DEPTH_KEYS: SkinDepth[] = [
  'muito-claro',
  'claro',
  'claro-medio',
  'medio',
  'medio-escuro',
  'escuro',
  'muito-escuro',
];

const UNDERTONE_KEYS: SkinUndertone[] = ['frio', 'neutro', 'quente', 'oliva'];

export const IdealMakeupSection: React.FC<IdealMakeupSectionProps> = ({
  profile,
  onChangeProfile,
  title = 'Sua maquiagem ideal',
  compact = false,
}) => {
  const { saveSkinProfile } = useProfile();
  const { addItem } = useCart();

  const recommendations = getPersonalizedRecommendations(profile);
  const visibleRecs = compact ? recommendations.slice(0, 4) : recommendations;

  const handleManualAdjust = (depth: SkinDepth, undertone: SkinUndertone) => {
    const matchedModel =
      SKIN_TONE_MODELS.find((m) => m.depth === depth && m.defaultUndertone === undertone) ||
      SKIN_TONE_MODELS.find((m) => m.depth === depth) ||
      SKIN_TONE_MODELS[0];

    const updated: SkinProfile = {
      ...profile,
      depth,
      undertone,
      estimatedHex: matchedModel.hex,
      source: 'manual',
      updatedAt: new Date().toISOString(),
    };
    saveSkinProfile(updated);
    onChangeProfile?.(updated);
  };

  return (
    <section className="rounded-[32px] border border-[#D4AF6A]/40 bg-gradient-to-br from-[#FFFCFF] via-[#FDF8F4] to-[#DCCBFF]/30 p-6 sm:p-8 shadow-enchanted">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-[#DCCBFF]/70 pb-6">
        <div className="space-y-2">
          <span className="fadi-badge">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
            {title}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
            Encontramos maquiagens que combinam com você!
          </h2>
          <p className="max-w-2xl text-sm text-[#342344]/80">
            Curadoria priorizada por compatibilidade real de profundidade e subtom — do muito
            claro ao muito escuro, sem depender de popularidade.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF6A]/45 bg-[#FFFCFF] p-4 shadow-sm">
          <div
            className="h-14 w-14 shrink-0 rounded-2xl border-2 border-[#D4AF6A]"
            style={{ backgroundColor: profile.estimatedHex }}
            aria-label={`Cor de referência ${profile.estimatedHex}`}
          />
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6A4D86] font-semibold">
              Perfil Ativo
            </p>
            <p className="font-display text-xl font-bold text-[#342344]">
              {DEPTH_LABELS[profile.depth].label} • {UNDERTONE_LABELS[profile.undertone].label}
            </p>
            <p className="text-xs text-[#342344]/65">
              {UNDERTONE_LABELS[profile.undertone].badge}
            </p>
          </div>
        </div>
      </div>

      {/* Ajuste manual rápido caso a estimativa não reflita 100% a percepção da usuária */}
      <div className="mt-5 rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF]/80 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#342344]/75 mb-3">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#B69AE8]" />
          Ajuste manual de profundidade e subtom (caso deseje refinar)
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#342344]/70 mb-1.5">
              Profundidade da pele
            </label>
            <div className="flex flex-wrap gap-1.5">
              {DEPTH_KEYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleManualAdjust(d, profile.undertone)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    profile.depth === d
                      ? 'bg-[#342344] text-[#FFFCFF]'
                      : 'bg-[#F7DDEB]/50 text-[#342344] hover:bg-[#DCCBFF]/60'
                  }`}
                >
                  {DEPTH_LABELS[d].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#342344]/70 mb-1.5">
              Subtom
            </label>
            <div className="flex flex-wrap gap-1.5">
              {UNDERTONE_KEYS.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleManualAdjust(profile.depth, u)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    profile.undertone === u
                      ? 'bg-[#342344] text-[#FFFCFF]'
                      : 'bg-[#DCCBFF]/45 text-[#342344] hover:bg-[#F7DDEB]/70'
                  }`}
                >
                  {UNDERTONE_LABELS[u].label} ({UNDERTONE_LABELS[u].badge})
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cards de recomendações */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleRecs.map(({ product, recommendedShade, reason, matchScore }) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-3xl border border-[#D4AF6A]/35 bg-[#FFFCFF] p-4 shadow-sm transition hover:shadow-enchanted"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="rounded-full bg-[#DCCBFF]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#342344]">
                  {CATEGORY_LABELS[product.category]}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6A4D86]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  {matchScore}% afinidade
                </span>
              </div>

              <div className="flex justify-center rounded-2xl bg-[#FDF8F4] py-3">
                <ProductPackaging
                  category={product.category}
                  collection={product.collection}
                  shade={recommendedShade}
                  allShades={product.shades}
                  size="sm"
                />
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[#342344]">
                {product.name}
              </h3>

              <div className="mt-1.5 flex items-center gap-2">
                <span
                  className="h-4 w-4 shrink-0 rounded-full border border-[#342344]/30"
                  style={{ backgroundColor: recommendedShade.hex }}
                />
                <span className="text-xs font-semibold text-[#342344]">
                  {recommendedShade.code} — {recommendedShade.name}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#342344]/75">{reason}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#DCCBFF]/50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#342344]">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </span>
                {product.tryOnZone && (
                  <Link
                    to={`/teste-virtual?product=${product.id}&shade=${recommendedShade.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#6A4D86] hover:underline"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    Provar tom
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => addItem(product.id, recommendedShade.id, 1)}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#342344] px-3 py-2 text-xs font-semibold text-[#FFFCFF] transition hover:bg-[#4A3260]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#D4AF6A]" />
                Adicionar tom ideal
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
