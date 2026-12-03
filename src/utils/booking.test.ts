import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuickWhatsAppUrl,
  buildWhatsAppBookingUrl,
  estimateDurationAndPrice,
  getAvailableSlots,
  isValidPhoneNumber,
  validateBookingForm,
  type BookingDraft,
  type ConfirmedBooking,
} from './booking';

test('isValidPhoneNumber accepts Romanian and international phone formats and rejects invalid input', () => {
  assert.equal(isValidPhoneNumber('+40765113333'), true);
  assert.equal(isValidPhoneNumber('+40 765 113 333'), true);
  assert.equal(isValidPhoneNumber('0765 113 333'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('not-a-phone'), false);
});

test('validateBookingForm catches missing required fields and past dates without silently bypassing', () => {
  const emptyDraft: BookingDraft = {
    ownerName: '',
    phone: '',
    petName: '',
    petType: 'dog',
    petSize: 'small',
    breed: '',
    serviceId: '',
    date: '2020-01-01',
    timeSlot: '',
    notes: '',
  };

  const errors = validateBookingForm(emptyDraft, '2026-12-02');
  assert.ok(errors.ownerName);
  assert.ok(errors.phone);
  assert.ok(errors.petName);
  assert.ok(errors.serviceId);
  assert.ok(errors.date);
  assert.ok(errors.timeSlot);
});

test('validateBookingForm passes with valid Romanian booking details', () => {
  const validDraft: BookingDraft = {
    ownerName: 'Maria Ionescu',
    phone: '+40 765 113 333',
    petName: 'Milo',
    petType: 'dog',
    petSize: 'small',
    breed: 'Maltese Bichon',
    serviceId: 'full-groom',
    date: '2026-12-10',
    timeSlot: '11:00',
    notes: 'Prefers calm hand drying',
  };

  const errors = validateBookingForm(validDraft, '2026-12-02');
  assert.deepEqual(errors, {});
});

test('estimateDurationAndPrice adjusts dog grooming estimates by size', () => {
  const smallDog = estimateDurationAndPrice('full-groom', 'dog', 'small');
  const mediumDog = estimateDurationAndPrice('full-groom', 'dog', 'medium');
  const largeDog = estimateDurationAndPrice('full-groom', 'dog', 'large');

  assert.equal(smallDog.priceRon, 160);
  assert.equal(mediumDog.priceRon, 195);
  assert.equal(largeDog.priceRon, 235);
  assert.ok(largeDog.durationMin > mediumDog.durationMin);
});

test('getAvailableSlots marks already-booked slots on the same date as unavailable', () => {
  const existing: ConfirmedBooking[] = [
    {
      id: 'b1',
      createdAt: '2026-12-02T10:00:00Z',
      ownerName: 'Ana',
      phone: '0765113333',
      petName: 'Bella',
      petType: 'dog',
      petSize: 'small',
      breed: 'Bichon',
      serviceId: 'full-groom',
      serviceName: 'Full Grooming & Breed Styling',
      date: '2026-12-10',
      timeSlot: '11:00',
      notes: '',
      estimatedPriceRon: 160,
      estimatedDurationMin: 90,
    },
  ];

  const slots = getAvailableSlots('2026-12-10', existing);
  const slot11 = slots.find((s) => s.time === '11:00');
  const slot1230 = slots.find((s) => s.time === '12:30');
  assert.equal(slot11?.booked, true);
  assert.equal(slot1230?.booked, false);

  const otherDaySlots = getAvailableSlots('2026-12-11', existing);
  assert.equal(otherDaySlots.find((s) => s.time === '11:00')?.booked, false);
});

test('buildWhatsAppBookingUrl targets +40765113333 and encodes booking details', () => {
  const url = buildWhatsAppBookingUrl({
    ownerName: 'Elena Popescu',
    phone: '+40722111222',
    petName: 'Luna',
    petType: 'cat',
    petSize: 'small',
    breed: 'Russian Blue',
    serviceName: 'Calm Cat Grooming & Styling',
    date: '2026-12-12',
    timeSlot: '14:30',
    notes: 'Shy at first',
  });

  assert.ok(url.startsWith('https://wa.me/40765113333?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Calm Cat Grooming & Styling'));
  assert.ok(decoded.includes('Luna'));
  assert.ok(decoded.includes('2026-12-12 at 14:30'));
  assert.ok(decoded.includes('Elena Popescu'));
});

test('buildQuickWhatsAppUrl formats inquiry link properly', () => {
  const url = buildQuickWhatsAppUrl('Hello! Question about pricing.');
  assert.equal(
    url,
    'https://wa.me/40765113333?text=Hello!%20Question%20about%20pricing.'
  );
});
