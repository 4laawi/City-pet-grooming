import { useRef, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CLIENT_REVIEWS, Locale, SALON_INFO } from '../data/salonData';
import { getActiveCarouselIndex } from '../utils/mobileHelpers';
import {
  EDITORIAL_EASE,
  EditorialStarburst,
  HandDrawnCircle,
  RevealBlock,
} from './EditorialMotifs';

interface ReviewsSectionProps {
  locale: Locale;
}

const LABELS: Record<
  Locale,
  {
    kicker: string;
    headingBefore: string;
    headingCircled: string;
    headingAfter: string;
    summary: string;
    googleLink: string;
    ownerResponseLabel: string;
    highlightNote: string;
    carouselLabel: string;
    reviewSlide: string;
  }
> = {
  en: {
    kicker: 'Trusted Across Bucharest',
    headingBefore: 'Rated',
    headingCircled: '4.9',
    headingAfter: 'out of 5 by 280 pet parents',
    summary: 'Real client reviews from City Pet Grooming’s Google Business Profile.',
    googleLink: 'Read all 280 reviews on Google',
    ownerResponseLabel: 'Response from City Pet Grooming',
    highlightNote: 'Dog-loving, patient & detail-oriented care',
    carouselLabel: 'Client reviews carousel',
    reviewSlide: 'Read review by',
  },
  ro: {
    kicker: 'Încredere în București',
    headingBefore: 'Evaluat',
    headingCircled: '4.9',
    headingAfter: 'din 5 de 280 de stăpâni de animale',
    summary: 'Recenzii reale preluate din profilul Google al City Pet Grooming.',
    googleLink: 'Vezi toate cele 280 recenzii pe Google',
    ownerResponseLabel: 'Răspuns City Pet Grooming',
    highlightNote: 'Răbdare, blândețe și atenție la fiecare detaliu',
    carouselLabel: 'Carusel recenzii clienți',
    reviewSlide: 'Citește recenzia lui',
  },
};

export function ReviewsSection({ locale }: ReviewsSectionProps) {
  const t = LABELS[locale];
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail || CLIENT_REVIEWS.length <= 1) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    const stride = (firstCard?.offsetWidth ?? 320) + 16;
    setActiveIndex(
      getActiveCarouselIndex(rail.scrollLeft, stride, CLIENT_REVIEWS.length)
    );
  };

  const scrollToReview = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
      setActiveIndex(index);
    }
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-16 md:scroll-mt-20 py-16 sm:py-24 bg-editorial-grid border-b border-[#E2DCD0] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
              <EditorialStarburst
                size={18}
                spinDuration={24}
                className="text-[#C9A47F]"
              />
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,7.4vw,2.45rem)] sm:text-4xl font-semibold tracking-tight text-[#222726] leading-snug">
              {t.headingBefore}{' '}
              <HandDrawnCircle delay={0.12} className="tabular-nums">
                {t.headingCircled}
              </HandDrawnCircle>{' '}
              {t.headingAfter}
            </h2>
            <p className="mt-3 text-base text-[#555956] leading-relaxed">
              {t.summary}
            </p>
          </div>

          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] py-2 text-sm sm:text-base font-semibold text-[#222726] hover:text-[#8C6A47] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{t.googleLink}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </RevealBlock>

        {/* Clean rating summary bar */}
        <RevealBlock
          delay={0.06}
          className="mt-6 sm:mt-8 pb-6 sm:pb-8 border-b border-[#DCD5C7] flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-sm sm:text-base text-[#555956]"
        >
          <div className="inline-flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-[#222726] tabular-nums">
              {SALON_INFO.rating.toFixed(1)}
            </span>
            <div
              className="inline-flex items-center gap-0.5"
              aria-label="4.9 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#C58B4B] text-[#C58B4B]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {SALON_INFO.reviewCount} Google Reviews
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="w-full sm:w-auto">{t.highlightNote}</span>
        </RevealBlock>

        {/* Mobile & Tablet (< lg): Swipeable scroll-snap carousel with visible peek of next card; Desktop (lg+): 3-col grid */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          data-testid="reviews-carousel"
          aria-label={t.carouselLabel}
          className="mt-8 sm:mt-10 flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none -mx-5 px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0"
        >
          {CLIENT_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -4 }}
              className="w-[84vw] max-w-[330px] md:w-[62vw] md:max-w-[440px] lg:w-auto lg:max-w-none shrink-0 snap-start scroll-ml-5 sm:scroll-ml-6 flex flex-col justify-between bg-[#FAF8F4] rounded-2xl border border-[#DCD5C7] p-6 sm:p-7 hover:border-[#C9A47F] lg:hover:shadow-[0_14px_34px_rgba(34,39,38,0.06)] transition-[border-color,box-shadow] duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full bg-[#E9DFD2] text-[#222726] font-display font-semibold text-sm flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {review.initial}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-[#222726] truncate">
                        {review.author}
                      </h3>
                      <p className="text-xs text-[#555956]">
                        {review.meta} · {review.dateLabel}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="mt-4 flex items-center gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#C58B4B] text-[#C58B4B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-4 text-base lg:text-[15px] text-[#222726] leading-relaxed">
                  “{review.text}”
                </p>
              </div>

              {review.ownerReply && (
                <div className="mt-6 pt-4 border-t border-[#E6E0D4]">
                  <p className="text-xs font-semibold text-[#8C6A47]">
                    {t.ownerResponseLabel}
                  </p>
                  <p className="mt-1 text-sm lg:text-xs text-[#555956] leading-relaxed">
                    {review.ownerReply}
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Swipe indicator dots (< lg only) with full 44x44px touch targets */}
        <div
          className="lg:hidden mt-3 flex items-center justify-center gap-1"
          role="tablist"
          aria-label={t.carouselLabel}
        >
          {CLIENT_REVIEWS.map((review, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${t.reviewSlide} ${review.author}`}
                onClick={() => scrollToReview(idx)}
                className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active ? 'w-6 bg-[#222726]' : 'w-2 bg-[#222726]/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
