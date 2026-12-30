import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderTotal,
  calculateSavingsPercent,
  validateBookingForm,
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
  formatInr,
  getKitchenStatus,
  getTomorrowDateIso,
  type BookingFormState,
} from './orderUtils';

test('formatInr formats Indian currency with grouping', () => {
  assert.equal(formatInr(270), '₹270');
  assert.equal(formatInr(2295), '₹2,295');
  assert.equal(formatInr(4420), '₹4,420');
});

test('calculateOrderTotal computes accurate totals and savings for each plan and quantity', () => {
  const trialLunch = calculateOrderTotal('trial', 'lunch', 1);
  assert.equal(trialLunch.total, 270);
  assert.equal(trialLunch.savings, 0);

  const monthlyBoth = calculateOrderTotal('monthly', 'both', 2);
  assert.equal(monthlyBoth.unitPrice, 4420);
  assert.equal(monthlyBoth.total, 8840);
  assert.equal(monthlyBoth.savings, (5200 - 4420) * 2);

  // Clamps out-of-range quantities cleanly
  const clamped = calculateOrderTotal('weekly', 'dinner', 0);
  assert.equal(clamped.total, 595);
});

test('calculateSavingsPercent returns rounded percentage', () => {
  assert.equal(calculateSavingsPercent(2295, 2700), 15);
  assert.equal(calculateSavingsPercent(270, undefined), 0);
  assert.equal(calculateSavingsPercent(300, 270), 0);
});

test('validateBookingForm catches missing required fields and bad phone numbers', () => {
  const invalid: BookingFormState = {
    planId: 'monthly',
    mealSlot: 'lunch',
    customerName: 'A',
    phone: '12345',
    area: '',
    startDate: '',
    timeSlot: '12:45 PM – 1:30 PM',
    dietaryPref: 'Regular Veg',
    quantity: 25,
    notes: '',
  };

  const errors = validateBookingForm(invalid);
  assert.ok(errors.customerName);
  assert.ok(errors.phone);
  assert.ok(errors.area);
  assert.ok(errors.startDate);
  assert.ok(errors.quantity);

  const valid: BookingFormState = {
    ...invalid,
    customerName: 'Neha Deshmukh',
    phone: '9876543210',
    area: 'MP Nagar',
    startDate: '2026-12-30',
    quantity: 2,
  };
  assert.deepEqual(validateBookingForm(valid), {});

  const validNoPhone: BookingFormState = {
    ...valid,
    phone: '',
  };
  assert.deepEqual(validateBookingForm(validNoPhone), {});
});

test('buildWhatsAppMessage and buildWhatsAppOrderUrl produce formatted encoded deep link', () => {
  const form: BookingFormState = {
    planId: 'monthly',
    mealSlot: 'both',
    customerName: 'Anurag Tiwari',
    phone: '8962418594',
    area: 'Indrapuri',
    startDate: '2026-12-30',
    timeSlot: 'Lunch 1:00 PM · Dinner 8:00 PM',
    dietaryPref: 'Jain (No Onion-Garlic)',
    quantity: 2,
    notes: 'Extra roti please',
  };
  const summary = calculateOrderTotal(form.planId, form.mealSlot, form.quantity);
  const message = buildWhatsAppMessage(form, summary);
  assert.match(message, /Three Hearts Kitchen/);
  assert.match(message, /Anurag Tiwari/);
  assert.match(message, /Indrapuri/);
  assert.match(message, /Jain \(No Onion-Garlic\)/);
  assert.match(message, /₹8,840/);
  assert.match(message, /Extra roti please/);

  const url = buildWhatsAppOrderUrl(form, summary, '+91 89624 18594');
  assert.ok(url.startsWith('https://wa.me/918962418594?text='));
  assert.ok(url.includes(encodeURIComponent('Anurag Tiwari')));
});

test('getKitchenStatus switches copy after 10:00 AM cutoff', () => {
  const morning = getKitchenStatus(new Date('2026-12-29T08:30:00'));
  assert.match(morning.label, /Today's Lunch Orders/);

  const afternoon = getKitchenStatus(new Date('2026-12-29T13:15:00'));
  assert.match(afternoon.label, /Tomorrow's Lunch Orders/);
});

test('getTomorrowDateIso formats next day in YYYY-MM-DD', () => {
  assert.equal(getTomorrowDateIso(new Date('2026-12-29T10:00:00')), '2026-12-30');
});
