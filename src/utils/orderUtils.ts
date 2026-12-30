import {
  BRAND_CONFIG,
  SUBSCRIPTION_PLANS,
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

/**
 * Formats a number in INR with Indian locale grouping (e.g. 2,295).
 */
export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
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
  const subtotal = unitPrice * safeQty;
  const savings = Math.max(0, (regularUnitPrice - unitPrice) * safeQty);

  return {
    planName: plan.name,
    durationLabel: plan.durationLabel,
    mealsDescription: plan.mealsCount[mealSlot],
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
 * Returns default start date (tomorrow in YYYY-MM-DD format).
 */
export function getTomorrowDateIso(now: Date = new Date()): string {
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes the live Bhopal kitchen status banner copy based on current hour.
 */
export function getKitchenStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
} {
  const hour = now.getHours();
  if (hour < BRAND_CONFIG.lunchCutoffHour) {
    return {
      isOpen: true,
      label: `Kitchen Open in Bhopal • Accepting Today's Lunch Orders (Cutoff: ${BRAND_CONFIG.lunchCutoffLabel})`,
    };
  }
  return {
    isOpen: true,
    label: `Kitchen Open in Bhopal • Accepting Tomorrow's Lunch Orders (Cutoff: ${BRAND_CONFIG.lunchCutoffLabel})`,
  };
}
