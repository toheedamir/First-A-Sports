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
import {
  RouteState,
  applyClientSeo,
  buildPath,
  getSeoMeta,
  parseRoute,
} from './lib/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

interface AppProps {
  initialPath?: string;
}

function getInitialRoute(initialPath?: string): RouteState {
  if (typeof window === 'undefined') {
    return parseRoute(initialPath || '/');
  }
  return parseRoute(
    window.location.pathname,
    window.location.search,
    window.location.hash
  );
}

export default function App({ initialPath }: AppProps) {
  const [route, setRoute] = useState<RouteState>(() => getInitialRoute(initialPath));
  const [customProducts, setCustomProducts] = useState<ProductItem[]>(() =>
    loadCustomProducts()
  );

  const allProducts = [...customProducts, ...DEFAULT_PRODUCTS];

  // Upgrade legacy hash URLs (#/products, #/about, #/contact) to clean History API paths
  useEffect(() => {
    const cleanTarget = buildPath(route);
    if (
      window.location.hash.startsWith('#/') ||
      (window.location.search && window.location.pathname === '/products')
    ) {
      window.history.replaceState(null, '', cleanTarget);
    }
  }, [route]);

  // Synchronize document title, meta tags, canonical link, and JSON-LD on navigation
  useEffect(() => {
    const meta = getSeoMeta(route, allProducts);
    applyClientSeo(meta);
  }, [route, allProducts.length]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(
        parseRoute(
          window.location.pathname,
          window.location.search,
          window.location.hash
        )
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (next: RouteState) => {
    const targetPath = buildPath(next);
    setRoute(next);
    if (
      typeof window !== 'undefined' &&
      (window.location.pathname !== targetPath || window.location.search || window.location.hash)
    ) {
      window.history.pushState(null, '', targetPath);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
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

      <main id="main-content" className="flex-1 overflow-x-clip">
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
