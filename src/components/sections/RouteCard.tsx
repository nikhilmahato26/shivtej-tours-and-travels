import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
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
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-(--shadow-card) transition-shadow hover:border-gold/50 hover:shadow-(--shadow-card-hover)"
    >
      {/* Destination Photo */}
      <div className="relative aspect-4/3 overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.destinations[route.imageKey]}
          alt={route.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/15 to-transparent"
        />

        {/* Category Pill */}
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-navy/85 px-3 py-1 text-[11px] font-bold tracking-wider text-gold-light uppercase backdrop-blur-xs">
          {route.category}
        </span>

        {/* Starting Location Badge */}
        <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between text-xs font-semibold text-ivory">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-navy-dark/75 px-2.5 py-1 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
            <span>From {route.origin}</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-muted">
            <span>{route.origin}</span>
            <ArrowRight className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
            <span className="text-saffron">{route.destination}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-extrabold text-navy">
            {route.label}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-muted">
            {route.subtitle}
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-sand-border/70 pt-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-saffron"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Enquire for This Route</span>
          </a>

          {onSelectDestinationForForm && (
            <button
              type="button"
              onClick={() => onSelectDestinationForForm(route.destination)}
              className="inline-flex min-h-[36px] w-full items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold text-navy/80 transition-colors hover:bg-ivory-deep hover:text-navy"
            >
              Use in Enquiry Form
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
