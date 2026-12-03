import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';
import { EDITORIAL_EASE } from './EditorialMotifs';

interface NavbarProps {
  locale: Locale;
  onBookClick: () => void;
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
    openMenu: string;
    closeMenu: string;
  }
> = {
  en: {
    services: 'Services',
    gallery: 'Gallery',
    reviews: 'Reviews',
    location: 'Location',
    faq: 'FAQ',
    bookNow: 'Book Now',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  ro: {
    services: 'Servicii',
    gallery: 'Galerie',
    reviews: 'Recenzii',
    location: 'Locație',
    faq: 'Întrebări',
    bookNow: 'Programează',
    openMenu: 'Deschide meniul',
    closeMenu: 'Închide meniul',
  },
};

export function Navbar({ locale, onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = NAV_LABELS[locale];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#ECECE9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[74px] sm:h-[82px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand symbol + crisp stacked editorial wordmark */}
        <a
          href="#top"
          aria-label={SALON_INFO.name}
          className="group inline-flex items-center gap-3 text-[#14171A] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          <img
            src="/assets/aistudio/logo-pet_727333d7.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="sync"
            className="h-12 sm:h-14 w-auto object-contain shrink-0"
          />
          <span className="flex flex-col justify-center">
            <span className="font-display text-[21px] sm:text-[24px] font-bold leading-none tracking-normal text-[#14171A]">
              City Pet
            </span>
            <span className="mt-1 font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] leading-none text-[#525866]">
              Grooming
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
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

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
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
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#14171A] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Crisp flat emerald scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-[#17966B]"
      />

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="md:hidden bg-white border-b border-[#ECECE9] px-5 py-4"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-2 text-base font-medium text-[#222726] hover:bg-[#EFECE4] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E2DCD0]">
                <button
                  type="button"
                  onClick={handleMobileBook}
                  className="w-full py-3 px-5 text-sm font-medium text-[#FAF8F4] bg-[#222726] rounded-full hover:bg-[#353B39] transition-colors cursor-pointer"
                >
                  {t.bookNow}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
