import { ArrowRight, CheckCircle2, Eye, Lock, Scale, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, ScrollReveal } from '../components/animations/MotionPrimitives';
import { ScrollRevealImage } from '../components/animations/ScrollStorytelling';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PRINCIPLES = [
  {
    icon: Eye,
    title: 'Radical Fee & APR Visibility',
    description: 'Headline interest rates tell half the story. We highlight processing fees, lock-ins, and effective APR concepts upfront.',
  },
  {
    icon: Scale,
    title: 'Balanced Product Education',
    description: 'Every loan category guide lists both advantages and limitations so borrowers weigh risks before committing.',
  },
  {
    icon: Lock,
    title: 'Zero Sensitive Data Harvesting',
    description: 'As a static showcase, our calculators and forms operate strictly client-side without collecting PAN, Aadhaar, or bank logins.',
  },
];

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Us — Transparency & Design Philosophy | Lonova Finserv',
    description:
      'Learn about Lonova Finserv’s mission to simplify loan discovery, EMI planning, and transparent financial education.',
    canonicalPath: '/about-us',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            About Lonova Finserv
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Designed to Make Credit Decisions Clearer
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Lonova Finserv is a modern financial showcase dedicated to plain-English loan education, accurate repayment calculators, and responsible comparison UX.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ScrollReveal className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
            <ScrollRevealImage
              src="/images/about-team.webp"
              alt="Financial specialists collaborating on transparent loan planning"
              className="aspect-[16/9] rounded-2xl border border-slate-100"
            />
            <div>
              <h2 className="font-display text-2xl font-bold text-brand-navy">Why We Built This Showcase</h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              Borrowers comparing personal, business, housing, or education loans often face cluttered portals, opaque rate claims, and aggressive lead forms before they even understand what an EMI will cost over five or twenty years.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Lonova Finserv reimagines the loan discovery experience around calm typography, verified mathematical calculators, and honest documentation checklists—helping users enter lender conversations well-informed.
            </p>

            <div className="mt-6 rounded-2xl border border-brand-gold/45 bg-brand-ivory p-4 text-sm text-brand-navy">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-antiqueGold" aria-hidden="true" />
                <div>
                  <p className="font-bold">Important Identity Clarification</p>
                  <p className="mt-1 leading-relaxed text-brand-muted">
                    Lonova Finserv is an informational loan showcase website—not a bank, NBFC, or RBI-licensed lending entity. We do not issue credit approvals, sanction loans, or hold borrower funds.
                  </p>
                </div>
              </div>
            </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="rounded-3xl bg-brand-navy p-6 text-white shadow-card sm:p-8 lg:col-span-5">
            <h2 className="font-display text-xl font-bold">What You Can Do Here</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-200">
              {[
                'Explore 6 distinct secured and unsecured loan categories',
                'Simulate reducing-balance EMIs and yearly amortization tables',
                'Test non-binding FOIR affordability in our 5-step demo',
                'Filter illustrative lender offers by rate, tenure & institution tier',
                'Read 6 practical guides on credit scores, APR & documentation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/emi-calculator"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-electric"
            >
              Try the EMI Calculator <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{p.description}</p>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </PageShell>
  );
}
