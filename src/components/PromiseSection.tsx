import { Clock, Heart, Leaf, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/kitchen';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    number: '01',
    title: 'Spotless Home Hygiene',
    description:
      'Every dabba is prepared in a clean, sanitized home kitchen at Ayodhya Bypass using RO-purified water, covered prep stations, and sealed food-grade containers.',
    highlight: 'First Heart · Hygiene',
    icon: Sparkles,
    iconBg: 'bg-[#EBF2F0]',
    iconColor: 'text-[#3F695C]',
    labelColor: 'text-[#3F695C]',
    heartColor: 'fill-[#3F695C] text-[#3F695C]',
  },
  {
    number: '02',
    title: 'Fresh Ingredients & Less Oil',
    description:
      'We buy seasonal sabzi fresh every morning, hand-grind basic home spices, and cook with light oil and zero artificial colors — so it never feels heavy.',
    highlight: 'Second Heart · Taste',
    icon: Leaf,
    iconBg: 'bg-[#F4E4C1]/70',
    iconColor: 'text-[#7E5D1A]',
    labelColor: 'text-[#7E5D1A]',
    heartColor: 'fill-[#D6A146] text-[#D6A146]',
  },
  {
    number: '03',
    title: 'On-Time Hot Bhopal Delivery',
    description:
      'Your lunch arrives warm right before your break and dinner reaches on schedule every evening — with effortless WhatsApp pausing whenever plans change.',
    highlight: 'Third Heart · Care',
    icon: Clock,
    iconBg: 'bg-[#FCEEE9]',
    iconColor: 'text-[#C8563E]',
    labelColor: 'text-[#C8563E]',
    heartColor: 'fill-[#C8563E] text-[#C8563E]',
  },
];

const HOW_STEPS = [
  {
    step: '1',
    title: 'Pick Your Meal Plan',
    detail: 'Start with a 3-Day Trial, Weekly Flexible, or Monthly Saver for Lunch, Dinner, or Both.',
  },
  {
    step: '2',
    title: 'Confirm on WhatsApp',
    detail: 'Share your Bhopal area, start date, and spice or Jain preference in under a minute.',
  },
  {
    step: '3',
    title: 'Enjoy Hot Ghar Ka Khana',
    detail: 'Relax while we cook fresh daily and deliver warm to your home, hostel, or office desk.',
  },
];

export function PromiseSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#F4EFE6]/55 border-t border-[#E8E0D5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-2xl">
          <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3F695C] mb-3">
            The Three Hearts Promise
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#222530] leading-[1.14] tracking-[-0.015em]"
            style={{ textWrap: 'balance' }}
          >
            Three simple promises inside every dabba we send out
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#525866]">
            Good food brings people together. That is why every tiffin from Three Hearts Kitchen is
            cooked the way we serve our own family in Bhopal.
          </p>
        </RevealSection>

        {/* 3-Column Promise Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <RevealSection key={pillar.number} delayMs={idx * 80} className="h-full">
                <article className="h-full bg-white border border-[#E8E0D5] rounded-[24px] p-7 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center`}
                    >
                      <Icon className={`w-5 h-5 ${pillar.iconColor}`} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className={`w-3.5 h-3.5 ${pillar.heartColor}`} aria-hidden="true" />
                      <span className="font-serif text-[21px] font-medium text-[#BFB4A2] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                  </div>
                  <p className={`text-[12.5px] font-semibold mb-1.5 ${pillar.labelColor}`}>
                    {pillar.highlight}
                  </p>
                  <h3 className="font-serif text-[22px] font-semibold text-[#222530] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#525866] flex-1">
                    {pillar.description}
                  </p>
                </article>
              </RevealSection>
            );
          })}
        </div>

        {/* Visual Story Strip: How It Works + Steel Dabba Photo */}
        <RevealSection className="mt-12 bg-white border border-[#E8E0D5] rounded-[26px] overflow-hidden shadow-warm-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[260px] lg:min-h-full relative overflow-hidden">
              <SafeImage
                src={MEDIA_ASSETS.steelDabba}
                alt="Sanitized three-tier stainless steel tiffin dabba beside freshly folded whole-wheat tawa rotis wrapped in cotton cloth, dal fry, and seasonal sabzi"
                className="w-full h-full object-cover"
                fallbackLabel="Three-Tier Steel Dabba"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-11 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#C8563E] mb-2.5">
                <Heart className="w-3.5 h-3.5 fill-[#C8563E]/25" />
                How It Works
              </div>
              <h3 className="font-serif text-[27px] sm:text-[32px] font-semibold text-[#222530] leading-tight">
                Fresh meals on autopilot, <em className="italic font-medium">zero</em> kitchen stress
              </h3>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
                {HOW_STEPS.map((item) => (
                  <div key={item.step} className="space-y-2.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#D6CBB9] font-serif text-[16px] font-semibold text-[#C8563E] tabular-nums shadow-xs">
                      {item.step}
                    </span>
                    <h4 className="font-sans text-[15px] font-semibold text-[#222530]">
                      {item.title}
                    </h4>
                    <p className="text-[13.5px] leading-[1.62] text-[#525866]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
