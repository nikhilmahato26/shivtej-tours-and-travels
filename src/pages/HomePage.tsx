import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { VehiclePreferenceOption } from '@/types/travel';
import { SeoHead } from '@/components/seo/SeoHead';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { RoutesSection } from '@/components/sections/RoutesSection';
import { PilgrimageSection } from '@/components/sections/PilgrimageSection';
import { FleetSection } from '@/components/sections/FleetSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { HowToBook } from '@/components/sections/HowToBook';
import { TravelEnquiryForm } from '@/components/sections/TravelEnquiryForm';
import { ContactSection } from '@/components/sections/ContactSection';

const PATH_TO_SECTION: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/fleet': 'fleet',
  '/destinations': 'destinations',
  '/routes': 'routes',
  '/book': 'enquiry-form',
  '/contact': 'contact',
};

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'services',
  'routes',
  'destinations',
  'fleet',
  'contact',
] as const;

export const HomePage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledDestination, setPrefilledDestination] = useState<
    string | undefined
  >(undefined);
  const [prefilledVehicle, setPrefilledVehicle] = useState<
    VehiclePreferenceOption | undefined
  >(undefined);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    element.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string, path: string) => {
      if (location.pathname !== path) {
        navigate(path);
      }
      setActiveSection(sectionId === 'routes' ? 'destinations' : sectionId);
      requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    },
    [location.pathname, navigate, scrollToSection],
  );

  // Handle direct route visits (e.g., /fleet, /contact, /destinations)
  useEffect(() => {
    const targetSection = PATH_TO_SECTION[location.pathname];
    if (targetSection && targetSection !== 'home') {
      const timer = window.setTimeout(() => {
        scrollToSection(targetSection);
      }, 80);
      return () => window.clearTimeout(timer);
    }
    if (location.pathname === '/' && location.hash) {
      const hashId = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        scrollToSection(hashId);
      }, 80);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, location.hash, scrollToSection]);

  // Active navigation indicator via IntersectionObserver
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'routes' ? 'destinations' : id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectDestinationForForm = useCallback(
    (destination: string) => {
      setPrefilledDestination(destination);
      scrollToSection('enquiry-form');
    },
    [scrollToSection],
  );

  const handleSelectVehicleForForm = useCallback(
    (preference: VehiclePreferenceOption) => {
      setPrefilledVehicle(preference);
      scrollToSection('enquiry-form');
    },
    [scrollToSection],
  );

  return (
    <>
      <SeoHead />

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-ivory focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
        <Navbar
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
        />

        <main id="main-content" className="flex-1">
          <HeroSection onNavigateSection={handleNavigateSection} />
          <AboutSection onNavigateSection={handleNavigateSection} />
          <ServicesSection />
          <RoutesSection
            onSelectDestinationForForm={handleSelectDestinationForForm}
          />
          <PilgrimageSection
            onSelectDestinationForForm={handleSelectDestinationForForm}
          />
          <FleetSection onSelectVehicleForForm={handleSelectVehicleForForm} />
          <WhyChooseUs />
          <HowToBook />
          <TravelEnquiryForm
            prefilledDestination={prefilledDestination}
            prefilledVehicle={prefilledVehicle}
          />
          <ContactSection />
        </main>

        <Footer onNavigateSection={handleNavigateSection} />
        <FloatingWhatsApp />
      </div>
    </>
  );
};
