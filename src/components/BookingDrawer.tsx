import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  DELIVERY_AREAS,
  DELIVERY_TIME_SLOTS,
  SUBSCRIPTION_PLANS,
  type MealSlot,
  type PlanId,
} from '../config/kitchen';
import {
  buildWhatsAppOrderUrl,
  calculateOrderTotal,
  formatInr,
  formatMealSlotLabel,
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
  onClose,
}: BookingDrawerProps) {
  const [form, setForm] = useState<BookingFormState>(() => ({
    planId: initialPlanId,
    mealSlot: initialMealSlot,
    customerName: '',
    phone: '',
    area: DELIVERY_AREAS[1], // MP Nagar default
    startDate: getTomorrowDateIso(),
    timeSlot: DELIVERY_TIME_SLOTS[initialMealSlot][1],
    dietaryPref: 'Regular Veg',
    quantity: 1,
    notes: '',
  }));

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  // Sync incoming plan and meal slot whenever drawer opens
  useEffect(() => {
    if (!isOpen) return;
    setForm((prev) => ({
      ...prev,
      planId: initialPlanId,
      mealSlot: initialMealSlot,
      timeSlot: DELIVERY_TIME_SLOTS[initialMealSlot][1] ?? DELIVERY_TIME_SLOTS[initialMealSlot][0],
    }));
    setErrors({});
    setSubmittedUrl(null);
  }, [isOpen, initialPlanId, initialMealSlot]);

  // Close drawer on Escape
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
        className="absolute inset-0 bg-[#262936]/55 backdrop-blur-[2px] animate-backdrop-in"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-[480px] h-full bg-[#FAF8F5] shadow-warm-lg flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#EAE4DC] flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold text-[#4F776B]">
              {BRAND_CONFIG.name} · Bhopal
            </p>
            <h2
              id="booking-drawer-title"
              className="font-serif text-[24px] font-semibold text-[#262936] leading-tight mt-0.5"
            >
              Book Your Tiffin Plan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 rounded-full border border-[#EAE4DC] bg-[#FAF8F5] hover:bg-white text-[#262936] flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
            <label htmlFor="booking-plan" className="block text-[13px] font-semibold text-[#262936]">
              Selected Plan
            </label>
            <select
              id="booking-plan"
              value={form.planId}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, planId: e.target.value as PlanId }));
                setSubmittedUrl(null);
              }}
              className="w-full h-11 px-3.5 rounded-xl border border-[#EAE4DC] bg-white text-[14px] text-[#262936] focus:outline-none focus:ring-2 focus:ring-[#D96B52]"
            >
              {SUBSCRIPTION_PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.durationLabel}) — {formatInr(p.prices[form.mealSlot])}
                </option>
              ))}
            </select>
          </div>

          {/* Meal Slot segmented buttons */}
          <div className="space-y-1.5">
            <span className="block text-[13px] font-semibold text-[#262936]">Meal Slot</span>
            <div className="grid grid-cols-3 gap-1.5 bg-white border border-[#EAE4DC] p-1 rounded-xl">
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
                        ? 'bg-[#D96B52] text-white'
                        : 'text-[#5B6170] hover:text-[#262936] hover:bg-[#FAF8F5]'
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
              <label htmlFor="booking-name" className="block text-[13px] font-semibold text-[#262936]">
                Full Name <span className="text-[#D96B52]">*</span>
              </label>
              <input
                id="booking-name"
                type="text"
                placeholder="e.g. Rohan Sharma"
                value={form.customerName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, customerName: e.target.value }));
                  if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: undefined }));
                  setSubmittedUrl(null);
                }}
                aria-invalid={Boolean(errors.customerName)}
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#262936] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#D96B52] ${
                  errors.customerName ? 'border-[#C94B38]' : 'border-[#EAE4DC]'
                }`}
              />
              {errors.customerName && (
                <p className="text-[11.5px] text-[#C94B38]">{errors.customerName}</p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-phone" className="block text-[13px] font-semibold text-[#262936]">
                Phone <span className="text-[#8E93A1] font-normal">(optional)</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="10-digit mobile"
                value={form.phone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  setSubmittedUrl(null);
                }}
                aria-invalid={Boolean(errors.phone)}
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#262936] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#D96B52] ${
                  errors.phone ? 'border-[#C94B38]' : 'border-[#EAE4DC]'
                }`}
              />
              {errors.phone && <p className="text-[11.5px] text-[#C94B38]">{errors.phone}</p>}
            </div>
          </div>

          {/* Bhopal Area & Start Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="booking-area" className="block text-[13px] font-semibold text-[#262936]">
                Bhopal Area <span className="text-[#D96B52]">*</span>
              </label>
              <select
                id="booking-area"
                value={form.area}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, area: e.target.value }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3.5 rounded-xl border border-[#EAE4DC] bg-white text-[14px] text-[#262936] focus:outline-none focus:ring-2 focus:ring-[#D96B52]"
              >
                {DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-date" className="block text-[13px] font-semibold text-[#262936]">
                Start Date <span className="text-[#D96B52]">*</span>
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
                className={`w-full h-10 px-3.5 rounded-xl border bg-white text-[14px] text-[#262936] focus:outline-none focus:ring-2 focus:ring-[#D96B52] ${
                  errors.startDate ? 'border-[#C94B38]' : 'border-[#EAE4DC]'
                }`}
              />
              {errors.startDate && <p className="text-[11.5px] text-[#C94B38]">{errors.startDate}</p>}
            </div>
          </div>

          {/* Delivery Time Slot & Dietary Pref */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="booking-timeslot" className="block text-[13px] font-semibold text-[#262936]">
                Time Slot
              </label>
              <select
                id="booking-timeslot"
                value={form.timeSlot}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, timeSlot: e.target.value }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px] text-[#262936] focus:outline-none focus:ring-2 focus:ring-[#D96B52]"
              >
                {availableTimeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-diet" className="block text-[13px] font-semibold text-[#262936]">
                Dietary Preference
              </label>
              <select
                id="booking-diet"
                value={form.dietaryPref}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, dietaryPref: e.target.value as DietaryPref }));
                  setSubmittedUrl(null);
                }}
                className="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px] text-[#262936] focus:outline-none focus:ring-2 focus:ring-[#D96B52]"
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
          <div className="flex items-center justify-between bg-white border border-[#EAE4DC] rounded-xl px-4 py-2.5">
            <div>
              <span className="block text-[13.5px] font-semibold text-[#262936]">
                Quantity (Tiffins)
              </span>
              <span className="text-[11.5px] text-[#5B6170]">
                For yourself, roommates, or office
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={form.quantity <= 1}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full border border-[#EAE4DC] flex items-center justify-center text-[#262936] hover:bg-[#FAF8F5] disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                data-testid="booking-qty"
                className="w-6 text-center text-[15px] font-bold text-[#262936] tabular-nums"
              >
                {form.quantity}
              </span>
              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={form.quantity >= 20}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full border border-[#EAE4DC] flex items-center justify-center text-[#262936] hover:bg-[#FAF8F5] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Special Notes */}
          <div className="space-y-1">
            <label htmlFor="booking-notes" className="block text-[13px] font-semibold text-[#262936]">
              Custom Note <span className="text-[#8E93A1] font-normal">(optional)</span>
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              placeholder="e.g. Landmark near DB Mall, extra roti, no rice..."
              value={form.notes}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, notes: e.target.value }));
                setSubmittedUrl(null);
              }}
              className="w-full p-2.5 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px] text-[#262936] placeholder:text-[#9CA2B0] focus:outline-none focus:ring-2 focus:ring-[#D96B52] resize-none"
            />
          </div>

          {/* Confirmation Link Ready Box (avoids popup blockers in iFrame) */}
          {submittedUrl && (
            <div className="rounded-2xl bg-[#EDF3F1] border border-[#4F776B]/30 p-3.5 space-y-2.5 animate-panel-enter">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#4F776B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13.5px] font-semibold text-[#262936]">
                    Your order summary is ready for WhatsApp!
                  </p>
                  <p className="text-[12px] text-[#5B6170] mt-0.5">
                    Tap below to send directly to {BRAND_CONFIG.primaryPhoneDisplay}.
                  </p>
                </div>
              </div>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#25A25A] hover:bg-[#1E8A4B] text-white text-[13.5px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Open Pre-filled WhatsApp Chat
              </a>
            </div>
          )}
        </form>

        {/* Pinned Bottom Summary & Submit Bar */}
        <div className="px-6 py-4 bg-white border-t border-[#EAE4DC] space-y-2.5 shrink-0 shadow-[0_-8px_24px_rgba(38,41,54,0.04)]">
          <div className="flex items-center justify-between text-[13px] text-[#5B6170]">
            <span>{summary.mealsDescription} × {form.quantity}</span>
            <span className="tabular-nums font-medium text-[#262936]">
              {formatInr(summary.unitPrice)} each
            </span>
          </div>
          {summary.savings > 0 && (
            <div className="flex items-center justify-between text-[12.5px] text-[#4F776B] font-medium">
              <span>Subscription savings</span>
              <span className="tabular-nums">− {formatInr(summary.savings)}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between pt-1.5 border-t border-dashed border-[#DFD7CA]">
            <span className="font-serif text-[18px] font-semibold text-[#262936]">
              Estimated Total
            </span>
            <span
              data-testid="booking-total"
              className="font-serif text-[26px] font-semibold text-[#262936] tabular-nums"
            >
              {formatInr(summary.total)}
            </span>
          </div>

          <button
            type="submit"
            form="booking-form"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#D96B52] hover:bg-[#C25A42] text-white text-[15px] font-semibold shadow-[0_8px_22px_rgba(217,107,82,0.28)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D96B52]"
          >
            <MessageCircle className="w-4 h-4" />
            Send Order on WhatsApp
          </button>
          <p className="text-center text-[11px] text-[#5B6170]">
            Pay via UPI or Cash after confirmation · Zero upfront card required
          </p>
        </div>
      </div>
    </div>
  );
}
