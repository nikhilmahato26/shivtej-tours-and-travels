import React from 'react';
import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/config/business';
import { HERO_TRUST_HIGHLIGHTS } from '@/data/travelData';
import type { VehiclePreferenceOption } from '@/types/travel';
import { PageHeaderBanner } from '@/components/common/PageHeaderBanner';
import { TrustRibbon } from '@/components/common/TrustRibbon';
import { RevealBlock } from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { TravelEnquiryForm } from './TravelEnquiryForm';

interface ContactSectionProps {
  prefilledDestination?: string;
  prefilledVehicle?: VehiclePreferenceOption;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledDestination,
  prefilledVehicle,
}) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-white"
    >
      <PageHeaderBanner
        title="Contact Us"
        breadcrumbLabel="Contact Us"
        headingId="contact-heading"
      />

      <div className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Get in Touch with ShivTej */}
          <RevealBlock className="lg:col-span-5 lg:border-r lg:border-gold-border/70 lg:pr-8">
            <h3 className="font-display text-2xl font-extrabold italic tracking-tight text-navy sm:text-3xl">
              Get in Touch with{' '}
              <span className="text-crimson">ShivTej</span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed font-medium text-charcoal/85 sm:text-base">
              For bookings, quotations or any travel assistance, our team is
              always happy to help you.
            </p>

            <div className="mt-7 space-y-5">
              {/* Call / WhatsApp */}
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-navy">
                    Call / WhatsApp
                  </p>
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="mt-0.5 block font-display text-lg font-extrabold text-crimson hover:underline"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#1FA84F] hover:underline"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Message directly on WhatsApp →</span>
                  </a>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-extrabold text-navy">
                    Email Us
                  </p>
                  <a
                    href={BUSINESS_CONFIG.emailHref}
                    className="mt-0.5 block break-all text-sm font-bold text-charcoal hover:text-crimson hover:underline sm:text-base"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </div>
              </div>

              {/* Google Maps Directions */}
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-navy">
                    Google Maps Location
                  </p>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold text-crimson hover:underline"
                  >
                    <span>Open Solapur Office Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Our Office */}
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-navy">
                    Our Office
                  </p>
                  <address className="mt-0.5 not-italic text-sm leading-relaxed font-semibold text-charcoal sm:text-[15px]">
                    {BUSINESS_CONFIG.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Right Column: Embedded Travel Enquiry Form */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <TravelEnquiryForm
              prefilledDestination={prefilledDestination}
              prefilledVehicle={prefilledVehicle}
            />
          </RevealBlock>
        </div>

        {/* Interactive Map Embed */}
        <RevealBlock delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-gold-border bg-white shadow-(--shadow-card)">
            <div className="flex flex-col justify-between gap-2 border-b border-gold-border/60 bg-cream px-5 py-3.5 sm:flex-row sm:items-center">
              <div>
                <h4 className="font-display text-sm font-extrabold text-navy sm:text-base">
                  {BUSINESS_CONFIG.name} — Solapur Office Map
                </h4>
                <p className="text-xs text-slate-muted">
                  {BUSINESS_CONFIG.fullAddress}
                </p>
              </div>
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-crimson hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-16/6 min-h-[240px] w-full bg-ivory-deep">
              <iframe
                title={`${BUSINESS_CONFIG.name} location map — Soregaon, Vijapur Road, Solapur`}
                src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </RevealBlock>
      </div>

      <TrustRibbon items={HERO_TRUST_HIGHLIGHTS} />
    </section>
  );
};
