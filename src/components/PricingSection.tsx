import { Check, Sparkles } from 'lucide-react';
import {
  SUBSCRIPTION_PLANS,
  type MealSlot,
  type PlanId,
} from '../config/kitchen';
import { calculateSavingsPercent, formatInr } from '../utils/orderUtils';
import { RevealSection } from './RevealSection';

interface PricingSectionProps {
  selectedMealSlot: MealSlot;
  onMealSlotChange: (slot: MealSlot) => void;
  onSelectPlan: (planId: PlanId) => void;
}

const SLOT_OPTIONS: { id: MealSlot; label: string }[] = [
  { id: 'lunch', label: 'Lunch Only' },
  { id: 'dinner', label: 'Dinner Only' },
  { id: 'both', label: 'Both (Lunch + Dinner)' },
];

export function PricingSection({
  selectedMealSlot,
  onMealSlotChange,
  onSelectPlan,
}: PricingSectionProps) {
  return (
    <section id="plans" className="py-16 sm:py-24 border-t border-[#EAE4DC]/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-2xl mx-auto">
          <p className="text-[13px] font-semibold tracking-wide text-[#D96B52] mb-2">
            Transparent Plans
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#262936] leading-[1.14]"
            style={{ textWrap: 'balance' }}
          >
            Simple homemade pricing in Bhopal
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#5B6170]">
            No delivery surprises or hidden packaging fees. Pause any meal on WhatsApp before the
            cutoff and carry your balance forward.
          </p>

          {/* Animated Toggle Switch */}
          <div
            role="group"
            aria-label="Select meal slot"
            className="mt-8 inline-flex flex-wrap justify-center items-center gap-1 p-1.5 bg-white border border-[#EAE4DC] rounded-full shadow-warm-sm"
          >
            {SLOT_OPTIONS.map((option) => {
              const active = selectedMealSlot === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onMealSlotChange(option.id)}
                  aria-pressed={active}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52] ${
                    active
                      ? 'bg-[#262936] text-white shadow-sm'
                      : 'text-[#5B6170] hover:text-[#262936]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* 3 Pricing Plan Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const isPopular = plan.id === 'monthly';
            const price = plan.prices[selectedMealSlot];
            const regularPrice = plan.regularPrices?.[selectedMealSlot];
            const savingsPercent = calculateSavingsPercent(price, regularPrice);
            const approxMeals =
              selectedMealSlot === 'both'
                ? plan.id === 'trial'
                  ? 6
                  : plan.id === 'weekly'
                  ? 14
                  : 60
                : plan.id === 'trial'
                ? 3
                : plan.id === 'weekly'
                ? 7
                : 30;
            const perMeal = Math.round(price / approxMeals);

            return (
              <RevealSection key={plan.id} delayMs={idx * 90} className="h-full">
                <article
                  className={`relative h-full rounded-[24px] p-7 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                    isPopular
                      ? 'bg-white border-2 border-[#D96B52] shadow-[0_18px_44px_rgba(217,107,82,0.12)]'
                      : 'bg-white border border-[#EAE4DC] shadow-warm-sm hover:shadow-warm-md'
                  }`}
                >
                  {plan.highlight && (
                    <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4E4C1] text-[#262936] text-[12px] font-semibold mb-4">
                      <Sparkles className="w-3.5 h-3.5 text-[#8C6A22]" />
                      {plan.highlight}
                    </div>
                  )}

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[25px] font-semibold text-[#262936]">
                      {plan.name}
                    </h3>
                    <span className="text-[12.5px] font-semibold text-[#5B6170] shrink-0">
                      {plan.durationLabel}
                    </span>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.6] text-[#5B6170]">
                    {plan.subtitle}
                  </p>

                  {/* Dynamic Price Block */}
                  <div className="mt-6 pb-6 border-b border-[#EAE4DC]">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span
                        key={`${plan.id}-${selectedMealSlot}`}
                        className="font-serif text-[40px] font-semibold text-[#262936] leading-none tabular-nums animate-panel-enter"
                      >
                        {formatInr(price)}
                      </span>
                      {regularPrice && regularPrice > price && (
                        <span className="text-[16px] text-[#8E93A1] line-through tabular-nums">
                          {formatInr(regularPrice)}
                        </span>
                      )}
                      {savingsPercent > 0 && (
                        <span className="text-[12.5px] font-semibold text-[#4F776B]">
                          Save {savingsPercent}%
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] font-medium text-[#5B6170] tabular-nums">
                      {plan.mealsCount[selectedMealSlot]} · approx. {formatInr(perMeal)} per meal
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#262936]"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EDF3F1] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#4F776B] stroke-[2.5]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`mt-8 w-full py-3.5 px-6 rounded-full text-[14.5px] font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D96B52] ${
                      isPopular
                        ? 'bg-[#D96B52] hover:bg-[#C25A42] text-white shadow-[0_8px_20px_rgba(217,107,82,0.25)] hover:shadow-[0_12px_26px_rgba(217,107,82,0.32)]'
                        : 'bg-[#FAF8F5] hover:bg-[#262936] text-[#262936] hover:text-white border border-[#EAE4DC] hover:border-[#262936]'
                    }`}
                  >
                    {plan.id === 'trial' ? 'Book 3-Day Trial' : `Select ${plan.name.split(' ')[0]} Plan`}
                  </button>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
