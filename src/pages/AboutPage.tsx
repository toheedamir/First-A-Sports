import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, PageRoute } from '../data/catalog';
import { ProductImage } from '../components/ProductImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Reveal } from '../components/Reveal';
import { isPlainLeftClick } from '../lib/seo';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const DIVISIONS = [
  {
    title: 'Sportswear',
    text: 'Footballs, matched team kits, breathable jerseys, and athletic shorts prepared for club matches and daily training.',
    image: '/src/assets/images/products/football_kit.jpg',
  },
  {
    title: 'Gymwear',
    text: 'Training trousers, flexible workout shorts, mesh shirts, padded lifting gloves, bags, and compact gym equipment.',
    image: '/src/assets/images/products/gym_gloves.jpg',
  },
  {
    title: 'Casual Garments',
    text: 'Clean heavyweight hoodies, crisp casual shirts, everyday crewneck tees, and relaxed fleece shorts built for modern streetwear.',
    image: '/src/assets/images/products/hoodie_grey.jpg',
  },
];

const ABOUT_VIDEO_SRC = '/assets/aistudio/WhatsApp_Video_2026-12-30_at_7.24.53_PM_a34ac893.mp4';

const UNIT_STAGES = [
  {
    title: 'Cutting & Pattern Layout',
    text: 'Dedicated cutting tables where team jersey panels, gymwear pieces, and fleece garments are measured and prepared for consistent sizing across every order.',
  },
  {
    title: 'Sublimation & Design',
    text: 'Full-panel sublimation printing that bonds rich team colors, numbers, and clean athletic graphics directly into breathable performance fabric.',
  },
  {
    title: 'Stitching & Quality Packing',
    text: 'Industrial overlock stitching, careful thread trimming, and neat folding so every custom uniform, hoodie, and workout piece arrives ready to wear.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="bg-white">
      <section className="relative w-full h-[58vh] min-h-[360px] max-h-[600px] md:h-[65vh] md:max-h-[680px] overflow-hidden bg-[#0B0B0B]">
        <video
          ref={videoRef}
          src={ABOUT_VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`${BRAND.name} production and manufacturing unit video`}
          className="absolute inset-0 w-full h-full object-cover object-[50%_45%] scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/35 to-[#0B0B0B]/25"
        />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-12">
          <div className="max-w-2xl space-y-2.5 text-white">
            <p
              style={{ animationDelay: '60ms' }}
              className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80"
            >
              Our Making Unit
            </p>
            <h1
              style={{ animationDelay: '150ms' }}
              className="animate-hero-rise font-display text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.96]"
            >
              Crafted Inside {BRAND.name}
            </h1>
            <p
              style={{ animationDelay: '240ms' }}
              className="animate-hero-rise text-sm sm:text-base text-white/85 leading-relaxed"
            >
              Take a look inside our garment manufacturing unit—from fabric cutting and sublimated jersey panels to precision stitching and packed bulk orders.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0B0B] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                About {BRAND.name}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95]">
                Sportswear. Gymwear. Fashion.
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Founded and owned by <span className="font-semibold text-white">{BRAND.owner}</span>, {BRAND.name} brings together reliable football gear, comfortable gymwear, and modern casual fashion garments with straightforward direct ordering.
              </p>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Every piece we showcase—from match footballs and team jerseys to heavyweight cotton hoodies and padded lifting gloves—is prepared inside our unit for quality finishing, lasting stitching, and everyday comfort.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="/products"
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate('products');
                    }
                  }}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-colors whitespace-nowrap"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white border border-white/40 hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#22C55E]" />
                  <span>Contact Owner</span>
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  Making Unit Process
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  From Raw Fabric To Ready Order
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Our in-house production floor manages custom team orders, gym apparel, and casual garment runs under one roof so quality stays consistent from the first cut to final dispatch.
                </p>
              </div>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {UNIT_STAGES.map((stage, idx) => (
                  <Reveal key={stage.title} delayMs={160 + idx * 75}>
                    <div className="py-4 space-y-1">
                      <h4 className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-white">
                        {stage.title}
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {stage.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F8F8] border-b border-[#EAEAEA] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#525252]">
                Leadership
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0B0B0B] leading-none">
                Owner: {BRAND.owner}
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                {BRAND.owner} leads {BRAND.name} with a focus on personal service and accessible quality. Instead of leaving customers waiting on automated checkouts, every order and inquiry is handled directly through WhatsApp so you get honest guidance on sizing, fabrics, and delivery.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#0B0B0B]">
                <span>WhatsApp: {BRAND.whatsappNumber}</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#D4D4D4]">
                  ·
                </span>
                <span>Email: {BRAND.email}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-10 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#525252]">
                What We Offer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.06em] text-[#0B0B0B]">
                Our Three Collections
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIVISIONS.map((div, idx) => (
              <Reveal key={div.title} delayMs={idx * 90}>
                <div className="group flex flex-col h-full bg-white border border-[#EAEAEA] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
                  <div className="bg-white p-4 border-b border-[#EAEAEA] overflow-hidden">
                    <ProductImage
                      src={div.image}
                      alt={`${div.title} at ${BRAND.name}`}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0B]">
                      {div.title}
                    </h3>
                    <p className="text-sm text-[#525252] leading-relaxed">
                      {div.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
