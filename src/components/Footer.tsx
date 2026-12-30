import { Instagram, Mail } from 'lucide-react';
import { BRAND, PageRoute } from '../data/catalog';
import { isPlainLeftClick } from '../lib/seo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white text-[#0B0B0B] border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E5E5E5]">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0B]"
            >
              <img
                src="/src/assets/images/first_a_logo_dark.png"
                alt="First A Sports logo"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain shrink-0"
              />
              <span className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0B0B0B]">
                {BRAND.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#525252] max-w-xs">
              Curated sportswear, gymwear, and casual fashion garments. Handpicked for everyday wear and direct ordering.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#E5E5E5] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#E5E5E5] text-[#0B0B0B] hover:bg-[#16A34A] hover:border-[#16A34A] hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#E5E5E5] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0B]">
              Shop
            </h2>
            <ul className="space-y-2.5 text-sm text-[#525252]">
              <li>
                <a
                  href="/products"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate('products');
                    }
                  }}
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/products/sportswear"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Sportswear
                </a>
              </li>
              <li>
                <a
                  href="/products/gymwear"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Gymwear
                </a>
              </li>
              <li>
                <a
                  href="/products/casual"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Casual Garments
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0B]">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-[#525252]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate('home');
                    }
                  }}
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate('about');
                    }
                  }}
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate('contact');
                    }
                  }}
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0B]">
              Direct Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-[#525252]">
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  WhatsApp: {BRAND.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#0B0B0B] transition-colors break-all"
                >
                  Email: {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Instagram: {BRAND.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B0B0B] transition-colors"
                >
                  Location: Sialkot, Pakistan
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Required Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs text-[#525252]">
          <p>{BRAND.copyright}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <span>Owner: {BRAND.owner}</span>
            <span className="hidden sm:inline text-[#D4D4D4]" aria-hidden="true">
              ·
            </span>
            <span>
              Website Developed By: {BRAND.developer} (
              <a
                href={BRAND.developerWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B0B0B] hover:text-[#16A34A] transition-colors whitespace-nowrap"
              >
                {BRAND.developerPhone}
              </a>
              )
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
