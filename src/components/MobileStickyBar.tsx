import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Locale, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { EDITORIAL_EASE } from './EditorialMotifs';

interface MobileStickyBarProps {
  locale: Locale;
  visible: boolean;
  onBookClick: () => void;
}

const COPY: Record<
  Locale,
  {
    book: string;
    whatsapp: string;
    callAria: string;
    barAria: string;
    whatsappMsg: string;
  }
> = {
  en: {
    book: 'Book',
    whatsapp: 'WhatsApp',
    callAria: `Call ${SALON_INFO.name} at ${SALON_INFO.phoneDisplay}`,
    barAria: 'Quick booking actions',
    whatsappMsg:
      'Hello City Pet Grooming! I would like to ask about booking a grooming appointment.',
  },
  ro: {
    book: 'Programează',
    whatsapp: 'WhatsApp',
    callAria: `Sună ${SALON_INFO.name} la ${SALON_INFO.phoneDisplay}`,
    barAria: 'Acțiuni rapide de programare',
    whatsappMsg:
      'Bună ziua City Pet Grooming! Aș dori informații pentru o programare.',
  },
};

export function MobileStickyBar({
  locale,
  visible,
  onBookClick,
}: MobileStickyBarProps) {
  const t = COPY[locale];
  const whatsappUrl = buildQuickWhatsAppUrl(t.whatsappMsg);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label={t.barAria}
          data-testid="mobile-sticky-bar"
          initial={{ y: 88, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 88, opacity: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E6E2D8] shadow-[0_-4px_16px_rgba(20,23,26,0.08)] px-4 pt-2 pb-safe"
        >
          <div className="max-w-lg mx-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBookClick}
              className="flex-1 min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#14171A] text-white text-[15px] font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150 whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.book}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F1E9] text-[#14171A] border border-[#14171A]/12 text-[15px] font-semibold active:scale-[0.97] active:bg-[#EAE4D7] transition-transform duration-150 whitespace-nowrap"
            >
              <MessageCircle
                className="w-4 h-4 text-[#17966B] shrink-0"
                aria-hidden="true"
              />
              <span>{t.whatsapp}</span>
            </a>

            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              aria-label={t.callAria}
              className="w-[46px] h-[46px] shrink-0 inline-flex items-center justify-center rounded-full bg-[#17966B] text-white active:scale-[0.95] transition-transform duration-150"
            >
              <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
