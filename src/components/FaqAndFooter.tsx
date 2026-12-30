import { useState } from 'react';
import { ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, FAQ_ITEMS } from '../config/kitchen';
import { BrandMark } from './BrandMark';
import { RevealSection } from './RevealSection';

interface FaqAndFooterProps {
  onBookTrial: () => void;
}

export function FaqAndFooter({ onBookTrial }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tapStateRef = useState<{ count: number; last: number }>({ count: 0, last: 0 })[0];

  const handleCopyrightTap = () => {
    const now = Date.now();
    if (now - tapStateRef.last > 2000) {
      tapStateRef.count = 1;
    } else {
      tapStateRef.count += 1;
    }
    tapStateRef.last = now;
    if (tapStateRef.count >= 5) {
      tapStateRef.count = 0;
      window.dispatchEvent(new CustomEvent('thk:toggle-export'));
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND_CONFIG.name}! I have a quick question about your Bhopal tiffin plans.`
  )}`;

  return (
    <>
      {/* FAQ Accordion Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#EAE4DC]/80">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#4F776B] mb-2">
              Common Questions
            </p>
            <h2
              className="font-serif text-[30px] sm:text-[38px] font-semibold text-[#262936] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Everything you want to know before your first dabba
            </h2>
          </RevealSection>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-[20px] border transition-colors ${
                    isOpen
                      ? 'bg-[#FAF8F5] border-[#D9CFC2]'
                      : 'bg-white border-[#EAE4DC] hover:border-[#D9CFC2]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52] rounded-[20px]"
                  >
                    <span className="font-sans text-[15px] sm:text-[15.5px] font-semibold text-[#262936]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5B6170] shrink-0 transition-transform duration-250 ${
                        isOpen ? 'rotate-180 text-[#D96B52]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-[14.5px] leading-[1.65] text-[#5B6170] animate-panel-enter">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="bg-[#FAF8F5] border-t border-[#EAE4DC] pt-14 pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EAE4DC]">
            {/* Brand summary */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <BrandMark className="w-9 h-9" />
                <span className="font-serif text-[21px] font-semibold text-[#262936]">
                  {BRAND_CONFIG.name}
                </span>
              </div>
              <p className="text-[14px] leading-[1.65] text-[#5B6170] max-w-[42ch]">
                {BRAND_CONFIG.tagline}
              </p>
              <div className="flex items-start gap-2 text-[13.5px] text-[#5B6170]">
                <MapPin className="w-4 h-4 text-[#D96B52] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.address}</span>
              </div>
            </div>

            {/* Kitchen Timings */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-[13px] font-bold tracking-wide text-[#262936]">
                Kitchen Timings
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#5B6170] tabular-nums">
                <li>Breakfast: {BRAND_CONFIG.kitchenTimings.breakfast}</li>
                <li>Lunch: {BRAND_CONFIG.kitchenTimings.lunch}</li>
                <li>Dinner: {BRAND_CONFIG.kitchenTimings.dinner}</li>
                <li className="text-[#4F776B] font-medium pt-1">
                  Lunch cutoff: {BRAND_CONFIG.lunchCutoffLabel}
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-sans text-[13px] font-bold tracking-wide text-[#262936]">
                Explore
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#5B6170]">
                <li>
                  <a href="#how-it-works" className="hover:text-[#262936] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#weekly-menu" className="hover:text-[#262936] transition-colors">
                    Weekly Menu
                  </a>
                </li>
                <li>
                  <a href="#plans" className="hover:text-[#262936] transition-colors">
                    Subscription Plans
                  </a>
                </li>
                <li>
                  <a href="#delivery-areas" className="hover:text-[#262936] transition-colors">
                    Delivery Areas
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact / WhatsApp */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-sans text-[13px] font-bold tracking-wide text-[#262936]">
                Order &amp; Contact
              </h3>
              <div className="space-y-1.5 text-[13.5px] text-[#262936] font-medium tabular-nums">
                <a
                  href={`tel:${BRAND_CONFIG.whatsappNumber}`}
                  className="flex items-center gap-1.5 hover:text-[#D96B52] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4F776B]" />
                  {BRAND_CONFIG.primaryPhoneDisplay}
                </a>
                <a
                  href={`tel:+918823084433`}
                  className="flex items-center gap-1.5 hover:text-[#D96B52] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4F776B]" />
                  {BRAND_CONFIG.secondaryPhoneDisplay}
                </a>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4F776B] hover:bg-[#3E6055] text-white text-[13px] font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Us
                </a>
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#EAE4DC] bg-white hover:bg-[#FDF0EC] text-[#262936] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Trial Meal
                </button>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#5B6170]">
            <p
              onClick={handleCopyrightTap}
              className="select-none"
            >
              © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
            </p>
            <p>Homemade Meals for Your Everyday Needs · Bhopal, MP</p>
          </div>
        </div>
      </footer>
    </>
  );
}
