import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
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
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-sand-border/90 bg-ivory/95 shadow-sm backdrop-blur-md'
          : 'border-b border-sand-border/50 bg-ivory/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Identity */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, 'home', '/')}
          className="rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-saffron"
          aria-label={`${BUSINESS_CONFIG.name} Home`}
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Center: Desktop Navigation */}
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
                className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-saffron'
                    : 'text-charcoal hover:bg-ivory-deep/70 hover:text-navy'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-saffron"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CTAs + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="hidden items-center gap-2 rounded-xl border border-navy/20 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy shadow-xs transition-all hover:border-navy hover:bg-navy hover:text-ivory md:inline-flex"
            aria-label={`Call Now at ${BUSINESS_CONFIG.phoneDisplay}`}
          >
            <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href="#enquiry-form"
            onClick={handleBookClick}
            className="hidden rounded-xl bg-saffron px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-saffron-hover hover:shadow-md sm:inline-flex"
          >
            Book Your Trip
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sand-border bg-white text-navy transition-colors hover:bg-ivory-deep lg:hidden"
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
            className="overflow-hidden border-t border-sand-border bg-ivory lg:hidden"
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
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-saffron-soft text-saffron'
                        : 'text-navy hover:bg-ivory-deep/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-saffron"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-sand-border pt-3.5 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-ivory"
                >
                  <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
                </a>

                <a
                  href="#enquiry-form"
                  onClick={handleBookClick}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-saffron px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-saffron-hover"
                >
                  Book Your Trip
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
