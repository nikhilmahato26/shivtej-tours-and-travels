import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Car, Compass, Landmark, MapPin, Shield } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { SITE_MEDIA } from '@/data/media';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string, path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateSection,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const features = [
    {
      label: 'Pilgrimage Tours',
      icon: Landmark,
    },
    {
      label: 'Family Travel',
      icon: Compass,
    },
    {
      label: 'Outstation Car Rentals',
      icon: Car,
    },
  ];

  const handleAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    path: string,
  ) => {
    e.preventDefault();
    onNavigateSection(sectionId, path);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy-dark text-ivory"
    >
      {/* Background Hero Visual */}
      <div className="absolute inset-0">
        <img
          src={SITE_MEDIA.heroHighway}
          alt="Comfortable touring vehicle cruising along a scenic sunlit Indian highway from Solapur"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        {/* Layered Editorial Scrim for Crisp 4.5:1+ Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-navy-dark/30"
        />
      </div>

      {/* Subtle Route Accent Arc */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-20"
        viewBox="0 0 600 600"
        fill="none"
      >
        <path
          d="M120 560C220 400 320 310 560 120"
          stroke="#C49A45"
          strokeWidth="1.5"
          strokeDasharray="8 8"
        />
        <circle cx="560" cy="120" r="6" fill="#D96416" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Small Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/80 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-gold-light uppercase backdrop-blur-xs"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-saffron"
            />
            <span>YOUR JOURNEY, OUR PRIORITY</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            id="hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-ivory sm:text-5xl lg:text-6xl"
          >
            Explore More.
            <span className="mt-1 block text-gold-light">
              Travel Comfortably.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
          >
            From Solapur to pilgrimage destinations, family holidays and
            outstation journeys, ShivTej Tours and Travels makes every journey
            comfortable and convenient.
          </motion.p>

          {/* Brand Highlight */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-ivory backdrop-blur-xs"
          >
            <MapPin className="h-4 w-4 text-saffron" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.brandHighlight}</span>
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#enquiry-form"
              onClick={(e) => handleAction(e, 'enquiry-form', '/book')}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-saffron px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:bg-saffron-hover hover:shadow-xl"
            >
              <span>Plan Your Journey</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#fleet"
              onClick={(e) => handleAction(e, 'fleet', '/fleet')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-ivory/35 bg-white/10 px-6 py-3.5 text-base font-semibold text-ivory backdrop-blur-xs transition-all hover:border-gold-light hover:bg-white/15"
            >
              <span>Explore Our Fleet</span>
            </a>
          </motion.div>

          {/* Compact Feature Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3"
          >
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-navy/65 px-4 py-3 backdrop-blur-xs"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-saffron/20 text-saffron">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ivory">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Subtle Bottom Route Ribbon */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 hidden items-center justify-between gap-4 rounded-2xl border border-white/10 bg-navy-dark/70 px-5 py-3 text-xs text-ivory/75 backdrop-blur-md lg:flex"
        >
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>
              Starting from <strong className="text-ivory">Solapur, Maharashtra</strong> to
              Akkalkot · Tuljapur · Pandharpur · Ganagapur · Kolhapur · Pune · Hyderabad &amp; All India
            </span>
          </div>
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="shrink-0 font-bold text-gold-light transition-colors hover:text-saffron"
          >
            {BUSINESS_CONFIG.phoneDisplay}
          </a>
        </motion.div>
      </div>
    </section>
  );
};
