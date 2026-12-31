import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  DELIVERY_AREAS,
  DELIVERY_TIME_SLOTS,
  SUBSCRIPTION_PLANS,
  type MealSlot,
  type PlanId,
} from '../config/kitchen';
import {
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
  calculateOrderTotal,
  formatInr,
  formatMealSlotLabel,
  getNextMondayDateIso,
  getTomorrowDateIso,
  validateBookingForm,
  type BookingFormState,
  type DietaryPref,
  type ValidationErrors,
} from '../utils/orderUtils';

interface BookingDrawerProps {
  isOpen: boolean;
  initialPlanId: PlanId;
  initialMealSlot: MealSlot;
  initialArea?: string;
  initialDietaryPref?: DietaryPref;
  initialNote?: string;
  onClose: () => void;
}

const DIETARY_PREFERENCES: DietaryPref[] = [
  'Regular Veg',
  'Jain (No Onion-Garlic)',
  'Less Spicy & Low-Oil',
];

export function BookingDrawer({
  isOpen,
  initialPlanId,
  initialMealSlot,
  initialArea,
  initialDietaryPref,
  initialNote,
  onClose,
}: BookingDrawerProps) {
  const [form, setForm] = useState<BookingFormState>(() => ({
    planId: initialPlanId,
    mealSlot: initialMealSlot,
    customerName: '',
    phone: '',
    area: initialArea || DELIVERY_AREAS[1],
    startDate: getTomorrowDateIso(),
    timeSlot: DELIVERY_TIME_SLOTS[initialMealSlot][1],
    dietaryPref: initialDietaryPref || 'Regular Veg',
    quantity: 1,
    notes: initialNote || '',
  }));

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync incoming intent whenever drawer opens
  useEffect(() => {
    if (!isOpen) return;
    setForm((prev) => ({
      ...prev,
      planId: initialPlanId,
      mealSlot: initialMealSlot,
      area: initialArea || prev.area || DELIVERY_AREAS[1],
      dietaryPref: initialDietaryPref || prev.dietaryPref || 'Regular Veg',
      notes: initialNote !== undefined ? initialNote : prev.notes,
      timeSlot: DELIVERY_TIME_SLOTS[initialMealSlot][1] ?? DELIVERY_TIME_SLOTS[initialMealSlot][0],
    }));
    setErrors({});
    setSubmittedUrl(null);
    setCopied(false);
  }, [isOpen, initialPlanId, initialMealSlot, initialArea, initialDietaryPref, initialNote]);

  // Close drawer on Escape & lock background scroll
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summary = calculateOrderTotal(form.planId, form.mealSlot, form.quantity);
  const availableTimeSlots = DELIVERY_TIME_SLOTS[form.mealSlot];
  const tomorrowIso = getTomorrowDateIso();
  const nextMondayIso = getNextMondayDateIso();

  const handleMealSlotChange = (mealSlot: MealSlot) => {
    setForm((prev) => ({
      ...prev,
      mealSlot,
      timeSlot: DELIVERY_TIME_SLOTS[mealSlot][1] ?? DELIVERY_TIME_SLOTS[mealSlot][0],
    }));
    setSubmittedUrl(null);
  };

  const handleQuantityChange = (delta: number) => {
    setForm((prev) => ({
      ...prev,
      quantity: Math.max(1, Math.min(20, prev.quantity + delta)),
    }));
    setSubmittedUrl(null);
  };

  const handleCopySummary = async () => {
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const text = buildWhatsAppMessage(form, summary);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored gracefully if clipboard denied
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppOrderUrl(form, summary, BRAND_CONFIG.whatsappNumber);
    setSubmittedUrl(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Dimmed backdrop */}
      <div
        className="absolute inset-0 bg-[#222530]/58 backdrop-blur-[2px] animate-backdrop-in"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-[480px] h-full bg-[#FAF8F5] shadow-warm-lg flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E8E0D5] flex items-start justify-between gap-4">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#3F695C]">
              {BRAND_CONFIG.name} · Bhopal
            </p>
            <h2
              id="booking-drawer-title"
              className="font-serif text-[25px] font-semibold text-[#222530] leading-tight mt-0.5"
            >
              Book Your Tiffin Plan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 rounded-full border border-[#E8E0D5] bg-[#FAF8F5] hover:bg-white text-[#222530] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Booking Form */}
        <form
          id="booking-form"
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-6 py-4 space-y-4"
        >
          {/* Plan selector */}
          <div className="space-y-1.5">
            <label htmlFor="booking-plan" className="block text-[13px] font-semibold text-[#222530]">
              Selected Plan
            </label>
            <select
              id="booking-plan"
              value={form.planId}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, planId: e.target.value as PlanId }));
                setSubmittedUrl(null);
              }}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E8E0D5] bg-white text-[14px] text-[#222530] focus:outline-none focus:ring-2 focus:ring-[#C8563E]"
            >
              {SUBSCRIPTION_PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.durationLabel}) — {formatInr(p.prices[form.mealSlot])}
                </option>
              ))}
            </select>
            {form.planId === 'monthly' && (
              <p className="text-[11.5px] text-[#3F695C] font-medium">
                Includes free optional 3-tier stainless steel dabba rotation &amp; all 4 Sunday Specials.
              </p>
            )}
          </div>

          {/* Meal Slot segmented buttons */}
          <div className="space-y-1.5">
            <span className="block text-[13px] font-semibold text-[#222530]">Meal Slot</span>
            <div className="grid grid-cols-3 gap-1.5 bg-white border border-[#E8E0D5] p-1 rounded-xl">
              {(['lunch', 'dinner', 'both'] as MealSlot[]).map((slot) => {
                const active = form.mealSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => handleMealSlotChange(slot)}
                    aria-pressed={active}
                    className={`py-2 px-2 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C8563E] text-white'
                        : 'text-[#525866] hover:text-[#222530] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {slot === 'both' ? 'Both' : formatMealSlotLabel(slot).replace(' Only', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Customer Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="booking-name" className="block text-[13px] font-semibold text-[#222530]">
                Full Name <span className="text-[#C8563E]">*</span>
              </label>
              <input
                id="booking-name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Rohan Sharma"
                value={form.customerName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, customerName: e.target.value }));
                  if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: undefined }));
                  setSubmittedUrl(null);
                }}
                aria-invalid={Boolean(errors.customerName)}
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#222530] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#C8563E] ${
                  errors.customerName ? 'border-[#C94B38]' : 'border-[#E8E0D5]'
                }`}
              />
              {errors.customerName && (
                <p className="text-[11.5px] text-[#C94B38]">{errors.customerName}</p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-phone" className="block text-[13px] font-semibold text-[#222530]">
                Phone <span className="text-[#787F8C] font-normal">(optional)</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                autoComplete="tel"
                placeholder="10-digit mobile"
                value={form.phone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  setSubmittedUrl(null);
                }}
                aria-invalid={Boolean(errors.phone)}
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#222530] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#C8563E] ${
                  errors.phone ? 'border-[#C94B38]' : 'border-[#E8E0D5]'
                }`}
              />
              {errors.phone && <p className="text-[11.5px] text-[#C94B38]">{errors.phone}</p>}
            </div>
          </div>

          {/* Bhopal Area & Start Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="booking-area" className="block text-[13px] font-semibold text-[#222530]">
                Bhopal Area <span className="text-[#C8563E]">*</span>
              </label>
              <select
                id="booking-area"
                value={form.area}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, area: e.target.value }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3.5 rounded-xl border border-[#E8E0D5] bg-white text-[14px] text-[#222530] focus:outline-none focus:ring-2 focus:ring-[#C8563E]"
              >
                {DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-date" className="block text-[13px] font-semibold text-[#222530]">
                Start Date <span className="text-[#C8563E]">*</span>
              </label>
              <input
                id="booking-date"
                type="date"
                value={form.startDate}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, startDate: e.target.value }));
                  if (errors.startDate) setErrors((prev) => ({ ...prev, startDate: undefined }));
                  setSubmittedUrl(null);
                }}
                aria-invalid={Boolean(errors.startDate)}
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#222530] focus:outline-none focus:ring-2 focus:ring-[#C8563E] ${
                  errors.startDate ? 'border-[#C94B38]' : 'border-[#E8E0D5]'
                }`}
              />
              <div className="flex gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, startDate: tomorrowIso }))}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                    form.startDate === tomorrowIso
                      ? 'bg-[#EBF2F0] border-[#3F695C]/40 text-[#3F695C]'
                      : 'bg-white border-[#E8E0D5] text-[#525866]'
                  }`}
                >
                  Tomorrow
                </button>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, startDate: nextMondayIso }))}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                    form.startDate === nextMondayIso
                      ? 'bg-[#EBF2F0] border-[#3F695C]/40 text-[#3F695C]'
                      : 'bg-white border-[#E8E0D5] text-[#525866]'
                  }`}
                >
                  Next Mon
                </button>
              </div>
              {errors.startDate && <p className="text-[11.5px] text-[#C94B38]">{errors.startDate}</p>}
            </div>
          </div>

          {/* Delivery Time Slot & Dietary Pref (full width so labels never truncate) */}
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-1">
              <label htmlFor="booking-timeslot" className="block text-[13px] font-semibold text-[#222530]">
                Time Slot
              </label>
              <select
                id="booking-timeslot"
                value={form.timeSlot}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, timeSlot: e.target.value }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3 rounded-xl border border-[#E8E0D5] bg-white text-[13.5px] text-[#222530] focus:outline-none focus:ring-2 focus:ring-[#C8563E]"
              >
                {availableTimeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-diet" className="block text-[13px] font-semibold text-[#222530]">
                Dietary Preference
              </label>
              <select
                id="booking-diet"
                value={form.dietaryPref}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, dietaryPref: e.target.value as DietaryPref }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3 rounded-xl border border-[#E8E0D5] bg-white text-[13.5px] text-[#222530] focus:outline-none focus:ring-2 focus:ring-[#C8563E]"
              >
                {DIETARY_PREFERENCES.map((pref) => (
                  <option key={pref} value={pref}>
                    {pref}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between bg-white border border-[#E8E0D5] rounded-xl px-4 py-2.5">
            <div>
              <span className="block text-[13.5px] font-semibold text-[#222530]">
                Quantity (Tiffins)
              </span>
              <span className="text-[11.5px] text-[#525866]">
                For yourself, roommates, or office
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={form.quantity <= 1}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full border border-[#E8E0D5] flex items-center justify-center text-[#222530] hover:bg-[#FAF8F5] disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                data-testid="booking-qty"
                className="w-6 text-center text-[15px] font-bold text-[#222530] tabular-nums"
              >
                {form.quantity}
              </span>
              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={form.quantity >= 20}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full border border-[#E8E0D5] flex items-center justify-center text-[#222530] hover:bg-[#FAF8F5] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Special Notes */}
          <div className="space-y-1">
            <label htmlFor="booking-notes" className="block text-[13px] font-semibold text-[#222530]">
              Custom Note <span className="text-[#787F8C] font-normal">(optional)</span>
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              placeholder="e.g. Landmark near DB Mall, extra roti, no rice, steel dabba..."
              value={form.notes}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, notes: e.target.value }));
                setSubmittedUrl(null);
              }}
              className="w-full p-2.5 rounded-xl border border-[#E8E0D5] bg-white text-[13.5px] text-[#222530] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#C8563E] resize-none"
            />
          </div>

          {/* Confirmation Link Ready Box */}
          {submittedUrl && (
            <div className="rounded-2xl bg-[#EBF2F0] border border-[#3F695C]/30 p-3.5 space-y-2.5 animate-panel-enter">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#3F695C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13.5px] font-semibold text-[#222530]">
                    Your order summary is ready for WhatsApp!
                  </p>
                  <p className="text-[12px] text-[#525866] mt-0.5">
                    Tap below to send directly to {BRAND_CONFIG.primaryPhoneDisplay}.
                  </p>
                </div>
              </div>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#229651] hover:bg-[#1B7E43] text-white text-[13.5px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Open Pre-filled WhatsApp Chat
              </a>
            </div>
          )}
        </form>

        {/* Pinned Bottom Summary & Submit Bar */}
        <div className="px-6 py-4 bg-white border-t border-[#E8E0D5] space-y-2.5 shrink-0 shadow-[0_-8px_24px_rgba(34,37,48,0.045)] pb-safe">
          <div className="flex items-center justify-between text-[13px] text-[#525866]">
            <span>
              {summary.mealsDescription} × {form.quantity}
            </span>
            <span className="tabular-nums font-medium text-[#222530]">
              {formatInr(summary.unitPrice)} each ({formatInr(summary.perMealPrice)}/meal)
            </span>
          </div>
          {summary.savings > 0 && (
            <div className="flex items-center justify-between text-[12.5px] text-[#3F695C] font-medium">
              <span>Subscription savings</span>
              <span className="tabular-nums">− {formatInr(summary.savings)}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between pt-1.5 border-t border-dashed border-[#D6CBB9]">
            <span className="font-serif text-[18px] font-semibold text-[#222530]">
              Estimated Total
            </span>
            <span
              data-testid="booking-total"
              className="font-serif text-[26px] font-semibold text-[#222530] tabular-nums"
            >
              {formatInr(summary.total)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              aria-label="Copy order summary"
              title="Copy order text"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#E8E0D5] bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#222530] transition-colors cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-[#3F695C]" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              type="submit"
              form="booking-form"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#C8563E] hover:bg-[#B14630] text-white text-[14.5px] font-semibold shadow-cta transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8563E]"
            >
              <MessageCircle className="w-4 h-4" />
              Send Order on WhatsApp
            </button>
          </div>
          <p className="text-center text-[11px] text-[#525866]">
            {copied
              ? 'Order summary copied to clipboard!'
              : 'Pay via UPI or Cash after confirmation · Zero upfront card required'}
          </p>
        </div>
      </div>
    </div>
  );
}
