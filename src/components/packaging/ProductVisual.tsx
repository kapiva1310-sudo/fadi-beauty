import React from 'react';
import { Product, ProductShade } from '../../types';
import { ProductPackaging } from './ProductPackaging';

interface ProductVisualProps {
  product: Product;
  shade?: ProductShade;
  allShades?: ProductShade[];
  size?: 'sm' | 'md' | 'lg';
  openView?: boolean;
  /** Para a foto: 'contain' mostra o produto inteiro; 'cover' preenche a área */
  fit?: 'contain' | 'cover';
  className?: string;
}

const SIZE_CLASS = {
  sm: 'w-28 h-28',
  md: 'w-44 h-44',
  lg: 'w-64 h-64 sm:w-72 sm:h-72',
};

/**
 * Mostra a foto real do produto quando existir (campo `image`);
 * caso contrário, usa a ilustração da embalagem.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  shade,
  allShades,
  size = 'md',
  openView,
  fit = 'cover',
  className = '',
}) => {
  if (product.image) {
    // Se o tamanho já veio no className, não aplica o tamanho padrão
    const hasSize = /(^|\s)!?(h|w)-/.test(className);
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        decoding="async"
        className={`${hasSize ? '' : SIZE_CLASS[size]} select-none rounded-2xl ${
          fit === 'cover' ? 'object-cover' : 'object-contain'
        } ${className}`}
      />
    );
  }

  return (
    <ProductPackaging
      category={product.category}
      collection={product.collection}
      shade={shade}
      allShades={allShades ?? product.shades}
      size={size}
      openView={openView}
      className={className}
    />
  );
};
