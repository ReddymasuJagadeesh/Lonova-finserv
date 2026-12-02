import { ShieldCheck } from 'lucide-react';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { EligibilityWizard } from '../components/calculators/EligibilityWizard';
import { Breadcrumbs } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function EligibilityPage() {
  useDocumentMeta({
    title: 'Loan Eligibility Demo (Illustrative) | Lonova Finserv',
    description:
      'Walk through a 5-step non-binding loan eligibility demonstration using FOIR and income ratios without entering PAN or Aadhaar.',
    canonicalPath: '/loan-eligibility',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Non-Binding 5-Step Demonstration
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Illustrative Loan Eligibility Demo
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Understand how net monthly income, existing EMIs, and credit band shape indicative borrowing capacity—all locally in your browser.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Loan Eligibility Demo' }]} />

        <EligibilityWizard />

        <ScrollReveal className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-base font-bold text-brand-navy">1. Monthly Payment Balance</h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
              Check how your existing monthly payments affect your loan eligibility so new EMIs stay comfortable alongside daily expenses.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-base font-bold text-brand-navy">2. Zero Bureau Impact</h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
              Because no credit bureau API is called, testing multiple income or tenure combinations here triggers zero hard enquiries.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="font-display text-base font-bold text-brand-navy">3. Real Underwriting Differs</h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
              Banks and NBFCs also review employer category, property valuation, GST filings, and credit history before issuing any sanction.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
