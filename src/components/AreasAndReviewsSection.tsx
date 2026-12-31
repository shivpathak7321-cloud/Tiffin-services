import { useState } from 'react';
import { ArrowRight, Clock, MapPin, MessageCircle, Quote, Star } from 'lucide-react';
import {
  BRAND_CONFIG,
  DELIVERY_AREAS,
  DELIVERY_AREA_INFO,
  TESTIMONIALS,
} from '../config/kitchen';
import { buildAreaCheckWhatsAppUrl } from '../utils/orderUtils';
import { RevealSection } from './RevealSection';

interface AreasAndReviewsSectionProps {
  onBookInArea: (area: string) => void;
}

const AVATAR_TONES = [
  'bg-[#FCEEE9] text-[#C8563E]',
  'bg-[#EBF2F0] text-[#3F695C]',
  'bg-[#F4E4C1]/80 text-[#7E5D1A]',
];

function getInitials(name: string): string {
  const parts = name
    .replace(/&/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AreasAndReviewsSection({ onBookInArea }: AreasAndReviewsSectionProps) {
  const [selectedArea, setSelectedArea] = useState<(typeof DELIVERY_AREAS)[number]>('MP Nagar');
  const [customArea, setCustomArea] = useState('');

  const areaDetails = DELIVERY_AREA_INFO[selectedArea];
  const checkUrl = buildAreaCheckWhatsAppUrl(customArea, BRAND_CONFIG.whatsappNumber);

  return (
    <>
      {/* Interactive Bhopal Service Areas Section */}
      <section id="delivery-areas" className="py-16 sm:py-22 bg-white border-t border-[#E8E0D5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Heading + Live Area Pills */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3F695C] mb-3">
                  Bhopal Delivery Network
                </p>
                <h2 className="font-serif text-[28px] sm:text-[36px] font-semibold text-[#222530] leading-tight">
                  Delivering hot tiffins across 12 Bhopal neighborhoods
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#525866] max-w-[54ch]">
                  Dispatched daily from our Ayodhya Bypass kitchen (Village Damkheda, Bhopal City
                  East). Tap your locality to see its delivery window.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Bhopal delivery localities">
                {DELIVERY_AREAS.map((area) => {
                  const active = selectedArea === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setSelectedArea(area)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-[13.5px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#222530] border-[#222530] text-white shadow-warm-sm'
                          : 'bg-[#FAF8F5] hover:bg-[#EBF2F0] border-[#E8E0D5] hover:border-[#3F695C]/40 text-[#222530]'
                      }`}
                    >
                      <MapPin className={`w-3.5 h-3.5 ${active ? 'text-[#F4E4C1]' : 'text-[#C8563E]'}`} />
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Selected Locality Detail Card + Custom Locality Check */}
            <div className="lg:col-span-5 space-y-4">
              <div
                key={selectedArea}
                className="bg-[#FAF8F5] border border-[#E8E0D5] rounded-[24px] p-6 shadow-warm-sm animate-panel-enter"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#3F695C]">
                      {areaDetails.zone}
                    </p>
                    <h3 className="font-serif text-[25px] font-semibold text-[#222530] mt-0.5">
                      {selectedArea}
                    </h3>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EBF2F0] text-[#3F695C] text-[11.5px] font-semibold">
                    Daily Route
                  </span>
                </div>

                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#525866]">
                  {areaDetails.note}
                </p>

                <div className="mt-4 pt-4 border-t border-dashed border-[#D6CBB9] grid grid-cols-2 gap-3 text-[12.5px]">
                  <div className="bg-white border border-[#E8E0D5] rounded-xl px-3 py-2.5">
                    <span className="inline-flex items-center gap-1 text-[#525866] font-medium">
                      <Clock className="w-3 h-3 text-[#C8563E]" /> Lunch
                    </span>
                    <p className="font-semibold text-[#222530] mt-0.5 tabular-nums">
                      {areaDetails.lunchWindow}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E8E0D5] rounded-xl px-3 py-2.5">
                    <span className="inline-flex items-center gap-1 text-[#525866] font-medium">
                      <Clock className="w-3 h-3 text-[#3F695C]" /> Dinner
                    </span>
                    <p className="font-semibold text-[#222530] mt-0.5 tabular-nums">
                      {areaDetails.dinnerWindow}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookInArea(selectedArea)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#C8563E] hover:bg-[#B14630] text-white text-[14px] font-semibold shadow-cta transition-all cursor-pointer"
                >
                  Book Tiffin in {selectedArea}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Don't see your locality? Quick WhatsApp check */}
              <div className="flex items-center gap-2 bg-[#FAF8F5] border border-[#E8E0D5] rounded-full p-1.5 pl-4">
                <input
                  type="text"
                  value={customArea}
                  onChange={(e) => setCustomArea(e.target.value)}
                  placeholder="Another Bhopal locality? Type here..."
                  aria-label="Check delivery for another Bhopal locality"
                  className="flex-1 min-w-0 bg-transparent text-[13px] text-[#222530] placeholder:text-[#787F8C] focus:outline-none"
                />
                <a
                  href={checkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3F695C] hover:bg-[#2F5247] text-white text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Check
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Customer Testimonials Grid */}
      <section id="reviews" className="py-16 sm:py-24 bg-[#F4EFE6]/55 border-t border-[#E8E0D5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#C8563E] mb-3">
                Loved Across Bhopal
              </p>
              <h2
                className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#222530] leading-[1.14] tracking-[-0.015em]"
                style={{ textWrap: 'balance' }}
              >
                Stories from students, professionals &amp; families
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#525866]">
                Consistent taste, soft rotis, and punctual dabbas — here is what our regular Bhopal
                subscribers say.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 bg-white border border-[#E8E0D5] rounded-2xl px-4 py-3 shadow-warm-sm self-start shrink-0">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D6A146] fill-[#E3A93A]" />
                ))}
              </div>
              <div className="text-[13px] leading-tight">
                <p className="font-bold text-[#222530] tabular-nums">4.9 / 5 Average</p>
                <p className="text-[#525866] text-[12px]">Regular Bhopal subscribers</p>
              </div>
            </div>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((review, idx) => (
              <RevealSection key={review.name} delayMs={idx * 80} className="h-full">
                <article className="h-full bg-white border border-[#E8E0D5] rounded-[24px] p-7 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 text-[#D6A146] fill-[#E3A93A]"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#E5DAC8]" aria-hidden="true" />
                  </div>

                  <p className="text-[14.5px] leading-[1.72] text-[#222530] flex-1">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#EFE8DC] flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 ${
                        AVATAR_TONES[idx % AVATAR_TONES.length]
                      }`}
                    >
                      {getInitials(review.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-[17.5px] font-semibold text-[#222530] leading-tight">
                        {review.name}
                      </p>
                      <p className="text-[12px] text-[#525866] mt-0.5 leading-snug">
                        {review.role} · {review.area}
                      </p>
                      <p className="text-[11.5px] font-semibold text-[#3F695C] mt-0.5">
                        {review.planUsed}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
