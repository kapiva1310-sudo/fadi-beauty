import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Flower2, Sparkles } from 'lucide-react';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductPackaging } from '../components/packaging/ProductPackaging';
import { ProductCard } from '../components/features/ProductCard';
import { OrnamentalDivider } from '../components/brand/OrnamentalDivider';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeCollection = slug ? getCollectionBySlug(slug) : undefined;

  // Página individual de uma coleção específica
  if (slug && activeCollection) {
    const colProducts = PRODUCTS.filter((p) => p.collection === activeCollection.slug);

    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <div
          className={`rounded-[34px] border border-[#D4AF6A]/45 bg-gradient-to-br ${activeCollection.accentGradient} p-7 sm:p-12 shadow-enchanted`}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <Link
                to="/colecoes"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6A4D86] hover:underline"
              >
                ← Todos os jardins encantados
              </Link>
              <span className={`block w-fit rounded-full border px-3 py-1 text-xs font-semibold ${activeCollection.badgeColor}`}>
                {activeCollection.subtitle}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#342344]">
                {activeCollection.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#342344]/90">
                {activeCollection.tagline}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#342344]/80">
                {activeCollection.description}
              </p>
              <p className="text-sm leading-relaxed text-[#342344]/80">
                <strong>Embalagens & atmosfera:</strong> {activeCollection.inspiration}
              </p>

              {/* Paleta da coleção */}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86] mb-2">
                  Paleta Cromática da Coleção
                </p>
                <div className="flex flex-wrap gap-3">
                  {activeCollection.palette.map((sw) => (
                    <div
                      key={sw.name}
                      className="flex items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#FFFCFF]/85 px-3 py-1 text-xs font-medium text-[#342344]"
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-[#342344]/20"
                        style={{ backgroundColor: sw.hex }}
                      />
                      {sw.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {colProducts.slice(0, 4).map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col items-center rounded-2xl border border-[#D4AF6A]/40 bg-[#FFFCFF]/80 p-3 text-center"
                >
                  <ProductPackaging
                    category={prod.category}
                    collection={prod.collection}
                    shade={prod.shades[0]}
                    allShades={prod.shades}
                    size="sm"
                    openView={prod.category === 'sombras' || prod.category === 'blushes'}
                  />
                  <span className="mt-1 text-xs font-bold text-[#342344]">{prod.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#342344]/10 pt-6">
            {activeCollection.botanicalElements.map((el) => (
              <div
                key={el}
                className="flex items-start gap-2 rounded-2xl bg-[#FFFCFF]/70 p-3.5 text-xs text-[#342344]"
              >
                <Flower2 className="h-4 w-4 shrink-0 text-[#D4AF6A] mt-0.5" />
                <span>{el}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#342344]">
            Produtos da coleção {activeCollection.name}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {colProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Visão geral das 3 coleções
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="fadi-badge">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Três Universos Botânicos
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#342344]">
          Conheça nossos jardins encantados
        </h1>
        <p className="text-sm sm:text-base text-[#342344]/80">
          Cada coleção FADI traz embalagens autorais colecionáveis com relevo floral, flores
          temáticas, fadas e paletas próprias — mantendo nossa escala inclusiva de tons.
        </p>
        <OrnamentalDivider />
      </div>

      <div className="space-y-10">
        {COLLECTIONS.map((col) => {
          const items = PRODUCTS.filter((p) => p.collection === col.slug);
          return (
            <section
              key={col.slug}
              className={`rounded-[32px] border border-[#D4AF6A]/45 bg-gradient-to-br ${col.accentGradient} p-6 sm:p-9 shadow-enchanted`}
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-4">
                  <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${col.badgeColor}`}>
                    {col.subtitle}
                  </span>
                  <h2 className="font-display text-4xl font-bold text-[#342344]">{col.name}</h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#342344]/85">
                    {col.description}
                  </p>
                  <p className="text-xs leading-relaxed text-[#342344]/75">
                    <strong>Tema de embalagens:</strong> {col.packagingTheme}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {col.palette.map((sw) => (
                      <span
                        key={sw.name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFCFF]/85 px-3 py-1 text-xs font-medium text-[#342344]"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#342344]/20"
                          style={{ backgroundColor: sw.hex }}
                        />
                        {sw.name}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link to={`/colecoes/${col.slug}`} className="fadi-btn-primary">
                      Ver coleção {col.name} ({items.length} produtos)
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {items.slice(0, 3).map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/produto/${prod.id}`}
                      className="flex flex-col items-center rounded-2xl border border-[#D4AF6A]/35 bg-[#FFFCFF]/85 p-3 text-center transition hover:-translate-y-1"
                    >
                      <ProductPackaging
                        category={prod.category}
                        collection={col.slug}
                        shade={prod.shades[0]}
                        allShades={prod.shades}
                        size="sm"
                      />
                      <span className="mt-1 text-xs font-bold text-[#342344] line-clamp-2">
                        {prod.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
