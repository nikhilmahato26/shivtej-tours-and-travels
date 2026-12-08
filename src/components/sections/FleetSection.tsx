import React, { useState } from 'react';
import { Snowflake, Users } from 'lucide-react';
import { VEHICLE_CATEGORIES } from '@/data/travelData';
import type { VehiclePreferenceOption } from '@/types/travel';
import {
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import { SITE_MEDIA } from '@/data/media';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { VehicleCard } from './VehicleCard';
import { VehicleCategory } from './VehicleCategory';

interface FleetSectionProps {
  onSelectVehicleForForm?: (preference: VehiclePreferenceOption) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectVehicleForForm,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const selectedCategory = VEHICLE_CATEGORIES.find(
    (cat) => cat.id === selectedCategoryId,
  );

  const primaryCategories = VEHICLE_CATEGORIES.slice(0, 6);
  const flagshipCategory = VEHICLE_CATEGORIES[6];
  const flagshipVehicle = flagshipCategory?.vehicles[0];

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="bg-ivory-deep/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Fleet"
          headingId="fleet-heading"
          title="Choose the Right Vehicle for Your Journey"
          subtitle="From comfortable 4+1 sedans to Force Urbania and 30-50 seater buses, explore our A/c & Non A/c vehicle options."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicle categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            role="tab"
            type="button"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => setSelectedCategoryId('all')}
            className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all sm:text-sm ${
              selectedCategoryId === 'all'
                ? 'border-navy bg-navy text-ivory shadow-xs'
                : 'border-sand-border bg-white text-charcoal hover:border-saffron hover:text-saffron'
            }`}
          >
            All Categories
          </button>

          {VEHICLE_CATEGORIES.map((category) => {
            const active = selectedCategoryId === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all sm:text-sm ${
                  active
                    ? 'border-navy bg-navy text-ivory shadow-xs'
                    : 'border-sand-border bg-white text-charcoal hover:border-saffron hover:text-saffron'
                }`}
              >
                {category.categoryName}
              </button>
            );
          })}
        </div>

        {/* All 7 Fleet Cards (Balanced 6-card grid + Full-width Bus/Coach Card) OR Focused Category */}
        {selectedCategory ? (
          <div className="mt-10">
            <VehicleCategory
              category={selectedCategory}
              onSelectVehicleForForm={onSelectVehicleForForm}
            />
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            <StaggerContainer
              key="all-fleet-grid"
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {primaryCategories.map((category) => {
                const vehicle = category.vehicles[0];
                return (
                  <StaggerItem key={category.id} className="h-full">
                    <VehicleCard
                      vehicle={vehicle}
                      categoryName={category.categoryName}
                      description={category.description}
                      formPreferenceValue={category.formPreferenceValue}
                      onSelectVehicleForForm={onSelectVehicleForForm}
                    />
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {flagshipCategory && flagshipVehicle && (
              <RevealBlock>
                <article className="group overflow-hidden rounded-3xl border border-sand-border bg-white shadow-(--shadow-card) transition-shadow hover:border-gold/60 hover:shadow-(--shadow-card-hover)">
                  <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                    <div className="relative aspect-16/10 overflow-hidden bg-ivory-deep lg:col-span-6 lg:aspect-16/9">
                      <img
                        src={SITE_MEDIA.fleet[flagshipVehicle.imageKey]}
                        alt={flagshipVehicle.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-navy/90 px-3 py-1 text-[11px] font-bold tracking-wider text-gold-light uppercase backdrop-blur-xs">
                        {flagshipCategory.categoryName}
                      </span>
                      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-xs">
                        <Snowflake
                          className="h-3 w-3 text-saffron"
                          aria-hidden="true"
                        />
                        <span>{flagshipVehicle.acLabel}</span>
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-saffron-soft px-3 py-1 text-xs font-bold text-saffron">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{flagshipVehicle.capacityLabel}</span>
                          </span>
                          <span className="text-xs font-semibold text-slate-muted">
                            {flagshipVehicle.acLabel}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                          {flagshipVehicle.name}
                        </h3>

                        {flagshipVehicle.modelSubtitle && (
                          <p className="mt-1 text-sm font-semibold text-saffron">
                            {flagshipVehicle.modelSubtitle}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                          {flagshipCategory.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-3 border-t border-sand-border/70 pt-5 sm:flex-row sm:items-center">
                        <a
                          href={buildWhatsAppUrl(
                            buildVehicleWhatsAppMessage(
                              flagshipVehicle.name,
                              `${flagshipVehicle.capacityLabel}, ${flagshipVehicle.acLabel}`,
                            ),
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-saffron"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>Enquire Now</span>
                        </a>

                        {onSelectVehicleForForm && (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectVehicleForForm(
                                flagshipCategory.formPreferenceValue,
                              )
                            }
                            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/20 bg-ivory px-5 py-2.5 text-xs font-bold text-navy transition-colors hover:border-saffron hover:text-saffron"
                          >
                            Select in Enquiry Form
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            )}
          </div>
        )}

        {/* Fleet Note */}
        <p className="mt-8 text-center text-xs leading-relaxed text-slate-muted">
          Note: Select your preferred seating capacity and A/c or Non A/c option.
          Final vehicle availability and travel arrangements are confirmed directly
          upon enquiry.
        </p>
      </div>
    </section>
  );
};
