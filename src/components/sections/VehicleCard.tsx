import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Snowflake, Users } from 'lucide-react';
import type { VehicleOption, VehiclePreferenceOption } from '@/types/travel';
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface VehicleCardProps {
  vehicle: VehicleOption;
  categoryName: string;
  description?: string;
  formPreferenceValue: VehiclePreferenceOption;
  onSelectVehicleForForm?: (preference: VehiclePreferenceOption) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  categoryName,
  description,
  formPreferenceValue,
  onSelectVehicleForForm,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const detailSummary = [
    vehicle.modelSubtitle,
    vehicle.capacityLabel,
    vehicle.acLabel,
  ]
    .filter(Boolean)
    .join(', ');

  const whatsappUrl = buildWhatsAppUrl(
    buildVehicleWhatsAppMessage(vehicle.name, detailSummary),
  );

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-(--shadow-card) transition-shadow hover:border-gold/60 hover:shadow-(--shadow-card-hover)"
    >
      {/* Consistent 16:10 Image Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.fleet[vehicle.imageKey]}
          alt={vehicle.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Category Pill */}
        <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-navy/90 px-3 py-1 text-[11px] font-bold tracking-wider text-gold-light uppercase backdrop-blur-xs">
          {categoryName}
        </span>

        {/* Climate Option Pill */}
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-xs">
          <Snowflake className="h-3 w-3 text-saffron" aria-hidden="true" />
          <span>{vehicle.acLabel}</span>
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-saffron-soft px-2.5 py-1 text-xs font-bold text-saffron">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{vehicle.capacityLabel}</span>
            </span>

            <span className="text-xs font-semibold text-slate-muted">
              {vehicle.acLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-extrabold text-navy">
            {vehicle.name}
          </h3>

          {vehicle.modelSubtitle && (
            <p className="mt-1 text-sm font-semibold text-saffron">
              {vehicle.modelSubtitle}
            </p>
          )}

          {description && (
            <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
              {description}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-sand-border/70 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-saffron"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Enquire Now</span>
          </a>

          {onSelectVehicleForForm && (
            <button
              type="button"
              onClick={() => onSelectVehicleForForm(formPreferenceValue)}
              className="inline-flex min-h-[36px] w-full items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold text-navy/80 transition-colors hover:bg-ivory-deep hover:text-navy"
            >
              Select in Enquiry Form
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
