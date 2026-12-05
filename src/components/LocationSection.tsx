import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Hand,
  Lock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { Locale, SALON_INFO } from '../data/salonData';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { EditorialStarburst, RevealBlock } from './EditorialMotifs';

interface LocationSectionProps {
  locale: Locale;
}

const LABELS: Record<
  Locale,
  {
    kicker: string;
    heading: string;
    subheading: string;
    directions: string;
    directionsShort: string;
    callShort: string;
    addressLabel: string;
    contactLabel: string;
    hoursLabel: string;
    whatsappCta: string;
    whatsappMsg: string;
    mapTitle: string;
    tapToInteract: string;
    lockMap: string;
  }
> = {
  en: {
    kicker: 'Visit Our Studio',
    heading: 'Easy to find in Sector 3, București',
    subheading:
      'Located in a quiet neighborhood street at Intrarea Patinoarului 28, with convenient drop-off for your pet.',
    directions: 'Open in Google Maps',
    directionsShort: 'Directions',
    callShort: 'Call',
    addressLabel: 'Salon Address',
    contactLabel: 'Phone & WhatsApp',
    hoursLabel: 'Hours',
    whatsappCta: 'Chat on WhatsApp',
    whatsappMsg:
      'Hello City Pet Grooming! Could you share directions or available hours?',
    mapTitle:
      'Map showing City Pet Grooming at Intrarea Patinoarului 28, București',
    tapToInteract: 'Tap to move map',
    lockMap: 'Done moving map',
  },
  ro: {
    kicker: 'Vizitează Salonul',
    heading: 'Ușor de găsit în Sector 3, București',
    subheading:
      'Situat pe o stradă liniștită la Intrarea Patinoarului 28, cu acces facil pentru predarea și preluarea animăluțului.',
    directions: 'Deschide în Google Maps',
    directionsShort: 'Direcții',
    callShort: 'Sună',
    addressLabel: 'Adresă Salon',
    contactLabel: 'Telefon & WhatsApp',
    hoursLabel: 'Program',
    whatsappCta: 'Mesaj pe WhatsApp',
    whatsappMsg:
      'Bună ziua City Pet Grooming! Îmi puteți confirma programul disponibil?',
    mapTitle: 'Hartă City Pet Grooming – Intrarea Patinoarului 28, București',
    tapToInteract: 'Apasă pentru a mișca harta',
    lockMap: 'Blochează harta',
  },
};

export function LocationSection({ locale }: LocationSectionProps) {
  const t = LABELS[locale];
  const whatsappUrl = buildQuickWhatsAppUrl(t.whatsappMsg);
  const [mapInteractive, setMapInteractive] = useState(false);

  return (
    <section
      id="location"
      className="scroll-mt-16 md:scroll-mt-20 relative bg-editorial-grid border-b border-[#E2DCD0]"
    >
      {/* Architectural charcoal editorial graph-paper upper band */}
      <div className="bg-editorial-grid-dark pt-14 sm:pt-20 pb-32 sm:pb-44">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <RevealBlock className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-medium text-[#D5B594]">{t.kicker}</p>
              <EditorialStarburst
                size={16}
                spinDuration={26}
                className="text-[#D5B594]"
              />
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,7.4vw,2.45rem)] sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[#FAF8F4]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#D6D2C9] leading-relaxed">
              {t.subheading}
            </p>
          </RevealBlock>

          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-medium text-[#222726] bg-[#D5B594] rounded-full hover:bg-[#DFC3A5] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{t.directions}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Overlapping rounded map card */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 -mt-24 sm:-mt-32 pb-16 sm:pb-24">
        <RevealBlock className="rounded-3xl overflow-hidden bg-[#FAF8F4] border border-[#DCD5C7] shadow-[0_12px_28px_rgba(34,39,38,0.09)] md:shadow-[0_18px_48px_rgba(34,39,38,0.10)]">
          {/* Scroll-safe map container: iframe pointer events locked on mobile until user taps */}
          <div className="relative h-[280px] sm:h-[400px] w-full bg-[#EBE6DC]">
            <iframe
              title={t.mapTitle}
              src={SALON_INFO.osmEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={`w-full h-full border-0 ${
                mapInteractive
                  ? 'pointer-events-auto'
                  : 'pointer-events-none md:pointer-events-auto'
              }`}
            />

            {/* Mobile scroll-protection toggle so thumb scrolling never gets trapped inside the map */}
            {!mapInteractive ? (
              <div className="md:hidden absolute inset-0 flex items-end justify-center p-4 bg-gradient-to-t from-[#14171A]/25 via-transparent to-transparent">
                <button
                  type="button"
                  data-testid="location-unlock-map"
                  onClick={() => setMapInteractive(true)}
                  className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-full bg-white text-[#14171A] text-sm font-semibold shadow-md border border-[#14171A]/10 active:scale-[0.97] transition-transform duration-150 cursor-pointer"
                >
                  <Hand className="w-4 h-4 text-[#17966B]" aria-hidden="true" />
                  <span>{t.tapToInteract}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                data-testid="location-lock-map"
                onClick={() => setMapInteractive(false)}
                className="md:hidden absolute top-3 right-3 z-10 min-h-[44px] px-3.5 py-2 inline-flex items-center gap-1.5 rounded-full bg-[#14171A] text-white text-xs font-semibold shadow-md active:scale-[0.97] transition-transform duration-150 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.lockMap}</span>
              </button>
            )}
          </div>

          {/* Mobile large Call & Directions action bar directly beneath map */}
          <div className="md:hidden grid grid-cols-2 gap-3 p-4 bg-[#FAF8F4] border-b border-[#E6E0D4]">
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="min-h-[52px] px-4 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#14171A] text-white text-base font-semibold active:scale-[0.97] active:bg-[#17966B] transition-transform duration-150"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.callShort}</span>
            </a>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] px-4 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#17966B] text-white text-base font-semibold active:scale-[0.97] transition-transform duration-150"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.directionsShort}</span>
            </a>
          </div>

          {/* Clean 3-column contact strip beneath map */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6E0D4] bg-white">
            <div className="p-5 sm:p-7 flex items-start gap-3.5">
              <MapPin
                className="w-5 h-5 text-[#8C6A47] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base sm:text-sm font-semibold text-[#222726]">
                  {t.addressLabel}
                </h3>
                <p className="mt-1 text-base sm:text-sm text-[#555956]">
                  {SALON_INFO.street}
                </p>
                <p className="text-base sm:text-sm text-[#555956]">
                  {SALON_INFO.cityLine}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7 flex items-start gap-3.5">
              <Phone
                className="w-5 h-5 text-[#8C6A47] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base sm:text-sm font-semibold text-[#222726]">
                  {t.contactLabel}
                </h3>
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="mt-1 inline-flex items-center min-h-[44px] -my-2 text-base sm:text-sm font-medium text-[#222726] hover:underline underline-offset-4 tabular-nums"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-base sm:text-sm font-medium text-[#2B5943] hover:underline underline-offset-4"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.whatsappCta}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7 flex items-start gap-3.5">
              <Clock
                className="w-5 h-5 text-[#8C6A47] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base sm:text-sm font-semibold text-[#222726]">
                  {t.hoursLabel}
                </h3>
                <p className="mt-1 text-base sm:text-sm text-[#555956]">
                  {SALON_INFO.hours[locale]}
                </p>
                <p className="mt-1 text-sm sm:text-xs text-[#555956]">
                  {SALON_INFO.sector}
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
