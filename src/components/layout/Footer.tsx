import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/config/business';
import {
  MAIN_ROUTES,
  NAV_ITEMS,
  SERVICES_LIST,
  VEHICLE_CATEGORIES,
} from '@/data/travelData';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface FooterProps {
  onNavigateSection: (sectionId: string, path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const currentYear = new Date().getFullYear();

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    path: string,
  ) => {
    e.preventDefault();
    onNavigateSection(sectionId, path);
  };

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Short Description */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home', '/')}
              className="inline-block rounded-lg"
            >
              <BrandLogo variant="dark" />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {BUSINESS_CONFIG.businessType} Providing comfortable car rentals,
              pilgrimage tours, family trips, and outstation travel services from
              Solapur across India.
            </p>

            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-wider text-gold uppercase">
              Every Journey, A Happy Memory!
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-crimson px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-crimson-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation + Services */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleSectionLink(e, item.id, item.path)}
                      className="transition-colors hover:text-gold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#enquiry-form"
                    onClick={(e) => handleSectionLink(e, 'enquiry-form', '/book')}
                    className="transition-colors hover:text-gold"
                  >
                    Book Your Trip
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Our Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {SERVICES_LIST.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => handleSectionLink(e, 'services', '/services')}
                      className="transition-colors hover:text-gold"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Destinations + Fleet */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Popular Destinations
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {MAIN_ROUTES.map((route) => (
                  <li key={route.id}>
                    <a
                      href="#destinations"
                      onClick={(e) =>
                        handleSectionLink(e, 'destinations', '/destinations')
                      }
                      className="transition-colors hover:text-gold"
                    >
                      {route.destination === 'All India Outstation Travel'
                        ? 'All India Outstation'
                        : `Solapur – ${route.destination}`}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Our Fleet
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {VEHICLE_CATEGORIES.map((category) => {
                  const vehicle = category.vehicles[0];
                  return (
                    <li key={category.id}>
                      <a
                        href="#fleet"
                        onClick={(e) => handleSectionLink(e, 'fleet', '/fleet')}
                        className="transition-colors hover:text-gold"
                      >
                        {category.categoryName} ({vehicle.capacityLabel})
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Bar inside Footer */}
        <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-navy/60 p-5 sm:p-6 md:grid-cols-3">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold tracking-wider text-white/60 uppercase">
                Phone
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-white">
                {BUSINESS_CONFIG.phoneDisplay}
              </span>
            </div>
          </a>

          <a
            href={BUSINESS_CONFIG.emailHref}
            className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <div className="min-w-0">
              <span className="block text-xs font-semibold tracking-wider text-white/60 uppercase">
                Email
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-white">
                {BUSINESS_CONFIG.email}
              </span>
            </div>
          </a>

          <a
            href={BUSINESS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold tracking-wider text-white/60 uppercase">
                Address
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-white/90">
                {BUSINESS_CONFIG.fullAddress}
              </span>
            </div>
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-xs text-white/65 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-semibold text-gold">{BUSINESS_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
