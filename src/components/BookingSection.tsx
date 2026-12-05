import { FormEvent, PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Locale, PetType, SALON_INFO, SERVICES } from '../data/salonData';
import {
  BookingDraft,
  buildWhatsAppBookingUrl,
  getNextSevenDays,
  getServicesForPetType,
  SALON_TIME_SLOTS,
  SubmittedBooking,
  validateBookingForm,
  ValidationErrors,
} from '../utils/booking';
import { normalizePointerPosition } from '../utils/heroMotion';
import { shouldEnableParallax } from '../utils/mobileHelpers';
import {
  BookingPawAccent,
  BookingReplySticker,
  BookingRotatingBadge,
} from './BookingFloatingAccents';
import { EDITORIAL_EASE } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface BookingSectionProps {
  locale: Locale;
  preselectedServiceId: string;
  preselectedPetType: PetType;
}

type MobileStep = 1 | 2 | 3;

const LABELS: Record<
  Locale,
  {
    headingBefore: string;
    headingAccent: string;
    subheading: string;
    petType: string;
    dog: string;
    cat: string;
    service: string;
    when: string;
    pickTime: string;
    nameLabel: string;
    phoneLabel: string;
    addNoteLink: string;
    hideNoteLink: string;
    noteLabel: string;
    notePlaceholder: string;
    submitCta: string;
    whatsappCta: string;
    callPrefix: string;
    stepService: string;
    stepWhen: string;
    stepContact: string;
    next: string;
    back: string;
    confirmedTitle: string;
    confirmedOpenWhatsApp: string;
    bookAnother: string;
    dogAlt: string;
  }
> = {
  en: {
    headingBefore: 'Book a',
    headingAccent: 'visit',
    subheading: 'Pick a service and a time — we’ll handle the rest.',
    petType: 'Pet',
    dog: 'Dog',
    cat: 'Cat',
    service: 'Service',
    when: 'When',
    pickTime: 'Time',
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    addNoteLink: 'Add a note for the groomer',
    hideNoteLink: 'Hide note',
    noteLabel: 'Note for the groomer',
    notePlaceholder: 'Shy with dryers, first trim, preferred cut…',
    submitCta: 'Request booking',
    whatsappCta: 'Or message us on WhatsApp',
    callPrefix: 'Or call',
    stepService: 'Service',
    stepWhen: 'When',
    stepContact: 'Details',
    next: 'Continue',
    back: 'Back',
    confirmedTitle: "Got it! We'll confirm on WhatsApp shortly",
    confirmedOpenWhatsApp: 'Open WhatsApp message',
    bookAnother: 'Book another visit',
    dogAlt: 'Smiling golden Labrador excited for a gentle grooming visit',
  },
  ro: {
    headingBefore: 'Programează o',
    headingAccent: 'vizită',
    subheading: 'Alege serviciul și ora — de restul ne ocupăm noi.',
    petType: 'Animăluț',
    dog: 'Câine',
    cat: 'Pisică',
    service: 'Serviciu',
    when: 'Când',
    pickTime: 'Ora',
    nameLabel: 'Nume',
    phoneLabel: 'Telefon',
    addNoteLink: 'Adaugă un mesaj pentru groomer',
    hideNoteLink: 'Ascunde mesajul',
    noteLabel: 'Mesaj pentru groomer',
    notePlaceholder: 'Prima vizită, sensibil la uscător, tunsoare dorită…',
    submitCta: 'Trimite cererea',
    whatsappCta: 'Sau scrie-ne pe WhatsApp',
    callPrefix: 'Sau sună la',
    stepService: 'Serviciu',
    stepWhen: 'Când',
    stepContact: 'Contact',
    next: 'Continuă',
    back: 'Înapoi',
    confirmedTitle: 'Gata! Îți confirmăm pe WhatsApp în curând',
    confirmedOpenWhatsApp: 'Deschide mesajul pe WhatsApp',
    bookAnother: 'Programează altă vizită',
    dogAlt: 'Labrador auriu zâmbitor pregătit pentru o vizită blândă la salon',
  },
};

function DogChipIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 5.5 7 3.5 4.5 7.5c-.7 1.1-.4 2.5.6 3.2L6 11.4V15a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5v-3.6l.9-.7c1-.7 1.3-2.1.6-3.2L17 3.5l-3 2h-4Z" />
      <circle cx="9.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
      <path d="M10.8 14.5h2.4l-1.2 1.3-1.2-1.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CatChipIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 9.5 6.2 4l4 3h3.6l4-3L19 9.5v4.3a5.8 5.8 0 0 1-5.8 5.7h-2.4A5.8 5.8 0 0 1 5 13.8V9.5Z" />
      <circle cx="9.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <path d="M11 14.7h2l-1 1-1-1Z" fill="currentColor" stroke="none" />
      <path d="M4 13.5h2.2M17.8 13.5H20" />
    </svg>
  );
}

export function BookingSection({
  locale,
  preselectedServiceId,
  preselectedPetType,
}: BookingSectionProps) {
  const t = LABELS[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const nextSevenDays = useMemo(() => getNextSevenDays(locale), [locale]);

  const [draft, setDraft] = useState<BookingDraft>(() => ({
    petType: preselectedPetType,
    serviceId: preselectedServiceId,
    date: nextSevenDays[1]?.iso ?? nextSevenDays[0]?.iso ?? '',
    timeSlot: '11:00',
    ownerName: '',
    phone: '',
    notes: '',
  }));

  const [showNote, setShowNote] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [mobileStep, setMobileStep] = useState<MobileStep>(1);

  // Subtle pointer parallax for floating accents
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, {
    stiffness: 110,
    damping: 20,
    mass: 0.4,
  });
  const smoothPointerY = useSpring(rawPointerY, {
    stiffness: 110,
    damping: 20,
    mass: 0.4,
  });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;
    if (
      !shouldEnableParallax(
        event.pointerType,
        Boolean(prefersReducedMotion),
        isCoarse
      ) ||
      !sectionRef.current
    ) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const normalized = normalizePointerPosition(
      event.clientX,
      event.clientY,
      rect
    );
    rawPointerX.set(normalized.x);
    rawPointerY.set(normalized.y);
  };

  const handlePointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  // Sync external service selection when clicking "Book this" in Services section
  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      petType: preselectedPetType,
      serviceId: preselectedServiceId,
    }));
    setSubmitted(null);
  }, [preselectedServiceId, preselectedPetType]);

  const compatibleServices = useMemo(
    () => getServicesForPetType(draft.petType),
    [draft.petType]
  );

  const activeService =
    SERVICES.find((s) => s.id === draft.serviceId) ?? compatibleServices[0];

  const selectedDay = useMemo(
    () => nextSevenDays.find((d) => d.iso === draft.date) ?? null,
    [nextSevenDays, draft.date]
  );

  const handlePetTypeChange = (nextType: PetType) => {
    const validForType = getServicesForPetType(nextType);
    const keepCurrent = validForType.some((s) => s.id === draft.serviceId);
    setDraft((prev) => ({
      ...prev,
      petType: nextType,
      serviceId: keepCurrent ? prev.serviceId : validForType[0].id,
    }));
  };

  const handleSelectDay = (iso: string) => {
    setDraft((prev) => {
      if (prev.date === iso) {
        return { ...prev, date: '', timeSlot: '' };
      }
      return { ...prev, date: iso };
    });
  };

  const handleSelectTime = (time: string) => {
    setDraft((prev) => ({
      ...prev,
      timeSlot: prev.timeSlot === time ? '' : time,
    }));
  };

  const liveWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppBookingUrl({
        petType: draft.petType,
        serviceName: activeService.title[locale],
        dayLabel: selectedDay?.fullLabel,
        timeSlot: draft.timeSlot || undefined,
        ownerName: draft.ownerName,
        phone: draft.phone,
        notes: draft.notes,
        locale,
      }),
    [
      draft.petType,
      draft.timeSlot,
      draft.ownerName,
      draft.phone,
      draft.notes,
      activeService,
      selectedDay,
      locale,
    ]
  );

  const launchWhatsAppInNewTab = (url: string) => {
    if (typeof document === 'undefined') return;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingForm(draft, locale);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setMobileStep(3);
      return;
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      petType: draft.petType,
      serviceName: activeService.title[locale],
      dayLabel: selectedDay?.fullLabel,
      timeSlot: draft.timeSlot || undefined,
      ownerName: draft.ownerName,
      phone: draft.phone,
      notes: draft.notes,
      locale,
    });

    const record: SubmittedBooking = {
      ...draft,
      id: `visit-${Date.now()}`,
      createdAt: new Date().toISOString(),
      serviceName: activeService.title[locale],
      dayLabel: selectedDay?.fullLabel ?? '',
      whatsappUrl,
    };

    setSubmitted(record);
    launchWhatsAppInNewTab(whatsappUrl);
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setDraft((prev) => ({
      ...prev,
      notes: '',
    }));
    setShowNote(false);
    setMobileStep(1);
  };

  const mobileSteps: Array<{ id: MobileStep; label: string }> = [
    { id: 1, label: t.stepService },
    { id: 2, label: t.stepWhen },
    { id: 3, label: t.stepContact },
  ];

  return (
    <section
      id="booking"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative scroll-mt-16 md:scroll-mt-20 py-16 sm:py-28 lg:py-32 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">
          {/* Left: Light, airy, unboxed form canvas */}
          <div className="lg:col-span-7 relative z-10 lg:pr-10">
            {/* Compact mobile companion header with smiling dog + paw accent */}
            <div className="flex lg:hidden items-end justify-between gap-3 mb-6">
              <div className="min-w-0 flex-1 max-w-[240px]">
                <h2 className="font-display font-bold tracking-[-0.025em] text-[#14171A] text-[clamp(1.95rem,7.8vw,2.45rem)] leading-[1.08]">
                  {t.headingBefore}{' '}
                  <span className="italic font-semibold text-[#17966B]">
                    {t.headingAccent}
                  </span>
                </h2>
                <p className="mt-2.5 text-base text-[#525866] leading-relaxed">
                  {t.subheading}
                </p>
              </div>

              <div className="relative w-[116px] h-[134px] shrink-0 flex items-end justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 w-[114px] h-[114px] rounded-full bg-[#17966B]"
                />
                <div className="relative z-10 w-[114px] h-[142px] rounded-b-full overflow-hidden flex items-end justify-center">
                  <SafePetImage
                    src="/assets/aistudio/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503.png"
                    alt={t.dogAlt}
                    eager
                    className="h-[136px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                    fallbackTitle="City Pet Grooming"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-2 z-20 w-8 h-8 rounded-full bg-[#2558FF] text-white shadow-md flex items-center justify-center -rotate-12"
                >
                  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="currentColor">
                    <ellipse cx="9.2" cy="12.2" rx="2.7" ry="3.6" transform="rotate(-18 9.2 12.2)" />
                    <ellipse cx="14.2" cy="8.5" rx="2.6" ry="3.7" transform="rotate(-5 14.2 8.5)" />
                    <ellipse cx="19.6" cy="8.9" rx="2.6" ry="3.7" transform="rotate(8 19.6 8.9)" />
                    <ellipse cx="23.8" cy="13.2" rx="2.6" ry="3.5" transform="rotate(22 23.8 13.2)" />
                    <path d="M16.2 14.3c-3.9 0-6.8 2.9-7.4 6.1-.4 2.3 1.1 4.1 3.3 4.1 1.6 0 2.6-.7 4.1-.7s2.5.7 4.1.7c2.2 0 3.7-1.8 3.3-4.1-.6-3.2-3.5-6.1-7.4-6.1z" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Desktop headline — short, zero eyebrow, single gentle line below */}
            <div className="hidden lg:block max-w-xl">
              <h2 className="font-display font-bold tracking-[-0.025em] text-[#14171A] text-[clamp(2.4rem,3.8vw,3.55rem)] leading-[1.06]">
                {t.headingBefore}{' '}
                <span className="italic font-semibold text-[#17966B]">
                  {t.headingAccent}
                </span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#525866] leading-relaxed">
                {t.subheading}
              </p>
            </div>

            {/* Soft airy form area (no heavy outer box) */}
            <div className="mt-6 lg:mt-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmed"
                    data-testid="booking-confirmation"
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="py-6 sm:py-8 max-w-lg"
                  >
                    <motion.div
                      initial={{ scale: 0.5, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 20,
                      }}
                      className="w-16 h-16 rounded-full bg-[#17966B] text-white shadow-[0_14px_30px_rgba(23,150,107,0.3)] flex items-center justify-center"
                    >
                      <Check className="w-8 h-8" strokeWidth={2.75} aria-hidden="true" />
                    </motion.div>

                    <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#14171A] leading-tight">
                      {t.confirmedTitle}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                      {[
                        submitted.petType === 'cat' ? t.cat : t.dog,
                        submitted.serviceName,
                        submitted.dayLabel
                          ? `${submitted.dayLabel}${
                              submitted.timeSlot ? ` · ${submitted.timeSlot}` : ''
                            }`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <a
                        href={submitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="confirmed-whatsapp-link"
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#17966B] rounded-full hover:bg-[#137E59] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.confirmedOpenWhatsApp}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm font-semibold text-[#14171A] hover:text-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                    transition={{ duration: 0.16 }}
                    className="space-y-7 sm:space-y-8"
                  >
                    {/* Gentle mobile step progression bar (< md only) */}
                    <div
                      data-testid="mobile-step-bar"
                      role="tablist"
                      aria-label="Booking steps"
                      className="flex md:hidden items-center gap-1.5 p-1 bg-[#F5F1E9] rounded-full"
                    >
                      {mobileSteps.map((step) => {
                        const active = mobileStep === step.id;
                        const done = mobileStep > step.id;
                        return (
                          <button
                            key={step.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setMobileStep(step.id)}
                            className={`flex-1 min-h-[44px] px-3 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
                              active
                                ? 'bg-[#14171A] text-white shadow-xs'
                                : done
                                ? 'text-[#17966B]'
                                : 'text-[#525866]'
                            }`}
                          >
                            <span className="tabular-nums">{step.id}.</span>
                            <span>{step.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* STEP 1: Pet type + Service */}
                    <div
                      className={
                        mobileStep === 1
                          ? 'space-y-6'
                          : 'hidden md:block md:space-y-7'
                      }
                    >
                      {/* Pet type: two big tappable chips with small icons */}
                      <div>
                        <span className="block text-xs font-semibold text-[#525866] mb-2.5">
                          {t.petType}
                        </span>
                        <div
                          role="group"
                          aria-label={t.petType}
                          className="grid grid-cols-2 gap-3 max-w-[340px]"
                        >
                          {(
                            [
                              {
                                id: 'dog',
                                label: t.dog,
                                Icon: DogChipIcon,
                              },
                              {
                                id: 'cat',
                                label: t.cat,
                                Icon: CatChipIcon,
                              },
                            ] as const
                          ).map(({ id, label, Icon }) => {
                            const active = draft.petType === id;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => handlePetTypeChange(id)}
                                aria-pressed={active}
                                className={`min-h-[54px] px-5 py-3 rounded-2xl flex items-center justify-center gap-2.5 text-base font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'bg-[#14171A] text-white shadow-[0_8px_18px_rgba(20,23,26,0.16)]'
                                    : 'bg-[#F5F1E9] text-[#14171A] hover:bg-[#EAE4D7]'
                                }`}
                              >
                                <Icon className="w-5 h-5 shrink-0" />
                                <span>{label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Service: tappable chips from Services section (no dropdown) */}
                      <div>
                        <span className="block text-sm sm:text-xs font-semibold text-[#525866] mb-2.5">
                          {t.service}
                        </span>
                        <div
                          role="group"
                          aria-label={t.service}
                          className="flex flex-wrap gap-2.5"
                        >
                          {compatibleServices.map((service) => {
                            const active = activeService.id === service.id;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    serviceId: service.id,
                                  }))
                                }
                                aria-pressed={active}
                                className={`min-h-[48px] px-4.5 py-2.5 rounded-full text-[15px] sm:text-sm font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'bg-[#17966B] text-white shadow-[0_6px_16px_rgba(23,150,107,0.22)]'
                                    : 'bg-[#F5F1E9] text-[#14171A] hover:bg-[#EAE4D7]'
                                }`}
                              >
                                {service.title[locale]}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Mobile Step 1 Next action */}
                      <div className="pt-2 md:hidden">
                        <button
                          type="button"
                          onClick={() => setMobileStep(2)}
                          className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150 cursor-pointer"
                        >
                          <span>{t.next}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* STEP 2: When (Next 7 days as chips + time chips for that day) */}
                    <div
                      className={
                        mobileStep === 2
                          ? 'space-y-5'
                          : 'hidden md:block md:space-y-4'
                      }
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[#525866] mb-2.5">
                          {t.when}
                        </span>
                        <div
                          role="group"
                          aria-label={t.when}
                          data-testid="day-picker-chips"
                          className="grid grid-cols-4 sm:grid-cols-7 gap-2"
                        >
                          {nextSevenDays.map((day) => {
                            const active = draft.date === day.iso;
                            return (
                              <button
                                key={day.iso}
                                type="button"
                                onClick={() => handleSelectDay(day.iso)}
                                aria-pressed={active}
                                aria-label={day.fullLabel}
                                className={`min-h-[58px] px-2 py-2 rounded-2xl flex flex-col items-center justify-center transition-all duration-150 cursor-pointer ${
                                  active
                                    ? 'bg-[#14171A] text-white shadow-[0_10px_22px_rgba(20,23,26,0.16)]'
                                    : 'bg-[#F5F1E9] text-[#14171A] hover:bg-[#EAE4D7]'
                                }`}
                              >
                                <span
                                  className={`text-[11px] font-medium leading-none ${
                                    active ? 'text-white/75' : 'text-[#525866]'
                                  }`}
                                >
                                  {day.label}
                                </span>
                                <span className="mt-1.5 text-base font-bold leading-none tabular-nums">
                                  {day.dayNumber}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time chips for the selected day */}
                      <AnimatePresence initial={false}>
                        {selectedDay && (
                          <motion.div
                            key="time-slots"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                          >
                            <span className="sr-only">{t.pickTime}</span>
                            <div
                              role="group"
                              aria-label={`${t.pickTime} · ${selectedDay.fullLabel}`}
                              data-testid="time-picker-chips"
                              className="grid grid-cols-3 sm:grid-cols-6 gap-2"
                            >
                              {SALON_TIME_SLOTS.map((time) => {
                                const active = draft.timeSlot === time;
                                return (
                                  <button
                                    key={time}
                                    type="button"
                                    onClick={() => handleSelectTime(time)}
                                    aria-pressed={active}
                                    className={`min-h-[48px] px-3 py-2 rounded-full text-[15px] sm:text-sm font-semibold tabular-nums transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                                      active
                                        ? 'bg-[#17966B] text-white shadow-[0_6px_14px_rgba(23,150,107,0.22)]'
                                        : 'bg-[#F5F1E9] text-[#14171A] hover:bg-[#EAE4D7]'
                                    }`}
                                  >
                                    {time}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Mobile Step 2 Back / Next actions */}
                      <div className="pt-2 flex items-center gap-3 md:hidden">
                        <button
                          type="button"
                          onClick={() => setMobileStep(1)}
                          className="min-h-[52px] px-5 py-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5F1E9] text-[#14171A] text-base font-semibold active:scale-[0.97] transition-transform duration-150 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>{t.back}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setMobileStep(3)}
                          className="flex-1 min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150 cursor-pointer"
                        >
                          <span>{t.next}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* STEP 3: Name, Phone, optional Note disclosure, and Actions */}
                    <div
                      className={
                        mobileStep === 3
                          ? 'space-y-5'
                          : 'hidden md:block md:space-y-6'
                      }
                    >
                      {/* Concise selection recap on mobile Step 3 so user confirms with confidence */}
                      <p className="md:hidden text-sm font-medium text-[#525866] leading-snug">
                        {[
                          draft.petType === 'cat' ? t.cat : t.dog,
                          activeService.title[locale],
                          selectedDay
                            ? `${selectedDay.label}${
                                draft.timeSlot ? ` · ${draft.timeSlot}` : ''
                              }`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="booking-owner-name"
                            className="block text-sm sm:text-xs font-semibold text-[#525866] mb-1.5"
                          >
                            {t.nameLabel}
                          </label>
                          <input
                            id="booking-owner-name"
                            type="text"
                            autoComplete="name"
                            enterKeyHint="next"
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
                            aria-describedby={
                              errors.ownerName ? 'booking-name-error' : undefined
                            }
                            className={`w-full min-h-[52px] px-4 rounded-2xl bg-[#F5F1E9] border-2 text-base text-[#14171A] focus:bg-white focus:outline-none transition-colors ${
                              errors.ownerName
                                ? 'border-[#C8371D] bg-white'
                                : 'border-transparent focus:border-[#14171A]'
                            }`}
                          />
                          {errors.ownerName && (
                            <p
                              id="booking-name-error"
                              role="alert"
                              className="mt-1.5 text-sm sm:text-xs font-medium text-[#C8371D]"
                            >
                              {errors.ownerName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-sm sm:text-xs font-semibold text-[#525866] mb-1.5"
                          >
                            {t.phoneLabel}
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            enterKeyHint="done"
                            value={draft.phone}
                            onChange={(e) => {
                              setDraft((prev) => ({
                                ...prev,
                                phone: e.target.value,
                              }));
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                            }}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? 'booking-phone-error' : undefined
                            }
                            className={`w-full min-h-[52px] px-4 rounded-2xl bg-[#F5F1E9] border-2 text-base text-[#14171A] tabular-nums focus:bg-white focus:outline-none transition-colors ${
                              errors.phone
                                ? 'border-[#C8371D] bg-white'
                                : 'border-transparent focus:border-[#14171A]'
                            }`}
                          />
                          {errors.phone && (
                            <p
                              id="booking-phone-error"
                              role="alert"
                              className="mt-1.5 text-sm sm:text-xs font-medium text-[#C8371D]"
                            >
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Optional note disclosure — hidden by default */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setShowNote((prev) => !prev)}
                          aria-expanded={showNote}
                          aria-controls="booking-groomer-note-panel"
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#525866] hover:text-[#14171A] underline underline-offset-4 decoration-[#14171A]/25 hover:decoration-[#14171A] transition-colors cursor-pointer"
                        >
                          {showNote ? (
                            <>
                              <X className="w-4 h-4" aria-hidden="true" />
                              <span>{t.hideNoteLink}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" aria-hidden="true" />
                              <span>{t.addNoteLink}</span>
                            </>
                          )}
                        </button>

                        <AnimatePresence initial={false}>
                          {showNote && (
                            <motion.div
                              id="booking-groomer-note-panel"
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                              className="mt-2"
                            >
                              <label
                                htmlFor="booking-notes"
                                className="sr-only"
                              >
                                {t.noteLabel}
                              </label>
                              <textarea
                                id="booking-notes"
                                rows={3}
                                placeholder={t.notePlaceholder}
                                value={draft.notes}
                                onChange={(e) =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    notes: e.target.value,
                                  }))
                                }
                                className="w-full px-4 py-3 rounded-2xl bg-[#F5F1E9] border-2 border-transparent focus:border-[#14171A] focus:bg-white focus:outline-none text-base text-[#14171A] placeholder:text-[#7D828C] transition-colors"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Primary + Secondary WhatsApp CTA + Tap-to-call link */}
                      <div className="pt-1 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                          <motion.button
                            type="submit"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 text-base font-semibold text-white bg-[#14171A] rounded-full hover:bg-[#17966B] active:bg-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{t.submitCta}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </motion.button>

                          <a
                            href={liveWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="booking-secondary-whatsapp"
                            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 text-base font-semibold text-[#14171A] bg-white border-2 border-[#14171A]/16 rounded-full hover:border-[#14171A] active:bg-[#F5F1E9] transition-colors whitespace-nowrap shrink-0"
                          >
                            <MessageCircle
                              className="w-4 h-4 text-[#17966B] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{t.whatsappCta}</span>
                          </a>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-1">
                          <a
                            href={`tel:${SALON_INFO.phoneRaw}`}
                            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#525866] hover:text-[#14171A] transition-colors tabular-nums whitespace-nowrap"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {t.callPrefix}{' '}
                              <strong className="font-semibold text-[#14171A] underline underline-offset-4 decoration-[#14171A]/25">
                                {SALON_INFO.phoneDisplay}
                              </strong>
                            </span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setMobileStep(2)}
                            className="md:hidden inline-flex items-center gap-1 min-h-[44px] px-3 text-sm font-semibold text-[#525866] hover:text-[#14171A] cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>{t.back}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Oversized dog cutout overlapping the form's right edge + 3 floating accents */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative pointer-events-none">
            <div
              data-testid="booking-visual-stage"
              className="relative -ml-6 xl:-ml-16 w-full max-w-[490px] h-[530px] xl:h-[580px] flex items-end justify-center overflow-visible"
            >
              {/* Warm soft cream accent halo behind upper-left rim */}
              <div
                aria-hidden="true"
                className="absolute top-[48px] left-[24px] w-28 h-28 rounded-full bg-[#F5F1E9]"
              />

              {/* Bold emerald backing circle seated directly on the white canvas */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="absolute bottom-[24px] left-1/2 -translate-x-1/2 w-[368px] h-[368px] xl:w-[412px] xl:h-[412px] rounded-full bg-[#17966B]"
              />

              {/* Ground shadow resting under the circular stage */}
              <div
                aria-hidden="true"
                className="absolute bottom-[6px] left-1/2 -translate-x-1/2 w-[78%] flex flex-col items-center"
              >
                <div className="w-full h-8 rounded-full bg-[#14171A]/15 blur-[16px]" />
                <div className="-mt-6 w-[66%] h-4 rounded-full bg-[#14171A]/20 blur-[7px]" />
              </div>

              {/* Large Yellow Labrador cutout breaking boldly above the circle and overlapping form edge */}
              <motion.div
                data-testid="booking-dog-cutout"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                className="relative z-20 mb-[24px] w-[368px] xl:w-[412px] h-[492px] xl:h-[542px] rounded-b-full overflow-hidden flex items-end justify-center"
              >
                <SafePetImage
                  src="/assets/aistudio/Brown_Beige_Modern_Pet_Care_Instagram_Post_84268503.png"
                  alt={t.dogAlt}
                  eager
                  className="h-[484px] xl:h-[534px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                  fallbackTitle="City Pet Grooming"
                />
              </motion.div>

              {/* Floating Accent 1: Cobalt paw badge */}
              <BookingPawAccent
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="absolute top-[74px] left-[20px] xl:left-[10px] z-30"
              />

              {/* Floating Accent 2: Small rotating circular badge */}
              <BookingRotatingBadge
                locale={locale}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="absolute top-[36px] right-[8px] xl:right-[0px] z-30"
              />

              {/* Floating Accent 3: Tilted yellow "We reply within the hour" sticker */}
              <BookingReplySticker
                locale={locale}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="absolute bottom-[32px] left-[16px] xl:left-[-14px] z-30"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
