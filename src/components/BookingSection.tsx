import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Locale,
  PetSize,
  PetType,
  SALON_INFO,
  SERVICES,
} from '../data/salonData';
import {
  BookingDraft,
  buildQuickWhatsAppUrl,
  buildWhatsAppBookingUrl,
  ConfirmedBooking,
  estimateDurationAndPrice,
  getAvailableSlots,
  getTodayDateString,
  getTomorrowDateString,
  loadSavedBookings,
  saveBookings,
  validateBookingForm,
  ValidationErrors,
} from '../utils/booking';
import {
  EDITORIAL_EASE,
  EditorialStarburst,
  RevealBlock,
} from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface BookingSectionProps {
  locale: Locale;
  preselectedServiceId: string;
  preselectedPetType: PetType;
}

const LABELS: Record<
  Locale,
  {
    kicker: string;
    heading: string;
    subheading: string;
    petType: string;
    dog: string;
    cat: string;
    petSize: string;
    small: string;
    medium: string;
    large: string;
    service: string;
    date: string;
    timeSlot: string;
    bookedLabel: string;
    ownerName: string;
    ownerPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    petName: string;
    petPlaceholder: string;
    breed: string;
    breedPlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    submit: string;
    estimateTitle: string;
    estimateSub: string;
    durationLabel: string;
    slotLabel: string;
    tariffLabel: string;
    whatsappDirectTitle: string;
    whatsappDirectDesc: string;
    whatsappDirectCta: string;
    confirmedTitle: string;
    confirmedSub: string;
    sendWhatsAppCta: string;
    bookAnother: string;
    recentTitle: string;
    cancelBooking: string;
  }
> = {
  en: {
    kicker: 'Online Appointment Request',
    heading: 'Book your pet’s grooming session',
    subheading:
      'Choose a service and preferred time below. Your request is confirmed directly by phone or WhatsApp.',
    petType: 'Pet type',
    dog: 'Dog',
    cat: 'Cat',
    petSize: 'Dog size',
    small: 'Small (under 10 kg)',
    medium: 'Medium (10–25 kg)',
    large: 'Large (25 kg+)',
    service: 'Grooming service',
    date: 'Preferred date',
    timeSlot: 'Preferred time',
    bookedLabel: 'Booked',
    ownerName: 'Your name',
    ownerPlaceholder: 'e.g. Maria Ionescu',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: 'e.g. +40 765 113 333',
    petName: 'Pet’s name',
    petPlaceholder: 'e.g. Milo',
    breed: 'Breed (optional)',
    breedPlaceholder: 'e.g. Maltese Bichon, Poodle, Russian Blue',
    notes: 'Coat notes or special care (optional)',
    notesPlaceholder:
      'First haircut, shy with dryers, matting, preferred cut...',
    submit: 'Confirm Booking Request',
    estimateTitle: 'Demo Session Summary',
    estimateSub: 'Orientative estimate · final pricing confirmed by salon',
    durationLabel: 'Duration',
    slotLabel: 'Slot',
    tariffLabel: 'Estimated tariff',
    whatsappDirectTitle: 'Prefer to book via WhatsApp?',
    whatsappDirectDesc:
      'Send a quick message or photo of your pet directly to City Pet Grooming.',
    whatsappDirectCta: 'Message on WhatsApp',
    confirmedTitle: 'Booking request saved',
    confirmedSub:
      'Your appointment slot is reserved in this demo. Send the pre-filled message below to confirm directly with the groomer on WhatsApp.',
    sendWhatsAppCta: 'Send Details on WhatsApp',
    bookAnother: 'Book another appointment',
    recentTitle: 'Saved demo booking requests',
    cancelBooking: 'Remove booking',
  },
  ro: {
    kicker: 'Cerere de Programare Online',
    heading: 'Programează sesiunea de grooming',
    subheading:
      'Alege serviciul și intervalul preferat. Confirmarea finală se face rapid telefonic sau pe WhatsApp.',
    petType: 'Tip animal',
    dog: 'Câine',
    cat: 'Pisică',
    petSize: 'Talie câine',
    small: 'Mică (sub 10 kg)',
    medium: 'Medie (10–25 kg)',
    large: 'Mare (25 kg+)',
    service: 'Serviciu dorit',
    date: 'Data preferată',
    timeSlot: 'Ora preferată',
    bookedLabel: 'Ocupat',
    ownerName: 'Numele tău',
    ownerPlaceholder: 'ex. Maria Ionescu',
    phone: 'Telefon / WhatsApp',
    phonePlaceholder: 'ex. +40 765 113 333',
    petName: 'Numele animăluțului',
    petPlaceholder: 'ex. Milo',
    breed: 'Rasă (opțional)',
    breedPlaceholder: 'ex. Bichon Maltez, Pudel, Albastru de Rusia',
    notes: 'Observații despre blană sau comportament (opțional)',
    notesPlaceholder: 'Prima vizită, blană încâlcită, emotiv la uscător...',
    submit: 'Trimite Cererea de Programare',
    estimateTitle: 'Rezumat Estimativ (Demo)',
    estimateSub: 'Estimare orientativă · tariful final se confirmă cu salonul',
    durationLabel: 'Durată',
    slotLabel: 'Interval',
    tariffLabel: 'Tarif estimativ',
    whatsappDirectTitle: 'Preferi programarea pe WhatsApp?',
    whatsappDirectDesc:
      'Trimite un mesaj direct salonului City Pet Grooming la +40 765 113 333.',
    whatsappDirectCta: 'Scrie pe WhatsApp',
    confirmedTitle: 'Cererea de programare a fost înregistrată',
    confirmedSub:
      'Intervalul a fost rezervat în demo. Poți trimite detaliile direct pe WhatsApp pentru confirmare rapidă.',
    sendWhatsAppCta: 'Trimite pe WhatsApp',
    bookAnother: 'Fă o altă programare',
    recentTitle: 'Programări salvate (Demo)',
    cancelBooking: 'Șterge programarea',
  },
};

export function BookingSection({
  locale,
  preselectedServiceId,
  preselectedPetType,
}: BookingSectionProps) {
  const t = LABELS[locale];
  const todayStr = useMemo(() => getTodayDateString(), []);

  const [bookings, setBookings] = useState<ConfirmedBooking[]>(() =>
    loadSavedBookings()
  );
  const [draft, setDraft] = useState<BookingDraft>(() => ({
    ownerName: '',
    phone: '',
    petName: '',
    petType: preselectedPetType,
    petSize: 'small',
    breed: '',
    serviceId: preselectedServiceId,
    date: getTomorrowDateString(),
    timeSlot: '11:00',
    notes: '',
  }));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  // Sync external service selection from Services or Hero strip
  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      petType: preselectedPetType,
      serviceId: preselectedServiceId,
    }));
    setConfirmed(null);
  }, [preselectedServiceId, preselectedPetType]);

  const compatibleServices = useMemo(
    () => SERVICES.filter((s) => s.petTypes.includes(draft.petType)),
    [draft.petType]
  );

  const slots = useMemo(
    () => getAvailableSlots(draft.date, bookings),
    [draft.date, bookings]
  );

  // Ensure selected time slot stays available when date or bookings change
  useEffect(() => {
    const currentSlot = slots.find((s) => s.time === draft.timeSlot);
    if (!currentSlot || currentSlot.booked) {
      const firstOpen = slots.find((s) => !s.booked);
      setDraft((prev) => ({ ...prev, timeSlot: firstOpen?.time ?? '' }));
    }
  }, [slots, draft.timeSlot]);

  const activeService =
    SERVICES.find((s) => s.id === draft.serviceId) ?? compatibleServices[0];

  const estimate = estimateDurationAndPrice(
    activeService.id,
    draft.petType,
    draft.petSize
  );

  const handlePetTypeChange = (nextType: PetType) => {
    const firstValid =
      SERVICES.find((s) => s.petTypes.includes(nextType)) ?? SERVICES[0];
    setDraft((prev) => ({
      ...prev,
      petType: nextType,
      serviceId:
        prev.serviceId &&
        SERVICES.find((s) => s.id === prev.serviceId)?.petTypes.includes(
          nextType
        )
          ? prev.serviceId
          : firstValid.id,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingForm(draft, todayStr);

    const chosenSlot = slots.find((s) => s.time === draft.timeSlot);
    if (!validation.timeSlot && (!chosenSlot || chosenSlot.booked)) {
      validation.timeSlot = 'This time slot is no longer available.';
    }

    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const newBooking: ConfirmedBooking = {
      ...draft,
      id: `cpg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      serviceName: activeService.title[locale],
      estimatedPriceRon: estimate.priceRon,
      estimatedDurationMin: estimate.durationMin,
    };

    const nextBookings = [newBooking, ...bookings];
    setBookings(nextBookings);
    saveBookings(nextBookings);
    setConfirmed(newBooking);
  };

  const handleRemoveBooking = (id: string) => {
    const nextBookings = bookings.filter((b) => b.id !== id);
    setBookings(nextBookings);
    saveBookings(nextBookings);
    if (confirmed?.id === id) {
      setConfirmed(null);
    }
  };

  const handleResetForNewBooking = () => {
    setConfirmed(null);
    setDraft((prev) => ({
      ...prev,
      petName: '',
      breed: '',
      notes: '',
    }));
    setErrors({});
  };

  const quickWhatsAppUrl = buildQuickWhatsAppUrl(
    locale === 'en'
      ? `Hello City Pet Grooming! I'd like to ask about booking ${activeService.title.en}.`
      : `Bună ziua City Pet Grooming! Aș dori informații pentru ${activeService.title.ro}.`
  );

  return (
    <section
      id="booking"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl">
          <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726]">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-[#555956] leading-relaxed">
            {t.subheading}
          </p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive booking form or confirmation panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DCD0] p-6 sm:p-8 shadow-[0_12px_34px_rgba(34,39,38,0.04)]">
            <AnimatePresence mode="wait">
              {confirmed ? (
                <motion.div
                  key="confirmed"
                  data-testid="booking-confirmation"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#2B5943] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#222726]">
                        {t.confirmedTitle}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#555956] leading-relaxed">
                        {t.confirmedSub}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E6E0D4] text-sm">
                    <div>
                      <dt className="text-xs text-[#555956]">{t.service}</dt>
                      <dd className="mt-1 font-semibold text-[#222726]">
                        {confirmed.serviceName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#555956]">
                        {t.date} &amp; {t.timeSlot}
                      </dt>
                      <dd className="mt-1 font-semibold text-[#222726] tabular-nums">
                        {confirmed.date} · {confirmed.timeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#555956]">{t.petName}</dt>
                      <dd className="mt-1 font-semibold text-[#222726]">
                        {confirmed.petName}
                        {confirmed.breed ? ` (${confirmed.breed})` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#555956]">{t.ownerName}</dt>
                      <dd className="mt-1 font-semibold text-[#222726] tabular-nums">
                        {confirmed.ownerName} · {confirmed.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppBookingUrl(confirmed)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2B5943] rounded-full hover:bg-[#224634] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.sendWhatsAppCta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetForNewBooking}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#222726] bg-[#FAF8F4] border border-[#DCD5C7] rounded-full hover:bg-[#EFECE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.bookAnother}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="space-y-6"
                >
                  {/* Step 1: Pet Type & Size */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <span className="block text-sm font-medium text-[#222726] mb-2">
                        {t.petType}
                      </span>
                      <div
                        role="group"
                        aria-label={t.petType}
                        className="grid grid-cols-2 gap-1 p-1 bg-[#EFECE4] border border-[#E2DCD0] rounded-xl"
                      >
                        {(['dog', 'cat'] as const).map((type) => {
                          const active = draft.petType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => handlePetTypeChange(type)}
                              aria-pressed={active}
                              className={`relative py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                                active
                                  ? 'text-[#FAF8F4]'
                                  : 'text-[#555956] hover:text-[#222726]'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="booking-pet-type"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-lg bg-[#222726]"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="relative z-10">
                                {type === 'dog' ? t.dog : t.cat}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {draft.petType === 'dog' && (
                      <div>
                        <label
                          htmlFor="booking-pet-size"
                          className="block text-sm font-medium text-[#222726] mb-2"
                        >
                          {t.petSize}
                        </label>
                        <select
                          id="booking-pet-size"
                          value={draft.petSize}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              petSize: e.target.value as PetSize,
                            }))
                          }
                          className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] focus:border-[#222726] focus:bg-white transition-colors"
                        >
                          <option value="small">{t.small}</option>
                          <option value="medium">{t.medium}</option>
                          <option value="large">{t.large}</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Step 2: Service & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.service}
                      </label>
                      <select
                        id="booking-service"
                        value={draft.serviceId}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            serviceId: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.serviceId)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] focus:border-[#222726] focus:bg-white transition-colors"
                      >
                        {compatibleServices.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title[locale]}
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.serviceId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.date}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayStr}
                        value={draft.date}
                        onChange={(e) => {
                          setDraft((prev) => ({
                            ...prev,
                            date: e.target.value,
                          }));
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] tabular-nums focus:border-[#222726] focus:bg-white transition-colors"
                      />
                      {errors.date && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.date}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Step 3: Time slot picker */}
                  <div>
                    <span className="block text-sm font-medium text-[#222726] mb-2">
                      {t.timeSlot}
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {slots.map((slot) => {
                        const isSelected =
                          !slot.booked && draft.timeSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={slot.booked}
                            onClick={() => {
                              setDraft((prev) => ({
                                ...prev,
                                timeSlot: slot.time,
                              }));
                              setErrors((prev) => ({
                                ...prev,
                                timeSlot: undefined,
                              }));
                            }}
                            aria-pressed={isSelected}
                            className={`py-2.5 px-2 rounded-xl border text-xs sm:text-sm font-medium tabular-nums transition-all duration-150 ${
                              slot.booked
                                ? 'bg-[#EFECE4] border-[#E2DCD0] text-[#8D8980] cursor-not-allowed line-through'
                                : isSelected
                                ? 'bg-[#222726] border-[#222726] text-[#FAF8F4] cursor-pointer shadow-xs'
                                : 'bg-[#FAF8F4] border-[#DCD5C7] text-[#222726] hover:border-[#222726] hover:bg-white cursor-pointer'
                            }`}
                          >
                            <span className="block">{slot.time}</span>
                            {slot.booked && (
                              <span className="block text-[10px] no-underline font-normal mt-0.5">
                                {t.bookedLabel}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.timeSlot}
                      </p>
                    )}
                  </div>

                  {/* Step 4: Owner & Pet details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-owner-name"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.ownerName} *
                      </label>
                      <input
                        id="booking-owner-name"
                        type="text"
                        autoComplete="name"
                        placeholder={t.ownerPlaceholder}
                        value={draft.ownerName}
                        onChange={(e) => {
                          setDraft((prev) => ({
                            ...prev,
                            ownerName: e.target.value,
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            ownerName: undefined,
                          }));
                        }}
                        aria-invalid={Boolean(errors.ownerName)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] placeholder:text-[#8D8980] focus:border-[#222726] focus:bg-white transition-colors"
                      />
                      {errors.ownerName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.ownerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.phone} *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder={t.phonePlaceholder}
                        value={draft.phone}
                        onChange={(e) => {
                          setDraft((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }));
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] placeholder:text-[#8D8980] tabular-nums focus:border-[#222726] focus:bg-white transition-colors"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-pet-name"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.petName} *
                      </label>
                      <input
                        id="booking-pet-name"
                        type="text"
                        placeholder={t.petPlaceholder}
                        value={draft.petName}
                        onChange={(e) => {
                          setDraft((prev) => ({
                            ...prev,
                            petName: e.target.value,
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            petName: undefined,
                          }));
                        }}
                        aria-invalid={Boolean(errors.petName)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] placeholder:text-[#8D8980] focus:border-[#222726] focus:bg-white transition-colors"
                      />
                      {errors.petName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.petName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-breed"
                        className="block text-sm font-medium text-[#222726] mb-2"
                      >
                        {t.breed}
                      </label>
                      <input
                        id="booking-breed"
                        type="text"
                        placeholder={t.breedPlaceholder}
                        value={draft.breed}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            breed: e.target.value,
                          }))
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] placeholder:text-[#8D8980] focus:border-[#222726] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-medium text-[#222726] mb-2"
                    >
                      {t.notes}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder={t.notesPlaceholder}
                      value={draft.notes}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#DCD5C7] text-sm text-[#222726] placeholder:text-[#8D8980] focus:border-[#222726] focus:bg-white transition-colors"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-medium text-[#FAF8F4] bg-[#222726] rounded-full hover:bg-[#353B39] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.submit}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Live estimate + Direct WhatsApp with Lab & Cat cutout + Saved demo bookings */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DCD5C7] bg-[#F3F0EA] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[#222726]">
                {t.estimateTitle}
              </h3>
              <p className="mt-1 text-xs text-[#555956]">{t.estimateSub}</p>

              <div className="mt-5 pt-5 border-t border-[#DFD8CA] space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#555956]">{t.service}</span>
                  <span className="font-medium text-[#222726] text-right">
                    {confirmed
                      ? confirmed.serviceName
                      : activeService.title[locale]}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#555956] inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {t.durationLabel}
                  </span>
                  <span className="font-medium text-[#222726] tabular-nums">
                    ~
                    {confirmed
                      ? confirmed.estimatedDurationMin
                      : estimate.durationMin}{' '}
                    min
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#555956] inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    {t.slotLabel}
                  </span>
                  <span className="font-medium text-[#222726] tabular-nums">
                    {confirmed
                      ? `${confirmed.date} · ${confirmed.timeSlot}`
                      : `${draft.date} · ${draft.timeSlot || '—'}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#DFD8CA] flex items-baseline justify-between gap-4">
                  <span className="font-medium text-[#222726]">
                    {t.tariffLabel}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#222726] tabular-nums">
                    ~
                    {confirmed
                      ? confirmed.estimatedPriceRon
                      : estimate.priceRon}{' '}
                    RON
                  </span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp & Phone editorial card featuring the true-transparent Smiling Yellow Labrador cutout */}
            <div className="relative rounded-2xl border border-[#DCD5C7] bg-editorial-grid overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[#E5D3BC]/50"
              />

              <div className="pointer-events-none absolute top-5 right-5 z-10 text-[#CFA982]">
                <EditorialStarburst size={26} spinDuration={26} />
              </div>

              <div className="relative z-10 p-6 sm:p-7 pb-3">
                <h3 className="font-display text-xl font-semibold text-[#222726]">
                  {t.whatsappDirectTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#555956] leading-relaxed max-w-xs">
                  {t.whatsappDirectDesc}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B5943] rounded-full hover:bg-[#224634] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.whatsappDirectCta}</span>
                  </a>

                  <a
                    href={`tel:${SALON_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#222726] bg-[#FAF8F4] border border-[#DCD5C7] rounded-full hover:bg-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{SALON_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
                className="relative z-10 mt-2 px-6 flex justify-center items-end"
              >
                <SafePetImage
                  src="/assets/aistudio/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503.png"
                  alt="Smiling golden Labrador ready for a gentle grooming appointment"
                  eager
                  className="w-auto max-h-[235px] object-contain object-bottom pet-cutout-shadow select-none"
                  fallbackTitle="City Pet Grooming WhatsApp"
                />
              </motion.div>
            </div>

            {/* Saved demo bookings list */}
            {bookings.length > 0 && (
              <div
                data-testid="saved-bookings-list"
                className="rounded-2xl border border-[#DCD5C7] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[#222726]">
                    {t.recentTitle}
                  </h3>
                  <span className="text-xs text-[#555956] tabular-nums">
                    {bookings.length}
                  </span>
                </div>
                <ul className="mt-4 divide-y divide-[#ECE7DD]">
                  {bookings.slice(0, 4).map((item) => (
                    <li
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#222726] truncate">
                          {item.petName} · {item.serviceName}
                        </p>
                        <p className="text-xs text-[#555956] tabular-nums">
                          {item.date} at {item.timeSlot} · {item.ownerName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveBooking(item.id)}
                        aria-label={`${t.cancelBooking} for ${item.petName}`}
                        className="p-2 text-[#555956] hover:text-red-700 rounded-lg transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
