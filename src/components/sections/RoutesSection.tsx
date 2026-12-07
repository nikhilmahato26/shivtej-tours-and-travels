import React, { useState } from 'react';
import { MAIN_ROUTES } from '@/data/travelData';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { RouteCard } from './RouteCard';

interface RoutesSectionProps {
  onSelectDestinationForForm?: (destination: string) => void;
}

type RouteFilter = 'All' | 'Pilgrimage' | 'Outstation' | 'Pan-India';

export const RoutesSection: React.FC<RoutesSectionProps> = ({
  onSelectDestinationForForm,
}) => {
  const [filter, setFilter] = useState<RouteFilter>('All');

  const filteredRoutes =
    filter === 'All'
      ? MAIN_ROUTES
      : MAIN_ROUTES.filter((route) => route.category === filter);

  const filterTabs: RouteFilter[] = ['All', 'Pilgrimage', 'Outstation', 'Pan-India'];

  return (
    <section
      id="routes"
      aria-labelledby="routes-heading"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Main Travel Routes"
          headingId="routes-heading"
          title="Popular Journeys from Solapur"
          subtitle="Explore popular travel routes from Solapur with ShivTej Tours and Travels."
        />

        {/* Route Category Filter */}
        <div
          role="tablist"
          aria-label="Filter travel routes by type"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all sm:text-sm ${
                  active
                    ? 'border-navy bg-navy text-ivory shadow-xs'
                    : 'border-sand-border bg-white text-charcoal hover:border-saffron hover:text-saffron'
                }`}
              >
                {tab === 'All' ? 'All 8 Routes' : tab}
              </button>
            );
          })}
        </div>

        <StaggerContainer
          key={filter}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredRoutes.map((route) => (
            <StaggerItem key={route.id} className="h-full">
              <RouteCard
                route={route}
                onSelectDestinationForForm={onSelectDestinationForForm}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
