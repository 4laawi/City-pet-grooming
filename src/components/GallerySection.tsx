import { TouchEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, Locale, PetType } from '../data/salonData';
import { resolveSwipeDirection, stepSlideIndex } from '../utils/mobileHelpers';
import { EDITORIAL_EASE, RevealBlock } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface GallerySectionProps {
  locale: Locale;
  onLightboxChange?: (open: boolean) => void;
}

const LABELS: Record<
  Locale,
  {
    kicker: string;
    heading: string;
    subheading: string;
    all: string;
    dogs: string;
    cats: string;
    closePreview: string;
    prevPhoto: string;
    nextPhoto: string;
    swipeHint: string;
    viewPhotoPrefix: string;
  }
> = {
  en: {
    kicker: 'Real Salon Results',
    heading: 'Freshly groomed at City Pet Grooming',
    subheading:
      'A selection of real dogs and cats cared for at our Bucharest studio — more photos can be added anytime.',
    all: 'All Pets',
    dogs: 'Dogs',
    cats: 'Cats',
    closePreview: 'Close photo preview',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    swipeHint: 'Swipe left or right',
    viewPhotoPrefix: 'Inspect grooming photo:',
  },
  ro: {
    kicker: 'Rezultate Reale din Salon',
    heading: 'Clienți îngrijiți la City Pet Grooming',
    subheading:
      'O selecție de câini și pisici îngrijiți în salonul nostru din București — galeria se poate extinde oricând.',
    all: 'Toate',
    dogs: 'Câini',
    cats: 'Pisici',
    closePreview: 'Închide previzualizarea',
    prevPhoto: 'Fotografia anterioară',
    nextPhoto: 'Fotografia următoare',
    swipeHint: 'Glisează stânga sau dreapta',
    viewPhotoPrefix: 'Vezi fotografia:',
  },
};

export function GallerySection({
  locale,
  onLightboxChange,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<PetType | 'all'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const t = LABELS[locale];

  const items = GALLERY_ITEMS.filter((item) =>
    filter === 'all' ? true : item.petType === filter
  );

  const selected =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  useEffect(() => {
    onLightboxChange?.(selected !== null);
  }, [selected, onLightboxChange]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [filter]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? null : stepSlideIndex(prev, 1, items.length, true)
        );
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? null : stepSlideIndex(prev, -1, items.length, true)
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, items.length]);

  const handleGoPrev = () => {
    if (selectedIndex === null || items.length <= 1) return;
    setSelectedIndex(stepSlideIndex(selectedIndex, -1, items.length, true));
  };

  const handleGoNext = () => {
    if (selectedIndex === null || items.length <= 1) return;
    setSelectedIndex(stepSlideIndex(selectedIndex, 1, items.length, true));
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch || items.length <= 1) return;

    const dir = resolveSwipeDirection(
      touch.clientX - start.x,
      touch.clientY - start.y
    );
    if (dir === 'next') {
      handleGoNext();
    } else if (dir === 'prev') {
      handleGoPrev();
    }
  };

  // Partition into 2 balanced masonry columns on mobile
  const leftColumn = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 0);
  const rightColumn = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 1);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 md:scroll-mt-20 py-16 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,7.4vw,2.45rem)] sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[#222726]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#555956] leading-relaxed">
              {t.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter pet gallery"
            className="inline-flex items-center p-1 bg-[#EFECE4] border border-[#E2DCD0] rounded-xl self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: t.all },
                { id: 'dog', label: t.dogs },
                { id: 'cat', label: t.cats },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`relative min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-colors active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FAF8F4]'
                      : 'text-[#555956] hover:text-[#222726]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#222726]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Mobile (< md): True 2-column masonry layout with varied aspect ratios & tap-to-enlarge */}
        <div
          data-testid="gallery-mobile-masonry"
          className="md:hidden mt-8 grid grid-cols-2 gap-3.5 items-start"
        >
          {[leftColumn, rightColumn].map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              {col.map(({ item, idx }, rowIdx) => {
                // Alternate tall (3/4) and square (4/4) tiles across columns for genuine masonry rhythm
                const isTall = (colIdx + rowIdx) % 2 === 0;
                return (
                  <figure key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`${t.viewPhotoPrefix} ${item.title[locale]} - ${item.breed[locale]}`}
                      className={`relative w-full overflow-hidden rounded-2xl border border-[#E2DCD0] bg-[#EFECE4] text-left active:scale-[0.97] transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#222726] cursor-pointer ${
                        isTall ? 'aspect-[3/4]' : 'aspect-[4/4]'
                      }`}
                    >
                      <SafePetImage
                        src={item.src}
                        alt={item.alt}
                        sizes="46vw"
                        objectPosition={item.objectPosition}
                        fallbackTitle={item.title[locale]}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <figcaption className="mt-2 flex flex-col gap-0.5 px-0.5">
                      <span className="font-display text-[15px] font-semibold leading-snug text-[#222726]">
                        {item.title[locale]}
                      </span>
                      <span className="text-xs text-[#555956] leading-snug">
                        {item.breed[locale]}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>

        {/* Tablet & Desktop (md+): Original editorial photo grid untouched */}
        <motion.div
          layout
          className="hidden md:grid mt-10 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => {
              const isHeroTile = filter === 'all' && idx === 0;
              const isTopRowCompanion = filter === 'all' && idx === 1;
              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`group flex flex-col ${
                    isHeroTile ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`${t.viewPhotoPrefix} ${item.title[locale]} - ${item.breed[locale]}`}
                    className={`relative w-full overflow-hidden rounded-2xl border border-[#E2DCD0] bg-[#EFECE4] text-left focus-visible:ring-2 focus-visible:ring-[#222726] cursor-pointer ${
                      isHeroTile || isTopRowCompanion
                        ? 'aspect-[4/3] lg:aspect-auto lg:h-[380px]'
                        : 'aspect-[4/4]'
                    }`}
                  >
                    <SafePetImage
                      src={item.src}
                      alt={item.alt}
                      sizes={isHeroTile ? '680px' : '420px'}
                      objectPosition={item.objectPosition}
                      fallbackTitle={item.title[locale]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                  <figcaption className="mt-3 flex flex-col gap-0.5">
                    <span className="font-display text-lg font-semibold text-[#222726]">
                      {item.title[locale]}
                    </span>
                    <span className="text-xs text-[#555956]">
                      {item.breed[locale]} · {item.serviceTag[locale]}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Swipe-enabled Accessible Lightbox Dialog (100dvh safe) */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[locale]}
            data-testid="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] h-[100dvh] bg-[#14171A]/85 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="relative max-w-3xl w-full bg-[#FAF8F4] rounded-2xl overflow-hidden border border-[#DCD5C7] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E2DCD0]">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[#222726] truncate">
                    {selected.title[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555956] truncate">
                    {selected.breed[locale]} · {selected.serviceTag[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t.closePreview}
                  className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full bg-[#EFECE4] text-[#222726] active:scale-95 transition-transform duration-150 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#F3F0EA] h-[58dvh] sm:h-[68dvh] flex items-center justify-center overflow-hidden">
                <SafePetImage
                  src={selected.src}
                  alt={selected.alt}
                  eager
                  sizes="92vw"
                  fallbackTitle={selected.title[locale]}
                  className="max-h-full max-w-full w-auto h-auto object-contain select-none"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handleGoPrev}
                      aria-label={t.prevPhoto}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/95 text-[#14171A] shadow-md active:scale-95 transition-transform duration-150 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleGoNext}
                      aria-label={t.nextPhoto}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/95 text-[#14171A] shadow-md active:scale-95 transition-transform duration-150 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {items.length > 1 && (
                <div className="px-4 sm:px-5 py-3 border-t border-[#E2DCD0] bg-white flex items-center justify-between text-xs sm:text-sm text-[#555956]">
                  <span className="tabular-nums font-medium text-[#222726]">
                    {selectedIndex + 1} / {items.length}
                  </span>
                  <span>{t.swipeHint}</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
