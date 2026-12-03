import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem, Locale, PetType } from '../data/salonData';
import { EDITORIAL_EASE, RevealBlock } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface GallerySectionProps {
  locale: Locale;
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
    viewPhotoPrefix: 'Vezi fotografia:',
  },
};

export function GallerySection({ locale }: GallerySectionProps) {
  const [filter, setFilter] = useState<PetType | 'all'>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const t = LABELS[locale];

  const items = GALLERY_ITEMS.filter((item) =>
    filter === 'all' ? true : item.petType === filter
  );

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726]">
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
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Clean editorial photo grid with smooth filter layout transitions */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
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
                    isHeroTile ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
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

      {/* Animated Accessible Lightbox Dialog */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#222726]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="relative max-w-3xl w-full bg-[#FAF8F4] rounded-2xl overflow-hidden border border-[#DCD5C7] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E2DCD0]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#222726]">
                    {selected.title[locale]}
                  </h3>
                  <p className="text-xs text-[#555956]">
                    {selected.breed[locale]} · {selected.serviceTag[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={t.closePreview}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full text-[#222726] hover:bg-[#EAE5DA] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="bg-[#F3F0EA] max-h-[75vh] flex items-center justify-center overflow-hidden">
                <SafePetImage
                  src={selected.src}
                  alt={selected.alt}
                  fallbackTitle={selected.title[locale]}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
