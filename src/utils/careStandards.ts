import { Locale } from '../data/salonData';

export type StandardMomentId = 'one-pet' | 'gentle-products' | 'no-cages';

export interface StandardMoment {
  id: StandardMomentId;
  label: Record<Locale, string>;
  parallaxPx: number;
  floatDurationSec: number;
  floatDelaySec: number;
}

export interface CareStandardsCopy {
  titleBefore: string;
  titleHighlight: string;
  subtitle: string;
  cta: string;
  dogAlt: string;
  catAlt: string;
  stickerAria: string;
}

export const CARE_STANDARDS_COPY: Record<Locale, CareStandardsCopy> = {
  en: {
    titleBefore: 'Our Pet Care',
    titleHighlight: 'Standards',
    subtitle: 'Warm towels, quiet dryers, and gentle hands — right here in Sector 3.',
    cta: 'Schedule a visit',
    dogAlt: 'Chestnut Cocker Spaniel sitting calmly with a freshly brushed silky coat',
    catAlt: 'Curious Bengal tabby cat relaxed after gentle feline care',
    stickerAria: 'Calm studio · Sector 3',
  },
  ro: {
    titleBefore: 'Standardele Noastre de',
    titleHighlight: 'Îngrijire',
    subtitle: 'Prosoape calde, uscătoare silențioase și mâini blânde — chiar aici, în Sector 3.',
    cta: 'Programează o vizită',
    dogAlt: 'Cocker Spaniel cu blana periată stând liniștit după îngrijire',
    catAlt: 'Pisică Bengal curioasă și relaxată după o sesiune blândă',
    stickerAria: 'Salon calm · Sector 3',
  },
};

export const CARE_STANDARD_MOMENTS: StandardMoment[] = [
  {
    id: 'one-pet',
    label: {
      en: 'One pet at a time',
      ro: 'Un animăluț odată',
    },
    parallaxPx: 14,
    floatDurationSec: 5.1,
    floatDelaySec: -0.6,
  },
  {
    id: 'gentle-products',
    label: {
      en: 'Gentle products',
      ro: 'Produse blânde',
    },
    parallaxPx: -13,
    floatDurationSec: 5.7,
    floatDelaySec: -2.0,
  },
  {
    id: 'no-cages',
    label: {
      en: 'No cages, no rush',
      ro: 'Fără cuști, fără grabă',
    },
    parallaxPx: 11,
    floatDurationSec: 4.8,
    floatDelaySec: -1.2,
  },
];

export const CARE_STANDARDS_ASSETS = {
  dogCutout:
    '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post_15a18ef4.png',
  catCutout:
    '/assets/aistudio/Green_and_Brown_Illustrated_Pet_Grooming_Testimonial_Instagram_Post__1__529f6971.png',
} as const;

export const BANNED_GENERIC_WORDS = ['unhurried', 'immaculate', 'tailored'] as const;

export function getCareStandardsData(locale: Locale) {
  return {
    copy: CARE_STANDARDS_COPY[locale],
    moments: CARE_STANDARD_MOMENTS.map((moment) => ({
      ...moment,
      text: moment.label[locale],
    })),
  };
}
