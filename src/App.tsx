import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingSection } from './components/BookingSection';
import { CareStandardsSection } from './components/CareStandardsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { Locale, PetType } from './data/salonData';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [serviceFilter, setServiceFilter] = useState<PetType | 'all'>('all');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('full-groom');
  const [selectedPetType, setSelectedPetType] = useState<PetType>('dog');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToCategory = (
    category: PetType | 'all',
    serviceId?: string
  ) => {
    setServiceFilter(category);
    if (serviceId && category !== 'all') {
      setSelectedServiceId(serviceId);
      setSelectedPetType(category);
    }
    scrollToSection('services');
  };

  const handleSelectServiceForBooking = (serviceId: string, petType: PetType) => {
    setSelectedServiceId(serviceId);
    setSelectedPetType(petType);
    scrollToSection('booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F3F0EA] text-[#222726] overflow-x-clip">
        <Navbar locale={locale} onBookClick={() => scrollToSection('booking')} />

        <main className="flex-1">
          <Hero
            locale={locale}
            onBookClick={() => scrollToSection('booking')}
            onJumpToCategory={handleJumpToCategory}
          />

          <ServicesSection
            locale={locale}
            activeFilter={serviceFilter}
            onFilterChange={setServiceFilter}
            onSelectService={handleSelectServiceForBooking}
          />

          <CareStandardsSection
            locale={locale}
            onBookClick={() => scrollToSection('booking')}
          />

          <GallerySection locale={locale} />

          <ReviewsSection locale={locale} />

          <BookingSection
            locale={locale}
            preselectedServiceId={selectedServiceId}
            preselectedPetType={selectedPetType}
          />

          <LocationSection locale={locale} />

          <FaqSection locale={locale} />
        </main>

        <Footer locale={locale} onLocaleChange={setLocale} />
      </div>
    </MotionConfig>
  );
}
