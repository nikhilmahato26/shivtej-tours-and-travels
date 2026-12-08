import React, { useState } from 'react';
import {
  DESTINATIONS_TRUST_HIGHLIGHTS,
  MAIN_ROUTES,
} from '@/data/travelData';
import { PageHeaderBanner } from '@/components/common/PageHeaderBanner';
import { TrustRibbon } from '@/components/common/TrustRibbon';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { RouteCard } from './RouteCard';

interface DestinationsSectionProps {
  onSelectDestinationForForm?: (destination: string) => void;
}

type RouteFilter = 'All' | 'Pilgrimage' | 'Outstation' | 'Pan-India';

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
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
      id="destinations"
      aria-labelledby="destinations-heading"
      className="scroll-mt-20 bg-white"
    >
      {/* Anchor alias for /routes links */}
      <span id="routes" aria-hidden="true" />

      <PageHeaderBanner
        title="Our Destinations"
        breadcrumbLabel="Destinations"
        headingId="destinations-heading"
      />

      <div className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <RevealBlock className="mx-auto max-w-3xl text-center">
          <h3 className="font-display text-2xl font-extrabold italic tracking-tight text-navy sm:text-3xl lg:text-4xl">
            Discover Beautiful Destinations with{' '}
            <span className="text-crimson">ShivTej</span>
          </h3>
          <p className="mt-2.5 text-sm font-medium text-slate-muted sm:text-base">
            From holy pilgrimages to weekend getaways, we take you there
            comfortably and safely.
          </p>
        </RevealBlock>

        {/* Destination Category Filter */}
        <div
          role="tablist"
          aria-label="Filter destinations by category"
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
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
                    ? 'border-navy bg-navy text-white shadow-xs'
                    : 'border-gold-border bg-cream text-navy hover:border-crimson hover:text-crimson'
                }`}
              >
                {tab === 'All' ? 'All 8 Routes' : tab}
              </button>
            );
          })}
        </div>

        <StaggerContainer
          key={filter}
          className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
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

      <TrustRibbon items={DESTINATIONS_TRUST_HIGHLIGHTS} />
    </section>
  );
};
