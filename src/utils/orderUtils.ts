import {
  BRAND_CONFIG,
  CAFE_QUICK_MENU,
  SUBSCRIPTION_PLANS,
  type DayKey,
  type DayMenu,
  type MealSlot,
  type PlanId,
} from '../config/kitchen';

export type DietaryPref = 'Regular Veg' | 'Jain (No Onion-Garlic)' | 'Less Spicy & Low-Oil';

export interface BookingFormState {
  planId: PlanId;
  mealSlot: MealSlot;
  customerName: string;
  phone: string;
  area: string;
  startDate: string;
  timeSlot: string;
  dietaryPref: DietaryPref;
  quantity: number;
  notes: string;
}

export interface OrderPricingSummary {
  planName: string;
  durationLabel: string;
  mealsDescription: string;
  mealCount: number;
  perMealPrice: number;
  unitPrice: number;
  regularUnitPrice: number;
  subtotal: number;
  savings: number;
  total: number;
}

export interface ValidationErrors {
  customerName?: string;
  phone?: string;
  area?: string;
  startDate?: string;
  quantity?: string;
}

export interface KitchenStatusInfo {
  isOpen: boolean;
  label: string;
  shortLabel: string;
  countdown: string;
  nextCutoffLabel: string;
}

const IST_DAY_MAP: Record<string, DayKey> = {
  Mon: 'Mon',
  Tue: 'Tue',
  Wed: 'Wed',
  Thu: 'Thu',
  Fri: 'Fri',
  Sat: 'Sat',
  Sun: 'Sun',
};

/**
 * Formats a number in INR with Indian locale grouping (e.g. 2,295).
 */
export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/**
 * Returns the exact total number of tiffin meals for a plan and meal slot.
 */
export function getMealTotalCount(planId: PlanId, mealSlot: MealSlot): number {
  const days = planId === 'trial' ? 3 : planId === 'weekly' ? 7 : 30;
  return mealSlot === 'both' ? days * 2 : days;
}

/**
 * Returns the rounded per-meal rate for any plan and slot.
 */
export function getPerMealRate(planId: PlanId, mealSlot: MealSlot): number {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) ?? SUBSCRIPTION_PLANS[0];
  return Math.round(plan.prices[mealSlot] / getMealTotalCount(plan.id, mealSlot));
}

/**
 * Single source of truth for the lowest per-meal price across all plans (e.g. ₹74).
 */
export function getLowestPerMealRate(): number {
  let lowest = Infinity;
  for (const plan of SUBSCRIPTION_PLANS) {
    for (const slot of ['lunch', 'dinner', 'both'] as MealSlot[]) {
      const rate = getPerMealRate(plan.id, slot);
      if (rate < lowest) lowest = rate;
    }
  }
  return lowest;
}

/**
 * Returns pricing breakdown for a selected plan, meal slot, and quantity.
 */
export function calculateOrderTotal(
  planId: PlanId,
  mealSlot: MealSlot,
  quantity: number
): OrderPricingSummary {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) ?? SUBSCRIPTION_PLANS[0];
  const safeQty = Math.max(1, Math.min(20, Math.floor(Number.isFinite(quantity) ? quantity : 1)));
  const unitPrice = plan.prices[mealSlot];
  const regularUnitPrice = plan.regularPrices ? plan.regularPrices[mealSlot] : unitPrice;
  const mealCount = getMealTotalCount(plan.id, mealSlot);
  const perMealPrice = Math.round(unitPrice / mealCount);
  const subtotal = unitPrice * safeQty;
  const savings = Math.max(0, (regularUnitPrice - unitPrice) * safeQty);

  return {
    planName: plan.name,
    durationLabel: plan.durationLabel,
    mealsDescription: plan.mealsCount[mealSlot],
    mealCount,
    perMealPrice,
    unitPrice,
    regularUnitPrice,
    subtotal,
    savings,
    total: subtotal,
  };
}

/**
 * Computes savings percentage between regular price and discounted price.
 */
export function calculateSavingsPercent(unitPrice: number, regularPrice?: number): number {
  if (!regularPrice || regularPrice <= unitPrice) {
    return 0;
  }
  return Math.round(((regularPrice - unitPrice) / regularPrice) * 100);
}

/**
 * Compares eating outside / food apps vs Three Hearts Kitchen Monthly Saver plan.
 */
export function calculateMonthlySavings(
  mealSlot: MealSlot,
  outsideMealCost: number
): {
  monthlyMeals: number;
  outsideTotal: number;
  kitchenTotal: number;
  kitchenPerMeal: number;
  savings: number;
} {
  const monthlyPlan = SUBSCRIPTION_PLANS.find((p) => p.id === 'monthly') ?? SUBSCRIPTION_PLANS[2];
  const monthlyMeals = getMealTotalCount('monthly', mealSlot);
  const safeOutsideCost = Math.max(100, Math.min(400, Math.round(outsideMealCost)));
  const outsideTotal = safeOutsideCost * monthlyMeals;
  const kitchenTotal = monthlyPlan.prices[mealSlot];
  const kitchenPerMeal = Math.round(kitchenTotal / monthlyMeals);
  const savings = Math.max(0, outsideTotal - kitchenTotal);
  return { monthlyMeals, outsideTotal, kitchenTotal, kitchenPerMeal, savings };
}

/**
 * Validates booking drawer inputs before launching WhatsApp.
 */
export function validateBookingForm(form: BookingFormState): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name so we can label your tiffin.';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (digits.length > 0 && !(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
    errors.phone = 'Enter a valid 10-digit mobile number or leave it blank.';
  }

  if (!form.area.trim()) {
    errors.area = 'Please choose your Bhopal delivery area.';
  }

  if (!form.startDate.trim()) {
    errors.startDate = 'Please select when you would like your first tiffin.';
  }

  if (!Number.isInteger(form.quantity) || form.quantity < 1 || form.quantity > 20) {
    errors.quantity = 'Quantity must be between 1 and 20 tiffins.';
  }

  return errors;
}

/**
 * Converts MealSlot key to friendly readable text.
 */
export function formatMealSlotLabel(slot: MealSlot): string {
  switch (slot) {
    case 'lunch':
      return 'Lunch Only';
    case 'dinner':
      return 'Dinner Only';
    case 'both':
      return 'Both (Lunch + Dinner)';
  }
}

/**
 * Builds the formatted WhatsApp pre-filled message text.
 */
export function buildWhatsAppMessage(
  form: BookingFormState,
  summary: OrderPricingSummary
): string {
  const lines = [
    `Namaste ${BRAND_CONFIG.name}!`,
    `I would like to book a homemade tiffin plan in Bhopal:`,
    '',
    `• Name: ${form.customerName.trim()}`,
    ...(form.phone.trim() ? [`• Contact: ${form.phone.trim()}`] : []),
    `• Plan: ${summary.planName} (${summary.durationLabel})`,
    `• Meal Slot: ${formatMealSlotLabel(form.mealSlot)} — ${summary.mealsDescription}`,
    `• Bhopal Area: ${form.area}`,
    `• Start Date: ${form.startDate}`,
    `• Preferred Slot: ${form.timeSlot}`,
    `• Dietary Preference: ${form.dietaryPref}`,
    `• Quantity: ${form.quantity} tiffin${form.quantity > 1 ? 's' : ''}`,
    ...(form.notes.trim() ? [`• Special Note: ${form.notes.trim()}`] : []),
    '',
    `Estimated Total: ${formatInr(summary.total)}${
      summary.savings > 0 ? ` (You save ${formatInr(summary.savings)})` : ''
    }`,
    '',
    `Please confirm availability and payment details. Thank you!`,
  ];

  return lines.join('\n');
}

/**
 * Builds the wa.me deep link URL using the configured WhatsApp number.
 */
export function buildWhatsAppOrderUrl(
  form: BookingFormState,
  summary: OrderPricingSummary,
  whatsappNumber: string = BRAND_CONFIG.whatsappNumber
): string {
  const sanitized = whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(buildWhatsAppMessage(form, summary));
  return `https://wa.me/${sanitized}?text=${text}`;
}

/**
 * Computes Quick Bites cart totals and itemized WhatsApp deep link.
 */
export function calculateQuickBitesCart(cart: Record<string, number>): {
  items: { name: string; price: number; qty: number; lineTotal: number }[];
  totalCount: number;
  totalPrice: number;
} {
  const catalog = new Map<string, number>();
  for (const cat of CAFE_QUICK_MENU) {
    for (const item of cat.items) {
      catalog.set(item.name, item.price);
    }
  }
  const items: { name: string; price: number; qty: number; lineTotal: number }[] = [];
  let totalCount = 0;
  let totalPrice = 0;

  for (const [name, qty] of Object.entries(cart)) {
    const price = catalog.get(name);
    if (!price || qty <= 0) continue;
    const safeQty = Math.min(30, Math.floor(qty));
    const lineTotal = price * safeQty;
    items.push({ name, price, qty: safeQty, lineTotal });
    totalCount += safeQty;
    totalPrice += lineTotal;
  }

  return { items, totalCount, totalPrice };
}

export function buildQuickBitesWhatsAppUrl(
  cart: Record<string, number>,
  whatsappNumber: string = BRAND_CONFIG.whatsappNumber
): string {
  const { items, totalPrice } = calculateQuickBitesCart(cart);
  const sanitized = whatsappNumber.replace(/\D/g, '');
  const lines = [
    `Namaste ${BRAND_CONFIG.name}!`,
    `I would like to order from your Breakfast & Quick Bites menu:`,
    '',
    ...items.map((it) => `• ${it.name} × ${it.qty} = ${formatInr(it.lineTotal)}`),
    '',
    `Estimated Total: ${formatInr(totalPrice)}`,
    `Please confirm pickup / Bhopal delivery availability.`,
  ];
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Generates a WhatsApp share URL so roommates/colleagues can share a day's menu.
 */
export function buildDayMenuShareUrl(dayMenu: DayMenu, dietLabel: string): string {
  const lines = [
    `Three Hearts Kitchen — ${dayMenu.fullDay} Menu (${dietLabel})`,
    `Theme: ${dayMenu.theme}`,
    '',
    `Breakfast (${dayMenu.breakfast.timeWindow}): ${dayMenu.breakfast.title}`,
    `Lunch (${dayMenu.lunch.timeWindow}): ${dayMenu.lunch.title} — ${dayMenu.lunch.items.slice(0, 3).join(', ')}`,
    `Dinner (${dayMenu.dinner.timeWindow}): ${dayMenu.dinner.title} — ${dayMenu.dinner.items.slice(0, 3).join(', ')}`,
    '',
    `Order on WhatsApp: ${BRAND_CONFIG.primaryPhoneDisplay}`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Generates a WhatsApp locality check URL for unlisted Bhopal areas.
 */
export function buildAreaCheckWhatsAppUrl(
  customArea: string,
  whatsappNumber: string = BRAND_CONFIG.whatsappNumber
): string {
  const sanitized = whatsappNumber.replace(/\D/g, '');
  const areaText = customArea.trim() || 'my area in Bhopal';
  const message = `Namaste ${BRAND_CONFIG.name}! Do you deliver homemade tiffins to ${areaText}?`;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns YYYY-MM-DD formatted date offset by `daysAhead` days.
 */
export function getOffsetDateIso(daysAhead: number, now: Date = new Date()): string {
  const target = new Date(now);
  target.setDate(now.getDate() + daysAhead);
  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, '0');
  const day = String(target.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns default start date (tomorrow in YYYY-MM-DD format).
 */
export function getTomorrowDateIso(now: Date = new Date()): string {
  return getOffsetDateIso(1, now);
}

/**
 * Returns the date ISO for the upcoming Monday.
 */
export function getNextMondayDateIso(now: Date = new Date()): string {
  const day = now.getDay(); // 0 = Sun, 1 = Mon...
  const daysUntilMonday = day === 0 ? 1 : 8 - day;
  return getOffsetDateIso(daysUntilMonday, now);
}

/**
 * Returns the current day of the week in Bhopal (IST) as a DayKey.
 */
export function getTodayDayKey(now: Date = new Date()): DayKey {
  try {
    const weekday = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(now);
    return IST_DAY_MAP[weekday] ?? 'Mon';
  } catch {
    const keys: DayKey[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return keys[now.getDay()] ?? 'Mon';
  }
}

/**
 * Returns local clock hours & minutes in Bhopal (IST).
 */
function getIstHoursMinutes(now: Date): { hour: number; minute: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).formatToParts(now);
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? now.getHours());
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? now.getMinutes());
    return { hour: hour === 24 ? 0 : hour, minute };
  } catch {
    return { hour: now.getHours(), minute: now.getMinutes() };
  }
}

function formatCountdown(minsRemaining: number): string {
  const clamped = Math.max(1, Math.round(minsRemaining));
  const hrs = Math.floor(clamped / 60);
  const mins = clamped % 60;
  if (hrs <= 0) return `${mins}m`;
  return `${hrs}h ${String(mins).padStart(2, '0')}m`;
}

/**
 * Computes the live Bhopal kitchen status banner copy & cutoff countdown.
 */
export function getKitchenStatus(now: Date = new Date(), useLocalClock = false): KitchenStatusInfo {
  const { hour, minute } = useLocalClock
    ? { hour: now.getHours(), minute: now.getMinutes() }
    : getIstHoursMinutes(now);

  const nowMins = hour * 60 + minute;
  const lunchCutoffMins = BRAND_CONFIG.lunchCutoffHour * 60; // 10:00 AM
  const dinnerCutoffMins = BRAND_CONFIG.dinnerCutoffHour * 60 + BRAND_CONFIG.dinnerCutoffMinute; // 4:30 PM

  if (nowMins < lunchCutoffMins) {
    const countdown = formatCountdown(lunchCutoffMins - nowMins);
    return {
      isOpen: true,
      label: `Kitchen Open in Bhopal • Accepting Today's Lunch Orders (Cutoff: ${BRAND_CONFIG.lunchCutoffLabel})`,
      shortLabel: `Today's Lunch open · Cutoff in ${countdown}`,
      countdown,
      nextCutoffLabel: `${BRAND_CONFIG.lunchCutoffLabel} Lunch`,
    };
  }

  if (nowMins < dinnerCutoffMins) {
    const countdown = formatCountdown(dinnerCutoffMins - nowMins);
    return {
      isOpen: true,
      label: `Kitchen Open in Bhopal • Accepting Today's Dinner & Tomorrow's Lunch (Cutoff: ${BRAND_CONFIG.dinnerCutoffLabel})`,
      shortLabel: `Today's Dinner open · Cutoff in ${countdown}`,
      countdown,
      nextCutoffLabel: `${BRAND_CONFIG.dinnerCutoffLabel} Dinner`,
    };
  }

  const minsToTomorrowLunch = 24 * 60 - nowMins + lunchCutoffMins;
  const countdown = formatCountdown(minsToTomorrowLunch);
  return {
    isOpen: true,
    label: `Kitchen Open in Bhopal • Accepting Tomorrow's Lunch Orders (Cutoff: ${BRAND_CONFIG.lunchCutoffLabel})`,
    shortLabel: `Tomorrow's Lunch open · Cutoff in ${countdown}`,
    countdown,
    nextCutoffLabel: `${BRAND_CONFIG.lunchCutoffLabel} Tomorrow`,
  };
}
