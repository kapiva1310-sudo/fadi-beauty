import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getProductById } from '../../data/products';
import { getCollectionBySlug } from '../../data/collections';

export const SITE_URL = 'https://fadi-beauty.vercel.app';
const SITE_NAME = 'FADI';
const DEFAULT_IMAGE = `${SITE_URL}/produtos/base-veu-lunar.jpg`;

interface PageMeta {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
}

const STATIC_META: Record<string, PageMeta> = {
  '/': {
    title: 'FADI — Maquiagem de luxo para todos os tons de pele',
    description:
      'Maquiagem de luxo do alabastro ao ébano profundo: 16 tons de base com 4 subtons reais, descoberta de tom pelo navegador e teste virtual antes de comprar.',
  },
  '/loja': {
    title: 'Loja — Bases, batons, paletas e kits | FADI',
    description:
      'Compre bases, corretivos, blushes, iluminadores, batons, paletas e kits FADI. Filtre por tom de pele, subtom, coleção e acabamento.',
  },
  '/descubra-seu-tom': {
    title: 'Descubra seu tom de pele em 2 minutos | FADI',
    description:
      'Descubra sua profundidade e subtom de pele (frio, neutro, quente ou oliva) por foto analisada no seu navegador ou escolhendo entre 14 modelos.',
  },
  '/teste-virtual': {
    title: 'Teste virtual de maquiagem | FADI',
    description:
      'Experimente base, corretivo, blush, contorno, iluminador, sombra e batom em modelos realistas ou na sua própria foto antes de comprar.',
  },
  '/colecoes': {
    title: 'Coleções Jardim Lunar, Jardim das Rosas e Jardim Secreto | FADI',
    description:
      'Conheça as três coleções FADI, com embalagens colecionáveis inspiradas em jardins encantados.',
  },
  '/sobre': {
    title: 'Nossa história — Beleza sem limites de tonalidade | FADI',
    description:
      'A FADI nasceu para peles muito claras e muito escuras: maquiagem vegana, cruelty-free e desenvolvida a partir dos extremos da escala de tons.',
  },
  '/ajuda': {
    title: 'Central de ajuda — Tons, entregas e trocas | FADI',
    description:
      'Tire dúvidas sobre tons, prazos de entrega, frete grátis, troca de tonalidade em 30 dias e formas de pagamento.',
  },
  '/privacidade': {
    title: 'Política de privacidade | FADI',
    description: 'Como a FADI trata seus dados: a análise de tom acontece no navegador e sua foto não é enviada.',
  },
  '/carrinho': { title: 'Sacola | FADI', description: 'Sua sacola de compras FADI.', noindex: true },
  '/checkout': { title: 'Finalizar compra | FADI', description: 'Checkout FADI.', noindex: true },
  '/conta': { title: 'Minha conta | FADI', description: 'Sua conta FADI.', noindex: true },
};

const getMeta = (pathname: string): PageMeta => {
  const path = pathname.replace(/\/+$/, '') || '/';

  const product = path.match(/^\/produto\/([^/]+)$/);
  if (product) {
    const p = getProductById(product[1]);
    if (p) {
      return {
        title: `${p.name} — ${p.shades.length > 1 ? `${p.shades.length} tons` : p.volume} | FADI`,
        description: `${p.shortDescription} ${p.finish}, ${p.volume}. Vegano e cruelty-free.`,
        image: p.image ? `${SITE_URL}${p.image}` : undefined,
      };
    }
  }

  const collection = path.match(/^\/colecoes\/([^/]+)$/);
  if (collection) {
    const c = getCollectionBySlug(collection[1]);
    if (c) {
      return { title: `Coleção ${c.name} | FADI`, description: `${c.tagline} ${c.description}` };
    }
  }

  return STATIC_META[path] ?? STATIC_META['/'];
};

/** Cria ou atualiza uma tag <meta>/<link> no <head> */
const setTag = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const meta = (key: 'name' | 'property', id: string, content: string) =>
  setTag(
    `meta[${key}="${id}"]`,
    () => {
      const m = document.createElement('meta');
      m.setAttribute(key, id);
      return m;
    },
    'content',
    content
  );

/** Atualiza título, descrição, link canônico e tags de compartilhamento a cada página. */
export const SeoManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const m = getMeta(pathname);
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;
    const image = m.image ?? DEFAULT_IMAGE;

    document.title = m.title;
    meta('name', 'description', m.description);
    meta('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow');
    setTag(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      },
      'href',
      url
    );
    meta('property', 'og:title', m.title);
    meta('property', 'og:description', m.description);
    meta('property', 'og:url', url);
    meta('property', 'og:image', image);
    meta('property', 'og:type', pathname.startsWith('/produto/') ? 'product' : 'website');
    meta('property', 'og:site_name', SITE_NAME);
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', m.title);
    meta('name', 'twitter:description', m.description);
    meta('name', 'twitter:image', image);
  }, [pathname]);

  return null;
};
