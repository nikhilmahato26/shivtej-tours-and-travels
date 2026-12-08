import React from 'react';
import type {
  VehicleCategory as VehicleCategoryType,
  VehiclePreferenceOption,
} from '@/types/travel';
import { RevealBlock } from '@/components/common/MotionPrimitives';
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { VehicleCard } from './VehicleCard';

interface VehicleCategoryProps {
  category: VehicleCategoryType;
  onSelectVehicleForForm?: (preference: VehiclePreferenceOption) => void;
}

export const VehicleCategory: React.FC<VehicleCategoryProps> = ({
  category,
  onSelectVehicleForForm,
}) => {
  const vehicle = category.vehicles[0];

  return (
    <RevealBlock className="rounded-3xl border border-sand-border bg-white/95 p-5 shadow-xs sm:p-8">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-navy/15 bg-ivory px-3 py-1 text-[11px] font-bold tracking-wider text-navy uppercase">
                Vehicle Category
              </span>
              {category.badgeText && (
                <span className="rounded-full border border-saffron/30 bg-saffron-soft px-3 py-1 text-xs font-bold text-saffron">
                  {category.badgeText}
                </span>
              )}
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {category.categoryName}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
              {category.description}
            </p>

            <div className="mt-5 rounded-2xl border border-sand-border/80 bg-ivory/70 p-4">
              <p className="text-xs font-bold tracking-wider text-slate-muted uppercase">
                Vehicle &amp; Configuration
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                {vehicle.name}
                {vehicle.modelSubtitle ? ` — ${vehicle.modelSubtitle}` : ''}
              </p>
              <p className="mt-1 text-xs font-semibold text-saffron">
                {vehicle.capacityLabel} · {vehicle.acLabel}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(
                buildVehicleWhatsAppMessage(
                  vehicle.name,
                  `${vehicle.capacityLabel}, ${vehicle.acLabel}`,
                ),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-navy/20 bg-ivory px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:border-saffron hover:bg-saffron hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Enquire {category.categoryName}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <VehicleCard
            vehicle={vehicle}
            categoryName={category.categoryName}
            formPreferenceValue={category.formPreferenceValue}
            onSelectVehicleForForm={onSelectVehicleForForm}
          />
        </div>
      </div>
    </RevealBlock>
  );
};
