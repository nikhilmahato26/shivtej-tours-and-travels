import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SITE_MEDIA } from '@/data/media';

interface PageHeaderBannerProps {
  title: string;
  breadcrumbLabel: string;
  headingId?: string;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  title,
  breadcrumbLabel,
  headingId,
}) => {
  return (
    <div className="relative overflow-hidden bg-ivory-deep pt-10 pb-14 sm:pt-12 sm:pb-16">
      {/* Scenic Sunlit Hills Backdrop */}
      <img
        src={SITE_MEDIA.hillsSunrise}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />

      {/* Bright Center Veil for Clean Navy Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/80 to-white/60"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2
          id={headingId}
          className="font-display text-3xl font-extrabold italic tracking-tight text-navy sm:text-4xl lg:text-[2.6rem]"
        >
          {title}
        </h2>

        {/* Crimson Swoosh Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 14"
          className="mx-auto mt-1.5 h-3 w-44 sm:w-52"
          fill="none"
        >
          <path
            d="M4 11C62 2 158 2 216 9"
            stroke="#D61F26"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-navy sm:text-sm">
          <span>Home</span>
          <ChevronRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
          <span>{breadcrumbLabel}</span>
        </div>
      </div>

      {/* Gentle White Arch Bottom Edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 -bottom-px left-0 h-7 w-full sm:h-10"
      >
        <path
          d="M0,46 Q720,-12 1440,46 L1440,54 L0,54 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
