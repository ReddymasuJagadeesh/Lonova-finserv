import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LOAN_PRODUCTS } from '../../data/loans';
import { LoanIconBadge } from '../common/CommonUi';

export function Navbar({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [loansOpen, setLoansOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setLoansOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLoansOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLoansOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'text-brand-deepLavender font-semibold' : 'text-brand-ink/85 hover:text-brand-antiqueGold'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border-brand-lavenderPrimary/40 bg-white/95 shadow-card backdrop-blur-md'
            : 'border-white/80 bg-white/85 shadow-card backdrop-blur-md'
        }`}
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 focus-visible:rounded-xl" aria-label="Lonova Finserv Home">
          <img src="/logo.svg" alt="Lonova Finserv mark" className="h-9 w-9 rounded-xl shadow-sm" />
          <div className="leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-brand-navy">Lonova</span>
            <span className="ml-1 font-display text-lg font-semibold text-brand-deepLavender">Finserv</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setLoansOpen(true)}
            onMouseLeave={() => setLoansOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLoansOpen((prev) => !prev)}
              aria-expanded={loansOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors ${
                pathname.startsWith('/loans/')
                  ? 'font-semibold text-brand-deepLavender'
                  : 'text-brand-ink/85 hover:text-brand-antiqueGold'
              }`}
            >
              <span>Loans</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${loansOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {loansOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-0 top-full mt-2 w-[540px] rounded-3xl border border-brand-lavenderSurface bg-white p-4 text-brand-ink shadow-2xl"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {LOAN_PRODUCTS.map((loan) => (
                      <Link
                        key={loan.slug}
                        to={`/loans/${loan.slug}`}
                        onClick={() => setLoansOpen(false)}
                        className="group flex items-start gap-3 rounded-2xl p-2.5 transition-colors hover:bg-brand-softLavender"
                      >
                        <LoanIconBadge slug={loan.slug} size="sm" />
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-brand-ink group-hover:text-brand-deepLavender">
                            {loan.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-brand-muted">{loan.illustrativeRateRange}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-brand-lavenderSurface px-2 pt-3 text-xs">
                    <span className="text-brand-muted">Not sure which fits? Check indicative eligibility.</span>
                    <Link
                      to="/loan-eligibility"
                      onClick={() => setLoansOpen(false)}
                      className="inline-flex items-center gap-1 font-semibold text-brand-deepLavender hover:text-brand-antiqueGold"
                    >
                      Eligibility Demo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/emi-calculator" className={navLinkClass}>
            Loan Calculator
          </NavLink>
          <NavLink to="/compare-loans" className={navLinkClass}>
            Loan Comparison
          </NavLink>
          <NavLink to="/about-us" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/resources" className={navLinkClass}>
            Resources
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search loans and guides"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-lavenderSurface bg-brand-softLavender text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-deepLavender"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link
            to="/loan-eligibility"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-deepLavender to-brand-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-navy-glow lg:inline-flex"
          >
            <span>Apply Now</span>
            <ArrowRight className="h-4 w-4 text-brand-goldLight" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-deepLavender text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-h-[80vh] max-w-7xl overflow-y-auto rounded-2xl border border-brand-lavenderSurface bg-white text-brand-ink shadow-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <Link to="/" className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-softLavender">
                Home
              </Link>

              <div className="rounded-xl bg-brand-softLavender p-2">
                <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Loan Categories
                </p>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {LOAN_PRODUCTS.map((loan) => (
                    <Link
                      key={loan.slug}
                      to={`/loans/${loan.slug}`}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-brand-ink hover:bg-white"
                    >
                      <LoanIconBadge slug={loan.slug} size="sm" />
                      <span>{loan.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1 pt-1">
                <Link to="/emi-calculator" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  EMI Calculator
                </Link>
                <Link to="/compare-loans" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  Loan Comparison
                </Link>
                <Link to="/loan-eligibility" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  Eligibility Demo
                </Link>
                <Link to="/how-it-works" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  How It Works
                </Link>
                <Link to="/about-us" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  About Us
                </Link>
                <Link to="/partners" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  Our Partners
                </Link>
                <Link to="/resources" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  Resources
                </Link>
                <Link to="/faq" className="rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-softLavender">
                  FAQ
                </Link>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Link
                  to="/contact"
                  className="rounded-xl border border-brand-lavenderSurface px-4 py-3 text-center text-sm font-semibold text-brand-ink hover:bg-brand-softLavender"
                >
                  Contact Us
                </Link>
                <Link
                  to="/loan-eligibility"
                  className="rounded-xl bg-brand-deepLavender px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-navy"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
