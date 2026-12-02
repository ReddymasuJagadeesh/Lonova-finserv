import { ArrowRight, Calculator, Compass, FileCheck2, Landmark, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs, DemoNotice } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const JOURNEY = [
  {
    icon: Compass,
    step: 'Step 01',
    title: 'Explore Loan Categories',
    detail: 'Match your financial need—personal liquidity, MSME working capital, housing, vehicle, education, or property equity—to the right credit structure.',
    actionLabel: 'Browse All 6 Loans',
    actionTo: '/#loan-products',
  },
  {
    icon: Calculator,
    step: 'Step 02',
    title: 'Model Monthly EMIs & Total Cost',
    detail: 'Adjust loan principal, annual rate, and tenure sliders to inspect exact reducing-balance EMIs and cumulative interest before speaking to lenders.',
    actionLabel: 'Open EMI Calculator',
    actionTo: '/emi-calculator',
  },
  {
    icon: Scale,
    step: 'Step 03',
    title: 'Compare Illustrative Terms & Check FOIR',
    detail: 'Weigh APR, processing fees, and lock-in conditions across bank and NBFC tiers, then run our zero-PAN eligibility demo.',
    actionLabel: 'Compare Sample Offers',
    actionTo: '/compare-loans',
  },
  {
    icon: Landmark,
    step: 'Step 04',
    title: 'Proceed to Your Chosen Regulated Lender',
    detail: 'Approach your selected bank or RBI-registered NBFC directly with organized KYC and income proofs, and review their Key Fact Statement (KFS).',
    actionLabel: 'Review Document Guides',
    actionTo: '/resources',
  },
];

export default function HowItWorksPage() {
  useDocumentMeta({
    title: 'How It Works — Borrower Discovery Journey | Lonova Finserv',
    description:
      'See how Lonova Finserv guides borrowers from loan category discovery and EMI modeling to informed lender evaluation.',
    canonicalPath: '/how-it-works',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            Transparent Process
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            How Lonova Finserv Works
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            A calm, four-step framework designed to prepare borrowers with financial clarity before formal credit applications.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'How It Works' }]} />

        <DemoNotice title="Marketplace Showcase Role" className="mb-10">
          Lonova Finserv provides educational tools and illustrative comparisons. We never submit applications on your behalf without consent, and final lending decisions rest solely with regulated lenders.
        </DemoNotice>

        <div className="space-y-6">
          {JOURNEY.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.step}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card md:flex-row md:items-center sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">{item.step}</span>
                    <h2 className="mt-1 font-display text-xl font-bold text-brand-navy">{item.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-muted">{item.detail}</p>
                  </div>
                </div>
                <Link
                  to={item.actionTo}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-12 rounded-3xl bg-brand-navy p-8 text-white">
          <div className="flex items-start gap-4">
            <FileCheck2 className="mt-1 h-7 w-7 shrink-0 text-brand-mint" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-bold">Checklist Before Signing Any Loan Agreement</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
                Always verify the regulated lender’s name, exact Annual Percentage Rate (APR), processing & stamp charges, prepayment lock-in period, cooling-off window, and grievance redressal contact inside the Key Fact Statement (KFS).
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
