export type LoanSlug =
  | 'personal-loan'
  | 'business-loan'
  | 'home-loan'
  | 'car-loan'
  | 'education-loan'
  | 'loan-against-property';

export interface LoanFaqItem {
  question: string;
  answer: string;
}

export interface LoanProduct {
  slug: LoanSlug;
  name: string;
  shortName: string;
  category: 'Unsecured' | 'Secured' | 'Asset-Backed';
  tagline: string;
  summary: string;
  overview: string;
  illustrativeRateRange: string;
  illustrativeAmountRange: string;
  illustrativeTenureRange: string;
  processingFeeNote: string;
  defaultCalculator: {
    principal: number;
    minPrincipal: number;
    maxPrincipal: number;
    stepPrincipal: number;
    annualRate: number;
    minRate: number;
    maxRate: number;
    tenureMonths: number;
    minTenureMonths: number;
    maxTenureMonths: number;
  };
  keyHighlights: string[];
  features: {
    title: string;
    description: string;
  }[];
  useCases: string[];
  eligibilityCriteria: {
    label: string;
    detail: string;
  }[];
  requiredDocuments: {
    group: string;
    items: string[];
  }[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  advantages: string[];
  limitations: string[];
  faqs: LoanFaqItem[];
  relatedSlugs: LoanSlug[];
}

export interface IllustrativeOffer {
  id: string;
  lenderName: string;
  lenderType: 'Private Bank (Illustrative)' | 'Public Sector Bank (Illustrative)' | 'NBFC Partner (Illustrative)';
  loanSlug: LoanSlug;
  loanLabel: string;
  minAmount: number;
  maxAmount: number;
  minRate: number;
  maxRate: number;
  aprExample: string;
  minTenureMonths: number;
  maxTenureMonths: number;
  processingFee: string;
  turnaroundNote: string;
  conditions: string[];
}

export interface EmiResult {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayment: number;
  interestRatioPercent: number;
  yearlySchedule: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    closingBalance: number;
  }[];
}

export interface EligibilityInput {
  fullName: string;
  age: number;
  cityTier: 'Metro' | 'Tier 1 / 2' | 'Other';
  employmentType: 'Salaried' | 'Self-Employed Professional' | 'Business Owner';
  workExperienceYears: number;
  monthlyIncome: number;
  existingMonthlyEmis: number;
  desiredLoanSlug: LoanSlug;
  desiredTenureMonths: number;
  creditBand: '750+' | '700-749' | '650-699' | 'New to Credit';
}

export interface EligibilityAssessment {
  estimatedMaxLoan: number;
  estimatedComfortEmi: number;
  foirRatioPercent: number;
  indicativeBand: 'Strong Illustrative Profile' | 'Moderate Illustrative Profile' | 'Conservative Illustrative Profile';
  guidanceNotes: string[];
}

export interface ResourceArticle {
  id: string;
  slug: string;
  category: 'Fundamentals' | 'Calculators & Rates' | 'Credit Health' | 'Documentation';
  title: string;
  excerpt: string;
  readTime: string;
  updatedAt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  loanCategory: string;
  quote: string;
  contextNote: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  items: LoanFaqItem[];
}
