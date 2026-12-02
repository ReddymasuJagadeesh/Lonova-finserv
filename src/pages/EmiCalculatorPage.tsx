import { Calculator, CheckCircle2, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { EmiCalculatorWidget } from '../components/calculators/EmiCalculatorWidget';
import { Breadcrumbs, DemoNotice } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function EmiCalculatorPage() {
  useDocumentMeta({
    title: 'EMI Calculator & Amortization Schedule | Lonova Finserv',
    description:
      'Compute reducing-balance monthly EMIs, total interest payable, principal split, and year-by-year amortization across all loan types.',
    canonicalPath: '/emi-calculator',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Reducing-Balance EMI Planner
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Loan EMI Calculator
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Switch presets across Personal, Business, Home, Car, Education, and Property loans to inspect monthly EMIs and cumulative interest.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'EMI Calculator' }]} />

        <EmiCalculatorWidget showPresets showScheduleToggle />

        <ScrollReveal className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <TrendingDown className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-brand-navy">
                Practical Ways to Lower Total Interest Outflow
              </h2>
            </div>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-brand-muted">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                <span>
                  <strong className="text-brand-ink">Right-size your tenure:</strong> Choosing a 15-year or 20-year home loan instead of 30 years cuts cumulative interest dramatically while keeping equity building brisk.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                <span>
                  <strong className="text-brand-ink">Increase initial down payment:</strong> Every ₹1 Lakh added upfront eliminates multi-year compounding interest on that slice.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                <span>
                  <strong className="text-brand-ink">Verify prepayment rules:</strong> Floating-rate individual home loans typically carry zero foreclosure charges, making annual surplus prepayments highly effective.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy">Next Step: Affordability Check</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Pair your EMI simulation with our 5-step illustrative eligibility walkthrough to see how existing obligations affect borrowing room.
              </p>
              <DemoNotice title="Mathematical Reference" className="mt-4">
                Calculated values are rounded to the nearest rupee and exclude lender-specific GST, insurance, or stamp duty.
              </DemoNotice>
            </div>
            <Link
              to="/loan-eligibility"
              className="inline-flex w-fit items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-electric"
            >
              Run Eligibility Demo
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
