import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuickWhatsAppUrl,
  buildWhatsAppBookingUrl,
  getNextSevenDays,
  getServicesForPetType,
  isValidPhoneNumber,
  SALON_TIME_SLOTS,
  validateBookingForm,
} from './booking';

test('isValidPhoneNumber accepts Romanian and international formats and rejects invalid input', () => {
  assert.equal(isValidPhoneNumber('+40765113333'), true);
  assert.equal(isValidPhoneNumber('+40 765 113 333'), true);
  assert.equal(isValidPhoneNumber('0765 113 333'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('not-a-phone'), false);
});

test('getNextSevenDays returns exactly 7 consecutive days with Today and Tomorrow labels', () => {
  const base = new Date(2026, 11, 5); // Sat Dec 5, 2026
  const days = getNextSevenDays('en', base);

  assert.equal(days.length, 7);
  assert.equal(days[0].iso, '2026-12-05');
  assert.equal(days[0].label, 'Today');
  assert.equal(days[0].isToday, true);
  assert.equal(days[1].iso, '2026-12-06');
  assert.equal(days[1].label, 'Tomorrow');
  assert.equal(days[1].isTomorrow, true);
  assert.equal(days[6].iso, '2026-12-11');
  assert.equal(days[6].weekdayShort, 'Fri');
});

test('validateBookingForm validates only name and phone with clear inline messages', () => {
  const emptyErrors = validateBookingForm({ ownerName: '', phone: '' }, 'en');
  assert.ok(emptyErrors.ownerName);
  assert.ok(emptyErrors.phone);
  assert.deepEqual(Object.keys(emptyErrors).sort(), ['ownerName', 'phone']);

  const badPhoneErrors = validateBookingForm(
    { ownerName: 'Maria', phone: '123' },
    'en'
  );
  assert.equal(badPhoneErrors.ownerName, undefined);
  assert.ok(badPhoneErrors.phone);

  const validErrors = validateBookingForm(
    { ownerName: 'Maria Ionescu', phone: '+40 765 113 333' },
    'en'
  );
  assert.deepEqual(validErrors, {});
});

test('getServicesForPetType filters dog and cat services accurately', () => {
  const dogServices = getServicesForPetType('dog').map((s) => s.id);
  const catServices = getServicesForPetType('cat').map((s) => s.id);

  assert.ok(dogServices.includes('full-groom'));
  assert.ok(dogServices.includes('bath-tidy'));
  assert.ok(dogServices.includes('puppy-intro'));
  assert.ok(dogServices.includes('nail-express'));
  assert.equal(dogServices.includes('cat-groom'), false);

  assert.deepEqual(catServices, ['cat-groom', 'nail-express']);
});

test('buildWhatsAppBookingUrl encodes full form details and gracefully handles optional day/time/notes', () => {
  const fullUrl = buildWhatsAppBookingUrl({
    petType: 'dog',
    serviceName: 'Bath & Tidy',
    dayLabel: 'Mon, 7 Dec',
    timeSlot: '14:30',
    ownerName: 'Maria Ionescu',
    phone: '+40 765 113 333',
    notes: 'Shy around dryers',
    locale: 'en',
  });

  assert.ok(fullUrl.startsWith('https://wa.me/40765113333?text='));
  const decodedFull = decodeURIComponent(fullUrl.split('?text=')[1]);
  assert.ok(decodedFull.includes('Pet: Dog'));
  assert.ok(decodedFull.includes('Service: Bath & Tidy'));
  assert.ok(decodedFull.includes('When: Mon, 7 Dec at 14:30'));
  assert.ok(decodedFull.includes('Name: Maria Ionescu'));
  assert.ok(decodedFull.includes('Phone: +40 765 113 333'));
  assert.ok(decodedFull.includes('Note: Shy around dryers'));

  const partialUrl = buildWhatsAppBookingUrl({
    petType: 'cat',
    serviceName: 'Cat Grooming',
    locale: 'en',
  });
  const decodedPartial = decodeURIComponent(partialUrl.split('?text=')[1]);
  assert.ok(decodedPartial.includes('Pet: Cat'));
  assert.ok(decodedPartial.includes('Service: Cat Grooming'));
  assert.equal(decodedPartial.includes('When:'), false);
  assert.equal(decodedPartial.includes('Note:'), false);
});

test('SALON_TIME_SLOTS has sensible daytime appointment times', () => {
  assert.ok(SALON_TIME_SLOTS.length >= 5);
  assert.ok(SALON_TIME_SLOTS.includes('11:00'));
});

test('buildQuickWhatsAppUrl formats inquiry link properly', () => {
  const url = buildQuickWhatsAppUrl('Hello! Question about pricing.');
  assert.equal(
    url,
    'https://wa.me/40765113333?text=Hello!%20Question%20about%20pricing.'
  );
});
