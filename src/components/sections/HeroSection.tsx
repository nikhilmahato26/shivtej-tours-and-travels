import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { buildRouteWhatsAppMessage, buildWhatsAppUrl } from '@/config/business';
import { HERO_TRUST_HIGHLIGHTS, MAIN_ROUTES } from '@/data/travelData';
import { SITE_MEDIA } from '@/data/media';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { TrustRibbon } from '@/components/common/TrustRibbon';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string, path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateSection,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const quickDestinations = MAIN_ROUTES.slice(0, 7);

  const handleAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    path: string,
  ) => {
    e.preventDefault();
    onNavigateSection(sectionId, path);
  };

  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-white">
      {/* Main Hero Scenic Sunrise Stage */}
      <div className="relative overflow-hidden bg-ivory-deep">
        <img
          src={SITE_MEDIA.hillsSunrise}
          alt="Sunlit green mountain highway sunrise view for ShivTej Tours and Travels"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Sunlit Bright Left-to-Right Scrim so Navy & Crimson Text Stay High-Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/35 lg:via-white/75 lg:to-navy-dark/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-dark/25 via-transparent to-white/40"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.4 }}
                className="inline-flex items-center rounded-full border border-gold-border bg-cream px-4 py-1.5 text-xs font-extrabold tracking-wide text-navy shadow-xs sm:text-sm"
              >
                Comfortable • Safe • Reliable Travel
              </motion.div>

              <motion.h1
                id="hero-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]"
              >
                Every Journey,
                <span className="mt-1 block text-crimson italic">
                  A Happy Memory!
                </span>
              </motion.h1>

              {/* Golden Brush Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                className="mt-2 h-3 w-56 sm:w-72"
                fill="none"
              >
                <path
                  d="M3 10C75 2 195 2 277 9"
                  stroke="#F4B41A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-4 max-w-xl text-base leading-relaxed font-medium text-charcoal sm:text-lg"
              >
                Explore Solapur and beyond with ShivTej Tours &amp; Travels –
                for family trips, pilgrimage tours, holiday packages and car
                rental services with comfort, safety and trust.
              </motion.p>

              {/* Two Primary Reference CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href="#enquiry-form"
                  onClick={(e) => handleAction(e, 'enquiry-form', '/book')}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-crimson-hover hover:shadow-lg"
                >
                  <span>Book Your Trip Now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1FA84F] px-6 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-[#198C41] hover:shadow-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Right: Branded Fleet Showcase Trio (Swift Dzire, Ertiga, Tempo Traveller) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl border border-gold-border/80 bg-white/90 p-3 shadow-xl backdrop-blur-xs sm:p-4">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  <a
                    href="#fleet"
                    onClick={(e) => handleAction(e, 'fleet', '/fleet')}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-xs transition-transform hover:-translate-y-1"
                  >
                    <div className="aspect-4/3 shrink-0 overflow-hidden">
                      <img
                        src={SITE_MEDIA.fleet.dzire}
                        alt="ShivTej Swift Dzire Sedan 4+1"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-center bg-navy px-1.5 py-1.5 text-center">
                      <span className="block text-[11px] leading-tight font-bold text-white sm:text-xs">
                        Sedan 4+1
                      </span>
                    </div>
                  </a>

                  <a
                    href="#fleet"
                    onClick={(e) => handleAction(e, 'fleet', '/fleet')}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-xs transition-transform hover:-translate-y-1"
                  >
                    <div className="aspect-4/3 shrink-0 overflow-hidden">
                      <img
                        src={SITE_MEDIA.fleet.ertiga}
                        alt="ShivTej Maruti Ertiga SUV 6+1"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-center bg-navy px-1.5 py-1.5 text-center">
                      <span className="block text-[11px] leading-tight font-bold text-white sm:text-xs">
                        SUV 6+1
                      </span>
                    </div>
                  </a>

                  <a
                    href="#fleet"
                    onClick={(e) => handleAction(e, 'fleet', '/fleet')}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-sand-border bg-white shadow-xs transition-transform hover:-translate-y-1"
                  >
                    <div className="aspect-4/3 shrink-0 overflow-hidden">
                      <img
                        src={SITE_MEDIA.fleet.tempoTraveller}
                        alt="ShivTej Tempo Traveller 13-26 Seater"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-center bg-navy px-1.5 py-1.5 text-center">
                      <span className="block text-[11px] leading-tight font-bold text-white sm:text-xs">
                        Tempo Traveller
                      </span>
                    </div>
                  </a>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream px-3.5 py-2 text-xs font-semibold text-navy">
                  <span>
                    Also available: <strong>Innova Crysta</strong> ·{' '}
                    <strong>Force Cruiser</strong> ·{' '}
                    <strong>Force Urbania</strong> · <strong>Bus / Coach</strong>
                  </span>
                  <a
                    href="#fleet"
                    onClick={(e) => handleAction(e, 'fleet', '/fleet')}
                    className="font-extrabold text-crimson hover:underline"
                  >
                    View All 7 →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navy-Gold Trust Strip */}
      <TrustRibbon items={HERO_TRUST_HIGHLIGHTS} />

      {/* Popular Destinations Quick Strip */}
      <div className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Decorative Heading Divider */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <div
              aria-hidden="true"
              className="hidden h-0.5 flex-1 bg-gradient-to-r from-transparent to-gold sm:block"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-cream px-5 py-2 shadow-xs">
              <MapPin
                className="h-4 w-4 shrink-0 text-crimson"
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-extrabold italic text-navy sm:text-xl">
                Popular Destinations from Solapur
              </h2>
            </div>
            <div
              aria-hidden="true"
              className="hidden h-0.5 flex-1 bg-gradient-to-l from-transparent to-gold sm:block"
            />
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
            {quickDestinations.map((route) => (
              <a
                key={route.id}
                href={buildWhatsAppUrl(
                  buildRouteWhatsAppMessage(route.destination),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-sand-border bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-gold-border hover:shadow-md"
              >
                <div className="aspect-4/3 overflow-hidden bg-ivory-deep">
                  <img
                    src={SITE_MEDIA.destinations[route.imageKey]}
                    alt={route.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-navy px-2 py-2 text-center transition-colors group-hover:bg-crimson">
                  <span className="block truncate font-display text-xs font-extrabold text-white sm:text-sm">
                    {route.destination}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
