import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Scissors } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { GroomingService, Locale, PetType, SERVICES } from '../data/salonData';
import { getActiveCarouselIndex } from '../utils/mobileHelpers';
import {
  filterServicesByPet,
  getServiceVisualSpec,
  partitionServicesForCollage,
  resolveServiceBookingPetType,
  ServiceFilter,
} from '../utils/servicesLayout';
import { EDITORIAL_EASE } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface ServicesSectionProps {
  locale: Locale;
  activeFilter: ServiceFilter;
  onFilterChange: (filter: ServiceFilter) => void;
  onSelectService: (serviceId: string, petType: PetType) => void;
}

const LABELS: Record<
  Locale,
  {
    headingBefore: string;
    headingAccent: string;
    headingAfter: string;
    subheading: string;
    all: string;
    dogs: string;
    cats: string;
    book: string;
    min: string;
    from: string;
    footerNote: string;
    filterLabel: string;
    swipeHint: string;
    slideLabel: string;
  }
> = {
  en: {
    headingBefore: 'Fresh coats,',
    headingAccent: 'happy',
    headingAfter: 'tails.',
    subheading: 'One pet at a time, gentle hands, and zero rushing.',
    all: 'All',
    dogs: 'Dogs',
    cats: 'Cats',
    book: 'Book this',
    min: 'min',
    from: 'from',
    footerNote:
      'Final price depends a bit on coat and size — always happy to quote on WhatsApp.',
    filterLabel: 'Filter grooming services',
    swipeHint: 'Swipe services',
    slideLabel: 'Show service',
  },
  ro: {
    headingBefore: 'Blănițe curate,',
    headingAccent: 'codițe',
    headingAfter: 'fericite.',
    subheading: 'Un singur animăluț odată, mâini blânde și zero grabă.',
    all: 'Toate',
    dogs: 'Câini',
    cats: 'Pisici',
    book: 'Alege',
    min: 'min',
    from: 'de la',
    footerNote:
      'Prețul final depinde puțin de blană și talie — îți răspundem cu drag pe WhatsApp.',
    filterLabel: 'Filtrează serviciile',
    swipeHint: 'Glisează serviciile',
    slideLabel: 'Arată serviciul',
  },
};

function PawGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <ellipse
        cx="9.2"
        cy="12.2"
        rx="2.7"
        ry="3.6"
        transform="rotate(-18 9.2 12.2)"
      />
      <ellipse
        cx="14.2"
        cy="8.5"
        rx="2.6"
        ry="3.7"
        transform="rotate(-5 14.2 8.5)"
      />
      <ellipse
        cx="19.6"
        cy="8.9"
        rx="2.6"
        ry="3.7"
        transform="rotate(8 19.6 8.9)"
      />
      <ellipse
        cx="23.8"
        cy="13.2"
        rx="2.6"
        ry="3.5"
        transform="rotate(22 23.8 13.2)"
      />
      <path d="M16.2 14.3c-3.9 0-6.8 2.9-7.4 6.1-.4 2.3 1.1 4.1 3.3 4.1 1.6 0 2.6-.7 4.1-.7s2.5.7 4.1.7c2.2 0 3.7-1.8 3.3-4.1-.6-3.2-3.5-6.1-7.4-6.1z" />
    </svg>
  );
}

interface MobileServiceSwipeCardProps {
  service: GroomingService;
  locale: Locale;
  activeFilter: ServiceFilter;
  onSelect: (serviceId: string, petType: PetType) => void;
}

/**
 * Clean, lightweight mobile swipe card preserving the pop-out animal cutouts,
 * color blocks, tilted price stickers, and notched ticket motif without heavy blur/shadows.
 */
function MobileServiceSwipeCard({
  service,
  locale,
  activeFilter,
  onSelect,
}: MobileServiceSwipeCardProps) {
  const t = LABELS[locale];
  const visual = getServiceVisualSpec(service.id);
  const targetPetType = resolveServiceBookingPetType(service, activeFilter);
  const title = service.title[locale];
  const summary = service.summary[locale];
  const handleBook = () => onSelect(service.id, targetPetType);

  if (visual.variant === 'hero-dog') {
    return (
      <article className="relative overflow-visible w-[84vw] max-w-[322px] shrink-0 snap-center rounded-[28px] bg-[#1B1F1E] text-[#FAF8F4] shadow-[0_10px_24px_rgba(20,23,26,0.14)] flex flex-col justify-between">
        <div
          aria-label={`${service.basePriceRon} RON, ~${service.baseDurationMin} ${t.min}`}
          className="absolute -top-6 left-4 z-30"
        >
          <div className="w-[86px] h-[86px] rounded-full bg-[#FFD23F] text-[#14171A] shadow-[0_6px_14px_rgba(20,23,26,0.2)] -rotate-[6deg] flex flex-col items-center justify-center text-center px-1.5 select-none">
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#14171A]/75 leading-none">
              {t.from}
            </span>
            <span className="mt-0.5 font-display text-[23px] font-bold leading-none tabular-nums">
              {service.basePriceRon}
            </span>
            <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-wider leading-none tabular-nums">
              RON · {service.baseDurationMin}m
            </span>
          </div>
        </div>

        <div className="relative flex justify-end items-end pt-8 pr-5 pl-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-5 w-[152px] h-[152px] rounded-full bg-[#17966B]"
          />
          {visual.cutoutSrc && (
            <SafePetImage
              src={visual.cutoutSrc}
              alt={visual.cutoutAlt ?? title}
              sizes="180px"
              className="relative z-10 -mt-14 h-[186px] w-auto object-contain object-bottom hero-pet-shadow select-none"
              fallbackTitle={title}
            />
          )}
        </div>

        <div className="p-6 pt-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.7rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#FAF8F4]">
              {title}
            </h3>
            <p className="mt-2 text-base text-[#D7D2C8] leading-relaxed">
              {summary}
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FAF8F4] text-[#14171A] text-base font-semibold active:scale-[0.97] active:bg-[#FFD23F] transition-transform duration-150 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  if (visual.variant === 'cat-feature' || visual.variant === 'bath-feature') {
    const isCat = visual.variant === 'cat-feature';
    return (
      <article
        className={`relative overflow-visible w-[84vw] max-w-[322px] shrink-0 snap-center rounded-[28px] shadow-[0_10px_24px_rgba(20,23,26,0.08)] flex flex-col justify-between ${
          isCat ? 'bg-[#E8D5BC] text-[#14171A]' : 'bg-white text-[#14171A]'
        }`}
      >
        <div className="relative flex items-end justify-between px-5 pt-4">
          <div
            aria-label={`${service.basePriceRon} RON, ~${service.baseDurationMin} ${t.min}`}
            className="relative z-30 -mt-8 self-start"
          >
            <div
              className={`px-4 py-3 rounded-2xl shadow-[0_6px_14px_rgba(20,23,26,0.16)] select-none ${
                isCat
                  ? 'bg-[#14171A] text-[#FAF8F4] rotate-[4deg]'
                  : 'bg-[#17966B] text-white -rotate-[4deg]'
              }`}
            >
              <div className="flex items-baseline gap-1">
                <span className="font-display text-2xl font-bold leading-none tabular-nums">
                  {service.basePriceRon}
                </span>
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isCat ? 'text-[#FFD23F]' : 'text-white/90'
                  }`}
                >
                  RON
                </span>
              </div>
              <p
                className={`mt-0.5 text-[11px] font-medium tabular-nums ${
                  isCat ? 'text-[#D6D2C9]' : 'text-white/90'
                }`}
              >
                ~{service.baseDurationMin} {t.min}
              </p>
            </div>
          </div>

          <div className="relative -mt-14 w-[144px] h-[178px] flex items-end justify-center shrink-0">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 w-[144px] h-[144px] rounded-full ${
                isCat ? 'bg-[#FAF8F4]' : 'bg-[#FFD23F]'
              }`}
            />
            <div className="relative z-10 w-full h-full rounded-b-full overflow-hidden flex items-end justify-center">
              {visual.cutoutSrc && (
                <SafePetImage
                  src={visual.cutoutSrc}
                  alt={visual.cutoutAlt ?? title}
                  sizes="170px"
                  className="h-[174px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                  fallbackTitle={title}
                />
              )}
            </div>
          </div>
        </div>

        <div className="p-6 pt-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#14171A]">
              {title}
            </h3>
            <p
              className={`mt-2 text-base leading-relaxed ${
                isCat ? 'text-[#3D3A34]' : 'text-[#525866]'
              }`}
            >
              {summary}
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  if (visual.variant === 'puppy-compact') {
    return (
      <article className="relative overflow-visible w-[84vw] max-w-[322px] shrink-0 snap-center rounded-[28px] bg-[#FFFDF8] text-[#14171A] shadow-[0_10px_24px_rgba(34,39,38,0.07)] p-6 flex flex-col justify-between">
        <div aria-hidden="true" className="pointer-events-none absolute -top-5 right-5 z-20">
          <div className="w-12 h-12 rounded-full bg-[#2558FF] text-white shadow-[0_6px_14px_rgba(37,88,255,0.24)] -rotate-12 flex items-center justify-center">
            <PawGlyph className="w-5 h-5" />
          </div>
        </div>

        <div>
          <div className="inline-flex items-baseline gap-2 px-4 py-2 rounded-2xl bg-[#F0DFC8] text-[#14171A] -rotate-[2deg] select-none">
            <span className="font-display text-3xl font-bold leading-none tabular-nums">
              {service.basePriceRon}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider">RON</span>
            <span className="text-xs font-medium text-[#525866] tabular-nums">
              · {service.baseDurationMin} {t.min}
            </span>
          </div>

          <h3 className="mt-6 font-display text-[1.6rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#14171A]">
            {title}
          </h3>
          <p className="mt-2.5 text-base text-[#525866] leading-relaxed">
            {summary}
          </p>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleBook}
            aria-label={`${t.book}: ${title}`}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150 cursor-pointer"
          >
            <span>{t.book}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="w-[84vw] max-w-[322px] shrink-0 snap-center drop-shadow-[0_8px_16px_rgba(20,23,26,0.1)] flex">
      <div className="ticket-notched-mask w-full flex flex-col rounded-[26px] bg-white overflow-hidden">
        <div className="bg-[#FF5A36] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-4xl font-bold leading-none tabular-nums">
              {service.basePriceRon}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-white/90">
              RON
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/95 tabular-nums">
            <Scissors className="w-4 h-4" aria-hidden="true" />
            <span>
              ~{service.baseDurationMin} {t.min}
            </span>
          </div>
        </div>

        <div className="border-t-2 border-dashed border-[#14171A]/15 p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#14171A]">
              {title}
            </h3>
            <p className="mt-2.5 text-base text-[#525866] leading-relaxed">
              {summary}
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#FF5A36] transition-transform duration-150 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface ServiceCardProps {
  service: GroomingService;
  locale: Locale;
  activeFilter: ServiceFilter;
  index: number;
  revealed: boolean;
  onSelect: (serviceId: string, petType: PetType) => void;
  className?: string;
}

function ServiceCollageCard({
  service,
  locale,
  activeFilter,
  index,
  revealed,
  onSelect,
  className = '',
}: ServiceCardProps) {
  const t = LABELS[locale];
  const visual = getServiceVisualSpec(service.id);
  const targetPetType = resolveServiceBookingPetType(service, activeFilter);
  const title = service.title[locale];
  const summary = service.summary[locale];
  const handleBook = () => onSelect(service.id, targetPetType);

  const revealAnimate = revealed
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 24 };

  // 1. Marquee Dark Card — Full Grooming with Chestnut Cocker Spaniel breaking out above the top edge
  if (visual.variant === 'hero-dog') {
    return (
      <motion.article
        layout="position"
        data-testid={`service-card-${service.id}`}
        initial={{ opacity: 0, y: 24 }}
        animate={revealAnimate}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
        transition={{ duration: 0.48, delay: index * 0.06, ease: EDITORIAL_EASE }}
        className={`group relative overflow-visible rounded-[32px] bg-[#1B1F1E] text-[#FAF8F4] shadow-[0_24px_56px_rgba(20,23,26,0.16)] md:-rotate-[0.9deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 ${className}`}
      >
        {/* Big bold tilted price sticker popping off the top-left corner */}
        <div
          aria-label={`${service.basePriceRon} RON, ~${service.baseDurationMin} ${t.min}`}
          className="absolute -top-6 left-4 sm:-top-8 sm:left-8 z-30"
        >
          <div
            className="animate-hero-float"
            style={{ animationDuration: '5.2s', animationDelay: '-0.8s' }}
          >
            <div className="w-[94px] h-[94px] sm:w-[118px] sm:h-[118px] rounded-full bg-[#FFD23F] text-[#14171A] shadow-[0_16px_30px_rgba(20,23,26,0.26)] -rotate-[7deg] group-hover:rotate-0 group-hover:scale-105 transition-transform duration-200 flex flex-col items-center justify-center text-center px-2 select-none">
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#14171A]/75 leading-none">
                {t.from}
              </span>
              <span className="mt-1 font-display text-[25px] sm:text-[32px] font-bold leading-none tracking-tight tabular-nums">
                {service.basePriceRon}
              </span>
              <span className="mt-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-none tabular-nums">
                RON · {service.baseDurationMin}m
              </span>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="relative z-20 p-7 pt-5 sm:p-10 sm:pt-28 lg:p-11 lg:pt-28 sm:pr-[44%] lg:pr-[45%] flex flex-col justify-between min-h-[225px] sm:min-h-[340px]">
          <div>
            <h3 className="font-display text-3xl sm:text-[2.2rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#FAF8F4]">
              {title}
            </h3>
            <p className="mt-3 text-base text-[#D7D2C8] leading-relaxed max-w-sm">
              {summary}
            </p>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full bg-[#FAF8F4] text-[#14171A] text-sm font-semibold hover:bg-[#FFD23F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Desktop pop-out Cocker Spaniel + emerald circle breaking boldly above card's top-right edge */}
        <div className="hidden sm:flex pointer-events-none absolute bottom-0 right-4 lg:right-6 z-20 w-[44%] h-[calc(100%+74px)] items-end justify-center overflow-visible">
          <div
            aria-hidden="true"
            className="absolute bottom-5 right-3 w-[205px] h-[205px] lg:w-[238px] lg:h-[238px] rounded-full bg-[#17966B] transition-transform duration-300 group-hover:scale-[1.04]"
          />
          {visual.cutoutSrc && (
            <SafePetImage
              src={visual.cutoutSrc}
              alt={visual.cutoutAlt ?? title}
              sizes="360px"
              className="relative z-10 h-[96%] max-h-[415px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-[1.02]"
              fallbackTitle={title}
            />
          )}
        </div>
      </motion.article>
    );
  }

  // 2. Warm Tan Statement Card — Cat Grooming with Bengal Cat breaking above the top edge
  if (visual.variant === 'cat-feature') {
    return (
      <motion.article
        layout="position"
        data-testid={`service-card-${service.id}`}
        initial={{ opacity: 0, y: 24 }}
        animate={revealAnimate}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: EDITORIAL_EASE }}
        className={`group relative overflow-visible rounded-[32px] bg-[#E8D5BC] text-[#14171A] shadow-[0_20px_46px_rgba(34,39,38,0.09)] md:rotate-[1.1deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 ${className}`}
      >
        <div className="relative flex items-end justify-between px-6 sm:px-9 pt-4">
          <div
            aria-label={`${service.basePriceRon} RON, ~${service.baseDurationMin} ${t.min}`}
            className="relative z-30 -mt-10 self-start"
          >
            <div
              className="animate-hero-float"
              style={{ animationDuration: '5.8s', animationDelay: '-2.1s' }}
            >
              <div className="px-5 py-3.5 rounded-2xl bg-[#14171A] text-[#FAF8F4] shadow-[0_14px_28px_rgba(20,23,26,0.2)] rotate-[5deg] group-hover:rotate-0 group-hover:scale-105 transition-transform duration-200 select-none">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-3xl sm:text-[34px] font-bold leading-none tabular-nums">
                    {service.basePriceRon}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFD23F]">
                    RON
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#D6D2C9] tabular-nums">
                  ~{service.baseDurationMin} {t.min}
                </p>
              </div>
            </div>
          </div>

          <div className="relative -mt-20 sm:-mt-24 w-[158px] sm:w-[180px] h-[206px] sm:h-[232px] flex items-end justify-center shrink-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 w-[158px] h-[158px] sm:w-[180px] sm:h-[180px] rounded-full bg-[#FAF8F4] transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <div className="relative z-10 w-full h-full rounded-b-full overflow-hidden flex items-end justify-center">
              {visual.cutoutSrc && (
                <SafePetImage
                  src={visual.cutoutSrc}
                  alt={visual.cutoutAlt ?? title}
                  sizes="220px"
                  className="h-[202px] sm:h-[228px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  fallbackTitle={title}
                />
              )}
            </div>
          </div>
        </div>

        <div className="relative z-20 px-7 pb-8 pt-5 sm:px-9 sm:pb-9">
          <h3 className="font-display text-2xl sm:text-[1.9rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#14171A]">
            {title}
          </h3>
          <p className="mt-2.5 text-base text-[#3D3A34] leading-relaxed max-w-sm">
            {summary}
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#14171A] text-[#FAF8F4] text-sm font-semibold hover:bg-[#17966B] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  // 3. Crisp White Card — Bath & Tidy with Smiling Yellow Labrador popping above card edge
  if (visual.variant === 'bath-feature') {
    return (
      <motion.article
        layout="position"
        data-testid={`service-card-${service.id}`}
        initial={{ opacity: 0, y: 24 }}
        animate={revealAnimate}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: EDITORIAL_EASE }}
        className={`group relative overflow-visible rounded-[32px] bg-white text-[#14171A] shadow-[0_20px_48px_rgba(20,23,26,0.08)] md:-rotate-[0.8deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 ${className}`}
      >
        <div className="relative flex items-end justify-between px-6 sm:px-9 pt-4">
          <div
            aria-label={`${service.basePriceRon} RON, ~${service.baseDurationMin} ${t.min}`}
            className="relative z-30 -mt-9 self-start"
          >
            <div
              className="animate-hero-float"
              style={{ animationDuration: '4.9s', animationDelay: '-1.3s' }}
            >
              <div className="px-5 py-3.5 rounded-2xl bg-[#17966B] text-white shadow-[0_14px_26px_rgba(23,150,107,0.28)] -rotate-[5deg] group-hover:rotate-0 group-hover:scale-105 transition-transform duration-200 select-none">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-3xl sm:text-[34px] font-bold leading-none tabular-nums">
                    {service.basePriceRon}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                    RON
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-white/85 tabular-nums">
                  ~{service.baseDurationMin} {t.min}
                </p>
              </div>
            </div>
          </div>

          <div className="relative -mt-18 sm:-mt-22 w-[158px] sm:w-[178px] h-[196px] sm:h-[218px] flex items-end justify-center shrink-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 w-[158px] h-[158px] sm:w-[178px] sm:h-[178px] rounded-full bg-[#FFD23F] transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <div className="relative z-10 w-full h-full rounded-b-full overflow-hidden flex items-end justify-center">
              {visual.cutoutSrc && (
                <SafePetImage
                  src={visual.cutoutSrc}
                  alt={visual.cutoutAlt ?? title}
                  sizes="220px"
                  className="h-[192px] sm:h-[214px] w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  fallbackTitle={title}
                />
              )}
            </div>
          </div>
        </div>

        <div className="relative z-20 px-7 pb-8 pt-5 sm:px-9 sm:pb-9">
          <h3 className="font-display text-2xl sm:text-[1.9rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#14171A]">
            {title}
          </h3>
          <p className="mt-2.5 text-base text-[#525866] leading-relaxed max-w-sm">
            {summary}
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#14171A] text-white text-sm font-semibold hover:bg-[#17966B] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  // 4. Compact Warm Cream Sticker Card — Puppy's First Visit
  if (visual.variant === 'puppy-compact') {
    return (
      <motion.article
        layout="position"
        data-testid={`service-card-${service.id}`}
        initial={{ opacity: 0, y: 24 }}
        animate={revealAnimate}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
        transition={{ duration: 0.48, delay: index * 0.06, ease: EDITORIAL_EASE }}
        className={`group relative overflow-visible rounded-[28px] bg-[#FFFDF8] text-[#14171A] shadow-[0_18px_38px_rgba(34,39,38,0.07)] p-7 sm:p-8 md:rotate-[1.35deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-5 z-20"
        >
          <div
            className="animate-hero-float"
            style={{ animationDuration: '4.4s', animationDelay: '-1.7s' }}
          >
            <div className="w-13 h-13 rounded-full bg-[#2558FF] text-white shadow-[0_12px_24px_rgba(37,88,255,0.3)] -rotate-12 group-hover:rotate-0 transition-transform duration-200 flex items-center justify-center">
              <PawGlyph className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="inline-flex items-baseline gap-2 px-4 py-2 rounded-2xl bg-[#F0DFC8] text-[#14171A] -rotate-[2.5deg] group-hover:rotate-0 transition-transform duration-200 select-none">
          <span className="font-display text-3xl font-bold leading-none tabular-nums">
            {service.basePriceRon}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider">RON</span>
          <span className="text-xs font-medium text-[#525866] tabular-nums">
            · {service.baseDurationMin} {t.min}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] leading-[1.15] text-[#14171A]">
          {title}
        </h3>
        <p className="mt-2.5 text-[15px] text-[#525866] leading-relaxed">
          {summary}
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleBook}
            aria-label={`${t.book}: ${title}`}
            className="inline-flex items-center gap-2 min-h-[44px] py-2 text-sm font-bold text-[#14171A] hover:text-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.book}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    );
  }

  // 5. Signature Notched Ticket Card — Nail Trim & Quick Care
  return (
    <motion.article
      layout="position"
      data-testid={`service-card-${service.id}`}
      initial={{ opacity: 0, y: 24 }}
      animate={revealAnimate}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
      transition={{ duration: 0.48, delay: index * 0.06, ease: EDITORIAL_EASE }}
      className={`group drop-shadow-[0_20px_32px_rgba(20,23,26,0.12)] md:-rotate-[1.35deg] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 ${className}`}
    >
      <div className="ticket-notched-mask flex flex-col sm:flex-row lg:flex-col rounded-[26px] bg-white overflow-hidden">
        <div className="bg-[#FF5A36] text-white px-7 py-5 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-4xl font-bold leading-none tabular-nums">
              {service.basePriceRon}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-white/90">
              RON
            </span>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/95 tabular-nums">
            <Scissors
              className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-12"
              aria-hidden="true"
            />
            <span>
              ~{service.baseDurationMin} {t.min}
            </span>
          </div>
        </div>

        <div className="border-t-2 sm:border-t-0 sm:border-l-2 lg:border-l-0 lg:border-t-2 border-dashed border-[#14171A]/15 p-7 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] leading-[1.15] text-[#14171A]">
              {title}
            </h3>
            <p className="mt-2.5 text-[15px] text-[#525866] leading-relaxed">
              {summary}
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleBook}
              aria-label={`${t.book}: ${title}`}
              className="inline-flex items-center gap-2 min-h-[44px] py-2 text-sm font-bold text-[#14171A] hover:text-[#FF5A36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.book}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesSection({
  locale,
  activeFilter,
  onFilterChange,
  onSelectService,
}: ServicesSectionProps) {
  const t = LABELS[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.04 });
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleServices = filterServicesByPet(SERVICES, activeFilter);
  const { topRow, bottomPrimary, bottomStack } = partitionServicesForCollage(
    SERVICES,
    activeFilter
  );

  useEffect(() => {
    setActiveSlide(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeFilter]);

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail || visibleServices.length <= 1) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    const stride = (firstCard?.offsetWidth ?? 300) + 16;
    setActiveSlide(
      getActiveCarouselIndex(rail.scrollLeft, stride, visibleServices.length)
    );
  };

  const scrollToSlide = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
      setActiveSlide(index);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-16 md:scroll-mt-20 py-16 sm:py-28 lg:py-32 bg-[#F5F1E9] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean, airy header — fluid headline + large thumb-friendly filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-7"
        >
          <div className="relative max-w-xl">
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-10 -left-8"
            >
              <div
                className="animate-hero-float"
                style={{ animationDuration: '5.5s', animationDelay: '-0.4s' }}
              >
                <span className="w-9 h-9 rounded-full bg-[#FFD23F] text-[#14171A] shadow-[0_8px_18px_rgba(20,23,26,0.12)] flex items-center justify-center -rotate-12">
                  <PawGlyph className="w-4 h-4" />
                </span>
              </div>
            </div>

            <h2 className="font-display font-bold tracking-[-0.025em] text-[#14171A] text-[clamp(2rem,8.2vw,3.35rem)] leading-[1.08]">
              {t.headingBefore}{' '}
              <span className="italic font-semibold text-[#17966B]">
                {t.headingAccent}
              </span>{' '}
              {t.headingAfter}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#525866] leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* Interactive All / Dogs / Cats filter */}
          <div
            role="group"
            aria-label={t.filterLabel}
            className="inline-flex items-center p-1.5 bg-white rounded-full shadow-[0_6px_18px_rgba(20,23,26,0.06)] self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: t.all },
                { id: 'dog', label: t.dogs },
                { id: 'cat', label: t.cats },
              ] as const
            ).map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  aria-pressed={isActive}
                  className={`relative min-h-[44px] px-5 py-2 text-sm font-semibold rounded-full transition-colors active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#525866] hover:text-[#14171A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#14171A]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Mobile (< md): Horizontal swipe cards with scroll-snap + visible peek + pagination dots */}
        <div className="md:hidden mt-4">
          <div
            ref={railRef}
            onScroll={handleRailScroll}
            data-testid="services-mobile-carousel"
            aria-label={t.swipeHint}
            className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none -mx-5 px-5 pt-16 pb-4"
          >
            {visibleServices.map((service) => (
              <MobileServiceSwipeCard
                key={service.id}
                service={service}
                locale={locale}
                activeFilter={activeFilter}
                onSelect={onSelectService}
              />
            ))}
          </div>

          {visibleServices.length > 1 && (
            <div
              className="mt-1 flex items-center justify-center gap-0.5"
              role="tablist"
              aria-label={t.swipeHint}
            >
              {visibleServices.map((service, idx) => {
                const active = activeSlide === idx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${t.slideLabel} ${idx + 1}: ${service.title[locale]}`}
                    onClick={() => scrollToSlide(idx)}
                    className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-200 ${
                        active ? 'w-6 bg-[#14171A]' : 'w-2 bg-[#14171A]/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Tablet & Desktop (md+): Original asymmetric editorial collage untouched */}
        <div
          data-testid="services-collage"
          className="hidden md:block mt-24 lg:mt-28 space-y-24 lg:space-y-12"
        >
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`top-${activeFilter}`}
              layout
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-24 sm:gap-y-28 lg:gap-x-10 items-start"
            >
              {topRow.map((service, idx) => {
                const isFirst = idx === 0;
                const colClass =
                  topRow.length === 1
                    ? 'lg:col-span-8 lg:col-start-3'
                    : isFirst
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5 lg:mt-14';

                return (
                  <ServiceCollageCard
                    key={service.id}
                    service={service}
                    locale={locale}
                    activeFilter={activeFilter}
                    index={idx}
                    revealed={sectionInView}
                    onSelect={onSelectService}
                    className={colClass}
                  />
                );
              })}
            </motion.div>

            {(bottomPrimary || bottomStack.length > 0) && (
              <motion.div
                key={`bottom-${activeFilter}`}
                layout
                className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 sm:gap-y-20 lg:gap-x-10 items-start"
              >
                {bottomPrimary && (
                  <ServiceCollageCard
                    key={bottomPrimary.id}
                    service={bottomPrimary}
                    locale={locale}
                    activeFilter={activeFilter}
                    index={2}
                    revealed={sectionInView}
                    onSelect={onSelectService}
                    className="lg:col-span-5 lg:-mt-4"
                  />
                )}

                {bottomStack.length > 0 && (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-7 items-start ${
                      bottomPrimary
                        ? 'lg:col-span-7 lg:mt-14'
                        : 'lg:col-span-12 lg:mt-6'
                    }`}
                  >
                    {bottomStack.map((service, idx) => (
                      <ServiceCollageCard
                        key={service.id}
                        service={service}
                        locale={locale}
                        activeFilter={activeFilter}
                        index={idx + 3}
                        revealed={sectionInView}
                        onSelect={onSelectService}
                        className={idx === 1 ? 'sm:mt-9' : ''}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* One warm, unboxed local line at the bottom */}
        <p className="mt-8 md:mt-16 text-sm sm:text-base text-[#525866] text-center leading-relaxed">
          {t.footerNote}
        </p>
      </div>
    </section>
  );
}
