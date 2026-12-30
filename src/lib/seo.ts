import {
  BRAND,
  CATEGORIES,
  COLLECTIONS,
  CategoryId,
  CollectionId,
  PageRoute,
  ProductItem,
} from '../data/catalog';
import type { MouseEvent } from 'react';

export const SITE_URL = 'https://firstasports.netlify.app';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/gg_b9bb3336.jpg`;
export const BRAND_LOGO_URL = `${SITE_URL}/src/assets/images/first_a_logo_dark.png`;

export interface RouteState {
  page: PageRoute;
  collection: CollectionId | 'all';
  category: CategoryId | 'all';
}

const VALID_COLLECTIONS: CollectionId[] = ['sportswear', 'gymwear', 'casual'];
const VALID_CATEGORIES: CategoryId[] = [
  'football',
  'gloves',
  'jerseys',
  'gym-equipment',
  'sports-bags',
  'shirts',
  'hoodies',
  'shorts',
  'trousers',
];

export function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * Generates clean, SEO-friendly paths for every page, collection, and category.
 */
export function buildPath(state: RouteState): string {
  if (state.page === 'home') return '/';
  if (state.page === 'about') return '/about';
  if (state.page === 'contact') return '/contact';

  if (state.category !== 'all') {
    return `/products/category/${state.category}`;
  }
  if (state.collection !== 'all') {
    return `/products/${state.collection}`;
  }
  return '/products';
}

export function buildCatalogPath(opts?: {
  collection?: CollectionId | 'all';
  category?: CategoryId | 'all';
}): string {
  return buildPath({
    page: 'products',
    collection: opts?.collection ?? 'all',
    category: opts?.category ?? 'all',
  });
}

function normalizeCollection(val: string | null | undefined): CollectionId | 'all' {
  if (val && VALID_COLLECTIONS.includes(val as CollectionId)) {
    return val as CollectionId;
  }
  return 'all';
}

function normalizeCategory(val: string | null | undefined): CategoryId | 'all' {
  if (val && VALID_CATEGORIES.includes(val as CategoryId)) {
    return val as CategoryId;
  }
  return 'all';
}

/**
 * Parses clean History API paths and gracefully supports legacy hash (#/...)
 * and query-string URLs so existing bookmarks continue to work.
 */
export function parseRoute(pathname: string, search = '', hash = ''): RouteState {
  // Handle legacy hash URLs like #/products?collection=sportswear
  if (hash && hash.startsWith('#/')) {
    const raw = hash.slice(1);
    const [hashPath, hashQuery] = raw.split('?');
    return parseRoute(hashPath || '/', hashQuery ? `?${hashQuery}` : '', '');
  }

  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search || '');
  const queryCollection = normalizeCollection(params.get('collection'));
  const queryCategory = normalizeCategory(params.get('category'));

  if (cleanPath === '/about') {
    return { page: 'about', collection: 'all', category: 'all' };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact', collection: 'all', category: 'all' };
  }
  if (cleanPath === '/products') {
    if (queryCategory !== 'all') {
      return { page: 'products', collection: 'all', category: queryCategory };
    }
    return { page: 'products', collection: queryCollection, category: 'all' };
  }

  const catMatch = cleanPath.match(/^\/products\/category\/([^/]+)$/);
  if (catMatch) {
    const category = normalizeCategory(catMatch[1]);
    return { page: 'products', collection: 'all', category };
  }

  const colMatch = cleanPath.match(/^\/products\/([^/]+)$/);
  if (colMatch) {
    const collection = normalizeCollection(colMatch[1]);
    if (collection !== 'all') {
      return { page: 'products', collection, category: 'all' };
    }
    return { page: 'products', collection: 'all', category: 'all' };
  }

  return { page: 'home', collection: 'all', category: 'all' };
}

export interface IndexableRouteDef {
  path: string;
  state: RouteState;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export function getIndexableRoutes(): IndexableRouteDef[] {
  return [
    {
      path: '/',
      state: { page: 'home', collection: 'all', category: 'all' },
      priority: '1.0',
      changefreq: 'weekly',
    },
    {
      path: '/products',
      state: { page: 'products', collection: 'all', category: 'all' },
      priority: '0.9',
      changefreq: 'weekly',
    },
    ...COLLECTIONS.map((col) => ({
      path: `/products/${col.id}`,
      state: { page: 'products' as PageRoute, collection: col.id, category: 'all' as const },
      priority: '0.8',
      changefreq: 'weekly' as const,
    })),
    ...CATEGORIES.map((cat) => ({
      path: `/products/category/${cat.id}`,
      state: { page: 'products' as PageRoute, collection: 'all' as const, category: cat.id },
      priority: '0.8',
      changefreq: 'weekly' as const,
    })),
    {
      path: '/about',
      state: { page: 'about', collection: 'all', category: 'all' },
      priority: '0.7',
      changefreq: 'monthly',
    },
    {
      path: '/contact',
      state: { page: 'contact', collection: 'all', category: 'all' },
      priority: '0.7',
      changefreq: 'monthly',
    },
  ];
}

export interface SeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website';
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

function toAbsoluteUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

export function getSeoMeta(state: RouteState, products: ProductItem[]): SeoMeta {
  const path = buildPath(state);
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND.name,
    url: `${SITE_URL}/`,
    logo: BRAND_LOGO_URL,
    founder: {
      '@type': 'Person',
      name: BRAND.owner,
    },
    email: BRAND.email,
    telephone: BRAND.whatsappNumber,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sialkot',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BRAND.whatsappNumber,
      contactType: 'sales',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
    sameAs: [BRAND.instagramUrl, BRAND.mapsUrl],
  };

  const graph: Record<string, unknown>[] = [organizationNode];

  let title = 'First A Sports – Sportswear, Gymwear & Casual Apparel';
  let description =
    'Shop custom sportswear, team jerseys, gymwear, and casual garments from First A Sports in Sialkot, Pakistan. Order directly on WhatsApp.';
  let ogImage = DEFAULT_OG_IMAGE;
  let ogImageAlt = 'First A Sports sportswear, gymwear, and casual fashion showcase';

  if (state.page === 'home') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: BRAND.name,
      publisher: { '@id': `${SITE_URL}/#organization` },
    });

    const featured = products.filter((p) => p.featuredOnHome && !p.isCustom).slice(0, 12);
    if (featured.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: 'Featured Apparel & Gear',
        itemListElement: featured.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.subtitle,
            category: p.categoryLabel,
            image: toAbsoluteUrl(p.image),
            brand: { '@type': 'Brand', name: BRAND.name },
            url: `${SITE_URL}${buildCatalogPath({ category: p.category })}`,
          },
        })),
      });
    }
  } else if (state.page === 'about') {
    title = 'About Us & Making Unit | First A Sports';
    description =
      'See inside the First A Sports garment unit in Sialkot, Pakistan. Learn how our cutting, sublimation, and stitching process creates quality apparel.';
    ogImage = `${SITE_URL}/src/assets/images/products/football_kit.jpg`;
    ogImageAlt = 'First A Sports manufacturing unit and sportswear team kits';
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: canonicalUrl },
      ],
    });
  } else if (state.page === 'contact') {
    title = 'Contact First A Sports | WhatsApp & Sialkot Location';
    description =
      'Contact First A Sports directly on WhatsApp (+923187230218), email, or Instagram. Find our Sialkot, Pakistan location on Google Maps for orders.';
    ogImage = BRAND_LOGO_URL;
    ogImageAlt = 'Contact First A Sports in Sialkot, Pakistan';
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: canonicalUrl },
      ],
    });
  } else if (state.page === 'products') {
    const breadcrumbs: { name: string; item: string }[] = [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Products', item: `${SITE_URL}/products` },
    ];

    let scopedProducts = products.filter((p) => !p.isCustom);

    if (state.category !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === state.category);
      const label = cat?.label || 'Products';
      title = `${label} Catalog | First A Sports`;
      description = `Browse ${label.toLowerCase()} from First A Sports in Sialkot. ${cat?.description || ''} Order directly on WhatsApp.`.trim();
      if (cat?.image) ogImage = toAbsoluteUrl(cat.image);
      ogImageAlt = `${label} collection at First A Sports`;
      breadcrumbs.push({ name: label, item: canonicalUrl });
      scopedProducts = scopedProducts.filter((p) => p.category === state.category);
    } else if (state.collection !== 'all') {
      const col = COLLECTIONS.find((c) => c.id === state.collection);
      const label = col?.title || 'Products';
      title = `${label} Collection | First A Sports`;
      description = `Explore ${label.toLowerCase()} by First A Sports. ${col?.description || ''} Message us on WhatsApp to place your order.`.trim();
      breadcrumbs.push({ name: label, item: canonicalUrl });
      scopedProducts = scopedProducts.filter((p) => p.collection === state.collection);
    } else {
      title = 'Product Catalog – Kits, Gymwear & Hoodies | First A Sports';
      description =
        'Browse all First A Sports products including football kits, jerseys, hoodies, shirts, shorts, gloves, and gym bags. Order directly on WhatsApp.';
    }

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item,
      })),
    });

    if (scopedProducts.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: title,
        numberOfItems: scopedProducts.length,
        itemListElement: scopedProducts.slice(0, 24).map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.subtitle,
            category: p.categoryLabel,
            image: toAbsoluteUrl(p.image),
            brand: { '@type': 'Brand', name: BRAND.name },
            url: canonicalUrl,
          },
        })),
      });
    }
  }

  return {
    title,
    description,
    canonicalUrl,
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    ogImage,
    ogImageAlt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Keeps document head metadata synchronized during client-side navigation.
 */
export function applyClientSeo(meta: SeoMeta): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots);
  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:site_name', BRAND.name);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', meta.canonicalUrl);
  upsertMeta('property', 'og:image', meta.ogImage);
  upsertMeta('property', 'og:image:alt', meta.ogImageAlt);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', meta.ogImage);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonicalUrl);

  let ldScript = document.getElementById('seo-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'seo-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(meta.jsonLd);
}
