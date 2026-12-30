import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [category, setCategory] = useState('Sportswear');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = [
      `Assalam-o-Alaikum ${BRAND.name},`,
      `Name: ${name.trim()}`,
      `Contact: ${contactInfo.trim()}`,
      `Category: ${category}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    setSubmitted(true);
    const url = `${BRAND.whatsappUrl}?text=${encodeURIComponent(composed)}`;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#0B0B0B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-2xl space-y-2.5">
            <p
              style={{ animationDelay: '60ms' }}
              className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70"
            >
              Get in Touch
            </p>
            <h1
              style={{ animationDelay: '140ms' }}
              className="animate-hero-rise font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none"
            >
              Contact {BRAND.name}
            </h1>
            <p
              style={{ animationDelay: '220ms' }}
              className="animate-hero-rise text-sm sm:text-base text-white/75 leading-relaxed"
            >
              Reach out directly on WhatsApp, send an email, or follow our Instagram for new drops in sportswear, gymwear, and casual fashion wear.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#EAEAEA] p-6 sm:p-7 space-y-6">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0B0B0B] leading-none">
                Contact Details
              </h2>

              <div className="divide-y divide-[#F0F0F0]">
                <div className="py-4 first:pt-0 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Phone className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#525252]">
                        WhatsApp Number
                      </p>
                      <a
                        href={BRAND.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-[#0B0B0B] hover:text-[#16A34A] transition-colors"
                      >
                        {BRAND.whatsappNumber}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.whatsappNumber, 'phone')}
                    aria-label="Copy WhatsApp number"
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-[#E5E5E5] text-[#525252] hover:text-[#0B0B0B] hover:border-[#0B0B0B] transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-[#16A34A]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-[#0B0B0B] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#525252]">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="text-base font-semibold text-[#0B0B0B] hover:underline break-all"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.email, 'email')}
                    aria-label="Copy email address"
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-[#E5E5E5] text-[#525252] hover:text-[#0B0B0B] hover:border-[#0B0B0B] transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-[#16A34A]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="py-4 last:pb-0 flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-[#0B0B0B] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#525252]">
                      Instagram
                    </p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#0B0B0B] hover:underline"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>

            <div className="bg-[#0B0B0B] text-white p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-white shrink-0" />
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] leading-none">
                  Location &amp; Orders
                </h2>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                {BRAND.name} is located in Sialkot, Pakistan, with direct order fulfillment nationwide. Open our location on Google Maps below or message us on WhatsApp for pickup directions and dispatch schedules.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-white/90">
                  Owner: {BRAND.owner}
                </p>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B0B0B] bg-white hover:bg-[#E5E5E5] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="bg-[#F8F8F8] border border-[#EAEAEA] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#0B0B0B] leading-none mb-2">
                Send an Inquiry
              </h2>
              <p className="text-sm text-[#525252] mb-6 leading-relaxed">
                Fill in your details below to send your message directly to our WhatsApp inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0B]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Enter your full name"
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#0B0B0B] bg-white border border-[#D4D4D4] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#0B0B0B] focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0B]"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => {
                        setContactInfo(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="WhatsApp number or email"
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#0B0B0B] bg-white border border-[#D4D4D4] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#0B0B0B] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0B]"
                  >
                    Interested In
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#0B0B0B] bg-white border border-[#D4D4D4] focus:outline-none focus:ring-2 focus:ring-[#0B0B0B] focus:border-transparent"
                  >
                    <option value="Sportswear">Sportswear (Football, Kits, Jerseys)</option>
                    <option value="Gymwear">Gymwear (Gloves, Trousers, Shorts)</option>
                    <option value="Casual Garments">Casual Garments (Hoodies, Shirts, Shorts)</option>
                    <option value="Sports Bags & Gym Equipment">Sports Bags &amp; Gym Equipment</option>
                    <option value="Bulk / Team Order">Bulk or Team Order</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0B]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Tell us the items, sizes, or questions you have..."
                    className="w-full px-3.5 py-3 text-sm text-[#0B0B0B] bg-white border border-[#D4D4D4] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#0B0B0B] focus:border-transparent resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white bg-[#0B0B0B] hover:bg-[#262626] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#22C55E]" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="text-sm text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-4 py-3"
                  >
                    Your message is ready on WhatsApp. If the chat did not open automatically, tap the green WhatsApp button or message {BRAND.whatsappNumber}.
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F8F8F8] border-t border-[#EAEAEA] py-10 md:py-14">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#525252]">
                  Visit Us
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0B] leading-none">
                  Find {BRAND.name} on Google Maps
                </h2>
                <p className="text-sm text-[#525252]">
                  First A Sports · Sialkot, Pakistan
                </p>
              </div>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white bg-[#0B0B0B] hover:bg-[#262626] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full h-[360px] sm:h-[420px] bg-[#E5E5E5] border border-[#EAEAEA] overflow-hidden">
              <iframe
                title={`${BRAND.name} Location on Google Maps`}
                src={BRAND.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
