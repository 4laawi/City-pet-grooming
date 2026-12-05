import { PointerEvent, useRef } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Locale, PetType, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { normalizePointerPosition } from '../utils/heroMotion';
import { shouldEnableParallax } from '../utils/mobileHelpers';
import { EDITORIAL_EASE } from './EditorialMotifs';
import {
  FloatingPawBadge,
  ReviewRoundBadge,
  RotatingCircularSticker,
  ServiceTicketLabel,
} from './HeroFloatingElements';
import { SafePetImage } from './SafePetImage';

interface HeroProps {
  locale: Locale;
  onBookClick: () => void;
  onJumpToCategory: (category: PetType | 'all', serviceId?: string) => void;
}

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    line1: string;
    line2Before: string;
    line2After: string;
    line3Before: string;
    line3Accent: string;
    pillAlt: string;
    subtitle: string;
    primaryCta: string;
    whatsappCta: string;
    whatsappGreeting: string;
  }
> = {
  en: {
    eyebrow: 'Sector 3, București · Dogs & Cats',
    line1: 'Gentle care your',
    line2Before: 'best',
    line2After: 'friend',
    line3Before: 'loves coming',
    line3Accent: 'back to.',
    pillAlt: 'Freshly groomed white Maltese Bichon portrait',
    subtitle:
      'Calm, one-on-one haircuts, warm baths, and breed-tailored styling for dogs and cats at our neighborhood studio on Intrarea Patinoarului 28.',
    primaryCta: 'Book Appointment',
    whatsappCta: 'WhatsApp Salon',
    whatsappGreeting:
      'Hello City Pet Grooming! I would like to ask about booking a grooming appointment.',
  },
  ro: {
    eyebrow: 'Sector 3, București · Câini & Pisici',
    line1: 'Îngrijire blândă',
    line2Before: 'pentru',
    line2After: 'prietenul',
    line3Before: 'tău cel mai',
    line3Accent: 'bun.',
    pillAlt: 'Portret Bichon Maltez proaspăt tuns',
    subtitle:
      'Tuns individual, spălat delicat și îngrijire adaptată rasei pentru câini și pisici în salonul nostru din Intrarea Patinoarului 28, București.',
    primaryCta: 'Programează Online',
    whatsappCta: 'Scrie pe WhatsApp',
    whatsappGreeting:
      'Bună ziua City Pet Grooming! Aș dori informații pentru o programare.',
  },
};

export function Hero({ locale, onBookClick, onJumpToCategory }: HeroProps) {
  const t = COPY[locale];
  const whatsappHref = buildQuickWhatsAppUrl(t.whatsappGreeting);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
      !heroRef.current
    ) {
      return;
    }
    const rect = heroRef.current.getBoundingClientRect();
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

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-white pt-6 pb-14 sm:pt-12 sm:pb-22 lg:pt-16 lg:pb-26 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-10 lg:gap-6 items-center">
          {/* Left / Top on mobile: Headline, body, and thumb-friendly full-width buttons FIRST */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="text-sm font-medium text-[#525866] mb-3.5 sm:mb-5"
            >
              {t.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EDITORIAL_EASE }}
              className="font-display font-bold tracking-[-0.025em] text-[#14171A] text-[clamp(2.05rem,8.4vw,2.75rem)] sm:text-[clamp(2.6rem,4.6vw,3.5rem)] lg:text-[clamp(2.2rem,3.95vw,3.75rem)] leading-[1.12] max-w-2xl"
            >
              <span className="block">{t.line1}</span>
              <span className="block mt-1">
                <span>{t.line2Before}</span>
                <span
                  data-testid="hero-headline-pill"
                  className="inline-flex items-center justify-center align-middle mx-1.5 sm:mx-2.5 w-[1.58em] sm:w-[1.66em] h-[0.74em] sm:h-[0.76em] rounded-full overflow-hidden bg-[#FFD23F] border-[2px] sm:border-[2.5px] border-[#14171A] shadow-[0_4px_10px_rgba(20,23,26,0.1)] sm:shadow-[0_8px_18px_rgba(20,23,26,0.12)] -translate-y-[0.06em]"
                >
                  <SafePetImage
                    src="/assets/aistudio/image_55e8f221.png"
                    alt={t.pillAlt}
                    eager
                    sizes="96px"
                    objectPosition="center 36%"
                    className="w-full h-full object-cover scale-[1.24] select-none"
                    fallbackTitle="Pet Portrait"
                  />
                </span>
                <span>{t.line2After}</span>
              </span>
              <span className="block mt-1 sm:whitespace-nowrap">
                {t.line3Before}{' '}
                <span className="italic font-semibold text-[#17966B]">
                  {t.line3Accent}
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-4 sm:mt-7 text-base sm:text-lg text-[#525866] leading-relaxed max-w-md"
            >
              {t.subtitle}
            </motion.p>

            {/* Full-width Book button + clear WhatsApp secondary on mobile; inline row on sm+ */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-6 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                className="group w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 text-base font-semibold text-white bg-[#14171A] rounded-full hover:bg-[#17966B] active:bg-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 sm:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 text-base font-semibold text-[#14171A] bg-white border-2 border-[#14171A]/18 rounded-full hover:border-[#14171A] active:bg-[#F5F1E9] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#17966B]"
                  aria-hidden="true"
                />
                <span>{t.whatsappCta}</span>
              </motion.a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-5 sm:mt-8 text-sm text-[#525866] leading-relaxed tabular-nums"
            >
              {SALON_INFO.street}, {SALON_INFO.cityLine} ·{' '}
              <a
                href={`tel:${SALON_INFO.phoneRaw}`}
                className="inline-flex items-center min-h-[44px] -my-2.5 px-1 text-[#14171A] font-semibold hover:underline underline-offset-4 whitespace-nowrap"
              >
                {SALON_INFO.phoneDisplay}
              </a>
            </motion.p>
          </div>

          {/* Right / Below on mobile: Bold circle + oversized breakout cutouts + 3 clean mobile badges */}
          <div className="lg:col-span-6 flex items-center justify-center pt-1 lg:pt-0">
            <div
              data-testid="hero-visual-stage"
              className="relative mb-5 sm:mb-0 w-full max-w-[320px] min-[390px]:max-w-[350px] sm:max-w-[520px] lg:max-w-[560px] h-[350px] min-[390px]:h-[378px] sm:h-[495px] lg:h-[545px] flex items-end justify-center overflow-visible"
            >
              {/* Bold flat emerald circle directly on the white page background */}
              <motion.div
                data-testid="hero-backing-circle"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute bottom-[22px] sm:bottom-[26px] left-1/2 -translate-x-[47%] sm:-translate-x-[45%] w-[246px] h-[246px] min-[390px]:w-[266px] min-[390px]:h-[266px] sm:w-[350px] sm:h-[350px] lg:w-[390px] lg:h-[390px] rounded-full bg-[#17966B]"
              />

              {/* Lightweight radial ground shadow on mobile; layered blur shadow on sm+ */}
              <div
                aria-hidden="true"
                data-testid="hero-ground-shadow"
                className="pointer-events-none absolute bottom-[6px] sm:bottom-[8px] left-1/2 -translate-x-1/2 z-10 w-[86%] max-w-[445px] flex flex-col items-center"
              >
                <div className="sm:hidden w-full h-7 rounded-full pet-ground-shadow" />
                <div className="hidden sm:block w-full h-10 rounded-full bg-[#14171A]/18 blur-[16px]" />
                <div className="hidden sm:block -mt-6 w-[74%] h-5 rounded-full bg-[#14171A]/24 blur-[7px]" />
              </div>

              {/* Oversized Golden Retriever (~122% of circle height) — head & ears break boldly above circle */}
              <motion.div
                data-testid="hero-dog-layer"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.08, ease: EDITORIAL_EASE }}
                className="pointer-events-none relative z-20 mb-[16px] sm:mb-[20px] translate-x-4 min-[390px]:translate-x-5 sm:translate-x-8 lg:translate-x-9 h-[304px] min-[390px]:h-[330px] sm:h-[422px] lg:h-[472px] flex items-end justify-center"
              >
                <SafePetImage
                  src="/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post_8e4465ae.png"
                  alt="Happy golden retriever sitting calmly after grooming at City Pet Grooming"
                  eager
                  fetchPriority="high"
                  sizes="(max-width: 767px) 280px, 460px"
                  className="h-full w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                  fallbackTitle="City Pet Grooming Dog"
                />
              </motion.div>

              {/* Oversized Ginger Maine Coon cat lounging in front of the circle */}
              <motion.div
                data-testid="hero-cat-layer"
                initial={{ opacity: 0, x: -20, y: 16 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute bottom-[8px] sm:bottom-[10px] left-[-2px] sm:left-[2px] lg:left-[-12px] z-30 w-[238px] min-[390px]:w-[260px] sm:w-[366px] lg:w-[412px]"
              >
                <SafePetImage
                  src="/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post__1__5c4ae574.png"
                  alt="Fluffy ginger Maine Coon cat lounging relaxed after feline grooming"
                  eager
                  fetchPriority="high"
                  sizes="(max-width: 767px) 260px, 420px"
                  className="w-full h-auto object-contain object-bottom hero-pet-shadow select-none"
                  fallbackTitle="City Pet Grooming Cat"
                />
              </motion.div>

              {/* Floating Element 1 (sm+ only): Rotating circular text sticker — omitted on mobile to keep 3 clean badges */}
              <RotatingCircularSticker
                locale={locale}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="hidden sm:block absolute sm:top-[84px] sm:left-[48px] lg:top-[92px] lg:left-[54px] z-40"
              />

              {/* Floating Element 2: Round "4.9★ · 280 reviews" badge — upper-left clear of retriever face on mobile, upper-right on sm+ */}
              <ReviewRoundBadge
                locale={locale}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="absolute top-[52px] left-[2px] sm:top-[122px] sm:left-auto sm:right-[28px] lg:top-[126px] lg:right-[22px] z-40"
              />

              {/* Floating Element 3: Compact paw icon badge — upper-right clear of retriever ears on mobile, left edge on sm+ */}
              <FloatingPawBadge
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                className="absolute top-[20px] right-[4px] sm:top-auto sm:right-auto sm:bottom-[178px] sm:left-[64px] lg:bottom-[198px] lg:left-[68px] z-40"
              />

              {/* Floating Element 4: Ticket-style service label at lower-right */}
              <ServiceTicketLabel
                locale={locale}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                onSelectService={() => onJumpToCategory('dog', 'full-groom')}
                className="absolute bottom-[-16px] right-[0px] sm:bottom-[44px] sm:right-[10px] lg:bottom-[46px] lg:right-[-4px] z-40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
