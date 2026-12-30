import { BRAND } from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp`}
      className="animate-wa-pulse fixed bottom-5 right-5 z-40 h-13 w-13 sm:h-14 sm:w-14 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
