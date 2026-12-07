import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/config/business';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ivory-deep/75 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact ShivTej Tours and Travels"
          headingId="contact-heading"
          title="Let's Plan Your Next Journey"
          subtitle="Reach out to our Solapur office by phone, email, WhatsApp, or visit us in person to discuss your travel plans."
        />

        {/* Four Contact Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Call Us */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-sand-border bg-white p-6 shadow-(--shadow-card)">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                  Call Us
                </h3>
                <p className="mt-1.5 text-sm text-slate-muted">
                  Speak directly with our team for route and vehicle enquiries.
                </p>
                <p className="mt-3 font-display text-base font-bold text-navy">
                  {BUSINESS_CONFIG.phoneDisplay}
                </p>
              </div>

              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-saffron"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </StaggerItem>

          {/* Email Us */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-sand-border bg-white p-6 shadow-(--shadow-card)">
              <div className="min-w-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                  Email Us
                </h3>
                <p className="mt-1.5 text-sm text-slate-muted">
                  Send your tour plans or group travel enquiries via email.
                </p>
                <p className="mt-3 break-all text-sm font-bold text-navy">
                  {BUSINESS_CONFIG.email}
                </p>
              </div>

              <a
                href={BUSINESS_CONFIG.emailHref}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-navy/20 bg-ivory px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-saffron hover:bg-saffron hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </StaggerItem>

          {/* WhatsApp */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-sand-border bg-white p-6 shadow-(--shadow-card)">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#187A45]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                  WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-slate-muted">
                  Start a quick chat with your pickup, route and vehicle preference.
                </p>
                <p className="mt-3 font-display text-base font-bold text-navy">
                  {BUSINESS_CONFIG.phoneDisplay}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#187A45] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#146539]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </StaggerItem>

          {/* Visit Us */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-sand-border bg-white p-6 shadow-(--shadow-card)">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                  Visit Us
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-wider text-saffron uppercase">
                  {BUSINESS_CONFIG.name}
                </p>
                <address className="mt-2 not-italic text-sm leading-relaxed text-charcoal">
                  {BUSINESS_CONFIG.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-navy/20 bg-ivory px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-saffron hover:bg-saffron hover:text-white"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Map Embed Card */}
        <RevealBlock delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-sand-border bg-white shadow-(--shadow-card)">
            <div className="flex flex-col justify-between gap-3 border-b border-sand-border bg-white px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-base font-bold text-navy">
                  {BUSINESS_CONFIG.name} — Solapur Location
                </h3>
                <p className="text-xs text-slate-muted">
                  {BUSINESS_CONFIG.fullAddress}
                </p>
              </div>
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-saffron hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-16/7 min-h-[260px] w-full bg-ivory-deep">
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
    </section>
  );
};
