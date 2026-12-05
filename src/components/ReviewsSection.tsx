import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Star } from 'lucide-react';
import { CLIENT_REVIEWS, Locale, SALON_INFO } from '../data/salonData';
import { getActiveCarouselIndex } from '../utils/mobileHelpers';

interface ReviewsSectionProps {
  locale: Locale;
}

const LABELS: Record<
  Locale,
  {
    heading: string;
    reviewsCountLabel: string;
    prevReview: string;
    nextReview: string;
    carouselLabel: string;
  }
> = {
  en: {
    heading: 'What our customers are saying',
    reviewsCountLabel: 'reviews on Google',
    prevReview: 'Previous review',
    nextReview: 'Next review',
    carouselLabel: 'Client reviews',
  },
  ro: {
    heading: 'Ce spun clienții noștri',
    reviewsCountLabel: 'recenzii pe Google',
    prevReview: 'Recenzia anterioară',
    nextReview: 'Recenzia următoare',
    carouselLabel: 'Recenzii clienți',
  },
};

export function ReviewsSection({ locale }: ReviewsSectionProps) {
  const t = LABELS[locale];
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CLIENT_REVIEWS.length;

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail || total <= 1) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    const stride = (firstCard?.offsetWidth ?? 320) + 20;
    setActiveIndex(getActiveCarouselIndex(rail.scrollLeft, stride, total));
  };

  const scrollToReview = (index: number) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (card) {
      rail.scrollTo({
        left: card.offsetLeft - rail.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(clamped);
    }
  };

  const progressWidthPct = 100 / Math.max(1, total);
  const progressOffsetPct = activeIndex * 100;

  return (
    <section
      id="reviews"
      className="scroll-mt-16 md:scroll-mt-20 py-12 sm:py-16 bg-[#F3F0EA] border-b border-[#E2DCD0] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: quote mark, concise heading, Google rating link, and arrow + progress controls */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <svg
              viewBox="0 0 40 30"
              className="w-9 h-7 text-[#222726]/20 mb-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16.5 0v14.4c0 6.8-3.8 11.9-11.2 15.1L2.4 25c4.3-2.1 6.5-5.1 6.7-9H0V0h16.5zm23.5 0v14.4c0 6.8-3.8 11.9-11.2 15.1L25.9 25c4.3-2.1 6.5-5.1 6.7-9h-9.1V0H40z" />
            </svg>

            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#222726] leading-snug max-w-[260px]">
              {t.heading}
            </h2>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-[#555956] hover:text-[#222726] transition-colors group"
            >
              <span className="font-semibold text-[#222726] tabular-nums">
                {SALON_INFO.rating.toFixed(1)}
              </span>
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#C58B4B] text-[#C58B4B]"
                  />
                ))}
              </span>
              <span className="tabular-nums">
                · {SALON_INFO.reviewCount} {t.reviewsCountLabel}
              </span>
              <ExternalLink
                className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* Prev / progress track / Next controls */}
            <div className="mt-6 flex items-center gap-3 w-full max-w-[220px]">
              <button
                type="button"
                onClick={() => scrollToReview(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label={t.prevReview}
                className="p-1.5 -ml-1.5 text-[#222726] disabled:text-[#222726]/25 hover:text-[#8C6A47] transition-colors cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                className="relative flex-1 h-[2px] bg-[#222726]/15 rounded-full overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="absolute top-0 left-0 h-full bg-[#222726] rounded-full transition-transform duration-300 ease-out"
                  style={{
                    width: `${progressWidthPct}%`,
                    transform: `translateX(${progressOffsetPct}%)`,
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => scrollToReview(activeIndex + 1)}
                disabled={activeIndex >= total - 1}
                aria-label={t.nextReview}
                className="p-1.5 -mr-1.5 text-[#222726] disabled:text-[#222726]/25 hover:text-[#8C6A47] transition-colors cursor-pointer disabled:cursor-default"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: clean speech-bubble review cards */}
          <div className="lg:col-span-8 min-w-0">
            <div
              ref={railRef}
              onScroll={handleScroll}
              data-testid="reviews-carousel"
              aria-label={t.carouselLabel}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-1 pb-2"
            >
              {CLIENT_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="w-[82vw] max-w-[320px] sm:w-[310px] shrink-0 snap-start flex flex-col"
                >
                  {/* Speech bubble */}
                  <div className="relative bg-white rounded-2xl p-6 shadow-[0_8px_24px_rgba(34,39,38,0.06)] flex-1 flex flex-col justify-between">
                    <p className="text-sm text-[#383C3A] leading-relaxed">
                      {review.text}
                    </p>

                    <div
                      className="mt-5 flex items-center gap-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#2B5943] text-[#2B5943]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {/* Bottom-left speech bubble pointer */}
                    <svg
                      viewBox="0 0 20 14"
                      className="absolute -bottom-[13px] left-6 w-5 h-3.5 text-white drop-shadow-[0_4px_4px_rgba(34,39,38,0.04)]"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M0 0h20L4 14C1.8 14 0 12.2 0 10V0z" />
                    </svg>
                  </div>

                  {/* Author row */}
                  <div className="mt-5 pl-3 flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full bg-[#E9DFD2] text-[#222726] font-display font-semibold text-xs flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {review.initial}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#222726] leading-tight truncate">
                        {review.author}
                      </h3>
                      <p className="text-xs text-[#555956] mt-0.5">
                        {review.dateLabel}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
