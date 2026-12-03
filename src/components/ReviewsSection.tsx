import { ExternalLink, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CLIENT_REVIEWS, Locale, SALON_INFO } from '../data/salonData';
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
  },
};

export function ReviewsSection({ locale }: ReviewsSectionProps) {
  const t = LABELS[locale];

  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-20 sm:py-24 bg-editorial-grid border-b border-[#E2DCD0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
              <EditorialStarburst
                size={18}
                spinDuration={24}
                className="text-[#C9A47F]"
              />
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726] leading-snug">
              {t.headingBefore}{' '}
              <HandDrawnCircle delay={0.12} className="tabular-nums">
                {t.headingCircled}
              </HandDrawnCircle>{' '}
              {t.headingAfter}
            </h2>
            <p className="mt-3 text-base text-[#555956]">{t.summary}</p>
          </div>

          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#222726] hover:text-[#8C6A47] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{t.googleLink}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </RevealBlock>

        {/* Clean rating summary bar */}
        <RevealBlock
          delay={0.06}
          className="mt-8 pb-8 border-b border-[#DCD5C7] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#555956]"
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
          <span aria-hidden="true">·</span>
          <span>{t.highlightNote}</span>
        </RevealBlock>

        {/* Authentic client reviews grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CLIENT_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between bg-[#FAF8F4] rounded-2xl border border-[#DCD5C7] p-6 sm:p-7 hover:border-[#C9A47F] hover:shadow-[0_14px_34px_rgba(34,39,38,0.06)] transition-[border-color,box-shadow] duration-200"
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

                <p className="mt-4 text-sm sm:text-[15px] text-[#222726] leading-relaxed">
                  “{review.text}”
                </p>
              </div>

              {review.ownerReply && (
                <div className="mt-6 pt-4 border-t border-[#E6E0D4]">
                  <p className="text-xs font-semibold text-[#8C6A47]">
                    {t.ownerResponseLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#555956] leading-relaxed">
                    {review.ownerReply}
                  </p>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
