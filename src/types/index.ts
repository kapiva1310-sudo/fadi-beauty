export type SkinDepth =
  | 'muito-claro'
  | 'claro'
  | 'claro-medio'
  | 'medio'
  | 'medio-escuro'
  | 'escuro'
  | 'muito-escuro';

export type SkinUndertone = 'frio' | 'neutro' | 'quente' | 'oliva';

export type CollectionSlug = 'jardim-lunar' | 'jardim-das-rosas' | 'jardim-secreto';

export type ProductCategory =
  | 'bases'
  | 'corretivos'
  | 'pos'
  | 'blushes'
  | 'contornos'
  | 'iluminadores'
  | 'batons'
  | 'sombras'
  | 'mascaras'
  | 'sobrancelhas'
  | 'kits'
  | 'caixas-presente';

export type ProductFinish =
  | 'Matte Aveludado'
  | 'Luminoso Cetim'
  | 'Segunda Pele Natural'
  | 'Brilho Celestial'
  | 'Soft Focus Floral'
  | 'Acetinado Hidratante';

export type TryOnZone =
  | 'base'
  | 'corretivo'
  | 'po'
  | 'blush'
  | 'contorno'
  | 'iluminador'
  | 'batom'
  | 'sombra';

export interface ProductShade {
  id: string;
  code: string;
  name: string;
  hex: string;
  secondaryHex?: string;
  depth?: SkinDepth;
  undertone?: SkinUndertone;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  collection: CollectionSlug;
  price: number;
  finish: ProductFinish;
  shortDescription: string;
  description: string;
  packagingNote: string;
  volume: string;
  tryOnZone?: TryOnZone;
  isVegan?: boolean;
  isCrueltyFree?: boolean;
  isDermatologicallyTested?: boolean;
  shades: ProductShade[];
  highlights: string[];
  /**
   * Foto real opcional do produto (ex.: '/produtos/base-veu-lunar.jpg', dentro da pasta public).
   * Quando informada, substitui a ilustração da embalagem na loja e na página do produto.
   */
  image?: string;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  inspiration: string;
  palette: {
    name: string;
    hex: string;
  }[];
  botanicalElements: string[];
  packagingTheme: string;
  accentGradient: string;
  badgeColor: string;
  textColor: string;
}

export interface SkinToneModel {
  id: string;
  code: string;
  name: string;
  depth: SkinDepth;
  defaultUndertone: SkinUndertone;
  hex: string;
  highlightHex: string;
  shadowHex: string;
  lipHex: string;
  hairHex: string;
  hairStyle: 'waves' | 'afro' | 'bob' | 'braids' | 'curls' | 'sleek';
  description: string;
}

export interface SkinProfile {
  depth: SkinDepth;
  undertone: SkinUndertone;
  estimatedHex: string;
  source: 'photo' | 'manual';
  confidenceNote?: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  shadeId: string;
  quantity: number;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  items: {
    productName: string;
    shadeName: string;
    shadeHex: string;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
  giftWrap: boolean;
  status: 'Pedido Demonstrativo Confirmado';
}
