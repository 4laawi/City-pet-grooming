import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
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
      className="scroll-mt-16 md:scroll-mt-20 py-16 sm:py-24 bg-[#FAF8F4] border-b border-[#E2DCD0]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
          <RevealBlock className="max-w-xl">
            <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,7.4vw,2.45rem)] sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[#222726]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#555956] leading-relaxed">
              {t.subheading}
            </p>
          </RevealBlock>

          {/* Lounging Ginger Maine Coon cutout resting flush atop the FAQ stack on md+ */}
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
              sizes="240px"
              className="w-60 h-auto object-contain object-bottom pet-cutout-shadow select-none"
              fallbackTitle="Calm Cat Grooming"
            />
          </motion.div>
        </div>

        {/* Smooth accordion with large >= 60px tap areas and readable 16px body copy */}
        <div className="mt-8 sm:mt-10 relative z-0 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const whatsappHref = buildQuickWhatsAppUrl(
              `Hello City Pet Grooming! ${item.question[locale]}`
            );

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E2DCD0] bg-white transition-colors hover:border-[#C9A47F] overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full min-h-[60px] px-5 sm:px-6 py-4.5 sm:py-5 text-left flex items-center justify-between gap-4 active:bg-[#F5F1E9] transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-display italic text-sm text-[#A07A55] tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="font-display text-[17px] sm:text-lg font-semibold leading-snug text-[#222726]">
                        {item.question[locale]}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#222726] shrink-0 transition-transform duration-200 ease-out ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-base sm:text-sm text-[#555956] border-t border-[#EFECE4]">
                      <p className="mt-3 leading-relaxed italic">
                        {item.maquetteNote[locale]}
                      </p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="mt-2 inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#2B5943] hover:underline underline-offset-4 active:scale-[0.98] transition-transform"
                      >
                        <MessageCircle
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t.askWhatsApp}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
