import React from 'react';
import { BUSINESS_CONFIG } from '@/config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Displays the official business logo configured in `BUSINESS_CONFIG.branding.logoSrc`,
 * paired with the ShivTej Tours and Travels wordmark.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const { branding, name, wordmarkUpper } = BUSINESS_CONFIG;
  const isDarkBg = variant === 'dark';

  if (branding.logoSrc) {
    return (
      <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
        <span
          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xs ${
            isDarkBg
              ? 'h-12 w-12 border border-gold/50 p-0.5'
              : 'h-11 w-11 border border-gold/40 p-0.5 sm:h-12 sm:w-12'
          }`}
        >
          <img
            src={branding.logoSrc}
            alt={branding.logoAlt || name}
            className="h-full w-full rounded-lg object-contain"
          />
        </span>

        {!compact && (
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-xs font-extrabold tracking-[0.05em] sm:text-sm md:text-[15px] ${
                isDarkBg ? 'text-ivory' : 'text-navy'
              }`}
            >
              {wordmarkUpper}
            </span>
            <span
              className={`mt-1 text-[10px] font-medium tracking-[0.14em] uppercase ${
                isDarkBg ? 'text-gold-light/90' : 'text-slate-muted'
              }`}
            >
              Solapur · Tours &amp; Car Rentals
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
          isDarkBg
            ? 'border-gold/35 bg-navy-light text-saffron'
            : 'border-navy/15 bg-navy text-saffron shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-6 w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 25.5C10.5 18 16.5 14 23.5 12C26 11.3 28.5 11 30.5 11"
            stroke="#D96416"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M9 28.5C14 23.5 20.5 21 28.5 20.5"
            stroke="#C49A45"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <circle cx="28" cy="11.5" r="3" fill="#D96416" stroke="#FAF8F3" strokeWidth="1.4" />
          <circle cx="7.5" cy="26.5" r="2.2" fill="#FAF8F3" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xs font-extrabold tracking-[0.06em] sm:text-sm md:text-[15px] ${
            isDarkBg ? 'text-ivory' : 'text-navy'
          }`}
        >
          {wordmarkUpper}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.16em] uppercase ${
              isDarkBg ? 'text-gold-light/85' : 'text-slate-muted'
            }`}
          >
            Solapur · Tours &amp; Car Rentals
          </span>
        )}
      </span>
    </span>
  );
};
