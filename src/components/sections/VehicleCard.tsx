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

  const specLine =
    vehicle.id === 'sedan-4-plus-1' ||
    vehicle.id === 'suv-6-plus-1' ||
    vehicle.id === 'muv-6-plus-1'
      ? `${vehicle.name} · ${vehicle.modelSubtitle}`
      : `${vehicle.name} (${vehicle.capacityLabel})`;

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-border bg-white shadow-(--shadow-card) transition-shadow hover:border-gold hover:shadow-(--shadow-card-hover)"
    >
      {/* Image Frame */}
      <div className="relative aspect-16/10 overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.fleet[vehicle.imageKey]}
          alt={vehicle.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle A/c & Non A/c Tag */}
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-gold-border bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-xs">
          <Snowflake className="h-3 w-3 text-crimson" aria-hidden="true" />
          <span>{vehicle.acLabel}</span>
        </span>
      </div>

      {/* Overlapping Navy + Gold Pills (Signature Fleet Style) */}
      <div className="relative z-10 -mt-4 mx-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <span className="rounded-full bg-navy px-4 py-1.5 font-display text-xs font-extrabold text-white shadow-sm sm:text-sm">
          {vehicle.badgeTitle}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1.5 text-xs font-extrabold text-navy shadow-sm sm:text-sm">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{vehicle.capacityLabel}</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between px-5 pt-4 pb-5 text-center">
        <div>
          <p className="text-xs font-bold tracking-wide text-crimson uppercase">
            {specLine}
          </p>

          {description && (
            <p className="mt-2 text-sm leading-relaxed font-medium text-charcoal/85">
              {description}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-gold-border/50 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-crimson"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
            <span>Enquire Now</span>
          </a>

          {onSelectVehicleForForm && (
            <button
              type="button"
              onClick={() => onSelectVehicleForForm(formPreferenceValue)}
              className="inline-flex min-h-[34px] w-full items-center justify-center rounded-lg px-3 py-1 text-xs font-bold text-navy/80 transition-colors hover:bg-cream hover:text-crimson"
            >
              Select in Enquiry Form
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
