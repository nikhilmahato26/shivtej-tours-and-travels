import React from 'react';
import type { TrustHighlightItem } from '@/types/travel';
import { ServiceLucideIcon } from './IconMap';

interface TrustRibbonProps {
  items: readonly TrustHighlightItem[];
}

export const TrustRibbon: React.FC<TrustRibbonProps> = ({ items }) => {
  return (
    <div className="relative overflow-hidden bg-navy py-5 text-white shadow-sm sm:py-6">
      {/* Subtle Top & Bottom Gold Trim Bars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold/80 via-gold to-gold/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gold/60"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${
            items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
          } lg:divide-x lg:divide-white/20`}
        >
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 lg:justify-center lg:px-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <ServiceLucideIcon name={item.icon} className="h-5 w-5" />
              </span>
              <span className="text-xs leading-snug font-bold text-white sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
