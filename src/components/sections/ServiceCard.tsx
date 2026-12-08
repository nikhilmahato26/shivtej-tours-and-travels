import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ServiceItem } from '@/types/travel';
import { buildWhatsAppUrl } from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { ServiceLucideIcon } from '@/components/common/IconMap';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface ServiceCardProps {
  service: ServiceItem;
}

const SERVICE_PHOTO_MAP = {
  localRental: SITE_MEDIA.fleet.dzire,
  outstationRental: SITE_MEDIA.heroHighway,
  familyTours: SITE_MEDIA.aboutRoadtrip,
  pilgrimageTours: SITE_MEDIA.destinations.tuljapur,
  groupTransport: SITE_MEDIA.fleet.tempoTraveller,
  customPackages: SITE_MEDIA.destinations.allIndia,
} as const;

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-border bg-cream shadow-(--shadow-card) transition-shadow hover:border-gold hover:shadow-(--shadow-card-hover) sm:flex-row"
    >
      {/* Left Thumbnail Column */}
      <div className="relative aspect-16/10 shrink-0 overflow-hidden bg-ivory-deep sm:aspect-auto sm:w-[42%]">
        <img
          src={SERVICE_PHOTO_MAP[service.photoKey]}
          alt={service.photoAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Right Content Column */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy shadow-xs">
            <ServiceLucideIcon name={service.icon} className="h-5 w-5" />
          </span>

          <h3 className="mt-3 font-display text-lg font-extrabold text-navy">
            {service.title}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
            {service.description}
          </p>
        </div>

        <div className="mt-4 pt-2">
          <a
            href={buildWhatsAppUrl(service.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-crimson transition-colors hover:text-navy"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#1FA84F]" />
            <span>Enquire Now →</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};
