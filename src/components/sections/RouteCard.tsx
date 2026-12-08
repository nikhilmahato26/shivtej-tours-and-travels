import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TravelRouteItem } from '@/types/travel';
import { buildRouteWhatsAppMessage, buildWhatsAppUrl } from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface RouteCardProps {
  route: TravelRouteItem;
  onSelectDestinationForForm?: (destination: string) => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  onSelectDestinationForForm,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(
    buildRouteWhatsAppMessage(route.destination),
  );

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-border bg-cream/60 shadow-(--shadow-card) transition-shadow hover:border-gold hover:shadow-(--shadow-card-hover)"
    >
      {/* Destination Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.destinations[route.imageKey]}
          alt={route.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Overlapping Centered Navy Pill Title */}
      <div className="relative z-10 -mt-4 flex justify-center px-3">
        <h4 className="rounded-full bg-navy px-5 py-1.5 font-display text-sm font-extrabold text-white shadow-sm sm:text-base">
          {route.label}
        </h4>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between px-4 pt-3.5 pb-4 text-center">
        <p className="text-sm leading-relaxed font-medium text-charcoal/85">
          {route.subtitle}
        </p>

        <div className="mt-4 flex flex-col gap-1.5 border-t border-gold-border/50 pt-3.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-crimson sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
            <span>Enquire Now</span>
          </a>

          {onSelectDestinationForForm && (
            <button
              type="button"
              onClick={() => onSelectDestinationForForm(route.destination)}
              className="inline-flex min-h-[32px] w-full items-center justify-center rounded-lg px-2 py-1 text-xs font-bold text-navy/80 transition-colors hover:bg-white hover:text-crimson"
            >
              Use in Enquiry Form
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
