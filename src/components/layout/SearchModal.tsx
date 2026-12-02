import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORY_LABELS } from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import { ProductPackaging } from '../packaging/ProductPackaging';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        CATEGORY_LABELS[p.category].toLowerCase().includes(q) ||
        p.shades.some((s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q))
    );
  }, [query]);

  const collectionMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COLLECTIONS;
    return COLLECTIONS.filter(
      (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#342344]/55 p-4 pt-16 sm:pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar no catálogo FADI"
    >
      <div className="w-full max-w-2xl rounded-3xl border border-[#D4AF6A]/45 bg-[#FFFCFF] p-5 sm:p-7 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#DCCBFF] pb-4">
          <Search className="h-5 w-5 text-[#B69AE8]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque por base, batom, tom alabastro, ébano, Jardim Lunar..."
            className="w-full bg-transparent text-base text-[#342344] placeholder-[#342344]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pesquisa"
            className="rounded-full p-2 text-[#342344]/70 hover:bg-[#F7DDEB]/50 hover:text-[#342344]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 max-h-[60vh] overflow-y-auto space-y-5 pr-1">
          {collectionMatches.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#342344]/60 mb-2.5">
                Coleções Encantadas
              </p>
              <div className="flex flex-wrap gap-2">
                {collectionMatches.map((col) => (
                  <Link
                    key={col.slug}
                    to={`/colecoes/${col.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#FDF8F4] px-3.5 py-1.5 text-xs font-medium text-[#342344] hover:bg-[#DCCBFF]/40"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#342344]/60 mb-3">
              {query.trim() ? `Resultados (${results.length})` : 'Sugestões em destaque'}
            </p>
            {results.length === 0 ? (
              <p className="rounded-2xl bg-[#F7DDEB]/35 p-4 text-sm text-[#342344]/80">
                Nenhum item encontrado para “{query}”. Experimente buscar por “base”, “blush”,
                “paleta” ou “ébano”.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {results.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    to={`/produto/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-2xl border border-[#DCCBFF]/60 bg-[#FFFCFF] p-3 transition hover:border-[#D4AF6A] hover:bg-[#FDF8F4]"
                  >
                    <ProductPackaging
                      category={product.category}
                      collection={product.collection}
                      shade={product.shades[0]}
                      allShades={product.shades}
                      size="sm"
                      className="h-16 w-16 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#6A4D86]">
                        {CATEGORY_LABELS[product.category]}
                      </p>
                      <p className="truncate font-display text-base font-bold text-[#342344]">
                        {product.name}
                      </p>
                      <p className="text-xs font-semibold text-[#342344]/80">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#B69AE8]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
