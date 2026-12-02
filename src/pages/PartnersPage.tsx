import { ArrowRight, Building, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs, DemoNotice } from '../components/common/CommonUi';
import { PartnerEmblem } from '../components/sections/PartnerEmblem';
import { PARTNER_CATEGORIES, PARTNER_DISCLOSURE_CHECKS } from '../data/partners';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function PartnersPage() {
  useDocumentMeta({
    title: 'Lender Categories & Partner Standards | Lonova Finserv',
    description:
      'Explore the regulated bank and NBFC categories represented in our illustrative showcase and our borrower-first disclosure standards.',
    canonicalPath: '/partners',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <Building className="h-3.5 w-3.5" aria-hidden="true" />
            Lender Ecosystem Overview
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Our Partner Framework (Illustrative)
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Understand how Public Sector Banks, Private Banks, and Regulated NBFCs differ across pricing, documentation, and specialized underwriting.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Our Partners' }]} />

        <DemoNotice title="No Fabricated Partnerships" className="mb-8">
          Lonova Finserv is a static showcase and does not claim live commercial tie-ups with specific named banks. Below is an overview of the three regulated lender tiers modeled in our illustrative comparison tools.
        </DemoNotice>

        <div className="mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-2xl font-bold text-brand-navy">
              How Different Banks & NBFCs Serve Different Needs
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
              Public banks often shine on long-term home and education loans, private banks prioritize fast digital processing, and specialist NBFCs support self-employed and MSME cash flows.
            </p>
          </div>
          <div className="md:col-span-5">
            <img
              src="/images/lavender-bank.webp"
              alt="Architectural purple-lavender financial institution building"
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PARTNER_CATEGORIES.map((tier) => (
            <ScrollReveal
              key={tier.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <PartnerEmblem id={tier.id} />
                  <span className="rounded-full bg-brand-goldLight/80 px-3 py-1 text-xs font-semibold text-brand-antiqueGold">
                    {tier.badge}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-brand-navy">{tier.category}</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{tier.summary}</p>

                <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-ink">Typical Focus Areas</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-brand-muted">
                  {tier.typicalStrengths.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold text-brand-navy">Evaluation Benchmarks</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tier.evaluationPillars.map((p) => (
                    <span key={p} className="rounded-lg bg-brand-surface px-2.5 py-1 text-[11px] font-medium text-brand-muted">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 rounded-3xl bg-brand-navy p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-mint">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Consumer Protection Checklist
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Standards Expected of Regulated Lending Partners
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {PARTNER_DISCLOSURE_CHECKS.map((check) => (
                  <li key={check} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mint" aria-hidden="true" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/compare-loans"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-mint px-6 py-3 text-sm font-bold text-brand-navy hover:opacity-95"
            >
              View Illustrative Offers <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
