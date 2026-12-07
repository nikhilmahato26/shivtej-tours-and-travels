import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users } from 'lucide-react';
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
  formPreferenceValue: VehiclePreferenceOption;
  onSelectVehicleForForm?: (preference: VehiclePreferenceOption) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  categoryName,
  formPreferenceValue,
  onSelectVehicleForForm,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(
    buildVehicleWhatsAppMessage(vehicle.name, categoryName),
  );

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-(--shadow-card) transition-shadow hover:border-gold/60 hover:shadow-(--shadow-card-hover)"
    >
      {/* Consistent 16:10 Image Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.fleet[vehicle.imageKey]}
          alt={vehicle.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-navy/85 px-3 py-1 text-[11px] font-bold tracking-wider text-gold-light uppercase backdrop-blur-xs">
          {categoryName}
        </span>

        {vehicle.capacityLabel && (
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-saffron px-2.5 py-1 text-xs font-bold text-white shadow-xs">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{vehicle.capacityLabel}</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-slate-muted uppercase">
            {categoryName}
          </p>
          <h4 className="mt-1 font-display text-lg font-extrabold text-navy">
            {vehicle.name}
          </h4>
          {vehicle.capacityLabel && (
            <p className="mt-1.5 text-xs font-semibold text-saffron">
              Available Capacity: {vehicle.capacityLabel}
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
