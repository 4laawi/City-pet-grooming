import { Locale, PetType, SALON_INFO, SERVICES } from '../data/salonData';

export interface BookingDraft {
  petType: PetType;
  serviceId: string;
  date: string;
  timeSlot: string;
  ownerName: string;
  phone: string;
  notes: string;
}

export interface SubmittedBooking extends BookingDraft {
  id: string;
  createdAt: string;
  serviceName: string;
  dayLabel: string;
  whatsappUrl: string;
}

export interface ValidationErrors {
  ownerName?: string;
  phone?: string;
}

export interface DayOption {
  iso: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  label: string;
  fullLabel: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export const SALON_TIME_SLOTS = [
  '09:30',
  '11:00',
  '12:30',
  '14:30',
  '16:00',
  '17:30',
] as const;

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const WEEKDAYS_RO = ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm'] as const;

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;
const MONTHS_RO = [
  'Ian',
  'Feb',
  'Mar',
  'Apr',
  'Mai',
  'Iun',
  'Iul',
  'Aug',
  'Sep',
  'Oct',
  'Noi',
  'Dec',
] as const;

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Generates the next 7 calendar days starting from `baseDate` as tappable day options.
 */
export function getNextSevenDays(
  locale: Locale = 'en',
  baseDate: Date = new Date()
): DayOption[] {
  const weekdays = locale === 'ro' ? WEEKDAYS_RO : WEEKDAYS_EN;
  const months = locale === 'ro' ? MONTHS_RO : MONTHS_EN;
  const todayWord = locale === 'ro' ? 'Azi' : 'Today';
  const tomorrowWord = locale === 'ro' ? 'Mâine' : 'Tomorrow';

  const days: DayOption[] = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const d = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate() + offset
    );
    const iso = formatIsoDate(d);
    const weekdayShort = weekdays[d.getDay()];
    const dayNumber = String(d.getDate());
    const monthShort = months[d.getMonth()];
    const isToday = offset === 0;
    const isTomorrow = offset === 1;
    const label = isToday
      ? todayWord
      : isTomorrow
      ? tomorrowWord
      : weekdayShort;
    const fullLabel = `${weekdayShort}, ${dayNumber} ${monthShort}`;

    days.push({
      iso,
      weekdayShort,
      dayNumber,
      monthShort,
      label,
      fullLabel,
      isToday,
      isTomorrow,
    });
  }

  return days;
}

export function normalizePhoneForValidation(phone: string): string {
  return phone.replace(/[\s\-().]/g, '');
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = normalizePhoneForValidation(phone);
  // Supports Romanian local (07xxxxxxxx), +40xxxxxxxxx, or general international (+... 9-15 digits)
  return /^(\+?[0-9]{9,15})$/.test(cleaned);
}

/**
 * Validates only Name and Phone with clear inline messages.
 */
export function validateBookingForm(
  draft: Pick<BookingDraft, 'ownerName' | 'phone'>,
  locale: Locale = 'en'
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!draft.ownerName.trim() || draft.ownerName.trim().length < 2) {
    errors.ownerName =
      locale === 'ro'
        ? 'Te rugăm să introduci numele tău.'
        : 'Please enter your name.';
  }

  if (!draft.phone.trim()) {
    errors.phone =
      locale === 'ro'
        ? 'Te rugăm să introduci un număr de telefon.'
        : 'Please enter your phone number.';
  } else if (!isValidPhoneNumber(draft.phone)) {
    errors.phone =
      locale === 'ro'
        ? 'Introdu un număr valid (ex. 0765 113 333).'
        : 'Please enter a valid phone number.';
  }

  return errors;
}

export function getServicesForPetType(petType: PetType) {
  return SERVICES.filter((s) => s.petTypes.includes(petType));
}

export interface WhatsAppMessagePayload {
  petType: PetType;
  serviceName: string;
  dayLabel?: string;
  timeSlot?: string;
  ownerName?: string;
  phone?: string;
  notes?: string;
  locale?: Locale;
}

/**
 * Builds a pre-filled WhatsApp URL containing every detail selected or typed in the form.
 */
export function buildWhatsAppBookingUrl(
  payload: WhatsAppMessagePayload,
  whatsappDigits: string = SALON_INFO.whatsappDigits
): string {
  const locale = payload.locale ?? 'en';
  const petLabel =
    locale === 'ro'
      ? payload.petType === 'cat'
        ? 'Pisică'
        : 'Câine'
      : payload.petType === 'cat'
      ? 'Cat'
      : 'Dog';

  const whenParts = [
    payload.dayLabel?.trim(),
    payload.timeSlot?.trim()
      ? locale === 'ro'
        ? `la ${payload.timeSlot.trim()}`
        : `at ${payload.timeSlot.trim()}`
      : null,
  ].filter(Boolean);

  const lines =
    locale === 'ro'
      ? [
          'Bună ziua City Pet Grooming! Aș dori o programare:',
          `• Animal: ${petLabel}`,
          `• Serviciu: ${payload.serviceName}`,
          whenParts.length > 0 ? `• Când: ${whenParts.join(' ')}` : null,
          payload.ownerName?.trim()
            ? `• Nume: ${payload.ownerName.trim()}`
            : null,
          payload.phone?.trim() ? `• Telefon: ${payload.phone.trim()}` : null,
          payload.notes?.trim() ? `• Mesaj: ${payload.notes.trim()}` : null,
        ]
      : [
          'Hello City Pet Grooming! I would like to book a visit:',
          `• Pet: ${petLabel}`,
          `• Service: ${payload.serviceName}`,
          whenParts.length > 0 ? `• When: ${whenParts.join(' ')}` : null,
          payload.ownerName?.trim()
            ? `• Name: ${payload.ownerName.trim()}`
            : null,
          payload.phone?.trim() ? `• Phone: ${payload.phone.trim()}` : null,
          payload.notes?.trim() ? `• Note: ${payload.notes.trim()}` : null,
        ];

  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    lines.filter(Boolean).join('\n')
  )}`;
}

export function buildQuickWhatsAppUrl(
  message: string,
  whatsappDigits: string = SALON_INFO.whatsappDigits
): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
