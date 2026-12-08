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
import { FleetSection } from '@/components/sections/FleetSection';
import { DestinationsSection } from '@/components/sections/DestinationsSection';
import { ContactSection } from '@/components/sections/ContactSection';

const PATH_TO_SECTION: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/fleet': 'fleet',
  '/destinations': 'destinations',
  '/routes': 'destinations',
  '/book': 'enquiry-form',
  '/contact': 'contact',
};

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'services',
  'fleet',
  'destinations',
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
      setActiveSection(sectionId === 'enquiry-form' ? 'contact' : sectionId);
      requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    },
    [location.pathname, navigate, scrollToSection],
  );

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
          setActiveSection(visible[0].target.id);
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

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col bg-white text-charcoal">
        <Navbar
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
        />

        <main id="main-content" className="flex-1">
          <HeroSection onNavigateSection={handleNavigateSection} />
          <AboutSection onNavigateSection={handleNavigateSection} />
          <ServicesSection />
          <FleetSection onSelectVehicleForForm={handleSelectVehicleForForm} />
          <DestinationsSection
            onSelectDestinationForForm={handleSelectDestinationForForm}
          />
          <ContactSection
            prefilledDestination={prefilledDestination}
            prefilledVehicle={prefilledVehicle}
          />
        </main>

        <Footer onNavigateSection={handleNavigateSection} />
        <FloatingWhatsApp />
      </div>
    </>
  );
};
