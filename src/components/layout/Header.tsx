import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Menu, X } from 'lucide-react';
import { FIRM_INFO, NAV_LINKS } from '../../data/firmInfo';
import { FirmMonogram } from '../ui/FirmMonogram';

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-rule">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0 focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
          aria-label={`${FIRM_INFO.name} — Home`}
        >
          <FirmMonogram className="w-9 h-9 text-navy shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-[19px] font-bold text-navy tracking-tight">
              {FIRM_INFO.name}
            </span>
            <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold">
              {FIRM_INFO.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Horizontal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[13px] tracking-wide whitespace-nowrap transition-colors ${
                  isActive ? 'text-navy font-semibold' : 'text-ink/75 hover:text-navy font-medium'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-gradient-to-b from-[#C7A059] to-[#A67D38] px-4 py-2.5 text-xs font-semibold tracking-wide text-white border border-[#9E7733] hover:from-[#D0AB64] hover:to-[#9B722E] transition-all duration-200 gold-btn-shadow whitespace-nowrap"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book a Consultation</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-rule text-navy hover:border-gold transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-navy/60"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-ivory border-l border-rule shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-rule bg-white">
                  <div className="flex items-center gap-2.5">
                    <FirmMonogram className="w-8 h-8 text-navy" />
                    <div className="leading-tight">
                      <span className="block font-serif text-base font-bold text-navy">
                        {FIRM_INFO.name}
                      </span>
                      <span className="block text-[9px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
                        {FIRM_INFO.subtitle}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-navy hover:text-gold-dark rounded-md border border-rule cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="px-4 py-4 space-y-1">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-3 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-navy text-ivory'
                            : 'text-ink hover:bg-white hover:text-navy'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="p-5 bg-white border-t border-rule space-y-3">
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
                  Consultation Desk
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  {FIRM_INFO.officeHours}. {FIRM_INFO.appointmentNotice}
                </p>
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#C7A059] to-[#A67D38] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
