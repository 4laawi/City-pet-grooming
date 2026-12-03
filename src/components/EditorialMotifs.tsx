import { ReactNode } from 'react';
import { motion } from 'motion/react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface EditorialStarburstProps {
  className?: string;
  size?: number;
  spinDuration?: number;
}

/**
 * Warm biscuit-tan 8-bar editorial starburst motif inspired by the attached print poster.
 */
export function EditorialStarburst({
  className = '',
  size = 38,
  spinDuration = 28,
}: EditorialStarburstProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        duration: spinDuration,
        ease: 'linear',
      }}
    >
      <g fill="currentColor">
        <rect x="21" y="2" width="6" height="17" rx="1" />
        <rect x="21" y="29" width="6" height="17" rx="1" />
        <rect x="2" y="21" width="17" height="6" rx="1" />
        <rect x="29" y="21" width="17" height="6" rx="1" />
        <rect
          x="21"
          y="2"
          width="6"
          height="17"
          rx="1"
          transform="rotate(45 24 24)"
        />
        <rect
          x="21"
          y="29"
          width="6"
          height="17"
          rx="1"
          transform="rotate(45 24 24)"
        />
        <rect
          x="2"
          y="21"
          width="17"
          height="6"
          rx="1"
          transform="rotate(45 24 24)"
        />
        <rect
          x="29"
          y="21"
          width="17"
          height="6"
          rx="1"
          transform="rotate(45 24 24)"
        />
      </g>
    </motion.svg>
  );
}

interface HandDrawnCircleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Hand-sketched double oval loop drawn around a highlighted editorial word.
 */
export function HandDrawnCircle({
  children,
  className = '',
  delay = 0.25,
}: HandDrawnCircleProps) {
  return (
    <span className={`relative inline-block px-3.5 py-0 ${className}`}>
      <span className="relative z-10 italic font-medium">{children}</span>
      <svg
        viewBox="0 0 220 96"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)] text-[#222726]"
      >
        <motion.path
          d="M 18 52 C 14 20, 68 8, 128 11 C 188 14, 212 31, 206 54 C 200 78, 146 89, 86 86 C 32 84, 8 68, 16 44 C 24 22, 76 13, 138 15"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.92 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
        />
      </svg>
    </span>
  );
}

interface PaperTapeHighlightProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
}

/**
 * Tilted warm biscuit-tan paper strip behind an editorial emphasis word.
 */
export function PaperTapeHighlight({
  children,
  className = '',
  rotate = 2.6,
  delay = 0.2,
}: PaperTapeHighlightProps) {
  return (
    <motion.span
      initial={{ rotate: 0, scale: 0.96, opacity: 0.85 }}
      whileInView={{ rotate, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={`inline-block bg-[#D5B594] text-[#222726] px-3.5 sm:px-4 py-0.5 sm:py-1 mx-1 align-baseline shadow-[0_6px_18px_rgba(34,39,38,0.08)] ${className}`}
    >
      {children}
    </motion.span>
  );
}

interface CurvedArcLabelProps {
  text: string;
  className?: string;
}

/**
 * Curved SVG typography arc that sits gracefully over a cutout pet portrait.
 */
export function CurvedArcLabel({ text, className = '' }: CurvedArcLabelProps) {
  return (
    <svg
      viewBox="0 0 320 76"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible select-none ${className}`}
    >
      <defs>
        <path
          id="pet-editorial-arc"
          d="M 22 66 A 180 115 0 0 1 298 66"
        />
      </defs>
      <text
        fill="#222726"
        fontSize="15.5"
        fontWeight="700"
        letterSpacing="0.03em"
        className="font-sans"
      >
        <textPath href="#pet-editorial-arc" startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Smooth editorial reveal that settles quickly with compositor-only transforms.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 16,
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
