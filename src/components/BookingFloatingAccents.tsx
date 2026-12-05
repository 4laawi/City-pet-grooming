import { ReactNode } from 'react';
import { Clock } from 'lucide-react';
import { motion, MotionValue, useTransform } from 'motion/react';
import { Locale } from '../data/salonData';

interface BookingParallaxProps {
  children: ReactNode;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  parallaxPx: number;
  floatDurationSec: number;
  floatDelaySec: number;
  className?: string;
}

function BookingFloatingShell({
  children,
  pointerX,
  pointerY,
  parallaxPx,
  floatDurationSec,
  floatDelaySec,
  className = '',
}: BookingParallaxProps) {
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

export function BookingPawAccent({
  pointerX,
  pointerY,
  className = '',
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}) {
  return (
    <BookingFloatingShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={-14}
      floatDurationSec={4.5}
      floatDelaySec={-1.1}
      className={className}
    >
      <div
        data-testid="booking-paw-accent"
        aria-hidden="true"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2558FF] text-white shadow-[0_14px_28px_rgba(37,88,255,0.28)] flex items-center justify-center -rotate-12 select-none"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 sm:w-7 sm:h-7"
          fill="currentColor"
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
      </div>
    </BookingFloatingShell>
  );
}

export function BookingReplySticker({
  locale,
  pointerX,
  pointerY,
  className = '',
}: {
  locale: Locale;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}) {
  const text =
    locale === 'ro' ? 'Răspundem într-o oră' : 'We reply within the hour';

  return (
    <BookingFloatingShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={12}
      floatDurationSec={5.3}
      floatDelaySec={-0.6}
      className={className}
    >
      <div
        data-testid="booking-reply-sticker"
        className="inline-flex items-center gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#FFD23F] text-[#14171A] shadow-[0_16px_32px_rgba(20,23,26,0.15)] -rotate-[4deg] select-none"
      >
        <span
          aria-hidden="true"
          className="w-7 h-7 rounded-full bg-[#14171A] text-[#FFD23F] flex items-center justify-center shrink-0"
        >
          <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
        </span>
        <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
          {text}
        </span>
      </div>
    </BookingFloatingShell>
  );
}

export function BookingRotatingBadge({
  locale,
  pointerX,
  pointerY,
  className = '',
}: {
  locale: Locale;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}) {
  const ringText =
    locale === 'ro'
      ? 'Rapid pe WhatsApp · Fără grabă · '
      : 'Quick booking · Gentle care · Quick booking · Gentle care · ';

  return (
    <BookingFloatingShell
      pointerX={pointerX}
      pointerY={pointerY}
      parallaxPx={15}
      floatDurationSec={5.7}
      floatDelaySec={-2.2}
      className={className}
    >
      <div
        data-testid="booking-rotating-badge"
        aria-hidden="true"
        className="relative w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] rounded-full bg-white shadow-[0_14px_30px_rgba(20,23,26,0.13)] border border-[#14171A]/8 flex items-center justify-center select-none"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full p-1.5 animate-hero-spin overflow-visible"
        >
          <defs>
            <path
              id="booking-rotating-badge-path"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="#14171A"
            fontSize={locale === 'ro' ? '11' : '9.4'}
            fontWeight="700"
            letterSpacing={locale === 'ro' ? '0.11em' : '0.07em'}
            textLength="264"
            lengthAdjust="spacing"
            className="font-sans"
          >
            <textPath href="#booking-rotating-badge-path" startOffset="0%">
              {ringText}
            </textPath>
          </text>
        </svg>

        <span className="absolute w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF5A36] text-white flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      </div>
    </BookingFloatingShell>
  );
}
