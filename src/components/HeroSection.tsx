import { ArrowRight, ShieldCheck, Star, UtensilsCrossed } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/kitchen';
import { getKitchenStatus } from '../utils/orderUtils';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExplorePlans: () => void;
  onSeeMenu: () => void;
}

export function HeroSection({ onExplorePlans, onSeeMenu }: HeroSectionProps) {
  const status = getKitchenStatus();

  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-24"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#F4E4C1]/35 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[380px] h-[380px] rounded-full bg-[#4F776B]/8 blur-3xl -z-10"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live Bhopal Kitchen Status */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE4DC] shadow-warm-sm max-w-full">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#4F776B] shrink-0 animate-live-pulse"
                aria-hidden="true"
              />
              <span className="text-[12.5px] font-medium text-[#262936] leading-snug">
                {status.label}
              </span>
            </div>

            <div className="space-y-4">
              <h1
                className="font-serif font-semibold text-[#262936] leading-[1.1] tracking-[-0.015em]"
                style={{
                  fontSize: 'clamp(2.3rem, 4.4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Ghar Jaisa Khana in Bhopal, Made with Love
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#5B6170] max-w-[54ch]">
                Freshly cooked vegetarian tiffins with soft tawa rotis, seasonal sabzi, dal, and
                Sunday specials — delivered hot from our Ayodhya Bypass kitchen to{' '}
                <span className="text-[#262936] font-medium">
                  MP Nagar, Arera Colony, Indrapuri, Kolar Road &amp; BHEL
                </span>
                .
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExplorePlans}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D96B52] hover:bg-[#C25A42] text-white text-[15px] font-semibold transition-all duration-200 shadow-[0_10px_24px_rgba(217,107,82,0.25)] hover:shadow-[0_14px_28px_rgba(217,107,82,0.32)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D96B52]"
              >
                Explore Plans
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onSeeMenu}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF8F5] text-[#262936] border border-[#EAE4DC] text-[15px] font-semibold transition-all duration-200 shadow-warm-sm hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4F776B]"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#4F776B]" />
                See Weekly Menu
              </button>
            </div>

            {/* Quiet unboxed trust metadata */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[13.5px] text-[#5B6170]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4F776B] whitespace-nowrap">
                <span className="inline-block w-2.5 h-2.5 rounded-[2px] border border-[#4F776B] p-[1.5px]">
                  <span className="block w-full h-full rounded-full bg-[#4F776B]" />
                </span>
                100% Pure Veg
              </span>
              <span className="whitespace-nowrap">Less Oil &amp; Home Spices</span>
              <span className="whitespace-nowrap">Jain Option Daily</span>
              <span className="whitespace-nowrap">Free Delivery</span>
            </div>
          </div>

          {/* Right Column: Editorial Thali Photo + Floating Trust Cards */}
          <div className="lg:col-span-6 relative pb-4 sm:pb-6">
            <div className="relative rounded-[24px] overflow-hidden border border-[#EAE4DC] bg-white shadow-warm-lg aspect-[4/3]">
              <SafeImage
                src={MEDIA_ASSETS.heroThali}
                alt="Freshly cooked homemade Indian tiffin thali with soft tawa rotis, yellow dal tadka, aloo gobhi, steamed basmati rice, salad, papad, and mango pickle in a stainless steel dabba"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                fallbackLabel="Three Hearts Home Thali"
              />
              {/* Price tag cleanly positioned at top-right away from floating cards */}
              <span className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 inline-flex items-center text-[12px] font-semibold bg-[#F4E4C1]/95 backdrop-blur-sm text-[#262936] px-3 py-1.5 rounded-full shadow-warm-sm tabular-nums">
                From ₹76 / meal
              </span>
              {/* Subtle warm bottom scrim for contrast behind caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#262936]/70 via-[#262936]/25 to-transparent"
              />
              <div className="absolute bottom-4 left-5 sm:max-w-[56%] text-white pr-4 sm:pr-0">
                <p className="font-serif text-[18px] font-medium leading-tight">
                  Today&apos;s Homemade Dabba
                </p>
                <p className="text-[12.5px] text-white/92 mt-0.5 leading-snug">
                  Dal Tadka · Sabzi · Tawa Roti · Rice · Salad
                </p>
              </div>
            </div>

            {/* Floating Glassmorphic Card 1 — Rating */}
            <div className="animate-float-slow absolute top-3 left-3 sm:-top-5 sm:-left-5 bg-white/94 backdrop-blur-md border border-[#EAE4DC] rounded-[18px] px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-warm-md flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F4E4C1]/70 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#B57B1C] fill-[#E3A93A]" />
              </div>
              <div>
                <p className="text-[13px] sm:text-[14px] font-bold text-[#262936] leading-tight tabular-nums">
                  4.9★ Rated in Bhopal
                </p>
                <p className="text-[11.5px] sm:text-[12px] text-[#5B6170] mt-0.5">
                  100% Home-Style Taste
                </p>
              </div>
            </div>

            {/* Floating Glassmorphic Card 2 — Hygiene */}
            <div className="animate-float-delayed hidden sm:flex absolute bottom-0 -right-3 lg:-right-4 bg-white/94 backdrop-blur-md border border-[#EAE4DC] rounded-[18px] px-4 py-3 shadow-warm-md items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EDF3F1] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#4F776B]" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#262936] leading-tight">
                  FSSAI Standard Hygiene
                </p>
                <p className="text-[12px] text-[#5B6170] mt-0.5">Freshly Sealed &amp; Hot Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
