import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LoanCategory3DWrapper } from '../components/3d/LoanCategory3DWrapper';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { EmiCalculatorWidget } from '../components/calculators/EmiCalculatorWidget';
import { LoanProductCard } from '../components/cards/LoanProductCard';
import { AccordionList, Breadcrumbs, DemoNotice, LoanIconBadge } from '../components/common/CommonUi';
import { LOAN_BY_SLUG } from '../data/loans';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { LoanSlug } from '../types/finance';

export default function LoanDetailPage({ slug }: { slug: LoanSlug }) {
  const loan = LOAN_BY_SLUG[slug];

  useDocumentMeta({
    title: `${loan.name} — Features, Eligibility & EMI Calculator | Lonova Finserv`,
    description: `${loan.tagline} Explore ${loan.name.toLowerCase()} illustrative rates, required documents, advantages, limitations, and EMI calculator.`,
    canonicalPath: `/loans/${loan.slug}`,
  });

  const relatedLoans = loan.relatedSlugs.map((rel) => LOAN_BY_SLUG[rel]);

  return (
    <PageShell>
      {/* 1. Category-Tailored Lavender Silk & Gold Hero */}
      <SectionBackdrop variant={loan.slug} className="pb-16 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span>Loans</span>
            <span>/</span>
            <span className="font-semibold text-brand-mint">{loan.name}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-brand-mint">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {loan.category} Credit Category · Illustrative Guide
              </div>
              <h1 className="mt-5 font-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
                {loan.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {loan.tagline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/loan-eligibility"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-electric"
                >
                  Check Eligibility Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/compare-loans"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Compare Sample Offers
                </Link>
              </div>
            </div>

            {/* 4 & 5. Category 3D Model + Market Snapshot */}
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
                <LoanCategory3DWrapper slug={loan.slug} label={loan.name} />
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <LoanIconBadge slug={loan.slug} size="sm" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-300">Illustrative Market Snapshot</p>
                    <p className="font-display text-base font-bold text-white">{loan.shortName}</p>
                  </div>
                </div>
                <dl className="mt-4 space-y-2.5 border-t border-white/15 pt-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">Typical Interest Rate</dt>
                    <dd className="font-semibold text-brand-mint">{loan.illustrativeRateRange}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">Typical Loan Amount</dt>
                    <dd className="font-semibold text-white">{loan.illustrativeAmountRange}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">Repayment Period</dt>
                    <dd className="font-semibold text-white">{loan.illustrativeTenureRange}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-300">Processing Fee</dt>
                    <dd className="text-right text-xs font-medium text-slate-200">{loan.processingFeeNote}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Loans' }, { label: loan.name }]} />

        <DemoNotice title="Configurable Product Showcase" className="mb-10">
          Rates, amounts, and fees listed below are general illustrative ranges. Final terms, APR, and sanctions are determined exclusively by your chosen regulated bank or NBFC.
        </DemoNotice>

        {/* 2. Loan Overview + Common Use Cases */}
        <ScrollReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-brand-navy">Overview & How It Works</h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">{loan.overview}</p>
            <h3 className="mt-6 font-display text-base font-bold text-brand-navy">Common Financing Scenarios</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-brand-ink">
              {loan.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Features and Benefits */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {loan.features.map((feat) => (
              <div key={feat.title} className="rounded-3xl border border-purple-100 bg-white p-6 shadow-card">
                <h3 className="font-display text-base font-bold text-brand-navy">{feat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">{feat.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* 6 & 7. Eligibility Requirements & Required Documents */}
        <ScrollReveal className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-brand-navy">Typical Eligibility Criteria</h2>
            </div>
            <dl className="mt-5 space-y-4">
              {loan.eligibilityCriteria.map((item) => (
                <div key={item.label} className="rounded-2xl bg-brand-surface p-4">
                  <dt className="font-display text-sm font-bold text-brand-navy">{item.label}</dt>
                  <dd className="mt-1 text-sm text-brand-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="h-5 w-5 text-brand-mintDark" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-brand-navy">Required Documents Checklist</h2>
            </div>
            <div className="mt-5 space-y-5">
              {loan.requiredDocuments.map((group) => (
                <div key={group.group} className="rounded-2xl border border-slate-100 bg-brand-surface/70 p-4">
                  <h3 className="font-display text-sm font-bold text-brand-navy">{group.group}</h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-brand-muted">
                    {group.items.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 8. Application Process */}
        <ScrollReveal className="mt-12 rounded-3xl bg-brand-navy p-6 text-white sm:p-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Recommended Application Journey</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {loan.processSteps.map((step) => (
              <div key={step.step} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="font-display text-xs font-bold uppercase tracking-widest text-brand-mint">
                  Step {step.step}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-white">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* 9. Embedded Product EMI Calculator */}
        <ScrollReveal className="mt-12">
          <EmiCalculatorWidget
            key={loan.slug}
            title={`Find Out Your Monthly ${loan.shortName} Payment`}
            initialPrincipal={loan.defaultCalculator.principal}
            minPrincipal={loan.defaultCalculator.minPrincipal}
            maxPrincipal={loan.defaultCalculator.maxPrincipal}
            stepPrincipal={loan.defaultCalculator.stepPrincipal}
            initialRate={loan.defaultCalculator.annualRate}
            minRate={loan.defaultCalculator.minRate}
            maxRate={loan.defaultCalculator.maxRate}
            initialTenureMonths={loan.defaultCalculator.tenureMonths}
            minTenureMonths={loan.defaultCalculator.minTenureMonths}
            maxTenureMonths={loan.defaultCalculator.maxTenureMonths}
          />
        </ScrollReveal>

        {/* 10. Advantages and Limitations */}
        <ScrollReveal className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-brand-navy">Key Advantages</h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-ink">
              {loan.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-brand-gold/45 bg-brand-ivory p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-brand-navy">Important Limitations to Weigh</h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-ink">
              {loan.limitations.map((lim) => (
                <li key={lim} className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* 11. Product FAQs */}
        <ScrollReveal className="mt-12">
          <h2 className="mb-5 font-display text-2xl font-bold text-brand-navy">{loan.shortName} FAQs</h2>
          <AccordionList items={loan.faqs} />
        </ScrollReveal>

        {/* 12. Related Loan Products */}
        <ScrollReveal className="mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold text-brand-navy">Explore Related Loan Categories</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedLoans.map((rel) => (
              <LoanProductCard key={rel.slug} loan={rel} />
            ))}
          </div>
        </ScrollReveal>

        {/* 13. Strong CTA */}
        <ScrollReveal className="mt-16 rounded-3xl bg-gradient-to-r from-brand-navy via-brand-navyLight to-brand-primary p-8 text-white shadow-navy-glow sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Ready to check your illustrative {loan.shortName.toLowerCase()} capacity?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200">
                Walk through our 5-step browser eligibility demo or compare sample lender terms side by side.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/loan-eligibility"
                className="inline-flex items-center gap-2 rounded-full bg-brand-mint px-6 py-3 text-sm font-bold text-brand-navy hover:opacity-95"
              >
                Start Eligibility Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                Contact Showcase Desk
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
