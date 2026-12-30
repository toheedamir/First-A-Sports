import { Trash2 } from 'lucide-react';
import { BRAND, ProductItem, getWhatsAppOrderUrl } from '../data/catalog';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: ProductItem;
  priority?: boolean;
  animDelayMs?: number;
  onRemoveCustom?: (id: string) => void;
}

export function ProductCard({
  product,
  priority = false,
  animDelayMs = 0,
  onRemoveCustom,
}: ProductCardProps) {
  const orderUrl = getWhatsAppOrderUrl(product.name, product.categoryLabel);

  return (
    <article
      style={animDelayMs > 0 ? { animationDelay: `${animDelayMs}ms` } : undefined}
      className="animate-card-enter group relative flex flex-col bg-white overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(11,11,11,0.08)]"
    >
      {/* Sharp square-corner white studio photo container matching the reference lookbook */}
      <div className="relative bg-white border border-[#EAEAEA] p-2 sm:p-4 transition-colors duration-300 group-hover:border-[#0B0B0B]">
        {product.isCustom && onRemoveCustom && (
          <button
            type="button"
            onClick={() => onRemoveCustom(product.id)}
            aria-label={`Remove ${product.name}`}
            title="Remove uploaded photo"
            className="absolute top-2 left-2 z-10 min-h-[30px] min-w-[30px] sm:min-h-[34px] sm:min-w-[34px] inline-flex items-center justify-center bg-white border border-[#E5E5E5] text-[#525252] hover:text-[#DC2626] hover:border-[#DC2626] transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        )}

        <ProductImage
          src={product.image}
          alt={`${product.name} – ${product.categoryLabel} in ${product.collectionLabel} by ${BRAND.name}`}
          priority={priority}
          containerClassName="aspect-[4/3] w-full"
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
      </div>

      {/* Minimal sharp left-aligned info + matte black rectangular Order on WhatsApp button */}
      <div className="flex flex-col flex-1 pt-2 sm:pt-3 pb-0.5 sm:pb-1 min-w-0">
        <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#737373] truncate">
          {product.categoryLabel}
          <span className="hidden sm:inline"> · {product.collectionLabel}</span>
        </p>

        <h3 className="mt-0.5 sm:mt-1 text-xs sm:text-[15px] font-semibold text-[#0B0B0B] leading-tight sm:leading-snug line-clamp-2 flex-1 sm:flex-none">
          {product.name}
        </h3>

        <p className="hidden sm:block mt-1 text-xs text-[#525252] leading-relaxed flex-1">
          {product.subtitle}
        </p>

        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 sm:mt-3 w-full min-h-[34px] sm:min-h-[42px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.06em] sm:tracking-[0.1em] text-white bg-[#0B0B0B] hover:bg-[#262626] transition-colors whitespace-nowrap"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
          <span className="sm:hidden">Order</span>
          <span className="hidden sm:inline">Order on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
