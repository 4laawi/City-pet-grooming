import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS, Locale } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { EDITORIAL_EASE, RevealBlock } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface FaqSectionProps {
  locale: Locale;
}

const LABELS: Record<
  Locale,
  {
    kicker: string;
    heading: string;
    subheading: string;
    askWhatsApp: string;
  }
> = {
  en: {
    kicker: 'Frequently Asked Questions',
    heading: 'Common questions from pet owners',
    subheading:
      'Demo layout — answers below are intentionally left as placeholders to be completed together with City Pet Grooming.',
    askWhatsApp: 'Ask this question on WhatsApp',
  },
  ro: {
    kicker: 'Întrebări Frecvente',
    heading: 'Întrebări comune despre programări',
    subheading:
      'Secțiune demonstrativă — răspunsurile sunt pregătite pentru a fi completate exact cu detaliile salonului.',
    askWhatsApp: 'Întreabă direct pe WhatsApp',
  },
};

export function FaqSection({ locale }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const t = LABELS[locale];

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
          <RevealBlock className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#555956] leading-relaxed">
              {t.subheading}
            </p>
          </RevealBlock>

          {/* Lounging Ginger Maine Coon cutout resting flush atop the FAQ stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="pointer-events-none hidden md:flex items-end justify-end shrink-0 -mb-[45px] mr-4 relative z-10"
          >
            <SafePetImage
              src="/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post__1__5c4ae574.png"
              alt="Lounging ginger Maine Coon cat relaxing above the frequently asked questions"
              eager
              className="w-60 h-auto object-contain object-bottom pet-cutout-shadow select-none"
              fallbackTitle="Calm Cat Grooming"
            />
          </motion.div>
        </div>

        {/* Clean stacked animated accordion cards */}
        <div className="mt-10 relative z-0 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const whatsappHref = buildQuickWhatsAppUrl(
              `Hello City Pet Grooming! ${item.question[locale]}`
            );

            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2DCD0] bg-white shadow-[0_2px_10px_rgba(34,39,38,0.03)] transition-colors hover:border-[#C9A47F] overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-display italic text-sm text-[#A07A55] tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-[#222726]">
                        {item.question[locale]}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#222726] shrink-0 transition-transform duration-250 ease-out ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm text-[#555956] border-t border-[#EFECE4]">
                        <p className="mt-3 leading-relaxed italic">
                          {item.maquetteNote[locale]}
                        </p>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#2B5943] hover:underline underline-offset-4"
                        >
                          <MessageCircle
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                          <span>{t.askWhatsApp}</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
