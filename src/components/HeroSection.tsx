import { ArrowRight, ShieldCheck, Star, UtensilsCrossed } from 'lucide-react';
import { DELIVERY_AREAS, MEDIA_ASSETS } from '../config/kitchen';
import { formatInr, getLowestPerMealRate } from '../utils/orderUtils';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExplorePlans: () => void;
  onSeeMenu: () => void;
}

export function HeroSection({ onExplorePlans, onSeeMenu }: HeroSectionProps) {
  const lowestRate = getLowestPerMealRate();

  return (
    <section
      id="top"
      className="relative overflow-x-clip paper-grain pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#F4E4C1]/32 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[380px] h-[380px] rounded-full bg-[#3F695C]/8 blur-3xl -z-10"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Understated editorial eyebrow — clean, zero biscuit-pill clutter */}
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#3F695C]">
              <span
                className="inline-block w-3 h-3 rounded-[2px] border-[1.4px] border-[#3F695C] p-[2px] shrink-0"
                aria-hidden="true"
              >
                <span className="block w-full h-full rounded-full bg-[#3F695C]" />
              </span>
              Pure Veg Home Kitchen · Bhopal
            </p>

            <div className="space-y-4">
              <h1
                className="font-serif font-semibold text-[#222530] leading-[1.08] tracking-[-0.02em]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.5vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                <em className="font-medium italic text-[#C8563E]">Ghar jaisa</em> khana in Bhopal,
                cooked with love
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#525866] max-w-[52ch]">
                Soft tawa rotis, slow-simmered dal, fresh seasonal sabzi, and Sunday specials —
                delivered hot from our Ayodhya Bypass kitchen to{' '}
                <span className="text-[#222530] font-medium">
                  MP Nagar, Arera Colony, Indrapuri, Kolar Road &amp; BHEL
                </span>
                .
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <button
                type="button"
                id="hero-explore-plans"
                onClick={onExplorePlans}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C8563E] hover:bg-[#B14630] text-white text-[15px] font-semibold transition-all duration-200 shadow-cta hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8563E]"
              >
                Explore Plans · From {formatInr(lowestRate)}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                id="hero-see-menu"
                onClick={onSeeMenu}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F4EFE6] text-[#222530] border border-[#E8E0D5] text-[15px] font-semibold transition-all duration-200 shadow-warm-sm hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3F695C]"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#3F695C]" />
                See Today&apos;s Menu
              </button>
            </div>

            {/* Quiet unboxed dietary & service reassurance */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[13px] text-[#525866]">
              <span className="font-medium text-[#222530]">Less Oil &amp; Home Spices</span>
              <span aria-hidden="true" className="text-[#D6CBB9]">•</span>
              <span>Jain Option Daily</span>
              <span aria-hidden="true" className="text-[#D6CBB9]">•</span>
              <span>Free Doorstep Delivery</span>
              <span aria-hidden="true" className="text-[#D6CBB9]">•</span>
              <span>Zero Auto-Renewal</span>
            </div>
          </div>

          {/* Right Column: Unobstructed Editorial Thali Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[26px] overflow-hidden border border-[#E8E0D5] bg-white shadow-warm-lg aspect-[4/3]">
              <SafeImage
                src={MEDIA_ASSETS.heroThali}
                alt="Freshly cooked homemade Indian tiffin thali with soft tawa rotis, yellow dal tadka, aloo gobhi, steamed basmati rice, salad, papad, and mango pickle beside a stainless steel dabba"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                fallbackLabel="Three Hearts Home Thali"
                fetchPriority="high"
              />
              {/* Bottom editorial scrim kept subtle & crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#222530]/78 via-[#222530]/28 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-serif text-[18px] sm:text-[20px] font-medium leading-tight">
                    Today&apos;s Homemade Dabba
                  </p>
                  <p className="text-[12.5px] text-white/90 mt-0.5 leading-snug">
                    Dal Tadka · Seasonal Sabzi · Tawa Roti · Rice · Salad
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center text-[12.5px] font-semibold bg-[#F4E4C1] text-[#222530] px-3 py-1.5 rounded-full shadow-warm-sm tabular-nums shrink-0">
                  From {formatInr(lowestRate)}/meal
                </span>
              </div>
            </div>

            {/* Clean un-occluding metadata row on mobile and desktop */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:mt-5">
              <div className="bg-white border border-[#E8E0D5] rounded-[18px] px-4 py-3 shadow-warm-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F4E4C1]/70 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-[#B57B1C] fill-[#E3A93A]" />
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#222530] leading-tight tabular-nums">
                    4.9★ Rated in Bhopal
                  </p>
                  <p className="text-[12px] text-[#525866] mt-0.5">
                    Home-style consistency
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E8E0D5] rounded-[18px] px-4 py-3 shadow-warm-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EBF2F0] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#3F695C]" />
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#222530] leading-tight">
                    Hygiene First
                  </p>
                  <p className="text-[12px] text-[#525866] mt-0.5">
                    Sealed &amp; steel dabba options
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Proof Strip */}
        <div className="mt-12 sm:mt-14 pt-7 border-t border-[#E8E0D5] grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          <div>
            <p className="font-serif text-[26px] sm:text-[28px] font-semibold text-[#222530] leading-none tabular-nums">
              {formatInr(lowestRate)}
            </p>
            <p className="mt-1.5 text-[13px] text-[#525866]">
              Per meal on Monthly Both plan
            </p>
          </div>
          <div>
            <p className="font-serif text-[26px] sm:text-[28px] font-semibold text-[#222530] leading-none tabular-nums">
              {DELIVERY_AREAS.length} Zones
            </p>
            <p className="mt-1.5 text-[13px] text-[#525866]">
              Delivered hot across Bhopal daily
            </p>
          </div>
          <div>
            <p className="font-serif text-[26px] sm:text-[28px] font-semibold text-[#222530] leading-none">
              3 Diets
            </p>
            <p className="mt-1.5 text-[13px] text-[#525866]">
              Classic, Jain &amp; Low-Oil swaps
            </p>
          </div>
          <div>
            <p className="font-serif text-[26px] sm:text-[28px] font-semibold text-[#222530] leading-none">
              Sunday Feast
            </p>
            <p className="mt-1.5 text-[13px] text-[#525866]">
              Kheer, Pudi &amp; Chole Bhature free
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
