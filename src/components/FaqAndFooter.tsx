import { useRef, useState } from 'react';
import { ArrowRight, ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, FAQ_ITEMS } from '../config/kitchen';
import { BrandMark } from './BrandMark';
import { RevealSection } from './RevealSection';

interface FaqAndFooterProps {
  onBookTrial: () => void;
}

export function FaqAndFooter({ onBookTrial }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tapStateRef = useRef<{ count: number; last: number }>({ count: 0, last: 0 });

  const handleCopyrightTap = () => {
    const now = Date.now();
    if (now - tapStateRef.current.last > 2000) {
      tapStateRef.current.count = 1;
    } else {
      tapStateRef.current.count += 1;
    }
    tapStateRef.current.last = now;
    if (tapStateRef.current.count >= 5) {
      tapStateRef.current.count = 0;
      window.dispatchEvent(new CustomEvent('thk:toggle-export'));
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND_CONFIG.name}! I have a quick question about your Bhopal tiffin plans.`
  )}`;

  return (
    <>
      {/* FAQ Accordion Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-t border-[#E8E0D5]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-10">
            <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3F695C] mb-3">
              Common Questions
            </p>
            <h2
              className="font-serif text-[30px] sm:text-[38px] font-semibold text-[#222530] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Everything you want to know before your first dabba
            </h2>
          </RevealSection>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`rounded-[20px] border transition-colors ${
                    isOpen
                      ? 'bg-[#FAF8F5] border-[#D6CBB9]'
                      : 'bg-white border-[#E8E0D5] hover:border-[#D6CBB9]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E] rounded-[20px]"
                  >
                    <span className="font-sans text-[15px] sm:text-[15.5px] font-semibold text-[#222530]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#525866] shrink-0 transition-transform duration-250 ${
                        isOpen ? 'rotate-180 text-[#C8563E]' : ''
                      }`}
                    />
                  </button>
                  <div id={panelId} className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="px-6 pb-5 pt-0 text-[14.5px] leading-[1.68] text-[#525866]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warm Closing Editorial CTA Band */}
      <section className="py-14 sm:py-18 bg-[#222530] text-[#FAF8F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C1] mb-2">
                Eat Good, Feel Good Everyday
              </p>
              <h2
                className="font-serif text-[28px] sm:text-[38px] font-semibold leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Ready for warm, <em className="italic font-medium text-[#F4E4C1]">ghar jaisa</em>{' '}
                meals starting tomorrow?
              </h2>
              <p className="mt-3 text-[15px] text-[#FAF8F5]/80 leading-relaxed">
                Try a low-commitment 3-Day Trial first (₹270 for 3 tiffins). No upfront card, no
                auto-renewal — pay via UPI or Cash after WhatsApp confirmation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onBookTrial}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C8563E] hover:bg-[#D96B52] text-white text-[15px] font-semibold shadow-cta transition-all cursor-pointer whitespace-nowrap"
              >
                Book 3-Day Trial · ₹270
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white text-[15px] font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#7EC4AC]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer (with bottom padding on mobile for sticky bar) */}
      <footer className="bg-[#FAF8F5] border-t border-[#E8E0D5] pt-14 pb-24 lg:pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E8E0D5]">
            {/* Brand summary */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <BrandMark className="w-9 h-9" />
                <div>
                  <span className="font-serif text-[21px] font-semibold text-[#222530] block leading-none">
                    {BRAND_CONFIG.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#525866] font-medium">
                    {BRAND_CONFIG.shortMotto}
                  </span>
                </div>
              </div>
              <p className="text-[14px] leading-[1.68] text-[#525866] max-w-[42ch]">
                {BRAND_CONFIG.tagline}
              </p>
              <div className="flex items-start gap-2 text-[13.5px] text-[#525866]">
                <MapPin className="w-4 h-4 text-[#C8563E] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.address}</span>
              </div>
            </div>

            {/* Kitchen Timings */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#222530]">
                Kitchen Timings
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#525866] tabular-nums">
                <li>Breakfast: {BRAND_CONFIG.kitchenTimings.breakfast}</li>
                <li>Lunch: {BRAND_CONFIG.kitchenTimings.lunch}</li>
                <li>Dinner: {BRAND_CONFIG.kitchenTimings.dinner}</li>
                <li className="text-[#3F695C] font-medium pt-1">
                  Lunch cutoff: {BRAND_CONFIG.lunchCutoffLabel}
                </li>
                <li className="text-[#3F695C] font-medium">
                  Dinner cutoff: {BRAND_CONFIG.dinnerCutoffLabel}
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-sans text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#222530]">
                Explore
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#525866]">
                <li>
                  <a href="#how-it-works" className="hover:text-[#222530] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#weekly-menu" className="hover:text-[#222530] transition-colors">
                    Weekly Menu
                  </a>
                </li>
                <li>
                  <a href="#quick-bites" className="hover:text-[#222530] transition-colors">
                    Quick Bites
                  </a>
                </li>
                <li>
                  <a href="#plans" className="hover:text-[#222530] transition-colors">
                    Subscription Plans
                  </a>
                </li>
                <li>
                  <a href="#delivery-areas" className="hover:text-[#222530] transition-colors">
                    Delivery Areas
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact / WhatsApp */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-sans text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#222530]">
                Order &amp; Contact
              </h3>
              <div className="space-y-1.5 text-[13.5px] text-[#222530] font-medium tabular-nums">
                <a
                  href={`tel:+${BRAND_CONFIG.whatsappNumber}`}
                  className="flex items-center gap-1.5 hover:text-[#C8563E] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#3F695C] shrink-0" />
                  {BRAND_CONFIG.primaryPhoneDisplay}
                </a>
                <a
                  href="tel:+918823084433"
                  className="flex items-center gap-1.5 hover:text-[#C8563E] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#3F695C] shrink-0" />
                  {BRAND_CONFIG.secondaryPhoneDisplay}
                </a>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#3F695C] hover:bg-[#2F5247] text-white text-[13px] font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Us
                </a>
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#E8E0D5] bg-white hover:bg-[#FCEEE9] text-[#222530] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Trial Meal
                </button>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#525866]">
            <p onClick={handleCopyrightTap} className="select-none">
              © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
            </p>
            <p>Homemade Meals for Your Everyday Needs · Bhopal, MP</p>
          </div>
        </div>
      </footer>
    </>
  );
}
