import { PointerEvent, ReactNode, useRef } from 'react';
import { ArrowRight, Droplets, Heart, Sun } from 'lucide-react';
import {
  motion,
  MotionValue,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { Locale } from '../data/salonData';
import {
  CARE_STANDARDS_ASSETS,
  getCareStandardsData,
  StandardMomentId,
} from '../utils/careStandards';
import { normalizePointerPosition } from '../utils/heroMotion';
import { shouldEnableParallax } from '../utils/mobileHelpers';
import { EDITORIAL_EASE, PaperTapeHighlight } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface CareStandardsShowcaseProps {
  locale: Locale;
  onBookClick: () => void;
}

interface FloatingMomentShellProps {
  children: ReactNode;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  parallaxPx: number;
  floatDurationSec: number;
  floatDelaySec: number;
  revealed: boolean;
  revealDelay: number;
  className?: string;
}

function FloatingMomentShell({
  children,
  pointerX,
  pointerY,
  parallaxPx,
  floatDurationSec,
  floatDelaySec,
  revealed,
  revealDelay,
  className = '',
}: FloatingMomentShellProps) {
  const x = useTransform(pointerX, (v) => v * parallaxPx);
  const y = useTransform(pointerY, (v) => v * parallaxPx);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={
        revealed
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.94, y: 16 }
      }
      transition={{ duration: 0.5, delay: revealDelay, ease: EDITORIAL_EASE }}
      className={className}
    >
      <div
        className="md:animate-hero-float"
        style={{
          animationDuration: `${floatDurationSec}s`,
          animationDelay: `${floatDelaySec}s`,
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

function PawStickerIcon({ className = 'w-6 h-6' }: { className?: string }) {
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

function MomentStickerCard({
  id,
  text,
}: {
  id: StandardMomentId;
  text: string;
}) {
  // 1. Sunny Yellow Sticker — full-width stacked card on mobile, round orbital badge on md+
  if (id === 'one-pet') {
    return (
      <div
        data-testid="standard-moment-one-pet"
        className="group relative w-full md:w-[178px] md:h-[178px] lg:w-[192px] lg:h-[192px] flex items-center gap-3.5 px-5 py-3.5 md:flex-col md:justify-center md:gap-2.5 md:px-5 md:py-5 md:text-center rounded-[22px] md:rounded-full bg-[#FFD23F] text-[#14171A] shadow-[0_8px_18px_rgba(20,23,26,0.1)] md:shadow-[0_18px_38px_rgba(20,23,26,0.15)] -rotate-[1deg] md:-rotate-[7deg] md:hover:rotate-0 md:hover:scale-[1.04] transition-transform duration-200 select-none"
      >
        <span
          aria-hidden="true"
          className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-[#14171A] text-[#FFD23F] flex items-center justify-center shrink-0"
        >
          <Heart className="w-5 h-5 md:w-7 md:h-7 fill-current" />
        </span>
        <span className="font-display font-bold text-[1.15rem] md:text-[1.28rem] lg:text-[1.35rem] tracking-[-0.02em] leading-[1.15] text-balance">
          {text}
        </span>
      </div>
    );
  }

  // 2. Sculpted Soft-Cream Sticker with Cobalt Icon Medallion — "Gentle products"
  if (id === 'gentle-products') {
    return (
      <div
        data-testid="standard-moment-gentle-products"
        className="group relative w-full md:w-auto flex items-center gap-3.5 px-5 py-3.5 sm:px-6 sm:py-4 rounded-[22px] md:rounded-[28px] bg-[#FAF8F4] text-[#14171A] ring-1 ring-[#14171A]/8 shadow-[0_8px_18px_rgba(20,23,26,0.08)] md:shadow-[0_20px_42px_rgba(20,23,26,0.12)] rotate-[1deg] md:rotate-[3.5deg] md:hover:rotate-0 md:hover:scale-[1.04] transition-transform duration-200 select-none"
      >
        <span
          aria-hidden="true"
          className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#2558FF] text-white flex items-center justify-center shrink-0"
        >
          <Droplets className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2.2} />
        </span>
        <span className="font-display font-bold text-[1.15rem] sm:text-[1.35rem] tracking-[-0.02em] leading-[1.15] md:pr-2 md:whitespace-nowrap">
          {text}
        </span>
      </div>
    );
  }

  // 3. Signature Notched Ticket Sticker with Coral Stub — "No cages, no rush"
  return (
    <div
      data-testid="standard-moment-no-cages"
      className="group w-full md:w-auto drop-shadow-[0_8px_16px_rgba(20,23,26,0.12)] md:drop-shadow-[0_18px_30px_rgba(20,23,26,0.16)] -rotate-[0.8deg] md:-rotate-[2.8deg] md:hover:rotate-0 md:hover:scale-[1.04] transition-transform duration-200 select-none"
    >
      <div className="ticket-notched-mask flex items-stretch rounded-[22px] md:rounded-[24px] bg-[#1B1F1E] text-[#FAF8F4] overflow-hidden">
        <span
          aria-hidden="true"
          className="bg-[#FF5A36] text-white px-4.5 py-3.5 sm:px-5.5 sm:py-4.5 flex items-center justify-center shrink-0"
        >
          <Sun
            className="w-5 h-5 sm:w-7 sm:h-7 transition-transform duration-300 md:group-hover:rotate-45"
            strokeWidth={2.2}
          />
        </span>
        <span className="border-l-2 border-dashed border-[#FAF8F4]/20 pl-4 pr-5 sm:pl-5 sm:pr-6 py-3.5 sm:py-4.5 flex items-center">
          <span className="font-display font-bold text-[1.15rem] sm:text-[1.35rem] tracking-[-0.02em] leading-[1.15] md:whitespace-nowrap">
            {text}
          </span>
        </span>
      </div>
    </div>
  );
}

const DESKTOP_MOMENT_POSITIONS: Record<StandardMomentId, string> = {
  'one-pet':
    'md:absolute md:top-[22px] md:left-[72px] lg:top-[26px] lg:left-[126px] z-30',
  'gentle-products':
    'md:absolute md:top-[96px] md:right-[32px] lg:top-[102px] lg:right-[86px] z-30',
  'no-cages':
    'md:absolute md:bottom-[26px] md:right-[42px] lg:bottom-[30px] lg:right-[96px] z-30',
};

export function CareStandardsShowcase({
  locale,
  onBookClick,
}: CareStandardsShowcaseProps) {
  const { copy, moments } = getCareStandardsData(locale);
  const stageRef = useRef<HTMLDivElement>(null);
  const sectionInView = useInView(stageRef, { once: true, amount: 0.08 });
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

  const pawParallaxX = useTransform(smoothPointerX, (v) => v * -15);
  const pawParallaxY = useTransform(smoothPointerY, (v) => v * -15);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;
    if (
      !shouldEnableParallax(
        event.pointerType,
        Boolean(prefersReducedMotion),
        isCoarse
      ) ||
      !stageRef.current
    ) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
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
    <div
      id="standards"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-testid="care-standards-showcase"
      className="relative scroll-mt-16 md:scroll-mt-20 py-18 sm:py-28 lg:py-32 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Bold short headline with warm tan highlight + single short local sentence */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={
            sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display font-bold tracking-[-0.025em] text-[#14171A] text-[clamp(2rem,8vw,3.5rem)] leading-[1.22] sm:leading-[1.15]">
            {copy.titleBefore}{' '}
            <PaperTapeHighlight
              rotate={2}
              delay={0.12}
              className="rounded-[6px] text-[#14171A] mt-1 sm:mt-0"
            >
              {copy.titleHighlight}
            </PaperTapeHighlight>
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#525866] leading-relaxed max-w-xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Centerpiece stage: cutout above 3 stacked points on mobile; orbital layout on md+ */}
        <div
          data-testid="standards-visual-stage"
          className="relative mt-10 sm:mt-16 lg:mt-20 max-w-5xl mx-auto md:min-h-[480px] lg:min-h-[520px] flex flex-col items-center justify-end"
        >
          {/* Central Arch + Breakout Cutouts */}
          <div className="relative w-full max-w-[310px] min-[390px]:max-w-[330px] sm:max-w-[430px] lg:max-w-[470px] h-[335px] min-[390px]:h-[355px] sm:h-[445px] lg:h-[485px] flex items-end justify-center overflow-visible">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={
                sectionInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.85 }
              }
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute top-[50px] right-[8px] sm:top-[68px] sm:right-[22px] w-22 h-22 sm:w-32 sm:h-32 rounded-full bg-[#F0DFC8]"
            />

            <motion.div
              data-testid="standards-backing-arch"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={
                sectionInView
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.92, y: 16 }
              }
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute bottom-[18px] sm:bottom-[22px] left-1/2 -translate-x-1/2 w-[258px] h-[256px] min-[390px]:w-[274px] min-[390px]:h-[272px] sm:w-[348px] sm:h-[346px] lg:w-[388px] lg:h-[382px] rounded-t-full rounded-b-[32px] bg-[#17966B]"
            />

            {/* Lightweight radial shadow on mobile; blurred shadow on sm+ */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[4px] sm:bottom-[6px] left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[430px] flex flex-col items-center"
            >
              <div className="sm:hidden w-full h-7 rounded-full pet-ground-shadow" />
              <div className="hidden sm:block w-full h-9 rounded-full bg-[#14171A]/15 blur-[15px]" />
              <div className="hidden sm:block -mt-6 w-[76%] h-4 rounded-full bg-[#14171A]/20 blur-[7px]" />
            </div>

            {/* Oversized Chestnut Cocker Spaniel breaking above the arch */}
            <motion.div
              data-testid="standards-dog-cutout"
              initial={{ opacity: 0, y: 26 }}
              animate={
                sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
              }
              transition={{ duration: 0.68, delay: 0.1, ease: EDITORIAL_EASE }}
              className="pointer-events-none relative z-20 mb-[18px] sm:mb-[22px] translate-x-6 min-[390px]:translate-x-7 sm:translate-x-10 lg:translate-x-11 h-[312px] min-[390px]:h-[332px] sm:h-[422px] lg:h-[462px] flex items-end justify-center"
            >
              <SafePetImage
                src={CARE_STANDARDS_ASSETS.dogCutout}
                alt={copy.dogAlt}
                sizes="(max-width: 767px) 240px, 380px"
                className="h-full w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                fallbackTitle="Cocker Spaniel Care"
              />
            </motion.div>

            {/* Curious Bengal Cat seated flush along arch baseline */}
            <motion.div
              data-testid="standards-cat-cutout"
              initial={{ opacity: 0, x: -22, y: 18 }}
              animate={
                sectionInView
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -22, y: 18 }
              }
              transition={{ duration: 0.72, delay: 0.18, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute bottom-[18px] sm:bottom-[22px] left-[6px] sm:left-[18px] lg:left-[14px] z-25 h-[202px] min-[390px]:h-[214px] sm:h-[272px] lg:h-[296px] flex items-end overflow-hidden rounded-bl-[32px]"
            >
              <SafePetImage
                src={CARE_STANDARDS_ASSETS.catCutout}
                alt={copy.catAlt}
                sizes="(max-width: 767px) 170px, 260px"
                className="h-full w-auto max-w-none object-contain object-bottom hero-pet-shadow select-none"
                fallbackTitle="Bengal Cat Care"
              />
            </motion.div>

            {/* Small floating decorative paw sticker */}
            <motion.div
              aria-hidden="true"
              style={{ x: pawParallaxX, y: pawParallaxY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                sectionInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.5, delay: 0.3, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute top-[22px] left-[12px] sm:top-[38px] sm:left-[28px] md:top-auto md:bottom-[72px] md:left-[-42px] lg:left-[-64px] z-30"
            >
              <div
                className="animate-hero-float"
                style={{ animationDuration: '4.3s', animationDelay: '-1.5s' }}
              >
                <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#FF5A36] text-white shadow-[0_8px_16px_rgba(255,90,54,0.24)] sm:shadow-[0_14px_26px_rgba(255,90,54,0.3)] flex items-center justify-center -rotate-12">
                  <PawStickerIcon className="w-5 h-5 sm:w-7 sm:h-7" />
                </span>
              </div>
            </motion.div>
          </div>

          {/* 3 Standard Points: clean vertical stack below cutout on mobile; orbital badges on md+ */}
          <div className="mt-7 w-full max-w-[360px] flex flex-col items-stretch gap-3.5 md:mt-0 md:max-w-none md:contents">
            {moments.map((moment, idx) => (
              <FloatingMomentShell
                key={moment.id}
                pointerX={smoothPointerX}
                pointerY={smoothPointerY}
                parallaxPx={moment.parallaxPx}
                floatDurationSec={moment.floatDurationSec}
                floatDelaySec={moment.floatDelaySec}
                revealed={sectionInView}
                revealDelay={0.14 + idx * 0.08}
                className={`${DESKTOP_MOMENT_POSITIONS[moment.id]} w-full md:w-auto`}
              >
                <MomentStickerCard id={moment.id} text={moment.text} />
              </FloatingMomentShell>
            ))}
          </div>
        </div>

        {/* Full-width thumb-friendly CTA on mobile; compact pill on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={
            sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{ duration: 0.48, delay: 0.34, ease: EDITORIAL_EASE }}
          className="mt-9 sm:mt-14 lg:mt-16 flex justify-center"
        >
          <motion.button
            type="button"
            onClick={onBookClick}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
            className="group w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-[#14171A] rounded-full hover:bg-[#17966B] active:bg-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.cta}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 sm:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
