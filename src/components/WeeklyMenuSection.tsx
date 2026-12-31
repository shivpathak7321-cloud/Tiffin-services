import { useState, type KeyboardEvent } from 'react';
import { Flame, Share2, Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  MEDIA_ASSETS,
  WEEKLY_MENU_BY_DIET,
  type DayKey,
  type DietFilter,
  type MealDetail,
} from '../config/kitchen';
import {
  buildDayMenuShareUrl,
  getTodayDayKey,
  type DietaryPref,
} from '../utils/orderUtils';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DIET_OPTIONS: { id: DietFilter; label: string; prefValue: DietaryPref }[] = [
  { id: 'classic', label: 'Classic Home Veg', prefValue: 'Regular Veg' },
  { id: 'jain', label: 'Jain / No Onion-Garlic', prefValue: 'Jain (No Onion-Garlic)' },
  { id: 'light', label: 'Light & Low-Oil', prefValue: 'Less Spicy & Low-Oil' },
];

function getSpiceDots(spice: MealDetail['spice']): number {
  if (spice === 'Mild') return 1;
  return 2;
}

export interface BookMenuIntent {
  day: string;
  dietaryPref: DietaryPref;
}

interface WeeklyMenuSectionProps {
  onOrderNow: (intent?: BookMenuIntent) => void;
}

export function WeeklyMenuSection({ onOrderNow }: WeeklyMenuSectionProps) {
  const todayKey = getTodayDayKey();
  const [selectedDay, setSelectedDay] = useState<DayKey>(todayKey);
  const [dietFilter, setDietFilter] = useState<DietFilter>('classic');

  const currentDiet = DIET_OPTIONS.find((d) => d.id === dietFilter) ?? DIET_OPTIONS[0];
  const currentMenu = WEEKLY_MENU_BY_DIET[dietFilter][selectedDay];
  const meals: MealDetail[] = [currentMenu.breakfast, currentMenu.lunch, currentMenu.dinner];
  const shareUrl = buildDayMenuShareUrl(currentMenu, currentDiet.label);

  // Keyboard ArrowLeft / ArrowRight support for WAI-ARIA tablist
  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedDay(DAYS[(idx + 1) % DAYS.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedDay(DAYS[(idx - 1 + DAYS.length) % DAYS.length]);
    }
  };

  // Show contextual photography reflecting active diet & day choices
  const showJainShowcase = dietFilter === 'jain' || dietFilter === 'light';

  return (
    <section id="weekly-menu" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#E8E0D5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#C8563E] mb-3">
              Open the Dabba
            </p>
            <h2
              className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#222530] leading-[1.14] tracking-[-0.015em]"
              style={{ textWrap: 'balance' }}
            >
              Our rotating Monday to Sunday home menu
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#525866]">
              Peek inside every day&apos;s tiffin before you subscribe. Defaults to today in Bhopal
              — switch freely between Classic, Jain, or Light &amp; Low-Oil preparations.
            </p>
          </div>

          {/* Dietary Filter Controls */}
          <div
            role="group"
            aria-label="Dietary preference filter"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 bg-white border border-[#E8E0D5] p-1.5 rounded-2xl shadow-warm-sm self-start shrink-0"
          >
            {DIET_OPTIONS.map((option) => {
              const active = dietFilter === option.id;
              return (
                <button
                  key={option.id}
                  id={`diet-filter-${option.id}`}
                  type="button"
                  onClick={() => setDietFilter(option.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F695C] ${
                    active
                      ? 'bg-[#3F695C] text-white shadow-xs'
                      : 'text-[#525866] hover:text-[#222530] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Day Tabs (Mon–Sun) with automatic IST "Today" badge */}
        <div
          className="mt-9 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Days of the week"
        >
          {DAYS.map((day, idx) => {
            const active = selectedDay === day;
            const isSun = day === 'Sun';
            const isToday = day === todayKey;
            return (
              <button
                key={day}
                id={`day-tab-${day.toLowerCase()}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="weekly-menu-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedDay(day)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative px-5 py-3 rounded-2xl text-[14px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E] inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#C8563E] border-[#C8563E] text-white shadow-cta -translate-y-0.5'
                    : isSun
                    ? 'bg-[#F4E4C1]/50 border-[#E5CFA0] text-[#222530] hover:bg-[#F4E4C1]/80'
                    : 'bg-white border-[#E8E0D5] text-[#525866] hover:text-[#222530] hover:border-[#D6CBB9]'
                }`}
              >
                <span>{day}</span>
                {isSun && (
                  <span
                    className={`text-[11px] font-semibold ${active ? 'text-[#F4E4C1]' : 'text-[#7E5D1A]'}`}
                    title="Sunday Special Feast"
                  >
                    ★
                  </span>
                )}
                {isToday && (
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full leading-none ${
                      active
                        ? 'bg-white/22 text-white'
                        : 'bg-[#EBF2F0] text-[#3F695C]'
                    }`}
                  >
                    Today
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day Content */}
        <div
          id="weekly-menu-panel"
          key={`${selectedDay}-${dietFilter}`}
          className="mt-6 animate-panel-enter"
          role="tabpanel"
          aria-labelledby={`day-tab-${selectedDay.toLowerCase()}`}
        >
          {/* Day summary bar + Share / Book actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
            <div className="flex flex-wrap items-center gap-2.5 text-[14px]">
              <h3 className="font-serif text-[25px] font-semibold text-[#222530]">
                {currentMenu.fullDay}
              </h3>
              <span aria-hidden="true" className="text-[#C8BFAF]">·</span>
              <span className="text-[#525866] font-medium">{currentMenu.theme}</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3F695C] hover:text-[#2D4F44] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share menu
              </a>
              <button
                type="button"
                onClick={() =>
                  onOrderNow({
                    day: currentMenu.fullDay,
                    dietaryPref: currentDiet.prefValue,
                  })
                }
                className="text-[13.5px] font-semibold text-[#C8563E] hover:text-[#B14630] underline underline-offset-4 cursor-pointer"
              >
                Book {currentMenu.fullDay}&apos;s Tiffin →
              </button>
            </div>
          </div>

          {/* 3-Column Meals Grid (Breakfast, Lunch, Dinner) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {meals.map((meal) => {
              const spiceDots = getSpiceDots(meal.spice);
              return (
                <article
                  key={meal.slotLabel}
                  className={`rounded-[24px] p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-md border ${
                    meal.isSundaySpecial
                      ? 'bg-[#FFFDF7] border-[#E4C98E] shadow-warm-md'
                      : 'bg-white border-[#E8E0D5] shadow-warm-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[12.5px] mb-3">
                    <span
                      className={`font-semibold inline-flex items-center gap-1.5 ${
                        meal.isSundaySpecial ? 'text-[#7E5D1A]' : 'text-[#3F695C]'
                      }`}
                    >
                      {meal.isSundaySpecial ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <UtensilsCrossed className="w-3.5 h-3.5" />
                      )}
                      {meal.slotLabel}
                    </span>
                    <span className="text-[#525866] tabular-nums">{meal.timeWindow}</span>
                  </div>

                  <h4 className="font-serif text-[21.5px] font-semibold text-[#222530] leading-snug">
                    {meal.title}
                  </h4>

                  <ul className="mt-4 space-y-2.5 flex-1">
                    {meal.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-[#525866]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C8563E]/80 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#E8E0D5] flex items-center justify-between text-[12.5px] text-[#525866]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#222530]">
                      <Flame className="w-3.5 h-3.5 text-[#C8563E]" />
                      {meal.spice}
                      <span className="inline-flex items-center gap-0.5 ml-0.5" aria-hidden="true">
                        {[1, 2, 3].map((dot) => (
                          <span
                            key={dot}
                            className={`w-1.5 h-1.5 rounded-full ${
                              dot <= spiceDots ? 'bg-[#C8563E]' : 'bg-[#E8E0D5]'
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

          {/* Highlighted Feature Photo Strip adapting to diet selection */}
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
              className="group relative rounded-[24px] overflow-hidden border border-[#E8E0D5] bg-white shadow-warm-sm cursor-pointer aspect-[16/9]"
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
                className="absolute inset-0 bg-gradient-to-t from-[#222530]/80 via-[#222530]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[12px] font-semibold text-[#F4E4C1]">
                  Tap to preview Sunday&apos;s feast · Free in Weekly &amp; Monthly
                </p>
                <p className="font-serif text-[21px] font-semibold leading-tight mt-0.5">
                  Sunday Special: Kheer, Pudi, Paneer &amp; Chole Bhature
                </p>
              </div>
            </div>

            <div className="relative rounded-[24px] overflow-hidden border border-[#E8E0D5] bg-white shadow-warm-sm aspect-[16/9]">
              <SafeImage
                src={showJainShowcase ? MEDIA_ASSETS.jainComfortThali : MEDIA_ASSETS.morningBreakfast}
                alt={
                  showJainShowcase
                    ? 'Pure sattvik homestyle Jain Indian thali with yellow moong dal, matar paneer, dry lauki sabzi, unbuttered phulka rotis, rice, and cucumber salad'
                    : 'Fresh morning Bhopal breakfast with Indori poha, pomegranate, sev, steamed idli sambhar, coconut chutney, and masala chai'
                }
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                fallbackLabel={showJainShowcase ? 'Jain & Light Homestyle Thali' : 'Morning Poha & Idli'}
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#222530]/80 via-[#222530]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[12px] font-semibold text-[#F4E4C1]">
                  {showJainShowcase
                    ? 'Pure Sattvik · Zero Onion & Garlic · Low Oil'
                    : 'Served Fresh 7:30 – 10:30 AM'}
                </p>
                <p className="font-serif text-[21px] font-semibold leading-tight mt-0.5">
                  {showJainShowcase
                    ? 'Tailored Jain & Digestive Meals Cooked Separately'
                    : 'Morning Poha ₹15 · Idli Sambhar ₹25 · Chai ₹10'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
