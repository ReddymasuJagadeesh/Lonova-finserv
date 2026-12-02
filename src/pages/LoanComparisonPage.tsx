import { ArrowRight, FileText, Info, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { ComparisonMatrix } from '../components/calculators/ComparisonMatrix';
import { Breadcrumbs } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function LoanComparisonPage() {
  useDocumentMeta({
    title: 'Compare Loan Offers (Illustrative) | Lonova Finserv',
    description:
      'Filter by loan category, sort by interest rate, tenure, or ticket size, and inspect illustrative APR and terms side by side.',
    canonicalPath: '/compare-loans',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Illustrative Comparison Engine
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Compare Loan Options and Understand the Costs
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Filter across six loan categories and three institution types. Compare rate bands, sample APR, processing fees, and conditions transparently.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Loan Comparison' }]} />

        <ComparisonMatrix />

        <ScrollReveal className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <FileText className="h-6 w-6 text-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-brand-navy">Check the Key Fact Statement</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              Regulated lenders in India issue a standardized KFS summarizing the exact APR, processing charges, and penal rules before execution.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <Info className="h-6 w-6 text-brand-mintDark" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-brand-navy">Headline Rate vs. All-In APR</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              A loan with a slightly lower interest rate but high upfront processing fee can carry a higher effective APR over short tenures.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-brand-navy p-6 text-white shadow-card">
            <div>
              <h2 className="font-display text-lg font-bold">Test Monthly Affordability</h2>
              <p className="mt-2 text-sm text-slate-300">
                Plug any illustrative rate from the table above into our reducing-balance EMI calculator.
              </p>
            </div>
            <Link
              to="/emi-calculator"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-mint hover:underline"
            >
              Open EMI Calculator <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
