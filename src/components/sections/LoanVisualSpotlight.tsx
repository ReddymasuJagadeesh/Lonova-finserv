import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOAN_PRODUCTS } from '../../data/loans';
import type { LoanSlug } from '../../types/finance';
import { LOAN_VISUAL_IMAGES } from '../3d/LoanCategory3DWrapper';

const FRIENDLY_PROMPTS: Record<
  LoanSlug,
  { question: string; badge: string; overlayCaption: string; bullets: string[] }
> = {
  'personal-loan': {
    question: 'Need flexible cash without pledging property or gold?',
    badge: 'Wallet + ₹ Coins',
    overlayCaption: 'Quick digital check · Fixed monthly payment',
    bullets: ['No collateral needed', 'Fixed payments for 1 to 5 years', 'Compare total costs before applying'],
  },
  'business-loan': {
    question: 'Need money to grow your shop, stock, or business cash flow?',
    badge: 'Office + Growth Chart',
    overlayCaption: 'Built around GST & monthly business cash flow',
    bullets: ['Keep 100% ownership of your business', 'For inventory, equipment, or expansion', 'Clear checklist of tax & bank papers'],
  },
  'home-loan': {
    question: 'Planning to buy, build, or switch your family home loan?',
    badge: '3D Home + Brass Key',
    overlayCaption: 'Long-term housing comfort · Up to 30 years',
    bullets: ['Lower rates backed by your house', 'Spread payments over 5 to 30 years', 'See how extra payments save lakhs in interest'],
  },
  'car-loan': {
    question: 'Financing a new family car, electric vehicle, or used car?',
    badge: 'EV Car + Smart Key',
    overlayCaption: 'Predictable monthly car payments · 1 to 7 years',
    bullets: ['Covers new, EV & certified used cars', 'Fixed monthly payment that never surprises you', 'Compare dealer quotes vs bank terms'],
  },
  'education-loan': {
    question: 'Funding college or university tuition in India or abroad?',
    badge: 'Graduation Cap + Books',
    overlayCaption: 'Start full payments after your course finishes',
    bullets: ['Covers tuition, hostel, books & travel', 'Payment break during study years', 'Understand simple interest while studying'],
  },
  'loan-against-property': {
    question: 'Want a large loan at lower rates using property you already own?',
    badge: 'Property + Security Shield',
    overlayCaption: 'Keep living in or renting out your property',
    bullets: ['Much lower rates than unsecured loans', 'Higher amounts up to 15 years', 'Use for business, medical, or debt consolidation'],
  },
};

export function LoanVisualSpotlight() {
  const [selectedSlug, setSelectedSlug] = useState<LoanSlug>('personal-loan');
  const activeLoan = LOAN_PRODUCTS.find((l) => l.slug === selectedSlug) ?? LOAN_PRODUCTS[0];
  const prompt = FRIENDLY_PROMPTS[selectedSlug];

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-8 lg:p-10">
      {/* Category Pill Selector */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Interactive loan visual categories">
        {LOAN_PRODUCTS.map((loan) => {
          const isActive = loan.slug === selectedSlug;
          return (
            <button
              key={loan.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedSlug(loan.slug)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'bg-brand-surface text-brand-muted hover:bg-slate-200/70 hover:text-brand-ink'
              }`}
            >
              <span>{loan.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedSlug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
        >
          {/* Left Plain-English Explanation */}
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
              {activeLoan.name} · {activeLoan.category}
            </span>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug text-brand-navy sm:text-3xl">
              {prompt.question}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              {activeLoan.summary}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-brand-surface p-4 text-xs sm:text-sm">
              <div>
                <p className="text-brand-muted">Typical Interest Band</p>
                <p className="mt-0.5 font-display font-bold text-brand-navy">
                  {activeLoan.illustrativeRateRange.replace(' (Illustrative)', '')}
                </p>
              </div>
              <div>
                <p className="text-brand-muted">Typical Loan Amount</p>
                <p className="mt-0.5 font-display font-bold text-brand-navy">
                  {activeLoan.illustrativeAmountRange.replace(' (Illustrative)', '')}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-brand-ink">
              {prompt.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/loans/${activeLoan.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-electric"
              >
                Explore {activeLoan.shortName}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/emi-calculator"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary"
              >
                Check Monthly Payment
              </Link>
            </div>
          </div>

          {/* Right Bespoke Visual Stage */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-brand-lavenderPrimary/35 bg-brand-softLavender shadow-card">
              <img
                src={LOAN_VISUAL_IMAGES[selectedSlug]}
                alt={`${activeLoan.name} visual`}
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
