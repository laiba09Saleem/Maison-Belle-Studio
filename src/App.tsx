import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { OffersSection } from './components/OffersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OfferPackage } from './data/salonData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('Haircut & Styling');
  const [preselectedNotes, setPreselectedNotes] = useState('');
  const [prefillVersion, setPrefillVersion] = useState(0);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookClick = useCallback(() => {
    scrollToSection('booking');
  }, [scrollToSection]);

  const handleExploreServices = useCallback(() => {
    scrollToSection('services');
  }, [scrollToSection]);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      setPreselectedNotes('');
      setPrefillVersion((v) => v + 1);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  const handleSelectOffer = useCallback(
    (offer: OfferPackage) => {
      setPreselectedService(offer.linkedService);
      setPreselectedNotes(`Interested in package: ${offer.title} (${offer.price}).`);
      setPrefillVersion((v) => v + 1);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F5F0] text-[#2B211D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#2B211D] focus:px-4 focus:py-2 focus:text-[13px] focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>

        <Navbar onBookClick={handleBookClick} />

        <main id="main-content">
          <HeroSection
            onBookClick={handleBookClick}
            onExploreServices={handleExploreServices}
          />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <GallerySection />
          <WhyChooseSection />
          <OffersSection onSelectOffer={handleSelectOffer} />
          <TestimonialsSection />
          <BookingSection
            preselectedService={preselectedService}
            preselectedNotes={preselectedNotes}
            prefillVersion={prefillVersion}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
