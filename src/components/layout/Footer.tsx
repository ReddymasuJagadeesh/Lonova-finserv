import { Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import bgSilkPlum from '../../assets/images/bg-silk-plum.webp';
import { LOAN_PRODUCTS } from '../../data/loans';
import { FloatingSymbol } from '../animations/ScrollStorytelling';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-brand-gold/30 bg-brand-navy text-white">
      {/* Deep Plum & Champagne Gold Silk Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={bgSilkPlum}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#622A83]/92 via-[#492066]/90 to-[#30183F]/96" />
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-56 w-full opacity-50">
          <path
            d="M-30,170 C280,60 620,230 980,100 C1180,30 1340,110 1480,65"
            fill="none"
            stroke="#D4AF65"
            strokeWidth="1.8"
            strokeOpacity="0.45"
          />
        </svg>
        <FloatingSymbol
          symbol="₹"
          duration={6}
          className="absolute left-8 top-10 font-display text-6xl font-extrabold text-brand-gold/[0.08]"
        />
        <FloatingSymbol
          symbol="%"
          duration={7}
          className="absolute right-12 bottom-20 font-display text-6xl font-extrabold text-brand-lavenderPrimary/[0.08]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src="/logo.svg" alt="Lonova Finserv" className="h-9 w-9 rounded-xl border border-brand-gold/30" />
              <span className="font-display text-xl font-bold tracking-tight">
                Lonova <span className="font-medium text-brand-mint">Finserv</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-lavenderSurface/80">
              A modern loan discovery, financial calculator, and educational comparison showcase built to help borrowers evaluate credit clearly before speaking with regulated lenders.
            </p>
            <div className="mt-5 space-y-2 text-xs text-brand-lavenderSurface/80">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-mint" aria-hidden="true" />
                <span>showcase@lonovafinserv.example (Demo Contact)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-mint" aria-hidden="true" />
                <span>+91 00000 00000 (Illustrative Desk)</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-mint" aria-hidden="true" />
                <span>Bengaluru & Mumbai Showcase Operations</span>
              </p>
            </div>
          </div>

          {/* Loan Products */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Loan Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-lavenderSurface/80">
              {LOAN_PRODUCTS.map((loan) => (
                <li key={loan.slug}>
                  <Link to={`/loans/${loan.slug}`} className="transition-colors hover:text-white">
                    {loan.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Tools & Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-lavenderSurface/80">
              <li><Link to="/emi-calculator" className="hover:text-white">EMI Calculator</Link></li>
              <li><Link to="/compare-loans" className="hover:text-white">Loan Comparison</Link></li>
              <li><Link to="/loan-eligibility" className="hover:text-white">Eligibility Demo</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/partners" className="hover:text-white">Our Partners</Link></li>
              <li><Link to="/resources" className="hover:text-white">Financial Resources</Link></li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-mint">
              Support & Compliance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-lavenderSurface/80">
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white">Frequently Asked Questions</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-white">Financial & Regulatory Disclaimer</Link></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-brand-gold/30 bg-white/5 px-3 py-1 text-brand-goldLight">LinkedIn (Demo)</span>
              <span className="rounded-full border border-brand-gold/30 bg-white/5 px-3 py-1 text-brand-goldLight">X / Twitter (Demo)</span>
            </div>
          </div>
        </div>

        {/* Compliance Banner */}
        <div className="mt-10 rounded-2xl border border-brand-gold/25 bg-white/5 p-4 text-xs leading-relaxed text-brand-lavenderSurface/85 backdrop-blur-sm">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-mint" aria-hidden="true" />
            <p>
              <strong className="text-white">Regulatory & Showcase Disclosure:</strong> Lonova Finserv is an educational fintech showcase and is not a bank, NBFC, or licensed direct lender. All interest rates, APR examples, lender names, eligibility assessments, and customer stories shown across this website are illustrative demonstrations only. Final sanction, interest rates, fees, and terms are determined solely by regulated lending institutions after independent KYC and credit underwriting.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-brand-lavenderPrimary/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lonova Finserv Showcase. All rights reserved.</p>
          <p>Designed for financial clarity · Static frontend demonstration</p>
        </div>
      </div>
    </footer>
  );
}
