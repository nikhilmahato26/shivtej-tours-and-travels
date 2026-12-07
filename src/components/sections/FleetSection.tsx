import React, { useState } from 'react';
import { VEHICLE_CATEGORIES } from '@/data/travelData';
import type { VehiclePreferenceOption } from '@/types/travel';
import { SectionHeader } from '@/components/common/SectionHeader';
import { VehicleCategory } from './VehicleCategory';

interface FleetSectionProps {
  onSelectVehicleForForm?: (preference: VehiclePreferenceOption) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectVehicleForForm,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const displayedCategories =
    selectedCategoryId === 'all'
      ? VEHICLE_CATEGORIES
      : VEHICLE_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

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
          subtitle="From comfortable sedans to spacious group travel options, explore our range of vehicle categories."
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

        {/* Vehicle Categories List (balanced full-width sections) */}
        <div className="mt-10 space-y-7">
          {displayedCategories.map((category) => (
            <VehicleCategory
              key={category.id}
              category={category}
              onSelectVehicleForForm={onSelectVehicleForForm}
            />
          ))}
        </div>

        {/* Representative Media Disclaimer */}
        <p className="mt-8 text-center text-xs leading-relaxed text-slate-muted">
          Note: Vehicle photographs shown are representative of each vehicle
          category. Specific vehicle availability and travel arrangements are
          confirmed directly upon enquiry.
        </p>
      </div>
    </section>
  );
};
