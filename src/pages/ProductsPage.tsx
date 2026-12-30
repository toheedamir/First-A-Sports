import {
  BRAND,
  CATEGORIES,
  COLLECTIONS,
  CategoryId,
  CollectionId,
  ProductItem,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildCatalogPath, isPlainLeftClick } from '../lib/seo';
import shirtsBanner from '../assets/images/shirts_banner_firsta_1798644587084.jpg';

interface ProductsPageProps {
  products: ProductItem[];
  selectedCollection: CollectionId | 'all';
  selectedCategory: CategoryId | 'all';
  onFilterChange: (opts: {
    collection: CollectionId | 'all';
    category: CategoryId | 'all';
  }) => void;
  onRemoveCustom: (id: string) => void;
}

const CATEGORY_BANNERS: Partial<
  Record<CategoryId, { image: string; positionClass: string; opacityClass: string }>
> = {
  jerseys: {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.11_PM_dd40a4eb.jpeg',
    positionClass: 'object-[center_28%]',
    opacityClass: 'opacity-75',
  },
  hoodies: {
    image: '/assets/aistudio/809944314279713313_fbb23da1.jpg',
    positionClass: 'object-center',
    opacityClass: 'opacity-85',
  },
  shirts: {
    image: shirtsBanner,
    positionClass: 'object-[center_35%]',
    opacityClass: 'opacity-80',
  },
};

const COLLECTION_BANNERS: Partial<
  Record<CollectionId, { image: string; positionClass: string; opacityClass: string }>
> = {
  gymwear: {
    image: '/assets/aistudio/Gymshark_Brand_Positioning__Fearlessly_Forward_-____9ea18f41.jpg',
    positionClass: 'object-[center_22%]',
    opacityClass: 'opacity-80',
  },
};

export function ProductsPage({
  products,
  selectedCollection,
  selectedCategory,
  onFilterChange,
  onRemoveCustom,
}: ProductsPageProps) {
  const filteredProducts = products.filter((item) => {
    const matchCollection =
      selectedCollection === 'all' || item.collection === selectedCollection;
    const matchCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    return matchCollection && matchCategory;
  });

  const activeHeading =
    selectedCategory !== 'all'
      ? CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Products'
      : selectedCollection !== 'all'
        ? COLLECTIONS.find((c) => c.id === selectedCollection)?.title || 'Products'
        : 'All Products';

  const activeBanner =
    (selectedCategory !== 'all' ? CATEGORY_BANNERS[selectedCategory] : undefined) ??
    (selectedCollection !== 'all' ? COLLECTION_BANNERS[selectedCollection] : undefined);
  const hasBanner = Boolean(activeBanner);
  const customCount = products.filter((p) => p.isCustom).length;

  return (
    <div className="bg-white min-h-[70vh]">
      <section
        className={`relative overflow-hidden border-b ${
          hasBanner
            ? 'bg-[#070B14] border-[#1F2937] text-white'
            : 'bg-[#F8F8F8] border-[#EAEAEA]'
        }`}
      >
        {activeBanner && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          >
            <img
              key={activeBanner.image}
              src={activeBanner.image}
              alt={`${activeHeading} showcase banner at ${BRAND.name}`}
              decoding="async"
              className={`animate-image-settle w-full h-full object-cover ${activeBanner.positionClass} ${activeBanner.opacityClass}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/88 via-[#070B14]/65 to-[#070B14]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/75 via-transparent to-[#070B14]/45" />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div key={activeHeading} className="animate-hero-rise space-y-2.5 max-w-2xl">
              <p
                className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                  hasBanner ? 'text-white/80' : 'text-[#525252]'
                }`}
              >
                Product Catalog
              </p>
              <h1
                className={`font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none ${
                  hasBanner
                    ? 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]'
                    : 'text-[#0B0B0B]'
                }`}
              >
                {activeHeading}
              </h1>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  hasBanner ? 'text-white/85' : 'text-[#525252]'
                }`}
              >
                Explore our collection of sportswear, gymwear, and casual fashion garments. Order directly on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.08em] tabular-nums ${
                  hasBanner ? 'text-white/85' : 'text-[#525252]'
                }`}
              >
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
                {customCount > 0 ? ` · ${customCount} added` : ''}
              </p>
            </div>
          </div>

          <nav aria-label="Filter by collection" className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <a
              href="/products"
              aria-current={selectedCollection === 'all' && selectedCategory === 'all' ? 'page' : undefined}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onFilterChange({ collection: 'all', category: 'all' });
                }
              }}
              className={`min-h-[40px] inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] border transition-colors whitespace-nowrap shrink-0 ${
                selectedCollection === 'all' && selectedCategory === 'all'
                  ? hasBanner
                    ? 'bg-white text-[#0B0B0B] border-white'
                    : 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                  : hasBanner
                    ? 'bg-black/45 text-white border-white/40 hover:border-white hover:bg-black/65'
                    : 'bg-white text-[#0B0B0B] border-[#D4D4D4] hover:border-[#0B0B0B]'
              }`}
            >
              All Collections
            </a>
            {COLLECTIONS.map((col) => {
              const active = selectedCollection === col.id;
              return (
                <a
                  key={col.id}
                  href={buildCatalogPath({ collection: col.id })}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onFilterChange({ collection: col.id, category: 'all' });
                    }
                  }}
                  className={`min-h-[40px] inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? hasBanner
                        ? 'bg-white text-[#0B0B0B] border-white'
                        : 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                      : hasBanner
                        ? 'bg-black/45 text-white border-white/40 hover:border-white hover:bg-black/65'
                        : 'bg-white text-[#0B0B0B] border-[#D4D4D4] hover:border-[#0B0B0B]'
                  }`}
                >
                  {col.title}
                </a>
              );
            })}
          </nav>

          <nav aria-label="Filter by category" className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <a
              href={buildCatalogPath({ collection: selectedCollection })}
              aria-current={selectedCategory === 'all' ? 'true' : undefined}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onFilterChange({
                    collection: selectedCollection,
                    category: 'all',
                  });
                }
              }}
              className={`min-h-[34px] inline-flex items-center px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? hasBanner
                    ? 'bg-white text-[#0B0B0B]'
                    : 'bg-[#0B0B0B] text-white'
                  : hasBanner
                    ? 'text-white/85 hover:text-white hover:bg-white/15'
                    : 'text-[#525252] hover:text-[#0B0B0B] hover:bg-white'
              }`}
            >
              All Categories
            </a>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <a
                  key={cat.id}
                  href={buildCatalogPath({ category: cat.id })}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onFilterChange({ collection: 'all', category: cat.id });
                    }
                  }}
                  className={`min-h-[34px] inline-flex items-center px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? hasBanner
                        ? 'bg-white text-[#0B0B0B]'
                        : 'bg-[#0B0B0B] text-white'
                      : hasBanner
                        ? 'text-white/85 hover:text-white hover:bg-white/15'
                        : 'text-[#525252] hover:text-[#0B0B0B] hover:bg-white'
                  }`}
                >
                  {cat.label}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <div
              key={`${selectedCollection}-${selectedCategory}`}
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4}
                  animDelayMs={Math.min((index % 12) * 35, 385)}
                  onRemoveCustom={onRemoveCustom}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#F8F8F8] border border-[#EAEAEA] px-6 py-16 text-center max-w-lg mx-auto space-y-4">
              <h2 className="text-xl font-bold uppercase tracking-wide text-[#0B0B0B]">
                No matching items
              </h2>
              <p className="text-sm text-[#525252]">
                Reset the filter to view the full catalog.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="/products"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onFilterChange({ collection: 'all', category: 'all' });
                    }
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white bg-[#0B0B0B] hover:bg-[#262626] transition-colors"
                >
                  Show All
                </a>
              </div>
            </div>
          )}

          <div className="mt-14 bg-[#0B0B0B] text-white p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight leading-tight">
                Custom Team Kits &amp; Bulk Orders
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Send us your required items, quantities, or custom designs directly on WhatsApp and we will respond promptly.
              </p>
            </div>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
