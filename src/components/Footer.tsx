import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { SafePetImage } from './SafePetImage';

interface FooterProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Footer({ locale, onLocaleChange }: FooterProps) {
  const whatsappUrl = buildQuickWhatsAppUrl(
    locale === 'en'
      ? 'Hello City Pet Grooming! I saw your website and would like to book an appointment.'
      : 'Bună ziua City Pet Grooming! Aș dori să fac o programare.'
  );

  return (
    <footer className="bg-editorial-grid pt-12 pb-28 md:py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-7 md:gap-8 pb-8 border-b border-[#DCD5C7]">
          <div>
            <a
              href="#top"
              aria-label={SALON_INFO.name}
              className="group inline-flex items-center gap-3 text-[#1B1F1E] transition-opacity duration-150 hover:opacity-85 active:scale-[0.98]"
            >
              <SafePetImage
                src="/assets/aistudio/logo-pet_727333d7.png"
                alt=""
                sizes="64px"
                className="h-14 sm:h-16 w-auto object-contain shrink-0"
              />
              <span className="flex flex-col justify-center">
                <span className="font-display text-[23px] sm:text-[26px] font-bold leading-none tracking-normal text-[#1B1F1E]">
                  City Pet
                </span>
                <span className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] leading-none text-[#555956]">
                  Grooming
                </span>
              </span>
            </a>
            <p className="mt-3 text-base sm:text-sm text-[#555956]">
              {SALON_INFO.fullAddress}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-base sm:text-sm">
              <a
                href={`tel:${SALON_INFO.phoneRaw}`}
                className="inline-flex items-center min-h-[44px] font-medium text-[#222726] hover:underline underline-offset-4 tabular-nums"
              >
                {SALON_INFO.phoneDisplay}
              </a>
              <span className="text-[#B8B0A0]" aria-hidden="true">
                ·
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[#2B5943] hover:underline underline-offset-4"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-base sm:text-sm text-[#555956]"
          >
            <a
              href="#services"
              className="inline-flex items-center min-h-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'Services' : 'Servicii'}
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center min-h-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'Gallery' : 'Galerie'}
            </a>
            <a
              href="#reviews"
              className="inline-flex items-center min-h-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'Reviews' : 'Recenzii'}
            </a>
            <a
              href="#booking"
              className="inline-flex items-center min-h-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'Booking' : 'Programări'}
            </a>
            <a
              href="#location"
              className="inline-flex items-center min-h-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'Location' : 'Locație'}
            </a>
            <a
              href="#faq"
              className="inline-flex items-center min-h-[44px] min-w-[44px] hover:text-[#222726] transition-colors"
            >
              {locale === 'en' ? 'FAQ' : 'Întrebări'}
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm sm:text-xs text-[#555956]">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.name} ·{' '}
            {locale === 'en'
              ? 'Demo preview website for Bucharest salon'
              : 'Site demonstrativ pentru salonul din București'}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 bg-[#FAF8F4] border border-[#DCD5C7] rounded-xl self-start sm:self-auto"
          >
            {(['en', 'ro'] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  aria-pressed={active}
                  className={`relative min-h-[44px] min-w-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FAF8F4]'
                      : 'text-[#555956] hover:text-[#222726]'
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
                      className="absolute inset-0 rounded-lg bg-[#222726]"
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
  );
}
