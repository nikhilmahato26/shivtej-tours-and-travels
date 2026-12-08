import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PILGRIMAGE_DESTINATIONS } from '@/data/travelData';
import { buildRouteWhatsAppMessage, buildWhatsAppUrl } from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface PilgrimageSectionProps {
  onSelectDestinationForForm?: (destination: string) => void;
}

export const PilgrimageSection: React.FC<PilgrimageSectionProps> = ({
  onSelectDestinationForForm,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="destinations"
      aria-labelledby="pilgrimage-heading"
      className="relative overflow-hidden bg-navy py-16 text-ivory sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-route-pattern pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pilgrimage Destinations"
          headingId="pilgrimage-heading"
          title="Comfortable Journeys to Sacred Destinations"
          subtitle="Plan peaceful family and group road trips from Solapur to renowned pilgrimage centres across the region."
          theme="dark"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PILGRIMAGE_DESTINATIONS.map((dest) => {
            const whatsappHref = buildWhatsAppUrl(
              buildRouteWhatsAppMessage(dest.name),
            );
            return (
              <StaggerItem key={dest.id} className="h-full">
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-navy-light/55 backdrop-blur-xs transition-colors hover:border-gold/55 sm:flex-row"
                >
                  {/* Photo Column */}
                  <div className="relative aspect-4/3 shrink-0 overflow-hidden sm:aspect-auto sm:w-5/12">
                    <img
                      src={SITE_MEDIA.destinations[dest.imageKey]}
                      alt={dest.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-navy-dark/30"
                    />
                  </div>

                  {/* Content Column */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-light uppercase">
                        <MapPin
                          className="h-3.5 w-3.5 text-saffron"
                          aria-hidden="true"
                        />
                        <span>{dest.regionLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-extrabold text-ivory">
                        {dest.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                        {dest.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-saffron px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-saffron-hover"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Enquire for Journey</span>
                      </a>

                      {onSelectDestinationForForm && (
                        <button
                          type="button"
                          onClick={() => onSelectDestinationForForm(dest.name)}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-ivory/90 transition-colors hover:border-gold-light hover:text-gold-light"
                        >
                          Enquiry Form
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
