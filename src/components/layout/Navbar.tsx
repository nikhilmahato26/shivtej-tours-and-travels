import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { NAV_ITEMS } from '@/data/travelData';
import { BrandLogo } from '@/components/common/BrandLogo';

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string, path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    path: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== path) {
      navigate(path);
    }
    onNavigateSection(sectionId, path);
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/book') {
      navigate('/book');
    }
    onNavigateSection('enquiry-form', '/book');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
        scrolled
          ? 'border-b border-sand-border shadow-sm'
          : 'border-b border-sand-border/80'
      }`}
    >
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Official Emblem + Two-Tone Wordmark */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, 'home', '/')}
          className="rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-crimson"
          aria-label={`${BUSINESS_CONFIG.name} Home`}
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Center: Desktop Navigation with Royal Blue Active Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-navy text-white shadow-xs'
                    : 'text-navy hover:bg-ivory-deep hover:text-crimson'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Call Now + Book Your Trip CTAs */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="hidden items-center gap-1.5 rounded-xl border border-navy/25 bg-white px-3.5 py-2 text-sm font-bold text-navy shadow-xs transition-all hover:border-navy hover:bg-ivory-deep md:inline-flex"
            aria-label={`Call Now at ${BUSINESS_CONFIG.phoneDisplay}`}
          >
            <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href="#enquiry-form"
            onClick={handleBookClick}
            className="hidden items-center gap-1.5 rounded-xl bg-crimson px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-crimson-hover hover:shadow-md sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Your Trip</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sand-border bg-ivory-deep text-navy transition-colors hover:bg-sand-border/60 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, height: 'auto' }
            }
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-sand-border bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-3 pb-5 sm:px-6"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id, item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-bold transition-colors ${
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-navy hover:bg-ivory-deep'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-gold"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-sand-border pt-3.5 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-ivory-deep"
                >
                  <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
                </a>

                <a
                  href="#enquiry-form"
                  onClick={handleBookClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-crimson px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-crimson-hover"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book Your Trip</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
