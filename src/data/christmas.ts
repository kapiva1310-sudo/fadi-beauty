import { Product, ProductCategory } from '../types';

/**
 * Campanha de Natal FADI.
 * Fica ativa automaticamente até o fim de 25/12 e some sozinha depois disso
 * (preços, faixa da página inicial, neve e brinde voltam ao normal).
 */
export const CHRISTMAS = {
  /** Último momento da campanha (horário de Brasília) */
  endsAt: new Date('2026-12-25T23:59:59-03:00'),
  /** 20% OFF em kits e caixas de presente */
  discount: 0.2,
  discountCategories: ['kits', 'caixas-presente'] as ProductCategory[],
  /** Brinde: mini Batom Elixir das Pétalas em compras a partir deste valor */
  giftThreshold: 349,
  giftName: 'mini Batom Elixir das Pétalas',
  /** Embrulho de presente cortesia durante a campanha */
  freeGiftWrap: true,
};

export const isChristmasActive = (now: Date = new Date()) => now <= CHRISTMAS.endsAt;

export const isOnChristmasSale = (product: Product) =>
  isChristmasActive() && CHRISTMAS.discountCategories.includes(product.category);

/** Preço que o cliente paga (já com o desconto de Natal, quando houver) */
export const getEffectivePrice = (product: Product) =>
  isOnChristmasSale(product)
    ? Math.round(product.price * (1 - CHRISTMAS.discount) * 100) / 100
    : product.price;

export const CHRISTMAS_PROMOS = [
  {
    id: 'presentes',
    tag: '20% OFF',
    title: 'Kits e caixas de presente',
    text: 'Desconto automático em todos os kits e caixas da coleção.',
    cta: 'Ver presentes',
    to: '/loja?categoria=kits',
  },
  {
    id: 'brinde',
    tag: 'Brinde',
    title: `Mini batom acima de R$ ${CHRISTMAS.giftThreshold}`,
    text: 'Ganhe um mini Batom Elixir das Pétalas para presentear — ou se presentear.',
    cta: 'Comprar agora',
    to: '/loja',
  },
  {
    id: 'embrulho',
    tag: 'Cortesia',
    title: 'Embrulho de presente grátis',
    text: 'Caixa colecionável com fita de cetim e cartão escrito à mão.',
    cta: 'Descobrir meu tom',
    to: '/descubra-seu-tom',
  },
];
