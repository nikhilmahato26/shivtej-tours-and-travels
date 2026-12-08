import React from 'react';
import { MapPin, Target } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { ABOUT_PILLAR_ITEMS } from '@/data/travelData';
import { SITE_MEDIA } from '@/data/media';
import { PageHeaderBanner } from '@/components/common/PageHeaderBanner';
import { ServiceLucideIcon } from '@/components/common/IconMap';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';

interface AboutSectionProps {
  onNavigateSection: (sectionId: string, path: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigateSection,
}) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-white"
    >
      <PageHeaderBanner
        title="About Us"
        breadcrumbLabel="About Us"
        headingId="about-heading"
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Column: Branded Solapur Travel Card */}
          <RevealBlock className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-gold-border bg-white shadow-(--shadow-card)">
              {/* Branded Fascia Strip */}
              <div className="flex items-center gap-3 border-b border-gold-border/60 bg-ivory-deep px-5 py-3.5">
                {BUSINESS_CONFIG.branding.logoSrc && (
                  <img
                    src={BUSINESS_CONFIG.branding.logoSrc}
                    alt={BUSINESS_CONFIG.branding.logoAlt}
                    className="h-11 w-11 rounded-lg border border-gold/60 bg-white object-contain p-0.5"
                  />
                )}
                <div>
                  <p className="font-display text-base font-extrabold">
                    <span className="text-navy">ShivTej </span>
                    <span className="text-crimson italic">Tours &amp; Travels</span>
                  </p>
                  <p className="text-[11px] font-semibold text-navy/75">
                    Solapur • Tours, Travels &amp; Car Rental Services
                  </p>
                </div>
              </div>

              {/* Photo */}
              <div className="overflow-hidden bg-ivory-deep">
                <img
                  src={SITE_MEDIA.aboutRoadtrip}
                  alt="Family road trip overlooking scenic Maharashtra hills"
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* Address Strip */}
              <div className="flex items-start gap-2.5 bg-cream px-5 py-3.5 text-xs text-navy">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                  aria-hidden="true"
                />
                <span className="leading-snug font-semibold">
                  {BUSINESS_CONFIG.fullAddress}
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* Right Content Column */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold italic tracking-tight text-navy sm:text-3xl lg:text-4xl">
              Your Trusted Travel Partner{' '}
              <span className="text-crimson">from Solapur</span>
            </h3>

            <p className="mt-5 text-base leading-relaxed font-semibold text-charcoal sm:text-lg">
              At ShivTej Tours &amp; Travels, we believe every journey should be
              comfortable, safe and memorable.
            </p>

            <p className="mt-3 text-base leading-relaxed text-slate-muted">
              Based in Solapur, Maharashtra, we offer convenient transportation
              solutions for individuals, families, pilgrims and groups. Whether
              you need a car for a local journey, an outstation trip, a family
              holiday or a pilgrimage, we are here to make your travel
              experience smooth and enjoyable.
            </p>

            {/* Our Commitment Callout */}
            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-gold-border bg-cream p-5 shadow-xs">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-crimson shadow-xs">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h4 className="font-display text-lg font-extrabold italic text-navy">
                  Our Commitment
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-charcoal sm:text-[15px]">
                  To provide dependable service, well-maintained vehicles and
                  comfortable journeys at affordable prices.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('enquiry-form', '/book');
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-crimson px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-crimson-hover"
              >
                Plan Your Journey
              </a>
              <a
                href="#fleet"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('fleet', '/fleet');
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/20 bg-white px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-ivory-deep"
              >
                View Our Fleet
              </a>
            </div>
          </RevealBlock>
        </div>

        {/* 5 Cream-Gold Feature Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ABOUT_PILLAR_ITEMS.map((item) => (
            <StaggerItem key={item.label}>
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-gold-border/70 bg-cream px-4 py-5 text-center shadow-xs transition-all hover:border-gold hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/20 text-crimson">
                  <ServiceLucideIcon name={item.icon} className="h-6 w-6" />
                </span>
                <p className="mt-3 font-display text-sm font-extrabold text-navy">
                  {item.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Bottom Navy-Gold Promise Bar */}
      <div className="relative bg-navy py-4 text-center text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gold"
        />
        <p className="px-4 font-display text-sm font-extrabold italic sm:text-lg">
          <span className="text-gold">Our Promise: </span>
          Your Comfort. Your Safety. Our Commitment.
        </p>
      </div>
    </section>
  );
};
