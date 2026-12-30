import { useState, useEffect } from 'react';
import {
  ChevronRight,
  Home,
  Info,
  Instagram,
  Mail,
  Menu,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BRAND, COLLECTIONS, CollectionId, PageRoute } from '../data/catalog';
import { buildCatalogPath, buildPath, isPlainLeftClick } from '../lib/seo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCollection: (collection: CollectionId) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'products', label: 'Shop', icon: ShoppingBag },
  { id: 'about', label: 'About Us', icon: Info },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenCollection,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNav = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const handleCollection = (collection: CollectionId) => {
    setMenuOpen(false);
    onOpenCollection(collection);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-white focus:text-[#0B0B0B] focus:text-xs focus:font-bold focus:uppercase focus:ring-2 focus:ring-[#0B0B0B]"
      >
        Skip to main content
      </a>

      <div className="bg-[#0B0B0B] text-white text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] py-2 px-4 text-center border-b border-white/10">
        <div className="max-w-7xl mx-auto truncate">
          Direct WhatsApp Ordering · Sportswear, Gymwear &amp; Casual Garments
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#0B0B0B] border-b border-white/15">
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/1124070388289699472_f332c062.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              if (isPlainLeftClick(e)) {
                e.preventDefault();
                handleNav('home');
              }
            }}
            className="group inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
          >
            <img
              src="/src/assets/images/first_a_logo_dark.png"
              alt="First A Sports logo"
              referrerPolicy="no-referrer"
              className="h-11 md:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-lg sm:text-xl md:text-2xl font-extrabold uppercase tracking-[0.06em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {BRAND.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              const href = buildPath({ page: item.id, collection: 'all', category: 'all' });
              return (
                <a
                  key={item.id}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      handleNav(item.id);
                    }
                  }}
                  className={`relative text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 pb-1 transition-colors duration-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-white after:origin-left after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'text-white after:scale-x-100'
                      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-full bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm text-white transition-all duration-300 active:scale-90"
            >
              <Menu
                className={`w-5 h-5 transition-transform duration-300 ${
                  menuOpen ? 'rotate-90 opacity-0 scale-75' : 'rotate-0 opacity-100 scale-100'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Soft & Elegant Mobile Sidebar Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Frosted dimmed overlay */}
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation sidebar"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/45 backdrop-blur-[4px] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Soft rounded glassmorphic panel */}
        <aside
          role="dialog"
          aria-modal={menuOpen}
          aria-label="Mobile navigation"
          className={`absolute inset-y-0 right-0 w-[82vw] max-w-[320px] flex flex-col rounded-l-[28px] bg-gradient-to-b from-[#17191f]/95 via-[#111318]/97 to-[#0a0b0e]/98 backdrop-blur-2xl border-l border-white/12 shadow-[-24px_0_64px_rgba(0,0,0,0.48)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-y-auto ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer top header */}
          <div className="px-6 pt-6 pb-5 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/src/assets/images/first_a_logo_dark.png"
                alt={BRAND.name}
                className="h-10 w-auto object-contain shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold uppercase tracking-[0.06em] text-white leading-tight truncate">
                  {BRAND.name}
                </p>
                <p className="text-[10px] tracking-[0.14em] uppercase text-white/50 truncate">
                  Menu
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="h-10 w-10 rounded-full inline-flex items-center justify-center bg-white/8 hover:bg-white/16 border border-white/12 text-white/85 hover:text-white transition-all duration-300 hover:rotate-90 active:scale-90 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Primary navigation links with staggered soft entrance */}
          <nav className="px-4 py-5 space-y-1.5">
            {NAV_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              const href = buildPath({ page: item.id, collection: 'all', category: 'all' });
              return (
                <a
                  key={item.id}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      handleNav(item.id);
                    }
                  }}
                  style={{
                    transitionDelay: menuOpen ? `${90 + idx * 55}ms` : '0ms',
                  }}
                  className={`group min-h-[50px] px-4 rounded-2xl flex items-center justify-between transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-5'
                  } ${
                    active
                      ? 'bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                      : 'text-white/75 hover:text-white hover:bg-white/7'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`h-9 w-9 rounded-xl inline-flex items-center justify-center transition-colors duration-300 ${
                        active
                          ? 'bg-white text-[#0B0B0B]'
                          : 'bg-white/8 text-white/80 group-hover:bg-white/14 group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 stroke-[1.9]" />
                    </span>
                    <span className="text-sm font-semibold tracking-[0.04em]">
                      {item.label}
                    </span>
                  </span>

                  <ChevronRight
                    className={`w-4 h-4 transition-all duration-300 ${
                      active
                        ? 'text-white translate-x-0'
                        : 'text-white/35 -translate-x-1 group-hover:text-white/80 group-hover:translate-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Soft Collections quick-jump section */}
          <div
            style={{
              transitionDelay: menuOpen ? '310ms' : '0ms',
            }}
            className={`px-6 py-4 border-t border-white/8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45 mb-3">
              Collections
            </p>
            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.map((col) => (
                <a
                  key={col.id}
                  href={buildCatalogPath({ collection: col.id })}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      handleCollection(col.id);
                    }
                  }}
                  className="px-3.5 py-2 rounded-full text-xs font-medium text-white/80 bg-white/6 hover:bg-white/14 border border-white/10 hover:text-white transition-all duration-300 active:scale-95"
                >
                  {col.title}
                </a>
              ))}
            </div>
          </div>

          {/* Drawer footer with WhatsApp CTA & Instagram */}
          <div
            style={{
              transitionDelay: menuOpen ? '360ms' : '0ms',
            }}
            className={`mt-auto px-5 pt-4 pb-7 space-y-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-[0.1em] text-white bg-[#16A34A] hover:bg-[#15803D] shadow-[0_10px_24px_rgba(22,163,74,0.28)] transition-all duration-300 active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between px-1 text-[11px] text-white/50">
              <span className="truncate">Owner: {BRAND.owner}</span>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-8 w-8 rounded-full inline-flex items-center justify-center bg-white/8 hover:bg-white/16 text-white/75 hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
