import {
  ArrowRight,
  Award,
  Headphones,
  Layers,
  Truck,
} from 'lucide-react';
import {
  BRAND,
  COLLECTIONS,
  CategoryId,
  CollectionId,
  PageRoute,
  ProductItem,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { buildCatalogPath, isPlainLeftClick } from '../lib/seo';

interface HomePageProps {
  products: ProductItem[];
  onOpenProducts: (opts?: { collection?: CollectionId; category?: CategoryId }) => void;
  onNavigate: (page: PageRoute) => void;
  onRemoveCustom: (id: string) => void;
}

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'FAST DISPATCH',
    text: 'Direct ordering via WhatsApp',
  },
  {
    icon: Award,
    title: 'CHECKED QUALITY',
    text: 'Clean stitching & durable fabrics',
  },
  {
    icon: Layers,
    title: '3 COLLECTIONS',
    text: 'Sportswear, gymwear & casual wear',
  },
  {
    icon: Headphones,
    title: 'DIRECT SUPPORT',
    text: 'Speak directly with the owner',
  },
];

const SHOP_BY_CATEGORY_TILES: {
  label: string;
  image: string;
  category: CategoryId;
}[] = [
  {
    label: 'HOODIES',
    image: '/src/assets/images/products/hoodie_black.jpg',
    category: 'hoodies',
  },
  {
    label: 'SHIRTS',
    image: '/src/assets/images/products/tshirt_black.jpg',
    category: 'shirts',
  },
  {
    label: 'SHORTS',
    image: '/src/assets/images/products/shorts_slate.jpg',
    category: 'shorts',
  },
  {
    label: 'JERSEYS',
    image: '/src/assets/images/products/jersey.jpg',
    category: 'jerseys',
  },
];

const PROMO_STRIP: {
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  collection: CollectionId;
}[] = [
  {
    title: 'NEW DROPS',
    subtitle: 'Sportswear & Match Kits',
    cta: 'EXPLORE',
    image: '/src/assets/images/products/football_kit.jpg',
    collection: 'sportswear',
  },
  {
    title: 'GYM ESSENTIALS',
    subtitle: 'Gloves, Trousers & Shirts',
    cta: 'EXPLORE',
    image: '/src/assets/images/products/gym_gloves.jpg',
    collection: 'gymwear',
  },
  {
    title: 'FASHION WEAR',
    subtitle: 'Hoodies, Shirts & Shorts',
    cta: 'EXPLORE',
    image: '/src/assets/images/products/hoodie_grey.jpg',
    collection: 'casual',
  },
];

const INSTAGRAM_PREVIEW_IMAGES: { src: string; alt: string }[] = [
  { src: '/src/assets/images/products/hoodie_black.jpg', alt: 'Black pullover hoodie by First A Sports' },
  { src: '/src/assets/images/products/football_kit.jpg', alt: 'Custom football team kit by First A Sports' },
  { src: '/src/assets/images/products/gym_gloves.jpg', alt: 'Padded gym lifting gloves by First A Sports' },
  { src: '/src/assets/images/products/hoodie_grey.jpg', alt: 'Grey fleece hoodie by First A Sports' },
  { src: '/src/assets/images/products/tshirt_black.jpg', alt: 'Black athletic t-shirt by First A Sports' },
  { src: '/src/assets/images/products/jersey.jpg', alt: 'Sublimated sports jersey by First A Sports' },
  { src: '/src/assets/images/products/shirt_stone.jpg', alt: 'Stone casual shirt by First A Sports' },
  { src: '/src/assets/images/products/football.jpg', alt: 'Match football by First A Sports' },
];

export function HomePage({
  products,
  onOpenProducts,
  onRemoveCustom,
}: HomePageProps) {
  return (
    <div className="bg-white">
      {/* Band 1: Dramatic Pitch-Black Editorial Hero with user-provided background image */}
      <section className="relative overflow-hidden bg-[#0B0B0B] text-white">
        {/* Background artwork placed behind "SPORTSWEAR. CURATED." */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none"
        >
          <img
            src="/assets/aistudio/gg_b9bb3336.jpg"
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="animate-image-settle w-full h-full object-cover object-[center_26%] opacity-85"
          />
          {/* Readability scrim keeping headline and buttons crisp while letting the image shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/52 to-black/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-center py-16 md:py-24">
          <div className="max-w-xl space-y-5">
            <p
              style={{ animationDelay: '60ms' }}
              className="animate-hero-rise text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
            >
              New Arrivals · {BRAND.name}
            </p>

            <h1
              style={{ animationDelay: '140ms' }}
              className="animate-hero-rise font-display text-5xl sm:text-6xl lg:text-[72px] font-extrabold uppercase leading-[0.95] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]"
            >
              Sportswear.
              <br />
              Curated.
            </h1>

            <p
              style={{ animationDelay: '230ms' }}
              className="animate-hero-rise text-sm sm:text-base text-white/85 leading-relaxed max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
            >
              Clean athletic kits, gymwear, and everyday fashion garments. Handpicked for quality and ordered directly on WhatsApp.
            </p>

            <div
              style={{ animationDelay: '320ms' }}
              className="animate-hero-rise flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="/products"
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onOpenProducts();
                  }
                }}
                className="min-h-[46px] inline-flex items-center justify-center px-8 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 whitespace-nowrap"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Clean 4-Column Trust / Highlights Strip */}
      <section className="bg-white border-b border-[#EAEAEA] py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Store Highlights</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 65}>
                  <div className="flex items-start gap-3">
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6 text-[#0B0B0B] stroke-[1.6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0B]">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#525252] mt-0.5 leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Centered "SHOP BY CATEGORY" 4-Tile Editorial Grid */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.08em] text-center text-[#0B0B0B] mb-8">
              Shop by Category
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SHOP_BY_CATEGORY_TILES.map((tile, idx) => (
              <Reveal key={tile.label} delayMs={idx * 75}>
                <a
                  href={buildCatalogPath({ category: tile.category })}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onOpenProducts({ category: tile.category });
                    }
                  }}
                  className="group relative block w-full aspect-square bg-[#EAEAEA] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0B] transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
                >
                  <div className="absolute inset-0 bg-white p-3">
                    <img
                      src={tile.image}
                      alt={`${tile.label} collection at ${BRAND.name}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/48 group-hover:bg-black/60 transition-colors duration-300"
                  />
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 text-center">
                    <span className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-[0.12em] text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                      {tile.label}
                    </span>
                    <span className="mt-2.5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white border border-white/80 group-hover:bg-white group-hover:text-[#0B0B0B] transition-all duration-300">
                      Shop Now
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Three Core Sections (Sportswear, Gymwear, Casual Garments) */}
      {COLLECTIONS.map((collection, idx) => {
        const items = products.filter(
          (p) => p.collection === collection.id && (p.featuredOnHome || p.isCustom)
        );
        const sectionBg = idx % 2 === 1 ? 'bg-[#F8F8F8]' : 'bg-white';

        return (
          <section
            key={collection.id}
            className={`${sectionBg} border-t border-[#EAEAEA] py-12 md:py-16`}
          >
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex flex-col items-center text-center mb-8 space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.08em] text-[#0B0B0B]">
                    {collection.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525252] max-w-lg">
                    {collection.description}
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {items.map((product, pIdx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    animDelayMs={Math.min(pIdx * 55, 330)}
                    onRemoveCustom={onRemoveCustom}
                  />
                ))}
              </div>

              <Reveal delayMs={100}>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildCatalogPath({ collection: collection.id })}
                    onClick={(e) => {
                      if (isPlainLeftClick(e)) {
                        e.preventDefault();
                        onOpenProducts({ collection: collection.id });
                      }
                    }}
                    className="group min-h-[42px] inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0B] border border-[#0B0B0B] bg-transparent hover:bg-[#0B0B0B] hover:text-white transition-all duration-300"
                  >
                    <span>View All {collection.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Band 5: 3-Column Dark Editorial Promo Strip */}
      <section className="bg-white border-t border-[#EAEAEA] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {PROMO_STRIP.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 90}>
                <div className="group relative bg-[#141414] text-white overflow-hidden min-h-[210px] sm:min-h-[230px] flex items-center justify-between p-6 sm:p-7 gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,0.2)]">
                  <div className="relative z-10 space-y-2.5 max-w-[58%]">
                    <h3 className="font-display text-2xl sm:text-[26px] font-extrabold uppercase tracking-[0.04em] leading-none">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75">
                      {card.subtitle}
                    </p>
                    <a
                      href={buildCatalogPath({ collection: card.collection })}
                      onClick={(e) => {
                        if (isPlainLeftClick(e)) {
                          e.preventDefault();
                          onOpenProducts({ collection: card.collection });
                        }
                      }}
                      className="mt-2 min-h-[38px] inline-flex items-center justify-center px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-all duration-300 active:scale-95"
                    >
                      {card.cta}
                    </a>
                  </div>

                  <div className="w-[42%] max-w-[155px] aspect-square bg-white p-2 shrink-0 overflow-hidden">
                    <img
                      src={card.image}
                      alt={`${card.title} – ${card.subtitle} at ${BRAND.name}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Solid Pitch-Black "FOLLOW US ON INSTAGRAM" Strip */}
      <section className="bg-[#0B0B0B] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="shrink-0 space-y-1">
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em]">
              Follow Us on Instagram
            </h2>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/70 hover:text-white transition-colors inline-block"
            >
              {BRAND.instagramHandle}
            </a>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {INSTAGRAM_PREVIEW_IMAGES.map((item, i) => (
              <a
                key={`${item.src}-${i}`}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.alt} on Instagram`}
                className="w-16 h-16 sm:w-18 sm:h-18 bg-white p-1.5 shrink-0 hover:opacity-85 transition-opacity"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </a>
            ))}
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open Instagram ${BRAND.instagramHandle}`}
            className="self-start lg:self-auto min-h-[42px] min-w-[42px] inline-flex items-center justify-center border border-white/30 text-white hover:bg-white hover:text-[#0B0B0B] transition-colors shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
