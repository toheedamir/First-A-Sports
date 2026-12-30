import { useEffect, useState } from 'react';
import {
  CategoryId,
  CollectionId,
  DEFAULT_PRODUCTS,
  PageRoute,
  ProductItem,
  loadCustomProducts,
  saveCustomProducts,
} from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

interface RouteState {
  page: PageRoute;
  collection: CollectionId | 'all';
  category: CategoryId | 'all';
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  const collectionParam = params.get('collection') as CollectionId | null;
  const categoryParam = params.get('category') as CategoryId | null;

  const validCollections: CollectionId[] = ['sportswear', 'gymwear', 'casual'];
  const validCategories: CategoryId[] = [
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

  const collection: CollectionId | 'all' =
    collectionParam && validCollections.includes(collectionParam)
      ? collectionParam
      : 'all';
  const category: CategoryId | 'all' =
    categoryParam && validCategories.includes(categoryParam)
      ? categoryParam
      : 'all';

  if (pathPart === '/products') {
    return { page: 'products', collection, category };
  }
  if (pathPart === '/about') {
    return { page: 'about', collection: 'all', category: 'all' };
  }
  if (pathPart === '/contact') {
    return { page: 'contact', collection: 'all', category: 'all' };
  }
  return { page: 'home', collection: 'all', category: 'all' };
}

function buildHash(state: RouteState): string {
  if (state.page === 'home') return '#/';
  if (state.page === 'about') return '#/about';
  if (state.page === 'contact') return '#/contact';

  const params = new URLSearchParams();
  if (state.collection !== 'all') params.set('collection', state.collection);
  if (state.category !== 'all') params.set('category', state.category);
  const qs = params.toString();
  return qs ? `#/products?${qs}` : '#/products';
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [customProducts, setCustomProducts] = useState<ProductItem[]>(() =>
    loadCustomProducts()
  );

  const allProducts = [...customProducts, ...DEFAULT_PRODUCTS];

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: RouteState) => {
    const targetHash = buildHash(next);
    setRoute(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePageNav = (page: PageRoute) => {
    navigate({ page, collection: 'all', category: 'all' });
  };

  const handleOpenProducts = (opts?: {
    collection?: CollectionId;
    category?: CategoryId;
  }) => {
    navigate({
      page: 'products',
      collection: opts?.collection ?? 'all',
      category: opts?.category ?? 'all',
    });
  };

  const handleFilterChange = (opts: {
    collection: CollectionId | 'all';
    category: CategoryId | 'all';
  }) => {
    navigate({
      page: 'products',
      collection: opts.collection,
      category: opts.category,
    });
  };

  const handleRemoveCustom = (id: string) => {
    const next = customProducts.filter((item) => item.id !== id);
    saveCustomProducts(next);
    setCustomProducts(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0B0B]">
      <Header
        currentPage={route.page}
        onNavigate={handlePageNav}
        onOpenCollection={(collection) => handleOpenProducts({ collection })}
      />

      <main className="flex-1 overflow-x-clip">
        <div key={route.page} className="animate-page-enter">
          {route.page === 'home' && (
            <HomePage
              products={allProducts}
              onOpenProducts={handleOpenProducts}
              onNavigate={handlePageNav}
              onRemoveCustom={handleRemoveCustom}
            />
          )}
          {route.page === 'products' && (
            <ProductsPage
              products={allProducts}
              selectedCollection={route.collection}
              selectedCategory={route.category}
              onFilterChange={handleFilterChange}
              onRemoveCustom={handleRemoveCustom}
            />
          )}
          {route.page === 'about' && <AboutPage onNavigate={handlePageNav} />}
          {route.page === 'contact' && <ContactPage />}
        </div>
      </main>

      <Footer onNavigate={handlePageNav} />
      <FloatingWhatsApp />
    </div>
  );
}
