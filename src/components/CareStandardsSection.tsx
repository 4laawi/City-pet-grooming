import { motion } from 'motion/react';
import { Locale } from '../data/salonData';
import { CareStandardsShowcase } from './CareStandardsShowcase';
import { EDITORIAL_EASE, RevealBlock } from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface CareStandardsSectionProps {
  locale: Locale;
  onBookClick: () => void;
}

const COPY: Record<
  Locale,
  {
    blocks: Array<{
      title: string;
      body: string;
      detail: string;
      image: string;
      alt: string;
      frameClass: string;
      accentClass: string;
      objectPosition: string;
    }>;
  }
> = {
  en: {
    blocks: [
      {
        title: 'Patience first, immaculate finish second',
        body: 'Every dog is groomed one-on-one in a quiet, sanitized studio. We take the time to earn your pet’s trust, use gentle professional products, and shape every coat with careful scissor work.',
        detail: 'Calm handling · Sanitized tools · Unhurried appointments',
        image: '/assets/aistudio/image_6c9f93d0.png',
        alt: 'Freshly groomed white Maltese tilting head on the grooming table beside precision shears',
        frameClass: 'bg-[#E9DFD2]',
        accentClass: 'bg-[#FFD23F]/65',
        objectPosition: 'center 25%',
      },
      {
        title: 'Equally welcoming for cats and sensitive puppies',
        body: 'From soft feline trims to a puppy’s very first bath, we adapt lighting, sound, and pacing to your pet’s temperament so they leave relaxed, clean, and comfortable.',
        detail: 'Feline-friendly sessions · Gentle drying · Individual care',
        image: '/assets/aistudio/image_eca8b200.png',
        alt: 'Sleek freshly groomed Russian Blue cat sitting peacefully in natural sunlight',
        frameClass: 'bg-[#DCE6DF]',
        accentClass: 'bg-[#D5B594]/60',
        objectPosition: 'center 22%',
      },
    ],
  },
  ro: {
    blocks: [
      {
        title: 'Răbdare și blândețe înainte de toate',
        body: 'Fiecare câine este îngrijit individual, într-un spațiu liniștit și igienizat. Oferim timp pentru acomodare, produse profesionale blânde și finisaje precise din foarfecă.',
        detail: 'Manipulare calmă · Instrumentar igienizat · Fără grabă',
        image: '/assets/aistudio/image_6c9f93d0.png',
        alt: 'Bichon Maltez proaspăt tuns pe masa de grooming la City Pet Grooming București',
        frameClass: 'bg-[#E9DFD2]',
        accentClass: 'bg-[#FFD23F]/65',
        objectPosition: 'center 25%',
      },
      {
        title: 'La fel de primitori pentru pisici și pui emotivi',
        body: 'De la cosmetica felină până la prima baie a unui pui, adaptăm ritmul și tehnicile de uscare temperamentului fiecărui animăluț pentru o experiență liniștită.',
        detail: 'Sesiuni dedicate pisicilor · Uscare blândă · Atenție individuală',
        image: '/assets/aistudio/image_eca8b200.png',
        alt: 'Pisică Albastru de Rusia proaspăt tunsă relaxându-se la soare',
        frameClass: 'bg-[#DCE6DF]',
        accentClass: 'bg-[#D5B594]/60',
        objectPosition: 'center 22%',
      },
    ],
  },
};

export function CareStandardsSection({
  locale,
  onBookClick,
}: CareStandardsSectionProps) {
  const t = COPY[locale];

  return (
    <section className="overflow-x-clip">
      {/* Section 1: Our Pet Care Standards */}
      <CareStandardsShowcase locale={locale} onBookClick={onBookClick} />

      {/* Section 2: Circle + text blocks — photo on top with gentle offset & rotation on mobile */}
      <div className="py-16 sm:py-24 bg-editorial-grid border-y border-[#E2DCD0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-16 sm:space-y-20">
            {t.blocks.map((block, index) => {
              const imageFirst = index % 2 === 0;
              const mobileTilt = imageFirst
                ? '-rotate-[2.5deg] -translate-x-2'
                : 'rotate-[2.5deg] translate-x-2';
              const accentOffset = imageFirst
                ? '-bottom-2 -right-2.5'
                : '-bottom-2 -left-2.5';

              return (
                <RevealBlock
                  key={block.title}
                  delay={index * 0.08}
                  className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-12 items-center"
                >
                  <div
                    className={`md:col-span-5 flex justify-center ${
                      imageFirst ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className={`relative w-[236px] h-[236px] sm:w-80 sm:h-80 rounded-full p-2.5 sm:p-3 border border-[#DCD5C7] ${block.frameClass} ${mobileTilt} md:rotate-0 md:translate-x-0`}
                    >
                      {/* Subtle offset backdrop dot giving mobile circle blocks editorial character */}
                      <span
                        aria-hidden="true"
                        className={`md:hidden pointer-events-none absolute ${accentOffset} -z-10 w-24 h-24 rounded-full ${block.accentClass}`}
                      />
                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <SafePetImage
                          src={block.image}
                          alt={block.alt}
                          sizes="(max-width: 767px) 240px, 320px"
                          className="w-full h-full object-cover"
                          objectPosition={block.objectPosition}
                          fallbackTitle={block.title}
                        />
                      </div>
                    </motion.div>
                  </div>

                  <div
                    className={`md:col-span-7 ${
                      imageFirst ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <p className="text-sm font-medium text-[#8C6A47]">
                      {block.detail}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,6.5vw,2.05rem)] sm:text-3xl font-semibold leading-[1.18] text-[#222726]">
                      {block.title}
                    </h3>
                    <p className="mt-3.5 sm:mt-4 text-base text-[#555956] leading-relaxed max-w-xl">
                      {block.body}
                    </p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
