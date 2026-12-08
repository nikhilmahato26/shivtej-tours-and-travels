import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { RevealBlock } from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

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
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <RevealBlock className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-sand-border bg-ivory-deep shadow-(--shadow-card)">
                <img
                  src={SITE_MEDIA.aboutRoadtrip}
                  alt="Family road trip overlooking scenic Maharashtra hills in golden hour sunlight"
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* Location Highlight Card */}
              <div className="mt-4 rounded-2xl border border-sand-border bg-white p-4 shadow-(--shadow-card) sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0 sm:max-w-xs sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-saffron uppercase">
                      Solapur Head Office
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      Based in Solapur, Maharashtra.
                    </p>
                    <p className="mt-0.5 text-xs text-slate-muted">
                      At Soregaon, Near VVP College, Vijapur Road
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Right Content Column */}
          <RevealBlock delay={0.1} className="lg:col-span-6 lg:pl-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-navy uppercase">
              <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Based in Solapur, Maharashtra.</span>
            </div>

            <h2
              id="about-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:leading-[1.15]"
            >
              Your Travel Partner for Every Journey
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-saffron" />

            <p className="mt-6 text-base leading-relaxed text-charcoal sm:text-lg">
              {BUSINESS_CONFIG.description}
            </p>

            {/* Location Highlight Box */}
            <div className="mt-6 rounded-2xl border border-sand-border bg-white p-5">
              <p className="text-xs font-bold tracking-wider text-slate-muted uppercase">
                Service Focus
              </p>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-navy">
                Tours, Travels and Car Rental Services from{' '}
                <strong className="font-bold">Solapur</strong> to sacred
                pilgrimage centres, regional cities, and outstation destinations
                across India.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  'Hello ShivTej Tours and Travels, I would like to enquire about your car rental and tour services from Solapur.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-ivory shadow-sm transition-colors hover:bg-navy-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-saffron" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href="#enquiry-form"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('enquiry-form', '/book');
                }}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-saffron hover:text-saffron"
              >
                <span>Submit Travel Enquiry</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
