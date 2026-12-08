import React from 'react';
import { BUSINESS_CONFIG } from '@/config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Displays the official ShivTej Tours & Travels emblem alongside the two-tone
 * wordmark matching the client's visual brand guidelines.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const { branding, name } = BUSINESS_CONFIG;
  const isDarkBg = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {branding.logoSrc && (
        <span
          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xs ${
            isDarkBg
              ? 'h-12 w-12 border border-gold/60 p-0.5'
              : 'h-11 w-11 border border-gold/70 p-0.5 sm:h-12 sm:w-12'
          }`}
        >
          <img
            src={branding.logoSrc}
            alt={branding.logoAlt || name}
            className="h-full w-full rounded-lg object-contain"
          />
        </span>
      )}

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-extrabold tracking-tight sm:text-base md:text-[18px]">
            <span className={isDarkBg ? 'text-white' : 'text-navy'}>
              ShivTej{' '}
            </span>
            <span
              className={`italic ${
                isDarkBg ? 'text-gold' : 'text-crimson'
              }`}
            >
              Tours &amp; Travels
            </span>
          </span>
          <span
            className={`mt-1 text-[10px] font-semibold tracking-wide sm:text-[11px] ${
              isDarkBg ? 'text-ivory/80' : 'text-navy/80'
            }`}
          >
            Solapur • Tours, Travels &amp; Car Rental Services
          </span>
        </span>
      )}
    </span>
  );
};
