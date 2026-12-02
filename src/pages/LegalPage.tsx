import { FileWarning, Lock, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs, DemoNotice } from '../components/common/CommonUi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export type LegalDocType = 'privacy' | 'terms' | 'disclaimer';

const LEGAL_CONTENT: Record<
  LegalDocType,
  {
    title: string;
    subtitle: string;
    metaDesc: string;
    canonical: string;
    badge: string;
    sections: { heading: string; paragraphs: string[] }[];
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Lonova Finserv handles browser-side inputs in this static showcase.',
    metaDesc: 'Privacy Policy for Lonova Finserv static loan showcase website: zero PAN/Aadhaar collection and client-side calculators.',
    canonical: '/privacy-policy',
    badge: 'Data Minimization',
    sections: [
      {
        heading: '1. Static Showcase Architecture',
        paragraphs: [
          'Lonova Finserv operates purely as a frontend informational demonstration. Interactions inside the EMI Calculator, 5-step Eligibility Demo, and Contact Form execute locally within your browser session.',
          'No backend database, credit bureau integration, or third-party data broker receives form inputs from this static website.',
        ],
      },
      {
        heading: '2. Zero Sensitive Financial Identifiers',
        paragraphs: [
          'We explicitly avoid requesting Permanent Account Number (PAN), Aadhaar numbers, net-banking credentials, debit/credit card numbers, or OTPs.',
          'Please do not enter confidential personal identifiers into demonstration text boxes.',
        ],
      },
      {
        heading: '3. Future Production Standards',
        paragraphs: [
          'If this codebase is connected to a live regulated digital lending infrastructure in the future, full compliance review under India’s Digital Personal Data Protection (DPDP) Act and RBI Digital Lending Directions, 2025—including explicit purpose-specific consent logs and local data storage—must be completed prior to launch.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Governing use of calculators, illustrative comparison tables, and educational content.',
    metaDesc: 'Terms and Conditions for using Lonova Finserv’s informational loan guides, EMI calculator, and demonstration workflows.',
    canonical: '/terms-and-conditions',
    badge: 'Usage Terms',
    sections: [
      {
        heading: '1. Informational Scope Only',
        paragraphs: [
          'All pages, calculators, comparison matrices, and articles on Lonova Finserv are provided solely for educational and software-demonstration purposes.',
          'Using any calculator or eligibility demonstration on this site does not constitute a loan application, pre-approval, or contractual commitment.',
        ],
      },
      {
        heading: '2. Accuracy of Mathematical Tools',
        paragraphs: [
          'The EMI Calculator uses the standard reducing-balance formula for mathematical illustration. Actual lender schedules may differ slightly due to day-count conventions, broken-period interest, rounding rules, GST on fees, or variable rate resets.',
        ],
      },
      {
        heading: '3. Third-Party Lending Decisions',
        paragraphs: [
          'Should you later apply with a bank or RBI-registered NBFC independently, your loan contract will be governed strictly by that institution’s sanction letter and Key Fact Statement (KFS).',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Financial & Regulatory Disclaimer',
    subtitle: 'Transparency commitments aligned with consumer protection and RBI Digital Lending Principles.',
    metaDesc: 'Financial and Regulatory Disclaimer for Lonova Finserv: not a bank or NBFC; illustrative rates and sample offers only.',
    canonical: '/disclaimer',
    badge: 'Regulatory Transparency',
    sections: [
      {
        heading: '1. Not a Bank, NBFC, or Direct Lender',
        paragraphs: [
          'Lonova Finserv is not a bank, Non-Banking Financial Company (NBFC), Housing Finance Company (HFC), or RBI-registered entity. We do not underwrite credit, disburse funds, or collect EMIs.',
        ],
      },
      {
        heading: '2. Illustrative Rates, Offers & Testimonials',
        paragraphs: [
          'All lender names marked "(Sample)", interest rate ranges, Annual Percentage Rate (APR) figures, processing fees, and user testimonials displayed on this website are illustrative demonstration placeholders.',
          'No offer is ranked by fabricated approval probability, and no loan approval is guaranteed.',
        ],
      },
      {
        heading: '3. Responsible Borrowing Guidance',
        paragraphs: [
          'Credit carries financial obligations and potential credit-bureau impact upon late or missed repayments. Borrowers should carefully verify a lender’s RBI registration status, review the Key Fact Statement (KFS), and consult qualified financial advisors when evaluating high-value or long-tenure commitments.',
        ],
      },
    ],
  },
};

export default function LegalPage({ type }: { type: LegalDocType }) {
  const doc = LEGAL_CONTENT[type];

  useDocumentMeta({
    title: `${doc.title} | Lonova Finserv`,
    description: doc.metaDesc,
    canonicalPath: doc.canonical,
  });

  const Icon = type === 'privacy' ? Lock : type === 'terms' ? Scale : FileWarning;

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {doc.badge}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">{doc.subtitle}</p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: doc.title }]} />

        <DemoNotice title="Pre-Production Compliance Review" className="mb-8">
          Before connecting live lending APIs or onboarding borrowers in production, have all legal notices and disclosures formally reviewed by qualified legal and compliance counsel.
        </DemoNotice>

        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-brand-navy">{section.heading}</h2>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6 text-xs font-semibold">
            <Link to="/privacy-policy" className="text-brand-primary hover:underline">Privacy Policy</Link>
            <span className="text-slate-300">·</span>
            <Link to="/terms-and-conditions" className="text-brand-primary hover:underline">Terms & Conditions</Link>
            <span className="text-slate-300">·</span>
            <Link to="/disclaimer" className="text-brand-primary hover:underline">Disclaimer</Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
