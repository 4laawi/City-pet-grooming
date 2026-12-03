export type Locale = 'en' | 'ro';

export type PetType = 'dog' | 'cat';
export type PetSize = 'small' | 'medium' | 'large';

export interface GroomingService {
  id: string;
  number: string;
  petTypes: PetType[];
  featured?: boolean;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  includes: Record<Locale, string[]>;
  baseDurationMin: number;
  basePriceRon: number;
  priceNote: Record<Locale, string>;
}

export interface GalleryItem {
  id: string;
  src: string;
  petType: PetType;
  title: Record<Locale, string>;
  breed: Record<Locale, string>;
  serviceTag: Record<Locale, string>;
  alt: string;
  objectPosition?: string;
}

export interface ClientReview {
  id: string;
  author: string;
  initial: string;
  meta: string;
  rating: number;
  dateLabel: string;
  text: string;
  ownerReply?: string;
}

export interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  maquetteNote: Record<Locale, string>;
}

export const SALON_INFO = {
  name: 'City Pet Grooming',
  street: 'Intrarea Patinoarului 28',
  cityLine: '030356 București, Romania',
  sector: 'Sector 3, București',
  fullAddress: 'Intrarea Patinoarului 28, 030356 București, Romania',
  phoneRaw: '+40765113333',
  phoneDisplay: '+40 765 113 333',
  whatsappDigits: '40765113333',
  rating: 4.9,
  reviewCount: 280,
  coordinates: {
    lat: 44.4173,
    lng: 26.1536,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=City+Pet+Grooming+Intrarea+Patinoarului+28+Bucuresti',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=26.1436%2C44.4113%2C26.1636%2C44.4233&layer=mapnik&marker=44.4173%2C26.1536',
  hours: {
    en: 'Mon – Sat · By appointment (hours to confirm)',
    ro: 'Lun – Sâm · Cu programare (program de confirmat)',
  },
} as const;

export const SERVICES: GroomingService[] = [
  {
    id: 'full-groom',
    number: '01',
    petTypes: ['dog'],
    featured: true,
    title: {
      en: 'Full Grooming & Breed Styling',
      ro: 'Tuns Complet & Styling pe Rasă',
    },
    summary: {
      en: 'Complete one-on-one session tailored to your dog’s coat texture and breed proportions, finished by hand with patience and zero rush.',
      ro: 'Sesiune completă individuală, adaptată tipului de blană și rasei, cu finisare atentă din foarfecă și răbdare deplină.',
    },
    includes: {
      en: [
        'Gentle warm bath with coat-specific shampoo',
        'Calm blow-dry and full brush-out',
        'Breed-specific scissor & clipper styling',
        'Nail trim, paw pads & ear cleaning',
      ],
      ro: [
        'Spălat blând cu șampon profesional adaptat blănii',
        'Uscare calmă și periere completă',
        'Tuns din foarfecă și mașină adaptat rasei',
        'Tăiat unghii, pernițe și igienizare urechi',
      ],
    },
    baseDurationMin: 90,
    basePriceRon: 160,
    priceNote: {
      en: 'Demo estimate · final tariff set with salon',
      ro: 'Estimare demo · tarif final confirmat cu salonul',
    },
  },
  {
    id: 'bath-tidy',
    number: '02',
    petTypes: ['dog'],
    title: {
      en: 'Bath, Blow-Dry & Hygiene Tidy',
      ro: 'Spălat, Uscat & Igienizare',
    },
    summary: {
      en: 'Ideal between full haircuts to keep coats soft, tangle-free, and fresh around the face, paws, and hygiene areas.',
      ro: 'Ideal între tunsurile complete pentru o blană curată, fără câlți și îngrijită în zona ochilor și lăbuțelor.',
    },
    includes: {
      en: [
        'Double wash & conditioning mask',
        'Deshedding & gentle detangling',
        'Eye corner, paw & sanitary tidy',
        'Nail clip & ear check',
      ],
      ro: [
        'Spălare dublă și balsam hidratant',
        'Descâlcire și îndepărtare păr mort',
        'Contur ochi, lăbuțe și zonă igienică',
        'Tăiat unghii și curățare urechi',
      ],
    },
    baseDurationMin: 60,
    basePriceRon: 110,
    priceNote: {
      en: 'Demo estimate · varies by coat & size',
      ro: 'Estimare demo · variază după talie și blană',
    },
  },
  {
    id: 'puppy-intro',
    number: '03',
    petTypes: ['dog'],
    title: {
      en: 'Puppy’s First Groom',
      ro: 'Prima Vizită pentru Pui',
    },
    summary: {
      en: 'A slow, positive introduction to bath time, dryer sounds, and gentle handling so puppies grow up loving the salon.',
      ro: 'O introducere blândă și pozitivă în lumea grooming-ului, pentru ca puiul tău să se simtă în siguranță la fiecare vizită.',
    },
    includes: {
      en: [
        'Calm bath & warm towel dry',
        'Face & paw trim for clear vision',
        'Gentle brush-out & nail tips',
        'Extra time for breaks and reassurance',
      ],
      ro: [
        'Baie delicată și uscare blândă',
        'Curățare discretă în jurul ochilor și lăbuțelor',
        'Periere ușoară și vârfuri unghii',
        'Timp suplimentar pentru acomodare',
      ],
    },
    baseDurationMin: 45,
    basePriceRon: 95,
    priceNote: {
      en: 'Demo estimate · for puppies up to 6 months',
      ro: 'Estimare demo · pentru pui până la 6 luni',
    },
  },
  {
    id: 'cat-groom',
    number: '04',
    petTypes: ['cat'],
    featured: true,
    title: {
      en: 'Calm Cat Grooming & Styling',
      ro: 'Cosmetică Felină & Tuns Blând',
    },
    summary: {
      en: 'Quiet, low-stress grooming designed around feline comfort — from smooth coat trims and dematting to nail care.',
      ro: 'Îngrijire calmă, fără stres, adaptată ritmului pisicilor — de la tuns uniform și descâlcire până la tăiatul unghiilor.',
    },
    includes: {
      en: [
        'Quiet session with patient feline handling',
        'Smooth body trim or lion cut option',
        'Undercoat brushing & gentle dematting',
        'Nail trimming & ear hygiene',
      ],
      ro: [
        'Sesiune liniștită, cu manipulare blândă',
        'Tuns uniform sau stil leu, la alegere',
        'Periere substrat și descâlcire delicată',
        'Tăiat unghii și igienizare urechi',
      ],
    },
    baseDurationMin: 60,
    basePriceRon: 150,
    priceNote: {
      en: 'Demo estimate · adjusted for coat condition',
      ro: 'Estimare demo · în funcție de starea blănii',
    },
  },
  {
    id: 'nail-express',
    number: '05',
    petTypes: ['dog', 'cat'],
    title: {
      en: 'Nail Trim & Express Care',
      ro: 'Tăiat Unghii & Îngrijire Rapidă',
    },
    summary: {
      en: 'Quick, careful maintenance visit for nails, paw pads, and ear cleaning between full appointments.',
      ro: 'Vizită scurtă și atentă pentru tăiat unghii, pernițe și igienizare urechi între programările complete.',
    },
    includes: {
      en: [
        'Precision nail clip & filing',
        'Paw pad fur tidy',
        'Gentle ear hygiene check',
      ],
      ro: [
        'Tăiat unghii cu atenție',
        'Curățare blană între pernițe',
        'Verificare și curățare urechi',
      ],
    },
    baseDurationMin: 20,
    basePriceRon: 45,
    priceNote: {
      en: 'Demo estimate · quick booked slot',
      ro: 'Estimare demo · programare scurtă',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'maltese-portrait',
    src: '/assets/aistudio/image_55e8f221.png',
    petType: 'dog',
    title: { en: 'Teddy-Bear Face Finish', ro: 'Finisaj Rotund Teddy-Bear' },
    breed: { en: 'Maltese Bichon', ro: 'Bichon Maltez' },
    serviceTag: { en: 'Full Grooming', ro: 'Tuns Complet' },
    alt: 'Freshly groomed white Maltese Bichon portrait with rounded teddy-bear haircut at City Pet Grooming Bucharest',
    objectPosition: 'center 25%',
  },
  {
    id: 'russian-blue-cat',
    src: '/assets/aistudio/image_eca8b200.png',
    petType: 'cat',
    title: { en: 'Velvet Coat Cat Trim', ro: 'Tuns Uniform de Catifea' },
    breed: { en: 'Russian Blue Cat', ro: 'Pisică Albastru de Rusia' },
    serviceTag: { en: 'Cat Grooming', ro: 'Cosmetică Felină' },
    alt: 'Sleek groomed grey Russian Blue cat relaxing in sunlight after cat grooming at City Pet Grooming Bucharest',
    objectPosition: 'center 20%',
  },
  {
    id: 'toy-poodle-puppy',
    src: '/assets/aistudio/image_786321d1.png',
    petType: 'dog',
    title: { en: 'Fluffy Puppy Care', ro: 'Îngrijire Blândă Pui' },
    breed: { en: 'Red Toy Poodle', ro: 'Pudel Toy Roșcat' },
    serviceTag: { en: 'Puppy Intro', ro: 'Prima Vizită' },
    alt: 'Curly brown Toy Poodle puppy playing with a pink ball after gentle puppy grooming at City Pet Grooming Bucharest',
    objectPosition: 'center 35%',
  },
  {
    id: 'maltese-table-relaxed',
    src: '/assets/aistudio/image_dcd64775.png',
    petType: 'dog',
    title: { en: 'Calm Salon Session', ro: 'Sesiune Calmă în Salon' },
    breed: { en: 'Maltese Bichon', ro: 'Bichon Maltez' },
    serviceTag: { en: 'Bath & Styling', ro: 'Spălat & Styling' },
    alt: 'Relaxed freshly groomed white Maltese dog resting on the grooming table at City Pet Grooming Bucharest',
    objectPosition: 'center 30%',
  },
  {
    id: 'maltese-head-tilt',
    src: '/assets/aistudio/image_6c9f93d0.png',
    petType: 'dog',
    title: { en: 'Precision Scissor Work', ro: 'Finisaj din Foarfecă' },
    breed: { en: 'Maltese Bichon', ro: 'Bichon Maltez' },
    serviceTag: { en: 'Scissor Finish', ro: 'Tuns din Foarfecă' },
    alt: 'White Maltese Bichon tilting head after precision scissor finish at City Pet Grooming Bucharest',
    objectPosition: 'center 25%',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'diana-b',
    author: 'Diana B',
    initial: 'D',
    meta: 'Google Review · Verified client',
    rating: 5,
    dateLabel: 'a year ago',
    text: 'I took my dog for a grooming at this place. I want to say the lady did an exceptional job, actually; my dog has never looked prettier than he does now. The lady is very friendly, and she gives beautiful haircuts and does an awesome wash. Everything is the best. I recommend this place to everybody because they are so professional and caring.',
    ownerReply: 'Happy clients — mission accomplished.',
  },
  {
    id: 'hana-el-dakak',
    author: 'Hana El Dakak',
    initial: 'H',
    meta: 'Google Review · Verified client',
    rating: 5,
    dateLabel: '5 months ago',
    text: 'A remarkably professional service that sets itself apart through genuine care and meticulous attention to detail. My dog was handled with the utmost patience and left looking absolutely immaculate. A place I trust without hesitation and recommend unreservedly.',
    ownerReply:
      'Thank you for your wonderful review and recommendation! We are delighted that you appreciated the care, patience, and attention to detail we put into every grooming session.',
  },
  {
    id: 'pablo',
    author: 'Pablo',
    initial: 'P',
    meta: 'Google Review · Verified client',
    rating: 5,
    dateLabel: '4 months ago',
    text: 'Could not ask for a better experience and haircut! Perfect cut and nail trim. Extremely happy with the service! This is our new regular groomer 100%.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pricing',
    question: {
      en: 'How much does dog or cat grooming cost?',
      ro: 'Cât costă un tuns complet pentru câini sau pisici?',
    },
    maquetteNote: {
      en: 'Placeholder for salon pricing table — to be completed with City Pet Grooming’s exact rates by breed, weight, and coat condition.',
      ro: 'Secțiune pregătită pentru lista de prețuri — se completează cu tarifele exacte ale salonului în funcție de rasă, talie și starea blănii.',
    },
  },
  {
    id: 'nails',
    question: {
      en: 'Can I book just a nail trim or paw tidy?',
      ro: 'Pot face programare doar pentru tăiat unghii sau curățare lăbuțe?',
    },
    maquetteNote: {
      en: 'Placeholder for express services policy — to be finalized with the groomer.',
      ro: 'Secțiune pregătită pentru serviciile rapide — se finalizează împreună cu salonul.',
    },
  },
  {
    id: 'duration',
    question: {
      en: 'How long does a full grooming appointment take?',
      ro: 'Cât durează o sesiune completă de grooming?',
    },
    maquetteNote: {
      en: 'Placeholder for typical session duration (usually 60–120 minutes depending on breed and coat) — to be confirmed with the owner.',
      ro: 'Secțiune pregătită pentru durata estimativă (de regulă 60–120 minute) — se confirmă cu salonul.',
    },
  },
  {
    id: 'vaccinations',
    question: {
      en: 'What vaccinations or health requirements are needed?',
      ro: 'Ce vaccinuri sau condiții sunt necesare pentru programare?',
    },
    maquetteNote: {
      en: 'Placeholder for salon vaccination and health policy — to be filled in after approval.',
      ro: 'Secțiune pregătită pentru politica de sănătate și vaccinare — se completează după confirmare.',
    },
  },
  {
    id: 'walk-ins',
    question: {
      en: 'Do I need to book an appointment in advance?',
      ro: 'Este necesară programarea în avans?',
    },
    maquetteNote: {
      en: 'Placeholder for booking lead time and cancellation policy — customizable with the owner.',
      ro: 'Secțiune pregătită pentru politica de programări și reprogramări — personalizabilă împreună cu salonul.',
    },
  },
  {
    id: 'drying',
    question: {
      en: 'How do you handle nervous pets or kennel drying?',
      ro: 'Cum gestionați animalele emotive și procesul de uscare?',
    },
    maquetteNote: {
      en: 'Placeholder for gentle handling and hand-drying protocol — to be written in the salon’s own voice.',
      ro: 'Secțiune pregătită pentru protocolul de îngrijire blândă și uscare — se redactează împreună cu salonul.',
    },
  },
];
