import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Locale } from '../data/salonData';
import {
  EDITORIAL_EASE,
  EditorialStarburst,
  PaperTapeHighlight,
  RevealBlock,
} from './EditorialMotifs';
import { SafePetImage } from './SafePetImage';

interface CareStandardsSectionProps {
  locale: Locale;
  onBookClick: () => void;
}

const COPY: Record<
  Locale,
  {
    kicker: string;
    sectionTitleBefore: string;
    sectionTitleTaped: string;
    featureLead: string;
    featureTitle: string;
    featureBody: string;
    featurePoints: string[];
    blocks: Array<{
      title: string;
      body: string;
      detail: string;
      image: string;
      alt: string;
      frameClass: string;
      objectPosition: string;
    }>;
    cta: string;
  }
> = {
  en: {
    kicker: 'Our Salon Philosophy',
    sectionTitleBefore: 'Our Pet Care',
    sectionTitleTaped: 'Standards',
    featureLead: 'One-on-one appointments · Calm studio rhythm',
    featureTitle: 'Unhurried sessions built around trust, never assembly lines.',
    featureBody:
      'Whether it is a nervous rescue dog, a proud Cocker Spaniel, or a curious Bengal cat, we work at your pet’s pace with low-noise dryers, warm towels, and sanitized shears.',
    featurePoints: [
      'Individual scheduled slots with zero kennel crowding',
      'Coat-specific gentle shampoos and warm hand drying',
      'Dedicated calm approach for both dogs and cats',
    ],
    blocks: [
      {
        title: 'Patience first, immaculate finish second',
        body: 'Every dog is groomed one-on-one in a quiet, sanitized studio. We take the time to earn your pet’s trust, use gentle professional products, and shape every coat with careful scissor work.',
        detail: 'Calm handling · Sanitized tools · Unhurried appointments',
        image: '/assets/aistudio/image_6c9f93d0.png',
        alt: 'Freshly groomed white Maltese tilting head on the grooming table beside precision shears',
        frameClass: 'bg-[#E9DFD2]',
        objectPosition: 'center 25%',
      },
      {
        title: 'Equally welcoming for cats and sensitive puppies',
        body: 'From soft feline trims to a puppy’s very first bath, we adapt lighting, sound, and pacing to your pet’s temperament so they leave relaxed, clean, and comfortable.',
        detail: 'Feline-friendly sessions · Gentle drying · Individual care',
        image: '/assets/aistudio/image_eca8b200.png',
        alt: 'Sleek freshly groomed Russian Blue cat sitting peacefully in natural sunlight',
        frameClass: 'bg-[#DCE6DF]',
        objectPosition: 'center 22%',
      },
    ],
    cta: 'Schedule a visit',
  },
  ro: {
    kicker: 'Filosofia Salonului',
    sectionTitleBefore: 'Standardele Noastre de',
    sectionTitleTaped: 'Îngrijire',
    featureLead: 'Programări individuale · Ritm calm în salon',
    featureTitle: 'Sesiuni fără grabă construite pe încredere și blândețe.',
    featureBody:
      'Fie că este vorba de un cățel emotiv, un Cocker Spaniel cu blană mătăsoasă sau o pisică curioasă, lucrăm în ritmul animăluțului tău, cu uscătoare silențioase și instrumentar igienizat.',
    featurePoints: [
      'Intervale dedicate individual, fără aglomerație',
      'Șampoane profesionale blânde și uscare atentă',
      'Abordare liniștită pentru câini și pisici deopotrivă',
    ],
    blocks: [
      {
        title: 'Răbdare și blândețe înainte de toate',
        body: 'Fiecare câine este îngrijit individual, într-un spațiu liniștit și igienizat. Oferim timp pentru acomodare, produse profesionale blânde și finisaje precise din foarfecă.',
        detail: 'Manipulare calmă · Instrumentar igienizat · Fără grabă',
        image: '/assets/aistudio/image_6c9f93d0.png',
        alt: 'Bichon Maltez proaspăt tuns pe masa de grooming la City Pet Grooming București',
        frameClass: 'bg-[#E9DFD2]',
        objectPosition: 'center 25%',
      },
      {
        title: 'La fel de primitori pentru pisici și pui emotivi',
        body: 'De la cosmetica felină până la prima baie a unui pui, adaptăm ritmul și tehnicile de uscare temperamentului fiecărui animăluț pentru o experiență liniștită.',
        detail: 'Sesiuni dedicate pisicilor · Uscare blândă · Atenție individuală',
        image: '/assets/aistudio/image_eca8b200.png',
        alt: 'Pisică Albastru de Rusia proaspăt tunsă relaxându-se la soare',
        frameClass: 'bg-[#DCE6DF]',
        objectPosition: 'center 22%',
      },
    ],
    cta: 'Programează o vizită',
  },
};

export function CareStandardsSection({
  locale,
  onBookClick,
}: CareStandardsSectionProps) {
  const t = COPY[locale];

  return (
    <section className="py-20 sm:py-24 bg-editorial-grid border-b border-[#E2DCD0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-[#8C6A47]">{t.kicker}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#222726]">
            {t.sectionTitleBefore}{' '}
            <PaperTapeHighlight rotate={1.8} delay={0.12}>
              {t.sectionTitleTaped}
            </PaperTapeHighlight>
          </h2>
        </RevealBlock>

        {/* Editorial feature showcase with attached Cocker Spaniel & Bengal Cat transparent PNG cutout */}
        <RevealBlock delay={0.08} className="mt-12">
          <div className="relative rounded-[28px] bg-[#FAF8F4] border border-[#DCD5C7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_16px_42px_rgba(34,39,38,0.06)]">
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-[#8C6A47]">
                {t.featureLead}
              </p>
              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#222726] leading-snug">
                {t.featureTitle}
              </h3>
              <p className="mt-4 text-base text-[#555956] leading-relaxed max-w-xl">
                {t.featureBody}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-[#E6E0D4] pt-5">
                {t.featurePoints.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-3 text-sm text-[#222726]"
                  >
                    <span className="font-display italic text-[#A07A55] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <motion.button
                  type="button"
                  onClick={onBookClick}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F4] bg-[#222726] rounded-full hover:bg-[#353B39] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-5 relative bg-editorial-grid border-t lg:border-t-0 lg:border-l border-[#E2DCD0] flex items-end justify-center pt-10 px-4 min-h-[340px] sm:min-h-[390px] overflow-hidden">
              {/* Soft warm biscuit editorial arch behind the seated pets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[260px] sm:w-[300px] h-[290px] sm:h-[330px] rounded-t-full bg-[#E5D3BC]/50 border-t border-x border-[#D5B594]/40"
              />

              <div className="pointer-events-none absolute top-6 right-6 z-10 text-[#CFA982]">
                <EditorialStarburst size={34} spinDuration={30} />
              </div>

              <div className="relative z-10 w-full max-w-[370px] h-[310px] sm:h-[355px] flex items-end justify-center">
                {/* Back layer: Chestnut Cocker Spaniel sitting tall slightly right */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
                  className="relative z-10 h-full flex items-end translate-x-7 sm:translate-x-9"
                >
                  <SafePetImage
                    src="/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4.png"
                    alt="Glossy chestnut Cocker Spaniel dog sitting calmly with brushed silky coat"
                    eager
                    className="h-[95%] w-auto max-w-none object-contain object-bottom pet-cutout-shadow select-none"
                    fallbackTitle="Cocker Spaniel Care"
                  />
                </motion.div>

                {/* Front layer: Curious Bengal Tabby Cat leaning gracefully from bottom-left */}
                <motion.div
                  initial={{ opacity: 0, x: -16, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.62, delay: 0.12, ease: EDITORIAL_EASE }}
                  className="pointer-events-none absolute bottom-0 left-3 sm:left-5 z-20 h-[64%] sm:h-[66%]"
                >
                  <SafePetImage
                    src="/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971.png"
                    alt="Bright-eyed Bengal tabby cat relaxing after gentle feline grooming"
                    eager
                    className="h-full w-auto max-w-none object-contain object-bottom pet-cutout-shadow select-none"
                    fallbackTitle="Feline Care"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Authentic salon photography alternating highlights */}
        <div className="mt-16 sm:mt-20 space-y-14 sm:space-y-20">
          {t.blocks.map((block, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <RevealBlock
                key={block.title}
                delay={index * 0.08}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                <div
                  className={`md:col-span-5 flex justify-center ${
                    imageFirst ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className={`w-64 h-64 sm:w-80 sm:h-80 rounded-full p-3 border border-[#DCD5C7] ${block.frameClass}`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      <SafePetImage
                        src={block.image}
                        alt={block.alt}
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
                  <p className="text-xs sm:text-sm font-medium text-[#8C6A47]">
                    {block.detail}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#222726]">
                    {block.title}
                  </h3>
                  <p className="mt-4 text-base text-[#555956] leading-relaxed max-w-xl">
                    {block.body}
                  </p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
