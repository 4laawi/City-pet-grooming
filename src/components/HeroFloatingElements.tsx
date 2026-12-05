import { ReactNode } from 'react';
import { Scissors, Star } from 'lucide-react';
import { motion, MotionValue, useTransform } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';

interface FloatingWrapperProps {
  children: ReactNode;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  parallaxPx: number;
  floatDurationSec: number;
  floatDelaySec: number;
  className?: string;
}

/**
 * Separates spring-smoothed mouse parallax (outer layer) from the continuous
 * CSS translateY floating loop (inner layer) so transforms never conflict.
 */
function FloatingParallaxShell({
  children,
  pointerX,
  pointerY,
  parallaxPx,
  floatDurationSec,
  floatDelaySec,
  className = '',
}: FloatingWrapperProps) {
  const x = useTransform(pointerX, (v) => v * parallaxPx);
  const y = useTransform(pointerY, (v) => v * parallaxPx);

  return (
    <motion.div style={{ x, y }} className={className}>
      <div
        className="animate-hero-float"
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

interface ReviewRoundBadgeProps {
  locale: Locale;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}

export function ReviewRoundBadge({
  locale,
  pointerX,
  pointerY,
  className = '',
}: ReviewRoundBadgeProps) {
  const reviewWord = locale === 'ro' ? 'recenzii' : 'reviews';

  return (
    <FloatingParallaxShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={-12}
      floatDurationSec={4.7}
      floatDelaySec={0}
      className={className}
    >
      <div
        data-testid="hero-review-badge"
        aria-label={`${SALON_INFO.rating.toFixed(1)}★ · ${SALON_INFO.reviewCount} ${reviewWord}`}
        className="w-[86px] h-[86px] sm:w-[122px] sm:h-[122px] rounded-full bg-[#FFD23F] text-[#14171A] shadow-[0_8px_18px_rgba(20,23,26,0.14)] sm:shadow-[0_16px_34px_rgba(20,23,26,0.16)] flex flex-col items-center justify-center text-center px-1.5 sm:px-2 -rotate-6 select-none"
      >
        <span className="inline-flex items-center gap-0.5 text-[20px] sm:text-[28px] font-bold tracking-tight leading-none tabular-nums">
          {SALON_INFO.rating.toFixed(1)}
          <Star
            className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] fill-[#14171A] text-[#14171A] -mt-0.5"
            aria-hidden="true"
          />
        </span>
        <span
          aria-hidden="true"
          className="my-0.5 sm:my-1 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#14171A]/35"
        />
        <span className="text-[10.5px] sm:text-[12.5px] font-semibold leading-none text-[#14171A] tabular-nums">
          {SALON_INFO.reviewCount} {reviewWord}
        </span>
      </div>
    </FloatingParallaxShell>
  );
}

interface RotatingCircularStickerProps {
  locale: Locale;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}

export function RotatingCircularSticker({
  locale,
  pointerX,
  pointerY,
  className = '',
}: RotatingCircularStickerProps) {
  const ringText =
    locale === 'ro'
      ? 'Îngrijire blândă · Fără grabă · '
      : 'Gentle care · No rush · Gentle care · No rush · ';

  return (
    <FloatingParallaxShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={14}
      floatDurationSec={5.4}
      floatDelaySec={-1.6}
      className={className}
    >
      <div
        data-testid="hero-rotating-sticker"
        aria-label={
          locale === 'ro'
            ? 'Îngrijire blândă · Fără grabă'
            : 'Gentle care · No rush'
        }
        className="relative w-[112px] h-[112px] sm:w-[128px] sm:h-[128px] rounded-full bg-white shadow-[0_16px_34px_rgba(20,23,26,0.15)] border border-[#14171A]/8 flex items-center justify-center select-none"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full p-1.5 animate-hero-spin overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <path
              id="hero-circular-sticker-path"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="#14171A"
            fontSize={locale === 'ro' ? '11.4' : '10.6'}
            fontWeight="700"
            letterSpacing={locale === 'ro' ? '0.13em' : '0.095em'}
            textLength="264"
            lengthAdjust="spacing"
            className="font-sans"
          >
            <textPath href="#hero-circular-sticker-path" startOffset="0%">
              {ringText}
            </textPath>
          </text>
        </svg>

        {/* Bold flat coral center emblem */}
        <span
          aria-hidden="true"
          className="absolute w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FF5A36] text-white flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      </div>
    </FloatingParallaxShell>
  );
}

interface FloatingPawBadgeProps {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}

export function FloatingPawBadge({
  pointerX,
  pointerY,
  className = '',
}: FloatingPawBadgeProps) {
  return (
    <FloatingParallaxShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={16}
      floatDurationSec={4.2}
      floatDelaySec={-2.5}
      className={className}
    >
      <div
        data-testid="hero-paw-badge"
        aria-hidden="true"
        className="w-11 h-11 sm:w-15 sm:h-15 rounded-full bg-[#2558FF] text-white shadow-[0_8px_16px_rgba(37,88,255,0.24)] sm:shadow-[0_14px_28px_rgba(37,88,255,0.32)] flex items-center justify-center -rotate-12 select-none"
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7" fill="currentColor">
          <ellipse cx="9.2" cy="12.2" rx="2.7" ry="3.6" transform="rotate(-18 9.2 12.2)" />
          <ellipse cx="14.2" cy="8.5" rx="2.6" ry="3.7" transform="rotate(-5 14.2 8.5)" />
          <ellipse cx="19.6" cy="8.9" rx="2.6" ry="3.7" transform="rotate(8 19.6 8.9)" />
          <ellipse cx="23.8" cy="13.2" rx="2.6" ry="3.5" transform="rotate(22 23.8 13.2)" />
          <path d="M16.2 14.3c-3.9 0-6.8 2.9-7.4 6.1-.4 2.3 1.1 4.1 3.3 4.1 1.6 0 2.6-.7 4.1-.7s2.5.7 4.1.7c2.2 0 3.7-1.8 3.3-4.1-.6-3.2-3.5-6.1-7.4-6.1z" />
        </svg>
      </div>
    </FloatingParallaxShell>
  );
}

interface ServiceTicketLabelProps {
  locale: Locale;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  onSelectService: () => void;
  className?: string;
}

export function ServiceTicketLabel({
  locale,
  pointerX,
  pointerY,
  onSelectService,
  className = '',
}: ServiceTicketLabelProps) {
  const title = locale === 'ro' ? 'Tuns Complet' : 'Full Grooming';
  const meta = locale === 'ro' ? '90 min · 160 RON' : '90 min · 160 RON';
  const ariaLabel =
    locale === 'ro'
      ? 'Vezi serviciul Tuns Complet, 90 min, 160 RON'
      : 'View Full Grooming service, 90 min, 160 RON';

  return (
    <FloatingParallaxShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={-15}
      floatDurationSec={5.8}
      floatDelaySec={-0.9}
      className={className}
    >
      <div className="drop-shadow-[0_8px_14px_rgba(20,23,26,0.14)] sm:drop-shadow-[0_16px_26px_rgba(20,23,26,0.18)] rotate-[2deg] sm:rotate-[2.5deg] transition-transform duration-150 sm:hover:scale-[1.03] sm:hover:rotate-0 active:scale-[0.97]">
        <button
          type="button"
          data-testid="hero-service-ticket"
          onClick={onSelectService}
          aria-label={ariaLabel}
          className="ticket-notched-mask group min-h-[48px] flex items-stretch bg-white text-[#14171A] rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14171A]"
        >
          {/* Bold flat coral ticket stub */}
          <span className="bg-[#FF5A36] text-white pl-3.5 pr-2.5 py-2.5 sm:pl-4.5 sm:pr-3.5 sm:py-3.5 flex items-center justify-center shrink-0">
            <Scissors
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-200 sm:group-hover:-rotate-12"
              aria-hidden="true"
            />
          </span>

          {/* Perforated tear divider + service details */}
          <span className="border-l-2 border-dashed border-[#14171A]/15 pl-3 pr-4 sm:pl-4 sm:pr-5.5 py-2 sm:py-3 text-left flex flex-col justify-center">
            <span className="font-sans text-[13px] sm:text-sm font-bold tracking-tight text-[#14171A] whitespace-nowrap leading-snug">
              {title}
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#525866] whitespace-nowrap tabular-nums leading-snug">
              {meta}
            </span>
          </span>
        </button>
      </div>
    </FloatingParallaxShell>
  );
}
