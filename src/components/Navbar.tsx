import { useEffect, useState } from 'react';
import { ArrowRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { EDITORIAL_EASE } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface NavbarProps {
  locale: Locale;
  onBookClick: () => void;
  onMenuOpenChange?: (open: boolean) => void;
}

const NAV_LABELS: Record<
  Locale,
  {
    services: string;
    gallery: string;
    reviews: string;
    location: string;
    faq: string;
    bookNow: string;
    bookCtaFull: string;
    whatsapp: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    whatsappMsg: string;
  }
> = {
  en: {
    services: 'Services',
    gallery: 'Gallery',
    reviews: 'Reviews',
    location: 'Location',
    faq: 'FAQ',
    bookNow: 'Book Now',
    bookCtaFull: 'Book Appointment',
    whatsapp: 'WhatsApp',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    menuTitle: 'Navigation menu',
    whatsappMsg:
      'Hello City Pet Grooming! I would like to ask about booking a grooming appointment.',
  },
  ro: {
    services: 'Servicii',
    gallery: 'Galerie',
    reviews: 'Recenzii',
    location: 'Locație',
    faq: 'Întrebări',
    bookNow: 'Programează',
    bookCtaFull: 'Programează Online',
    whatsapp: 'WhatsApp',
    openMenu: 'Deschide meniul',
    closeMenu: 'Închide meniul',
    menuTitle: 'Meniu navigare',
    whatsappMsg:
      'Bună ziua City Pet Grooming! Aș dori informații pentru o programare.',
  },
};

export function Navbar({
  locale,
  onBookClick,
  onMenuOpenChange,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = NAV_LABELS[locale];
  const whatsappUrl = buildQuickWhatsAppUrl(t.whatsappMsg);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
  }, [menuOpen, onMenuOpenChange]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const links = [
    { href: '#services', label: t.services },
    { href: '#gallery', label: t.gallery },
    { href: '#reviews', label: t.reviews },
    { href: '#location', label: t.location },
    { href: '#faq', label: t.faq },
  ];

  const handleMobileBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white md:bg-white/95 md:backdrop-blur-sm border-b border-[#ECECE9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[60px] sm:h-[82px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand symbol + crisp stacked editorial wordmark */}
          <a
            href="#top"
            aria-label={SALON_INFO.name}
            className="group min-h-[44px] inline-flex items-center gap-2.5 sm:gap-3 text-[#14171A] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 active:scale-[0.98]"
          >
            <SafePetImage
              src="/assets/aistudio/logo-pet_727333d7.png"
              alt=""
              eager
              sizes="64px"
              className="h-10 sm:h-14 w-auto object-contain shrink-0"
            />
            <span className="flex flex-col justify-center">
              <span className="font-display text-[19px] sm:text-[24px] font-bold leading-none tracking-normal text-[#14171A]">
                City Pet
              </span>
              <span className="mt-1 font-sans text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] leading-none text-[#525866]">
                Grooming
              </span>
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text links (tablet/desktop) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#525866]"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#14171A] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#17966B] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (tablet/desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={onBookClick}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#14171A] rounded-full hover:bg-[#17966B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.bookNow}
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-hidden={menuOpen}
              tabIndex={menuOpen ? -1 : 0}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#14171A] bg-[#F5F1E9] active:scale-95 transition-transform duration-150 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Crisp flat emerald scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2.5px] w-full origin-left bg-[#17966B]"
        />
      </header>

      {/* Full-height 100dvh sliding mobile navigation panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.menuTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-[60] h-[100dvh] bg-[#14171A]/45"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto w-full max-w-[360px] h-[100dvh] bg-[#FAF8F4] flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              {/* Drawer top bar */}
              <div>
                <div className="px-5 h-[62px] flex items-center justify-between border-b border-[#E6E0D4] bg-white">
                  <span className="inline-flex items-center gap-2.5">
                    <SafePetImage
                      src="/assets/aistudio/logo-pet_727333d7.png"
                      alt=""
                      eager
                      sizes="48px"
                      className="h-9 w-auto object-contain shrink-0"
                    />
                    <span className="font-display text-lg font-bold text-[#14171A]">
                      City Pet Grooming
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={t.closeMenu}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-[#F5F1E9] text-[#14171A] active:scale-95 transition-transform duration-150 cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Large thumb-friendly navigation links */}
                <nav
                  aria-label="Mobile navigation"
                  className="px-5 py-6 flex flex-col gap-1.5"
                >
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="min-h-[54px] px-4 py-3 flex items-center justify-between rounded-2xl font-display text-[22px] font-semibold text-[#14171A] active:bg-[#EFECE4] active:scale-[0.98] transition-transform duration-150"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="w-5 h-5 text-[#17966B]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Drawer footer CTAs respecting safe area */}
              <div className="px-5 pt-4 pb-safe border-t border-[#E6E0D4] bg-white space-y-3">
                <button
                  type="button"
                  onClick={handleMobileBook}
                  className="w-full min-h-[52px] px-6 py-3.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.98] active:bg-[#17966B] transition-transform duration-150 cursor-pointer"
                >
                  <span>{t.bookCtaFull}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F1E9] text-[#14171A] text-sm font-semibold active:scale-[0.98] transition-transform duration-150"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#17966B]"
                      aria-hidden="true"
                    />
                    <span>{t.whatsapp}</span>
                  </a>

                  <a
                    href={`tel:${SALON_INFO.phoneRaw}`}
                    className="min-h-[48px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F1E9] text-[#14171A] text-sm font-semibold tabular-nums active:scale-[0.98] transition-transform duration-150"
                  >
                    <Phone
                      className="w-4 h-4 text-[#17966B]"
                      aria-hidden="true"
                    />
                    <span>0765 113 333</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
