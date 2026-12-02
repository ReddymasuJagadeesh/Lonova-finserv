export interface PartnerCategoryInfo {
  id: string;
  category: string;
  badge: string;
  summary: string;
  evaluationPillars: string[];
  typicalStrengths: string[];
}

export const PARTNER_CATEGORIES: PartnerCategoryInfo[] = [
  {
    id: 'public-sector-banks',
    category: 'Public Sector Banks (Illustrative Category)',
    badge: 'Benchmark-Linked',
    summary:
      'Large national banking institutions typically recognized for competitive repo-linked housing, education, and asset-backed credit.',
    evaluationPillars: ['External repo benchmark linkage', 'Zero floating foreclosure fees', 'Branch-assisted legal verification'],
    typicalStrengths: ['Home Loans & Education Loans', 'Lower long-tenure spreads', 'Transparent fee schedules'],
  },
  {
    id: 'private-banks',
    category: 'Private Sector Banks (Illustrative Category)',
    badge: 'Digital-First',
    summary:
      'Private scheduled commercial banks combining digital KYC workflows with structured pricing across retail and commercial portfolios.',
    evaluationPillars: ['Automated income verification', 'Predictable fixed auto & personal tiers', 'Dedicated relationship channels'],
    typicalStrengths: ['Personal Loans & Car Loans', 'Established salaried & prime borrowers', 'Consolidated net-banking servicing'],
  },
  {
    id: 'nbfc-specialists',
    category: 'Regulated NBFCs & HFCs (Illustrative Category)',
    badge: 'Specialized Underwriting',
    summary:
      'RBI-regulated Non-Banking Financial Companies and Housing Finance Companies specializing in MSME cash flows, self-employed profiles, and tailored LAP.',
    evaluationPillars: ['GST & banking cash-flow assessment', 'Flexible MSME & professional underwriting', 'Key Fact Statement APR disclosure'],
    typicalStrengths: ['Business Loans & Loan Against Property', 'Self-employed & emerging enterprises', 'Tailored repayment structures'],
  },
];

export const PARTNER_DISCLOSURE_CHECKS = [
  'RBI Digital Lending Directions, 2025 alignment readiness (KFS & APR clarity)',
  'Direct lender-to-borrower fund flow without intermediary pool accounts',
  'Clear disclosure of processing fees, cooling-off periods, and grievance officers',
  'Zero hidden third-party insurance bundling or misleading urgency banners',
];
