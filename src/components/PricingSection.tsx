import { useState } from 'react';
import { Briefcase, Calculator, Check, ChevronDown, GraduationCap, Home, Sparkles } from 'lucide-react';
import {
  PERSONA_PRESETS,
  PLAN_COMPARISON_ROWS,
  SUBSCRIPTION_PLANS,
  type MealSlot,
  type PlanId,
} from '../config/kitchen';
import {
  calculateMonthlySavings,
  calculateSavingsPercent,
  formatInr,
  getPerMealRate,
} from '../utils/orderUtils';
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

const PERSONA_ICONS = {
  student: GraduationCap,
  office: Briefcase,
  family: Home,
};

export function PricingSection({
  selectedMealSlot,
  onMealSlotChange,
  onSelectPlan,
}: PricingSectionProps) {
  const [activePersona, setActivePersona] = useState<'student' | 'office' | 'family' | null>(null);
  const [outsideMealCost, setOutsideMealCost] = useState(180);
  const [showCompare, setShowCompare] = useState(false);

  const selectedPreset = PERSONA_PRESETS.find((p) => p.id === activePersona);
  const savingsStats = calculateMonthlySavings(selectedMealSlot, outsideMealCost);

  const handlePersonaSelect = (id: 'student' | 'office' | 'family') => {
    const preset = PERSONA_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setActivePersona(id);
    onMealSlotChange(preset.slot);
  };

  return (
    <section id="plans" className="py-16 sm:py-24 bg-[#FAF8F5] paper-grain border-t border-[#E8E0D5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-2xl mx-auto">
          <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#C8563E] mb-3">
            Transparent Plans
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#222530] leading-[1.14] tracking-[-0.015em]"
            style={{ textWrap: 'balance' }}
          >
            Simple homemade pricing in Bhopal
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#525866]">
            No delivery surprises or hidden packaging fees. Pause any meal on WhatsApp before the
            cutoff and carry your balance forward.
          </p>

          {/* Persona Quick Finder */}
          <div className="mt-7 flex flex-wrap justify-center items-center gap-2">
            <span className="text-[12.5px] font-medium text-[#525866] mr-1">Best plan for:</span>
            {PERSONA_PRESETS.map((preset) => {
              const Icon = PERSONA_ICONS[preset.id];
              const isSelected = activePersona === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePersonaSelect(preset.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#EBF2F0] border-[#3F695C]/45 text-[#222530]'
                      : 'bg-white border-[#E8E0D5] text-[#525866] hover:text-[#222530] hover:border-[#D6CBB9]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#3F695C]' : 'text-[#8C8A84]'}`} />
                  {preset.label}
                </button>
              );
            })}
          </div>

          {selectedPreset && (
            <p className="mt-3 text-[13px] text-[#3F695C] font-medium animate-panel-enter">
              {selectedPreset.summary}
            </p>
          )}

          {/* Meal Slot Toggle */}
          <div
            role="group"
            aria-label="Select meal slot"
            className="mt-6 inline-flex flex-nowrap justify-center items-center gap-1 p-1.5 bg-white border border-[#E8E0D5] rounded-full shadow-warm-sm max-w-full"
          >
            {SLOT_OPTIONS.map((option) => {
              const active = selectedMealSlot === option.id;
              return (
                <button
                  key={option.id}
                  id={`pricing-slot-${option.id}`}
                  type="button"
                  onClick={() => {
                    setActivePersona(null);
                    onMealSlotChange(option.id);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 sm:px-5 py-2.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E] ${
                    active
                      ? 'bg-[#222530] text-white shadow-xs'
                      : 'text-[#525866] hover:text-[#222530]'
                  }`}
                >
                  {option.id === 'both' ? (
                    <>
                      <span>Both</span>
                      <span className="hidden sm:inline"> (Lunch + Dinner)</span>
                    </>
                  ) : (
                    option.label
                  )}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* 3 Pricing Plan Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const isPopular = plan.id === 'monthly';
            const isRecommended = selectedPreset?.recommendedPlan === plan.id;
            const price = plan.prices[selectedMealSlot];
            const regularPrice = plan.regularPrices?.[selectedMealSlot];
            const savingsPercent = calculateSavingsPercent(price, regularPrice);
            const perMeal = getPerMealRate(plan.id, selectedMealSlot);

            return (
              <RevealSection key={plan.id} delayMs={idx * 80} className="h-full">
                <article
                  className={`relative h-full rounded-[26px] p-7 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                    isPopular
                      ? 'bg-white border-2 border-[#C8563E] shadow-[0_20px_46px_rgba(200,86,62,0.12)]'
                      : isRecommended
                      ? 'bg-white border-2 border-[#3F695C] shadow-warm-md'
                      : 'bg-white border border-[#E8E0D5] shadow-warm-sm hover:shadow-warm-md'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 min-h-[28px] mb-3">
                    {plan.highlight && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4E4C1] text-[#222530] text-[12px] font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-[#7E5D1A]" />
                        {plan.highlight}
                      </span>
                    )}
                    {isRecommended && !isPopular && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EBF2F0] text-[#3F695C] text-[12px] font-semibold">
                        Picked for {selectedPreset.label}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[25px] font-semibold text-[#222530]">
                      {plan.name}
                    </h3>
                    <span className="text-[12.5px] font-semibold text-[#525866] shrink-0 tabular-nums">
                      {plan.durationLabel}
                    </span>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.62] text-[#525866]">
                    {plan.subtitle}
                  </p>

                  {/* Dynamic Price Block */}
                  <div className="mt-6 pb-6 border-b border-[#E8E0D5]">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span
                        key={`${plan.id}-${selectedMealSlot}`}
                        className="font-serif text-[42px] font-semibold text-[#222530] leading-none tabular-nums animate-panel-enter"
                      >
                        {formatInr(price)}
                      </span>
                      {regularPrice && regularPrice > price && (
                        <span className="text-[16px] text-[#8E93A1] line-through tabular-nums">
                          {formatInr(regularPrice)}
                        </span>
                      )}
                      {savingsPercent > 0 && (
                        <span className="text-[12.5px] font-semibold text-[#3F695C]">
                          Save {savingsPercent}%
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] font-medium text-[#525866] tabular-nums">
                      {plan.mealsCount[selectedMealSlot]} · {formatInr(perMeal)} per meal
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-[#222530]"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EBF2F0] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#3F695C] stroke-[2.5]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    id={`select-plan-${plan.id}`}
                    onClick={() => onSelectPlan(plan.id)}
                    className={`mt-8 w-full py-3.5 px-6 rounded-full text-[14.5px] font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8563E] ${
                      isPopular
                        ? 'bg-[#C8563E] hover:bg-[#B14630] text-white shadow-cta'
                        : 'bg-[#FAF8F5] hover:bg-[#222530] text-[#222530] hover:text-white border border-[#E8E0D5] hover:border-[#222530]'
                    }`}
                  >
                    {plan.id === 'trial'
                      ? 'Book 3-Day Trial'
                      : `Select ${plan.name.split(' ')[0]} Plan`}
                  </button>
                </article>
              </RevealSection>
            );
          })}
        </div>

        {/* Interactive Monthly Savings Calculator */}
        <RevealSection className="mt-10 bg-white border border-[#E8E0D5] rounded-[26px] p-6 sm:p-8 shadow-warm-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#3F695C]">
                <Calculator className="w-4 h-4" />
                Monthly Food App Savings
              </div>
              <h3 className="font-serif text-[25px] sm:text-[28px] font-semibold text-[#222530] leading-tight">
                See how much you save vs ordering outside daily
              </h3>
              <div className="pt-2 space-y-2.5">
                <div className="flex items-center justify-between text-[13.5px]">
                  <label htmlFor="outside-meal-slider" className="font-medium text-[#525866]">
                    Average cost of one food-app / cafe meal
                  </label>
                  <span className="font-bold text-[#222530] tabular-nums">
                    {formatInr(outsideMealCost)} / meal
                  </span>
                </div>
                <input
                  id="outside-meal-slider"
                  type="range"
                  min={120}
                  max={280}
                  step={10}
                  value={outsideMealCost}
                  onChange={(e) => setOutsideMealCost(Number(e.target.value))}
                  className="warm-slider"
                />
                <div className="flex justify-between text-[11.5px] text-[#787F8C] tabular-nums">
                  <span>₹120 (basic thali)</span>
                  <span>₹180 (typical app order)</span>
                  <span>₹280 (restaurant)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E8E0D5] rounded-[22px] p-5 sm:p-6 space-y-4">
              <div className="space-y-2 text-[13.5px]">
                <div className="flex justify-between text-[#525866]">
                  <span>Outside meals ({savingsStats.monthlyMeals}/mo)</span>
                  <span className="line-through tabular-nums font-medium">
                    {formatInr(savingsStats.outsideTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#222530] font-semibold">
                  <span>
                    Three Hearts Monthly ({formatInr(savingsStats.kitchenPerMeal)}/meal)
                  </span>
                  <span className="tabular-nums">{formatInr(savingsStats.kitchenTotal)}</span>
                </div>
              </div>
              <div className="pt-3.5 border-t border-dashed border-[#D6CBB9] flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#3F695C]">
                    You Keep Every Month
                  </p>
                  <p className="font-serif text-[32px] font-semibold text-[#C8563E] leading-none mt-1 tabular-nums">
                    {formatInr(savingsStats.savings)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPlan('monthly')}
                  className="px-4 py-2.5 rounded-full bg-[#222530] hover:bg-[#363B4B] text-white text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  Lock Savings
                </button>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Expandable Side-by-Side Comparison */}
        <div className="mt-7 text-center">
          <button
            type="button"
            id="toggle-plan-compare"
            onClick={() => setShowCompare((prev) => !prev)}
            aria-expanded={showCompare}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E8E0D5] bg-white hover:bg-[#F4EFE6] text-[13.5px] font-semibold text-[#222530] transition-colors cursor-pointer"
          >
            <span>{showCompare ? 'Hide' : 'Compare'} all plan details</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showCompare ? 'rotate-180 text-[#C8563E]' : ''
              }`}
            />
          </button>

          <div className="accordion-panel mt-4 text-left" data-open={showCompare}>
            <div className="accordion-inner">
              <div className="bg-white border border-[#E8E0D5] rounded-[22px] overflow-x-auto shadow-warm-sm">
                <table className="w-full min-w-[560px] text-[13.5px]">
                  <thead>
                    <tr className="bg-[#F4EFE6]/70 border-b border-[#E8E0D5] text-[#222530]">
                      <th className="py-3.5 px-5 font-semibold text-left">Feature</th>
                      <th className="py-3.5 px-4 font-semibold text-center">3-Day Trial</th>
                      <th className="py-3.5 px-4 font-semibold text-center">Weekly</th>
                      <th className="py-3.5 px-4 font-semibold text-center text-[#C8563E]">Monthly Saver</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE8DC]">
                    {PLAN_COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#FAF8F5]/70 transition-colors">
                        <td className="py-3 px-5 text-[#222530] font-medium">{row.feature}</td>
                        <td className="py-3 px-4 text-center text-[#525866]">{row.trial}</td>
                        <td className="py-3 px-4 text-center text-[#525866]">{row.weekly}</td>
                        <td className="py-3 px-4 text-center text-[#3F695C] font-semibold">
                          {row.monthly}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
