import type { ResourceArticle } from '../types/finance';

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: 'understanding-personal-loans',
    slug: 'understanding-personal-loans',
    category: 'Fundamentals',
    title: 'Understanding Personal Loans: When Unsecured Credit Makes Sense',
    excerpt:
      'Learn how unsecured personal loans work, what drives lender pricing, and how to compare APR beyond headline interest rates.',
    readTime: '5 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'Unsecured loans carry no collateral risk, so credit history and income stability dominate pricing.',
      'Always evaluate APR (including processing fees) rather than comparing flat vs reducing rates blindly.',
      'Keeping total EMIs under 40%–45% of net monthly income preserves household cash-flow resilience.',
    ],
    sections: [
      {
        heading: 'How Unsecured Underwriting Works',
        body: 'Unlike home or vehicle loans backed by physical assets, personal loans rely on borrower creditworthiness. Regulated lenders review salary credits, bank statement discipline, employment continuity, and Fixed Obligation to Income Ratio (FOIR) before assigning a rate slab.',
      },
      {
        heading: 'Flat Rate vs. Reducing-Balance Rate',
        body: 'A 10% flat rate is significantly costlier than a 10% reducing-balance rate because flat interest is charged on the original principal throughout the tenure. Regulated Indian lenders disclose an Annual Percentage Rate (APR) in the Key Fact Statement (KFS) so borrowers can compare true borrowing cost fairly.',
      },
      {
        heading: 'Evaluating Lock-In & Foreclosure Rules',
        body: 'Before signing a sanction letter, confirm whether part-prepayment is allowed and what fee applies if you close the loan early from savings or a bonus.',
      },
    ],
  },
  {
    id: 'how-emi-works',
    slug: 'how-emi-works',
    category: 'Calculators & Rates',
    title: 'How EMI Works: Principal, Interest & Amortization Explained',
    excerpt:
      'Understand the reducing-balance EMI formula and why early monthly instalments pay mostly interest before shifting toward principal.',
    readTime: '4 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'Every EMI combines an interest portion on remaining principal plus a principal reduction portion.',
      'Extending loan tenure lowers monthly EMI but sharply raises total cumulative interest.',
      'Targeted early prepayments cut principal directly and shorten total repayment years.',
    ],
    sections: [
      {
        heading: 'The Reducing-Balance Formula',
        body: 'Indian banks and NBFCs compute Equated Monthly Instalments using EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P is principal, r is monthly interest rate (annual rate ÷ 12 ÷ 100), and n is total monthly instalments.',
      },
      {
        heading: 'Why Early EMIs Are Interest-Heavy',
        body: 'In month one, your outstanding principal is at its maximum, so the interest share of the EMI is highest. As each payment chips away at principal, next month’s interest drops and principal repayment accelerates.',
      },
      {
        heading: 'Practical Ways to Reduce Total Interest',
        body: 'Choosing a slightly shorter tenure when cash flow permits, making an annual lump-sum prepayment on floating-rate loans, or avoiding unnecessary top-ups can save substantial cumulative interest.',
      },
    ],
  },
  {
    id: 'credit-scores-eligibility',
    slug: 'credit-scores-eligibility',
    category: 'Credit Health',
    title: 'How Credit Scores Affect Loan Eligibility and Pricing',
    excerpt:
      'See how repayment punctuality, credit utilization, and enquiry spacing shape lender risk bands across bureaus.',
    readTime: '6 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'On-time payment history is the single largest driver of bureau scores.',
      'Keeping credit card utilization below 30% signals low short-term liquidity stress.',
      'Spacing out formal loan applications avoids multiple hard-enquiry clusters.',
    ],
    sections: [
      {
        heading: 'What Credit Bureaus Measure',
        body: 'Credit bureaus (ranging 300–900) weigh payment regularity, total credit utilization, credit mix (secured vs unsecured), age of credit lines, and recent hard enquiries.',
      },
      {
        heading: 'Why Soft Discovery Matters',
        body: 'Submitting formal applications to five lenders simultaneously triggers multiple hard pulls on your bureau report. Using educational calculators and illustrative comparisons first helps narrow down suitable categories before formally applying.',
      },
      {
        heading: 'Building Credit Responsibly',
        body: 'Automating minimum-plus-full credit card bills, clearing overdue micro-balances, and verifying your bureau report annually for reporting errors keep your credit profile accurate.',
      },
    ],
  },
  {
    id: 'secured-vs-unsecured-loans',
    slug: 'secured-vs-unsecured-loans',
    category: 'Fundamentals',
    title: 'Secured vs. Unsecured Loans: Choosing the Right Structure',
    excerpt:
      'Compare collateral requirements, interest spreads, processing timelines, and risk trade-offs between secured and unsecured credit.',
    readTime: '5 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'Secured loans (Home, LAP, Car) offer lower rates because tangible collateral backs the facility.',
      'Unsecured loans (Personal, Business term) trade higher interest spreads for faster, collateral-free speed.',
      'Match loan duration to asset life—avoid financing short-lived needs over multi-decade tenures.',
    ],
    sections: [
      {
        heading: 'Cost vs. Speed Trade-Off',
        body: 'Unsecured loans avoid property valuation and legal title checks, enabling quicker assessment for smaller or medium ticket needs. Secured loans involve asset verification but unlock substantially lower interest rates and longer tenures.',
      },
      {
        heading: 'Understanding Collateral Responsibility',
        body: 'Pledging residential or commercial property lowers borrowing cost, yet it creates a legal charge on the asset until closure. Borrowers should maintain emergency cash reserves covering 3–6 months of EMIs.',
      },
    ],
  },
  {
    id: 'documents-required-for-loans',
    slug: 'documents-required-for-loans',
    category: 'Documentation',
    title: 'Documents Required for Loans: Salaried, Self-Employed & Property',
    excerpt:
      'A clear preparation checklist covering KYC, income verification, GST/ITR records, and property title chains.',
    readTime: '4 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'Share KYC and financial documents only on verified, encrypted channels of your selected regulated lender.',
      'Consistent 6-month bank statements without frequent cheque/ECS bounces speed up underwriting.',
      'Property-backed loans require complete prior sale deed chains and approved building plans.',
    ],
    sections: [
      {
        heading: 'Standard KYC & Income Records',
        body: 'Salaried applicants generally prepare officially valid identity/address proof, 3 months salary slips, Form 16, and 6 months primary salary bank statements. Business owners prepare 2–3 years ITR with computation, P&L/balance sheets, and GST returns.',
      },
      {
        heading: 'Safety Notice for Digital Lending',
        body: 'Never share OTPs, net-banking passwords, or sensitive documents with unverified third parties on messaging apps. Always verify the lender entity name in the Key Fact Statement.',
      },
    ],
  },
  {
    id: 'understanding-interest-rates',
    slug: 'understanding-interest-rates',
    category: 'Calculators & Rates',
    title: 'Understanding Interest Rates, Repo Benchmarks & APR',
    excerpt:
      'Demystify fixed vs floating rates, external repo-linked benchmarks, spreads, and all-in Annual Percentage Rate.',
    readTime: '5 min read',
    updatedAt: 'Updated for 2026',
    keyTakeaways: [
      'Floating bank rates generally move with an external benchmark (such as the RBI Repo Rate) plus a fixed credit spread.',
      'APR folds interest rate, processing fee, and mandatory administrative charges into one comparable annual metric.',
      'Zero-cost or low-rate offers should always be checked for upfront fee trade-offs.',
    ],
    sections: [
      {
        heading: 'Fixed vs. Floating Interest Structures',
        body: 'Fixed rates keep monthly EMIs constant for certainty—common in Personal and Car loans. Floating rates reset periodically with macro policy cycles—standard for long-term Home Loans.',
      },
      {
        heading: 'Why APR Is Your Best Comparison Yardstick',
        body: 'Two loans advertising 11.5% p.a. can cost very different amounts if one charges a 2.5% processing fee and documentation levy while the other charges 0.5%. Comparing the APR figure in the KFS reveals the true effective annualized cost.',
      },
    ],
  },
];
