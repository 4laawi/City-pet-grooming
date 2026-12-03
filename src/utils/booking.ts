import { PetSize, PetType, SALON_INFO, SERVICES } from '../data/salonData';

export interface BookingDraft {
  ownerName: string;
  phone: string;
  petName: string;
  petType: PetType;
  petSize: PetSize;
  breed: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  notes: string;
}

export interface ConfirmedBooking extends BookingDraft {
  id: string;
  createdAt: string;
  serviceName: string;
  estimatedPriceRon: number;
  estimatedDurationMin: number;
}

export interface ValidationErrors {
  ownerName?: string;
  phone?: string;
  petName?: string;
  serviceId?: string;
  date?: string;
  timeSlot?: string;
}

export interface TimeSlotAvailability {
  time: string;
  booked: boolean;
}

export const SALON_TIME_SLOTS = [
  '09:30',
  '11:00',
  '12:30',
  '14:30',
  '16:00',
  '17:30',
] as const;

const STORAGE_KEY = 'city_pet_grooming_demo_bookings_v1';

export function getTomorrowDateString(now: Date = new Date()): string {
  const next = new Date(now);
  next.setDate(next.getDate() + 1);
  // Skip Sunday (0) if tomorrow is Sunday so default is a standard salon day
  if (next.getDay() === 0) {
    next.setDate(next.getDate() + 1);
  }
  const year = next.getFullYear();
  const month = String(next.getMonth() + 1).padStart(2, '0');
  const day = String(next.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateString(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizePhoneForValidation(phone: string): string {
  return phone.replace(/[\s\-().]/g, '');
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = normalizePhoneForValidation(phone);
  // Supports Romanian local (07xxxxxxxx), +40xxxxxxxxx, or general international (+... 8-15 digits)
  return /^(\+?[0-9]{9,15})$/.test(cleaned);
}

export function estimateDurationAndPrice(
  serviceId: string,
  petType: PetType,
  petSize: PetSize
): { durationMin: number; priceRon: number } {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  let price = service.basePriceRon;
  let duration = service.baseDurationMin;

  if (petType === 'dog' && service.id !== 'nail-express') {
    if (petSize === 'medium') {
      price += 35;
      duration += 20;
    } else if (petSize === 'large') {
      price += 75;
      duration += 40;
    }
  }

  return { durationMin: duration, priceRon: price };
}

export function getAvailableSlots(
  dateStr: string,
  existingBookings: ConfirmedBooking[]
): TimeSlotAvailability[] {
  const takenOnDate = new Set(
    existingBookings
      .filter((b) => b.date === dateStr)
      .map((b) => b.timeSlot)
  );

  return SALON_TIME_SLOTS.map((time) => ({
    time,
    booked: takenOnDate.has(time),
  }));
}

export function validateBookingForm(
  draft: BookingDraft,
  todayStr: string = getTodayDateString()
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!draft.ownerName.trim() || draft.ownerName.trim().length < 2) {
    errors.ownerName = 'Please enter your name.';
  }

  if (!draft.phone.trim()) {
    errors.phone = 'Please enter a phone or WhatsApp number.';
  } else if (!isValidPhoneNumber(draft.phone)) {
    errors.phone = 'Please enter a valid phone number (e.g. +40 765 113 333).';
  }

  if (!draft.petName.trim()) {
    errors.petName = 'Please enter your pet’s name.';
  }

  const matchedService = SERVICES.find((s) => s.id === draft.serviceId);
  if (!matchedService) {
    errors.serviceId = 'Please select a grooming service.';
  }

  if (!draft.date.trim()) {
    errors.date = 'Please choose a preferred date.';
  } else if (draft.date < todayStr) {
    errors.date = 'Please select today or a future date.';
  }

  if (!draft.timeSlot.trim()) {
    errors.timeSlot = 'Please pick a preferred time slot.';
  }

  return errors;
}

export function buildWhatsAppBookingUrl(
  booking: Pick<
    ConfirmedBooking,
    | 'ownerName'
    | 'phone'
    | 'petName'
    | 'petType'
    | 'petSize'
    | 'breed'
    | 'serviceName'
    | 'date'
    | 'timeSlot'
    | 'notes'
  >,
  whatsappDigits: string = SALON_INFO.whatsappDigits
): string {
  const petDetails = [
    booking.petName.trim(),
    booking.petType === 'cat' ? 'Cat' : `Dog (${booking.petSize})`,
    booking.breed.trim() ? booking.breed.trim() : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const lines = [
    'Hello City Pet Grooming! I would like to request an appointment:',
    `• Service: ${booking.serviceName}`,
    `• Date & Time: ${booking.date} at ${booking.timeSlot}`,
    `• Pet: ${petDetails}`,
    `• Owner: ${booking.ownerName.trim()} (${booking.phone.trim()})`,
    booking.notes.trim() ? `• Notes: ${booking.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildQuickWhatsAppUrl(
  message: string,
  whatsappDigits: string = SALON_INFO.whatsappDigits
): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function loadSavedBookings(): ConfirmedBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: ConfirmedBooking[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors in restricted preview contexts
  }
}
