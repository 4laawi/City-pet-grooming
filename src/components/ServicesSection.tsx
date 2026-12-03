import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Locale, PetType, SERVICES } from '../data/salonData';
import { EDITORIAL_EASE, RevealBlock } from './EditorialMotifs';

interface ServicesSectionProps {
  locale: Locale;
  activeFilter: PetType | 'all';
  onFilterChange: (filter: PetType | 'all') => void;
  onSelectService: (serviceId: string, petType: PetType) => void;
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
    from: string;
    min: string;
    bookService: string;
  }
> = {
  en: {
    kicker: 'Services & Care Menu',
    heading: 'Thoughtful grooming for dogs and cats',
    subheading:
      'Every session is scheduled individually so your pet receives calm, unhurried care. Orientative demo prices below can be updated with the salon’s final tariff list.',
    all: 'All Services',
    dogs: 'Dogs',
    cats: 'Cats',
    from: 'From',
    min: 'min',
    bookService: 'Book this service',
  },
  ro: {
    kicker: 'Servicii de Îngrijire',
    heading: 'Grooming atent pentru câini și pisici',
    subheading:
      'Fiecare programare este individuală, într-un ritm calm și fără grabă. Tarifele orientative de mai jos se personalizează împreună cu salonul.',
    all: 'Toate Serviciile',
    dogs: 'Câini',
    cats: 'Pisici',
    from: 'De la',
    min: 'min',
    bookService: 'Alege serviciul',
  },
};

export function ServicesSection({
  locale,
  activeFilter,
  onFilterChange,
  onSelectService,
}: ServicesSectionProps) {
  const t = LABELS[locale];

  const filteredServices = SERVICES.filter((service) =>
    activeFilter === 'all' ? true : service.petTypes.includes(activeFilter)
  );

  return (
    <section
      id="services"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2DCD0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#555956] leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* Interactive segmented filter controls with shared-layout spring pill */}
          <div
            role="group"
            aria-label="Filter grooming services"
            className="inline-flex items-center p-1 bg-[#EFECE4] border border-[#E2DCD0] rounded-xl self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: t.all },
                { id: 'dog', label: t.dogs },
                { id: 'cat', label: t.cats },
              ] as const
            ).map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  aria-pressed={isActive}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FAF8F4]'
                      : 'text-[#555956] hover:text-[#222726]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-filter-indicator"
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

        {/* Asymmetric editorial service grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isWide =
                activeFilter === 'all' &&
                (service.id === 'full-groom' || service.id === 'bath-tidy');

              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.14 } }}
                  transition={{
                    duration: 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className={`group flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[#E2DCD0] bg-white hover:border-[#C9A47F] hover:shadow-[0_14px_34px_rgba(34,39,38,0.06)] transition-[border-color,box-shadow] duration-200 ${
                    isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display italic text-base font-medium text-[#A07A55] tabular-nums">
                        {service.number}.
                      </span>
                      <span className="text-xs text-[#555956] tabular-nums">
                        {service.petTypes
                          .map((pt) =>
                            pt === 'dog'
                              ? locale === 'en'
                                ? 'Dogs'
                                : 'Câini'
                              : locale === 'en'
                              ? 'Cats'
                              : 'Pisici'
                          )
                          .join(' · ')}{' '}
                        · ~{service.baseDurationMin} {t.min}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#222726]">
                      {service.title[locale]}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-[#555956] leading-relaxed">
                      {service.summary[locale]}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.includes[locale].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#222726]"
                        >
                          <Check
                            className="w-4 h-4 text-[#2B5943] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#ECE7DD] flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#222726] tabular-nums">
                        {t.from} {service.basePriceRon} RON
                      </p>
                      <p className="text-xs text-[#555956] mt-0.5">
                        {service.priceNote[locale]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectService(service.id, service.petTypes[0])
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#222726] hover:text-[#8C6A47] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
                    >
                      <span>{t.bookService}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
