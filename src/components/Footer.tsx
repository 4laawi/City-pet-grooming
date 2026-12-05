import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { SafePetImage } from './SafePetImage';

interface FooterProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const FOOTER_COPY: Record<
  Locale,
  {
    tagline: string;
    navigateHeading: string;
    visitHeading: string;
    links: {
      services: string;
      gallery: string;
      reviews: string;
      booking: string;
      location: string;
      faq: string;
    };
    rights: string;
  }
> = {
  en: {
    tagline: 'Calm, one-on-one grooming for dogs and cats in Sector 3, Bucharest.',
    navigateHeading: 'Explore',
    visitHeading: 'Salon',
    links: {
      services: 'Services',
      gallery: 'Gallery',
      reviews: 'Reviews',
      booking: 'Book a Visit',
      location: 'Location',
      faq: 'FAQ',
    },
    rights: 'All rights reserved.',
  },
  ro: {
    tagline: 'Îngrijire calmă, individuală, pentru câini și pisici în Sector 3, București.',
    navigateHeading: 'Explorează',
    visitHeading: 'Salon',
    links: {
      services: 'Servicii',
      gallery: 'Galerie',
      reviews: 'Recenzii',
      booking: 'Programări',
      location: 'Locație',
      faq: 'Întrebări',
    },
    rights: 'Toate drepturile rezervate.',
  },
};

export function Footer({ locale, onLocaleChange }: FooterProps) {
  const t = FOOTER_COPY[locale];
  const whatsappUrl = buildQuickWhatsAppUrl(
    locale === 'en'
      ? 'Hello City Pet Grooming! I saw your website and would like to book an appointment.'
      : 'Bună ziua City Pet Grooming! Aș dori să fac o programare.'
  );

  return (
    <div className="bg-[#FAF8F4]">
      {/* Wave divider transitioning from FAQ surface into solid dark footer */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 md:h-20 fill-[#222726]"
        >
          <path d="M0,50 C240,90 480,10 720,50 C960,90 1200,10 1440,50 V100 H0 Z" />
        </svg>
      </div>

      <footer
        className="-mt-px bg-[#222726] text-[#FAF8F4] pt-8 sm:pt-10 pb-28 md:pb-12"
        role="contentinfo"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-10 border-b border-white/10">
            {/* Brand & direct contact */}
            <div className="md:col-span-6">
              <a
                href="#top"
                aria-label={SALON_INFO.name}
                className="group inline-flex items-center gap-3.5 text-[#FAF8F4] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span className="inline-flex items-center justify-center rounded-2xl bg-[#FAF8F4] p-1.5 shadow-sm">
                  <SafePetImage
                    src="/assets/aistudio/logo-pet_727333d7.png"
                    alt=""
                    sizes="56px"
                    className="h-11 sm:h-12 w-auto object-contain shrink-0"
                  />
                </span>
                <span className="flex flex-col justify-center">
                  <span className="font-display text-[22px] sm:text-[25px] font-bold leading-none tracking-normal text-[#FAF8F4]">
                    City Pet
                  </span>
                  <span className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] leading-none text-[#D5B594]">
                    Grooming
                  </span>
                </span>
              </a>

              <p className="mt-4 max-w-sm text-sm text-[#C8CFCB] leading-relaxed">
                {t.tagline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 min-h-[44px] font-medium text-[#FAF8F4] hover:text-[#D5B594] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D5B594]" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] font-medium text-[#FAF8F4] hover:text-[#D5B594] transition-colors"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#D5B594]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Clean, uncluttered navigation */}
            <nav
              aria-label="Footer navigation"
              className="md:col-span-6 grid grid-cols-2 gap-8 sm:gap-12 md:justify-self-end"
            >
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D5B594]">
                  {t.navigateHeading}
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#C8CFCB]">
                  <li>
                    <a
                      href="#services"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.services}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gallery"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.gallery}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#reviews"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.reviews}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D5B594]">
                  {t.visitHeading}
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#C8CFCB]">
                  <li>
                    <a
                      href="#booking"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.booking}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#location"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.location}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="inline-flex items-center min-h-[40px] hover:text-[#FAF8F4] transition-colors"
                    >
                      {t.links.faq}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A3ADA8]">
            <p>
              © {new Date().getFullYear()} {SALON_INFO.name}. {t.rights}
            </p>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 bg-white/8 border border-white/12 rounded-xl self-start sm:self-auto"
            >
              {(['en', 'ro'] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    aria-pressed={active}
                    className={`relative min-h-[40px] min-w-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'text-[#222726]'
                        : 'text-[#C8CFCB] hover:text-[#FAF8F4]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="footer-locale-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#FAF8F4]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 uppercase">{code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
