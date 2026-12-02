import { DEPTH_LABELS, UNDERTONE_LABELS } from '../data/skinTones';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory, ProductShade, SkinDepth, SkinProfile, SkinUndertone } from '../types';
import { deltaE76, hexToRgb, rgbToLab } from './skinAnalysisService';

export interface ProductRecommendation {
  product: Product;
  recommendedShade: ProductShade;
  reason: string;
  matchScore: number; // 0..100
}

const DEPTH_ORDER: SkinDepth[] = [
  'muito-claro',
  'claro',
  'claro-medio',
  'medio',
  'medio-escuro',
  'escuro',
  'muito-escuro',
];

function scoreShadeForProfile(
  shade: ProductShade,
  profile: SkinProfile,
  category: ProductCategory
): number {
  let score = 60;

  // 1. Compatibilidade explícita de profundidade (peso principal para produtos de pele)
  if (shade.depth) {
    const idxShade = DEPTH_ORDER.indexOf(shade.depth);
    const idxUser = DEPTH_ORDER.indexOf(profile.depth);
    const dist = Math.abs(idxShade - idxUser);
    if (dist === 0) score += 28;
    else if (dist === 1) score += 14;
    else score -= dist * 12;
  }

  // 2. Compatibilidade explícita de subtom
  if (shade.undertone) {
    if (shade.undertone === profile.undertone) {
      score += 14;
    } else if (shade.undertone === 'neutro' || profile.undertone === 'neutro') {
      score += 6;
    } else {
      score -= 6;
    }
  }

  // 3. Distância colorimétrica perceptual (para base, corretivo, pó e contorno)
  if (
    category === 'bases' ||
    category === 'corretivos' ||
    category === 'pos'
  ) {
    const userRgb = hexToRgb(profile.estimatedHex);
    const shadeRgb = hexToRgb(shade.hex);
    const dE = deltaE76(
      rgbToLab(userRgb.r, userRgb.g, userRgb.b),
      rgbToLab(shadeRgb.r, shadeRgb.g, shadeRgb.b)
    );
    const colorBonus = Math.max(-18, Math.round(16 - dE * 0.45));
    score += colorBonus;
  }

  return Math.max(45, Math.min(99, score));
}

function buildReason(
  product: Product,
  shade: ProductShade,
  profile: SkinProfile
): string {
  const depthText = DEPTH_LABELS[profile.depth].label.toLowerCase();
  const undertoneText = UNDERTONE_LABELS[profile.undertone].label.toLowerCase();

  switch (product.category) {
    case 'bases':
      return `O tom ${shade.code} (${shade.name}) foi calibrado para profundidade ${depthText} e subtom ${undertoneText}, evitando que a base oxide para o laranja ou deixe véu acinzentado.`;
    case 'corretivos':
      return `Selecionado meio tom harmonizado com sua pele ${depthText} de fundo ${undertoneText}, garantindo camuflagem natural sem acinzentar a região dos olhos.`;
    case 'pos':
      return `Ao contrário de pós ditos “universais”, o tom ${shade.code} sela a pele ${depthText} mantendo a transparência natural sem esbranquiçar em fotos.`;
    case 'blushes':
      return `Pigmentação na medida para peles ${depthText}: entrega rubor saudável sem manchar peles muito claras nem desaparecer em peles escuras.`;
    case 'contornos':
      return `Subtom equilibrado para criar sombra facial realista na profundidade ${depthText} sem aspecto alaranjado.`;
    case 'iluminadores':
      return `Base cromática desenhada para refletir luz na pele ${depthText} sem deixar faixa cinzenta.`;
    case 'batons':
      return `Harmoniza com o subtom ${undertoneText} da sua pele, valorizando o contraste natural dos lábios.`;
    case 'sobrancelhas':
      return `Tonalidade natural compatível com a profundidade ${depthText} sem fundo avermelhado artificial.`;
    default:
      return `Curadoria compatível com seu perfil ${depthText} (${undertoneText}).`;
  }
}

export function getPersonalizedRecommendations(
  profile: SkinProfile
): ProductRecommendation[] {
  const targetCategories: ProductCategory[] = [
    'bases',
    'corretivos',
    'pos',
    'blushes',
    'contornos',
    'iluminadores',
    'batons',
    'sobrancelhas',
  ];

  const recommendations: ProductRecommendation[] = [];

  for (const cat of targetCategories) {
    const candidates = PRODUCTS.filter((p) => p.category === cat);
    if (candidates.length === 0) continue;

    let bestProduct = candidates[0];
    let bestShade = candidates[0].shades[0];
    let bestScore = -999;

    for (const product of candidates) {
      for (const shade of product.shades) {
        const s = scoreShadeForProfile(shade, profile, cat);
        if (s > bestScore) {
          bestScore = s;
          bestProduct = product;
          bestShade = shade;
        }
      }
    }

    recommendations.push({
      product: bestProduct,
      recommendedShade: bestShade,
      reason: buildReason(bestProduct, bestShade, profile),
      matchScore: bestScore,
    });
  }

  return recommendations;
}

export function findBestShadeForProduct(
  product: Product,
  depth: SkinDepth,
  undertone: SkinUndertone,
  estimatedHex: string
): { shade: ProductShade; score: number } {
  const profile: SkinProfile = {
    depth,
    undertone,
    estimatedHex,
    source: 'manual',
    updatedAt: new Date().toISOString(),
  };

  let bestShade = product.shades[0];
  let bestScore = -999;

  for (const shade of product.shades) {
    const s = scoreShadeForProfile(shade, profile, product.category);
    if (s > bestScore) {
      bestScore = s;
      bestShade = shade;
    }
  }

  return { shade: bestShade, score: bestScore };
}
