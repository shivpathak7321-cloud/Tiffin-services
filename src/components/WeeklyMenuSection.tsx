import { useState } from 'react';
import { Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  MEDIA_ASSETS,
  WEEKLY_MENU_BY_DIET,
  type DayKey,
  type DietFilter,
  type MealDetail,
} from '../config/kitchen';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DIET_OPTIONS: { id: DietFilter; label: string }[] = [
  { id: 'classic', label: 'Classic Home Veg' },
  { id: 'jain', label: 'Jain / No Onion-Garlic' },
  { id: 'light', label: 'Light & Low-Oil' },
];

function getSpiceDots(spice: MealDetail['spice']): number {
  if (spice === 'Mild') return 1;
  if (spice === 'Medium') return 2;
  return 2;
}

interface WeeklyMenuSectionProps {
  onOrderNow: () => void;
}

export function WeeklyMenuSection({ onOrderNow }: WeeklyMenuSectionProps) {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Mon');
  const [dietFilter, setDietFilter] = useState<DietFilter>('classic');

  const currentMenu = WEEKLY_MENU_BY_DIET[dietFilter][selectedDay];
  const meals: MealDetail[] = [currentMenu.breakfast, currentMenu.lunch, currentMenu.dinner];

  return (
    <section id="weekly-menu" className="py-16 sm:py-24 border-t border-[#EAE4DC]/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#D96B52] mb-2">
              Open the Dabba
            </p>
            <h2
              className="font-serif text-[30px] sm:text-[40px] font-semibold text-[#262936] leading-[1.16]"
              style={{ textWrap: 'balance' }}
            >
              Our rotating Monday to Sunday home menu
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#5B6170]">
              Peek inside every day&apos;s tiffin before you subscribe. Switch between Classic,
              Jain, or Light &amp; Low-Oil preparations with zero extra fuss.
            </p>
          </div>

          {/* Dietary Filter Controls */}
          <div
            role="group"
            aria-label="Dietary preference filter"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 bg-white border border-[#EAE4DC] p-1.5 rounded-2xl shadow-warm-sm self-start shrink-0"
          >
            {DIET_OPTIONS.map((option) => {
              const active = dietFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDietFilter(option.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F776B] ${
                    active
                      ? 'bg-[#4F776B] text-white shadow-sm'
                      : 'text-[#5B6170] hover:text-[#262936] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Day Tabs (Mon–Sun) */}
        <div className="mt-9 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Days of the week">
          {DAYS.map((day) => {
            const active = selectedDay === day;
            const isSun = day === 'Sun';
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(day)}
                className={`relative px-5 py-3 rounded-2xl text-[14px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52] ${
                  active
                    ? 'bg-[#D96B52] border-[#D96B52] text-white shadow-[0_8px_20px_rgba(217,107,82,0.22)] -translate-y-0.5'
                    : isSun
                    ? 'bg-[#F4E4C1]/45 border-[#E8D5A8] text-[#262936] hover:bg-[#F4E4C1]/75'
                    : 'bg-white border-[#EAE4DC] text-[#5B6170] hover:text-[#262936] hover:border-[#D9CFC2]'
                }`}
              >
                {day}
                {isSun && !active && (
                  <span className="ml-1.5 text-[11px] font-semibold text-[#8C6A22]">★</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day Content */}
        <div
          key={`${selectedDay}-${dietFilter}`}
          className="mt-6 animate-panel-enter"
          role="tabpanel"
          aria-label={`${currentMenu.fullDay} menu`}
        >
          {/* Day summary bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
            <div className="flex flex-wrap items-center gap-2.5 text-[14px]">
              <h3 className="font-serif text-[24px] font-semibold text-[#262936]">
                {currentMenu.fullDay}
              </h3>
              <span aria-hidden="true" className="text-[#C8BFAF]">·</span>
              <span className="text-[#5B6170] font-medium">{currentMenu.theme}</span>
            </div>
            <button
              type="button"
              onClick={onOrderNow}
              className="text-[13.5px] font-semibold text-[#D96B52] hover:text-[#C25A42] underline underline-offset-4 cursor-pointer"
            >
              Book {currentMenu.fullDay}&apos;s Tiffin →
            </button>
          </div>

          {/* 3-Column Meals Grid (Breakfast, Lunch, Dinner) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {meals.map((meal) => {
              const spiceDots = getSpiceDots(meal.spice);
              return (
                <article
                  key={meal.slotLabel}
                  className={`rounded-[22px] p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-md border ${
                    meal.isSundaySpecial
                      ? 'bg-[#FFFDF8] border-[#E8D09B] shadow-warm-md'
                      : 'bg-white border-[#EAE4DC] shadow-warm-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[12.5px] mb-3">
                    <span
                      className={`font-semibold inline-flex items-center gap-1.5 ${
                        meal.isSundaySpecial ? 'text-[#8C6A22]' : 'text-[#4F776B]'
                      }`}
                    >
                      {meal.isSundaySpecial ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <UtensilsCrossed className="w-3.5 h-3.5" />
                      )}
                      {meal.slotLabel}
                    </span>
                    <span className="text-[#5B6170] tabular-nums">{meal.timeWindow}</span>
                  </div>

                  <h4 className="font-serif text-[21px] font-semibold text-[#262936] leading-snug">
                    {meal.title}
                  </h4>

                  <ul className="mt-4 space-y-2.5 flex-1">
                    {meal.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#5B6170]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D96B52]/75 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#EAE4DC]/80 flex items-center justify-between text-[12.5px] text-[#5B6170]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#262936]">
                      <Flame className="w-3.5 h-3.5 text-[#D96B52]" />
                      {meal.spice}
                      <span className="inline-flex items-center gap-0.5 ml-0.5" aria-hidden="true">
                        {[1, 2, 3].map((dot) => (
                          <span
                            key={dot}
                            className={`w-1.5 h-1.5 rounded-full ${
                              dot <= spiceDots ? 'bg-[#D96B52]' : 'bg-[#EAE4DC]'
                            }`}
                          />
                        ))}
                      </span>
                    </span>
                    <span className="tabular-nums font-medium">{meal.calories}</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Highlighted Feature Photo Strip matching context */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={() => setSelectedDay('Sun')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDay('Sun');
                }
              }}
              className="group relative rounded-[22px] overflow-hidden border border-[#EAE4DC] bg-white shadow-warm-sm cursor-pointer aspect-[16/9]"
            >
              <SafeImage
                src={MEDIA_ASSETS.sundaySpecial}
                alt="Sunday Special Meal featuring golden chole bhature, creamy pistachio kheer, jeera rice, and sliced onions"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                fallbackLabel="Sunday Special Meal"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#262936]/75 via-[#262936]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[12px] font-semibold text-[#F4E4C1]">Included in Weekly &amp; Monthly Plans</p>
                <p className="font-serif text-[21px] font-semibold leading-tight mt-0.5">
                  Sunday Special: Kheer, Pudi, Paneer &amp; Chole Bhature
                </p>
              </div>
            </div>

            <div className="relative rounded-[22px] overflow-hidden border border-[#EAE4DC] bg-white shadow-warm-sm aspect-[16/9]">
              <SafeImage
                src={MEDIA_ASSETS.morningBreakfast}
                alt="Fresh morning Bhopal breakfast with Indori poha, pomegranate, sev, steamed idli sambhar, coconut chutney, and masala chai"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                fallbackLabel="Morning Poha & Idli"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#262936]/75 via-[#262936]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[12px] font-semibold text-[#F4E4C1]">Served Fresh 7:30 – 10:30 AM</p>
                <p className="font-serif text-[21px] font-semibold leading-tight mt-0.5">
                  Morning Poha ₹15 · Idli Sambhar ₹25 · Chai ₹10
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
