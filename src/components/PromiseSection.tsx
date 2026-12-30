import { Heart, Leaf, Sparkles, Clock } from 'lucide-react';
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
    iconBg: 'bg-[#EDF3F1]',
    iconColor: 'text-[#4F776B]',
    labelColor: 'text-[#4F776B]',
  },
  {
    number: '02',
    title: 'Fresh Local Ingredients & Less Oil',
    description:
      'We buy seasonal sabzi fresh every morning, hand-grind basic home spices, and cook with light oil and zero artificial colors — so it never feels heavy.',
    highlight: 'Second Heart · Taste',
    icon: Leaf,
    iconBg: 'bg-[#F4E4C1]/65',
    iconColor: 'text-[#8C6A22]',
    labelColor: 'text-[#8C6A22]',
  },
  {
    number: '03',
    title: 'On-Time Hot Delivery Across Bhopal',
    description:
      'Your lunch arrives warm right before your break and dinner reaches on schedule every evening — with effortless WhatsApp pausing whenever plans change.',
    highlight: 'Third Heart · Care',
    icon: Clock,
    iconBg: 'bg-[#FDF0EC]',
    iconColor: 'text-[#D96B52]',
    labelColor: 'text-[#D96B52]',
  },
];

const HOW_STEPS = [
  {
    step: '1',
    title: 'Pick Your Meal Plan',
    detail: 'Choose a 3-Day Trial, Weekly Flexible, or Monthly Saver for Lunch, Dinner, or Both.',
  },
  {
    step: '2',
    title: 'Confirm on WhatsApp',
    detail: 'Share your Bhopal area, start date, and spice or Jain preference in under a minute.',
  },
  {
    step: '3',
    title: 'Enjoy Hot Ghar Ka Khana',
    detail: 'Relax while we cook fresh daily and deliver hot to your home, hostel, or office desk.',
  },
];

export function PromiseSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 border-t border-[#EAE4DC]/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#4F776B] mb-2">
            The Three Hearts Promise
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[40px] font-semibold text-[#262936] leading-[1.16]"
            style={{ textWrap: 'balance' }}
          >
            Three simple promises inside every dabba we send out
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#5B6170]">
            Good food brings people together. That is why every tiffin from Three Hearts Kitchen is
            cooked the way we serve our own family in Bhopal.
          </p>
        </RevealSection>

        {/* 3-Column Promise Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <RevealSection key={pillar.number} delayMs={idx * 90}>
                <article className="h-full bg-white border border-[#EAE4DC] rounded-[22px] p-7 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center`}
                    >
                      <Icon className={`w-5 h-5 ${pillar.iconColor}`} />
                    </div>
                    <span className="font-serif text-[22px] font-medium text-[#C8BFAF] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <p className={`text-[12.5px] font-semibold mb-1.5 ${pillar.labelColor}`}>
                    {pillar.highlight}
                  </p>
                  <h3 className="font-serif text-[22px] font-semibold text-[#262936] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5B6170]">
                    {pillar.description}
                  </p>
                </article>
              </RevealSection>
            );
          })}
        </div>

        {/* Visual Story Strip: How It Works + Steel Dabba Photo */}
        <RevealSection className="mt-12 bg-white border border-[#EAE4DC] rounded-[24px] overflow-hidden shadow-warm-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-h-[260px] lg:min-h-full relative overflow-hidden">
              <SafeImage
                src={MEDIA_ASSETS.steelDabba}
                alt="Sanitized three-tier stainless steel tiffin dabba beside freshly folded whole-wheat tawa rotis in cotton cloth, dal fry, and seasonal sabzi"
                className="w-full h-full object-cover"
                fallbackLabel="Three-Tier Steel Dabba"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#D96B52] mb-2">
                <Heart className="w-4 h-4 fill-[#D96B52]/20" />
                How It Works
              </div>
              <h3 className="font-serif text-[26px] sm:text-[30px] font-semibold text-[#262936] leading-tight">
                Fresh meals on autopilot, zero kitchen stress
              </h3>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {HOW_STEPS.map((item) => (
                  <div key={item.step} className="space-y-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#EAE4DC] font-serif text-[15px] font-semibold text-[#D96B52] tabular-nums">
                      {item.step}
                    </span>
                    <h4 className="font-sans text-[15px] font-semibold text-[#262936]">
                      {item.title}
                    </h4>
                    <p className="text-[13.5px] leading-[1.6] text-[#5B6170]">{item.detail}</p>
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
