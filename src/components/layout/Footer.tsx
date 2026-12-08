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
    <footer className="bg-navy-dark text-ivory">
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

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              {BUSINESS_CONFIG.businessType} Providing comfortable car rentals,
              pilgrimage tours, family trips, and outstation travel services from
              Solapur across India.
            </p>

            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-gold-light uppercase">
              {BUSINESS_CONFIG.tagline}
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-saffron px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-saffron-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation + Services */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold-light uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleSectionLink(e, item.id, item.path)}
                      className="transition-colors hover:text-saffron"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#enquiry-form"
                    onClick={(e) => handleSectionLink(e, 'enquiry-form', '/book')}
                    className="transition-colors hover:text-saffron"
                  >
                    Book Your Trip
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold-light uppercase">
                Our Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                {SERVICES_LIST.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => handleSectionLink(e, 'services', '/services')}
                      className="transition-colors hover:text-saffron"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Popular Routes + Fleet Categories */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold-light uppercase">
                Popular Routes
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ivory/80">
                {MAIN_ROUTES.map((route) => (
                  <li key={route.id}>
                    <a
                      href="#routes"
                      onClick={(e) =>
                        handleSectionLink(e, 'routes', '/destinations')
                      }
                      className="transition-colors hover:text-saffron"
                    >
                      {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-wider text-gold-light uppercase">
                Our Fleet
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ivory/80">
                {VEHICLE_CATEGORIES.map((category) => {
                  const vehicle = category.vehicles[0];
                  return (
                    <li key={category.id}>
                      <a
                        href="#fleet"
                        onClick={(e) => handleSectionLink(e, 'fleet', '/fleet')}
                        className="transition-colors hover:text-saffron"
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
        <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-navy/70 p-5 sm:p-6 md:grid-cols-3">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold tracking-wider text-ivory/60 uppercase">
                Phone
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-ivory">
                {BUSINESS_CONFIG.phoneDisplay}
              </span>
            </div>
          </a>

          <a
            href={BUSINESS_CONFIG.emailHref}
            className="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
            <div className="min-w-0">
              <span className="block text-xs font-semibold tracking-wider text-ivory/60 uppercase">
                Email
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-ivory">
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
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold tracking-wider text-ivory/60 uppercase">
                Address
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-ivory/90">
                {BUSINESS_CONFIG.fullAddress}
              </span>
            </div>
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-xs text-ivory/65 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-medium text-gold-light">{BUSINESS_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
