import type { LoanProduct, LoanSlug } from '../types/finance';

export const LOAN_PRODUCTS: LoanProduct[] = [
  {
    slug: 'personal-loan',
    name: 'Personal Loans',
    shortName: 'Personal Loan',
    category: 'Unsecured',
    tagline: 'Flexible, collateral-free financing for life milestones, medical needs, or debt consolidation.',
    summary: 'Unsecured term loans designed for salaried and self-employed individuals with predictable monthly EMIs.',
    overview:
      'Personal loans provide lump-sum unsecured credit repaid in fixed monthly instalments over 1 to 5 years. Because no physical collateral is pledged, lenders evaluate income stability, existing debt obligations, and credit history to determine final pricing and limits.',
    illustrativeRateRange: '10.75% – 18.50% p.a. (Illustrative)',
    illustrativeAmountRange: '₹50,000 – ₹35 Lakhs (Illustrative)',
    illustrativeTenureRange: '12 – 60 Months',
    processingFeeNote: 'Typically 1% – 2.5% + applicable GST (varies by lender)',
    defaultCalculator: {
      principal: 500000,
      minPrincipal: 50000,
      maxPrincipal: 3500000,
      stepPrincipal: 25000,
      annualRate: 12.25,
      minRate: 9.5,
      maxRate: 24,
      tenureMonths: 36,
      minTenureMonths: 12,
      maxTenureMonths: 60,
    },
    keyHighlights: [
      'No collateral or asset pledge required',
      'Fixed monthly EMI structure for predictable budgeting',
      'Multi-purpose usage across medical, travel, wedding, or consolidation',
    ],
    features: [
      {
        title: 'Zero Collateral Requirement',
        description: 'Assessed primarily on steady income and credit track record without mortgaging property or deposits.',
      },
      {
        title: 'Flexible Tenure Options',
        description: 'Balance monthly EMI comfort against total interest cost across tenures from 12 to 60 months.',
      },
      {
        title: 'Transparent Fee Comparison',
        description: 'Evaluate processing fees, foreclosure rules, and Annual Percentage Rate (APR) side by side before applying.',
      },
      {
        title: 'Digital Document Readiness',
        description: 'Understand KYC and bank statement checklists upfront so your application to a chosen lender moves smoothly.',
      },
    ],
    useCases: [
      'Consolidating high-interest credit card balances into one fixed schedule',
      'Planned medical procedures or family emergency buffers',
      'Home renovation, furnishing, or milestone family events',
      'Bridge expenses during relocation or career transitions',
    ],
    eligibilityCriteria: [
      { label: 'Age Bracket', detail: 'Typically 21 to 60 years at loan maturity (subject to lender policy)' },
      { label: 'Employment Profile', detail: 'Salaried employees or self-employed professionals with verifiable income' },
      { label: 'Income Continuity', detail: 'Generally 6–12 months in current job or 2+ years business continuity' },
      { label: 'Credit History', detail: 'Healthy repayment record and manageable existing EMI-to-income ratio' },
    ],
    requiredDocuments: [
      {
        group: 'Identity & Address (Provided directly to chosen lender)',
        items: ['Officially valid photo ID proof', 'Current residential address verification', 'Recent passport-size photograph'],
      },
      {
        group: 'Income & Banking Proof',
        items: ['Last 3 months salary slips (salaried)', 'Last 3–6 months primary bank statements', 'Latest ITR / Form 16 where requested'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Estimate Affordability', description: 'Use our EMI calculator to align monthly repayments with your disposable income.' },
      { step: '02', title: 'Compare Illustrative Terms', description: 'Review indicative interest bands, tenures, and prepayment conditions across lender types.' },
      { step: '03', title: 'Check Eligibility Signals', description: 'Walk through the non-binding eligibility demo to inspect how FOIR impacts borrowing power.' },
      { step: '04', title: 'Apply Directly with Lender', description: 'Proceed to the selected regulated bank or NBFC with complete documentation.' },
    ],
    advantages: [
      'Fast digital verification compared to collateralized loans',
      'End-use flexibility with no asset valuation delays',
      'Predictable fixed EMIs across the full repayment term',
    ],
    limitations: [
      'Interest rates are generally higher than secured Home or Property loans',
      'Prepayment or part-payment charges may apply during lock-in periods',
      'Final sanctioned amount and rate depend strictly on lender underwriting',
    ],
    faqs: [
      {
        question: 'Does Lonova Finserv disburse personal loans directly?',
        answer: 'No. Lonova Finserv is a loan showcase and educational comparison platform. Final applications, underwriting, and disbursals occur directly with regulated banks or NBFCs.',
      },
      {
        question: 'How does credit score affect personal loan interest rates?',
        answer: 'Because personal loans are unsecured, lenders price risk closely against credit bureau history and income stability. Higher scores typically unlock lower rate slabs.',
      },
      {
        question: 'Can I prepay a personal loan early?',
        answer: 'Most lenders allow part-prepayment or foreclosure after a minimum lock-in period (often 6–12 EMIs), sometimes subject to a 2%–5% foreclosure fee on remaining principal.',
      },
    ],
    relatedSlugs: ['business-loan', 'loan-against-property', 'car-loan'],
  },
  {
    slug: 'business-loan',
    name: 'Business Loans',
    shortName: 'Business Loan',
    category: 'Unsecured',
    tagline: 'Working capital and expansion credit structured around MSME cash flows.',
    summary: 'Term financing for proprietorships, partnerships, and private limited enterprises seeking growth capital.',
    overview:
      'Business loans support inventory replenishment, machinery upgrades, seasonal working capital, and branch expansion without diluting equity. Lenders evaluate GST filings, banking cash flows, business vintage, and promoter credit history.',
    illustrativeRateRange: '13.00% – 22.00% p.a. (Illustrative)',
    illustrativeAmountRange: '₹1 Lakh – ₹50 Lakhs (Illustrative)',
    illustrativeTenureRange: '12 – 48 Months',
    processingFeeNote: 'Typically 1.5% – 3% of sanctioned facility + GST',
    defaultCalculator: {
      principal: 1500000,
      minPrincipal: 100000,
      maxPrincipal: 5000000,
      stepPrincipal: 50000,
      annualRate: 14.75,
      minRate: 11,
      maxRate: 26,
      tenureMonths: 36,
      minTenureMonths: 12,
      maxTenureMonths: 48,
    },
    keyHighlights: [
      'Tailored for MSMEs, traders, manufacturers & service firms',
      'Unsecured options up to lender-defined caps',
      'Cash-flow aligned tenures from 12 to 48 months',
    ],
    features: [
      {
        title: 'Cash-Flow Centric Evaluation',
        description: 'Underwriting focuses on average monthly bank balances, GST turnover consistency, and operating margins.',
      },
      {
        title: 'Working Capital & Capex',
        description: 'Deploy funds across vendor payments, raw material bulk buys, equipment leases, or marketing cycles.',
      },
      {
        title: 'No Equity Dilution',
        description: 'Retain 100% ownership of your enterprise while scaling operations through structured debt.',
      },
      {
        title: 'Clear Total Cost Visibility',
        description: 'Inspect effective APR alongside processing fees before committing to a facility.',
      },
    ],
    useCases: [
      'Managing seasonal inventory build-up ahead of peak retail quarters',
      'Upgrading workshop machinery, POS systems, or commercial software',
      'Bridging B2B receivable cycles (30–90 day invoice gaps)',
      'Opening an additional store, clinic, or warehouse unit',
    ],
    eligibilityCriteria: [
      { label: 'Business Vintage', detail: 'Typically minimum 1 to 3 years of continuous operations' },
      { label: 'Entity Structures', detail: 'Sole Proprietorships, Partnerships, LLPs, and Private Limited Companies' },
      { label: 'Turnover Threshold', detail: 'Consistent annual turnover supported by banking credits and GST filings' },
      { label: 'Promoter Credit', detail: 'Clean commercial and personal repayment track record of key promoters' },
    ],
    requiredDocuments: [
      {
        group: 'Business Registration & Compliance',
        items: ['Business registration / Shop & Establishment / Incorporation proof', 'GST registration and recent return summaries', 'Partnership deed or MOA/AOA (if applicable)'],
      },
      {
        group: 'Financials & Banking',
        items: ['Last 6–12 months current account bank statements', 'Last 2 years audited/certified ITR & computation of income', 'Promoter identity & address verification'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Model Cash-Flow Impact', description: 'Simulate monthly EMI commitments against average monthly operating surplus.' },
      { step: '02', title: 'Evaluate Facility Types', description: 'Compare unsecured term loans vs. secured property-backed business lines.' },
      { step: '03', title: 'Prepare Financial Pack', description: 'Organize GST, ITR, and 12-month current account statements before lender review.' },
      { step: '04', title: 'Review Sanction Letter', description: 'Always verify Key Fact Statement (KFS) APR, bounce charges, and foreclosure clauses.' },
    ],
    advantages: [
      'Keeps business ownership intact with predictable repayment timelines',
      'Interest expense may qualify as an operating business expense (consult a CA)',
      'Digital bank-statement analysis speeds up assessment with modern NBFCs',
    ],
    limitations: [
      'Unsecured business rates carry higher risk spreads than collateralized credit',
      'Startups under 12 months old often face stricter eligibility criteria',
      'Delayed repayments impact both commercial and personal credit scores',
    ],
    faqs: [
      {
        question: 'Can a newly registered business under 6 months qualify?',
        answer: 'Most unsecured MSME term loans require 12–24 months of operational vintage. Newer businesses often explore secured facilities or government-backed guarantee schemes at banks.',
      },
      {
        question: 'Is GST registration mandatory for a business loan?',
        answer: 'For businesses above statutory GST thresholds, lenders normally verify GSTR-3B filings. Exempt small services may still be assessed using ITR and banking turnover.',
      },
      {
        question: 'What is a Key Fact Statement (KFS)?',
        answer: 'Under RBI guidelines, regulated lenders provide a standardized KFS summarizing the exact APR, all fees, penal charges, and cooling-off terms prior to execution.',
      },
    ],
    relatedSlugs: ['loan-against-property', 'personal-loan', 'car-loan'],
  },
  {
    slug: 'home-loan',
    name: 'Home Loans',
    shortName: 'Home Loan',
    category: 'Secured',
    tagline: 'Long-tenure housing finance built for home purchases, construction, and balance transfers.',
    summary: 'Secured residential financing with extended tenures up to 30 years and competitive benchmark-linked rates.',
    overview:
      'Home loans represent the longest-horizon consumer borrowing product, allowing families to acquire ready apartments, under-construction homes, or build on residential plots while spreading repayments over up to 30 years.',
    illustrativeRateRange: '8.40% – 10.50% p.a. (Illustrative)',
    illustrativeAmountRange: '₹5 Lakhs – ₹5 Cr+ (Illustrative)',
    illustrativeTenureRange: '5 – 30 Years',
    processingFeeNote: 'Typically 0.25% – 0.50% or capped flat fee (varies by lender)',
    defaultCalculator: {
      principal: 4500000,
      minPrincipal: 500000,
      maxPrincipal: 30000000,
      stepPrincipal: 100000,
      annualRate: 8.75,
      minRate: 7.5,
      maxRate: 13,
      tenureMonths: 240,
      minTenureMonths: 60,
      maxTenureMonths: 360,
    },
    keyHighlights: [
      'Lower interest rates backed by residential property collateral',
      'Extended repayment horizons up to 360 months',
      'Floating-rate options with zero prepayment penalty for individuals',
    ],
    features: [
      {
        title: 'External Benchmark Transparency',
        description: 'Most floating-rate retail home loans from banks are linked to external benchmarks such as the RBI Repo Rate.',
      },
      {
        title: 'Loan-to-Value (LTV) Tiers',
        description: 'Regulatory LTV norms typically finance 75% to 90% of property value depending on ticket-size brackets.',
      },
      {
        title: 'Co-Applicant Flexibility',
        description: 'Adding an earning spouse or immediate family member can strengthen combined eligibility.',
      },
      {
        title: 'Zero Floating Foreclosure Fee',
        description: 'Individual borrowers on floating-rate home loans typically enjoy zero prepayment penalties under RBI norms.',
      },
    ],
    useCases: [
      'Purchasing a ready-to-move or under-construction residential apartment',
      'Self-construction on an owned residential plot',
      'Refinancing an existing high-rate housing loan via balance transfer',
      'Home extension or major structural renovation',
    ],
    eligibilityCriteria: [
      { label: 'Age Window', detail: '21 to 65–70 years at final loan maturity' },
      { label: 'Down Payment', detail: 'Borrower funds 10%–25% own contribution plus stamp duty & registration' },
      { label: 'Property Clearance', detail: 'Clear legal title, approved building plan, and technical valuation by lender' },
      { label: 'Repayment Ratio', detail: 'Total EMIs generally kept within 45%–55% of net monthly household income' },
    ],
    requiredDocuments: [
      {
        group: 'Applicant KYC & Income',
        items: ['Identity & residence proof for applicant and co-applicant', 'Salary slips / Form 16 or 3 years business ITR & financials', 'Last 6 months bank account statements'],
      },
      {
        group: 'Property & Legal Chain',
        items: ['Agreement for Sale / Allotment Letter', 'Title chain documents & Encumbrance Certificate', 'Approved construction plan & builder NOC (where applicable)'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Calculate Long-Term Cost', description: 'Compare 15-year vs. 25-year amortization to observe total interest savings.' },
      { step: '02', title: 'Compare Benchmark Spreads', description: 'Look beyond teaser rates—check reset frequency, legal fees, and insurance rules.' },
      { step: '03', title: 'Sanction & Legal Valuation', description: 'Lender completes financial sanction followed by independent legal & technical property checks.' },
      { step: '04', title: 'Disbursal & Registration', description: 'Funds release either in full (ready property) or construction-linked stages.' },
    ],
    advantages: [
      'Lowest typical retail borrowing cost among consumer credit products',
      'Long tenures keep monthly EMIs manageable for families',
      'No prepayment penalty on individual floating-rate housing loans',
    ],
    limitations: [
      'Longer processing timeline (1–3 weeks) due to legal & technical property scrutiny',
      'Additional upfront costs for stamp duty, registration, and legal valuation',
      'Floating interest rates can fluctuate across interest rate cycles',
    ],
    faqs: [
      {
        question: 'Why does a 20-year vs 30-year tenure change total interest so dramatically?',
        answer: 'Because interest accrues monthly on the outstanding principal, slower principal reduction in early years of a 30-year loan significantly increases cumulative interest.',
      },
      {
        question: 'Is home loan insurance mandatory?',
        answer: 'While property insurance is often required for collateral protection, credit-life insurance bundled by lenders is typically optional—borrowers should verify terms clearly.',
      },
      {
        question: 'Can I make periodic lump-sum prepayments?',
        answer: 'Yes. Even one extra EMI equivalent per year on a floating-rate home loan can shave years off the effective loan tenure.',
      },
    ],
    relatedSlugs: ['loan-against-property', 'personal-loan', 'education-loan'],
  },
  {
    slug: 'car-loan',
    name: 'Car Loans',
    shortName: 'Car Loan',
    category: 'Secured',
    tagline: 'Structured auto financing for new, electric, and certified pre-owned vehicles.',
    summary: 'Vehicle-hypothecated loans offering predictable EMIs over 1 to 7 years with competitive fixed rates.',
    overview:
      'Car loans enable individuals and professionals to finance new passenger cars, EVs, or pre-owned vehicles with the vehicle hypothecated to the lender until full repayment. Most retail auto loans feature fixed interest rates for stable monthly budgeting.',
    illustrativeRateRange: '8.75% – 13.50% p.a. (Illustrative)',
    illustrativeAmountRange: '₹1 Lakh – ₹1 Cr (Illustrative)',
    illustrativeTenureRange: '12 – 84 Months',
    processingFeeNote: 'Typically ₹2,500 – ₹10,000 or up to 1% (varies by lender)',
    defaultCalculator: {
      principal: 900000,
      minPrincipal: 100000,
      maxPrincipal: 7500000,
      stepPrincipal: 25000,
      annualRate: 9.4,
      minRate: 8,
      maxRate: 16,
      tenureMonths: 60,
      minTenureMonths: 12,
      maxTenureMonths: 84,
    },
    keyHighlights: [
      'Financing across ICE, hybrid, and electric passenger vehicles',
      'Fixed-rate predictability over 1 to 7 year tenures',
      'Often up to 85%–90% of on-road price (subject to lender tier)',
    ],
    features: [
      {
        title: 'New & EV Vehicle Focus',
        description: 'Many banks offer dedicated green-mobility pricing concessions for electric passenger vehicles.',
      },
      {
        title: 'Pre-Owned Car Valuation',
        description: 'Certified used vehicles typically carry slightly shorter maximum tenures and lower LTV caps.',
      },
      {
        title: 'Dealer vs. Bank Comparison',
        description: 'Comparing dealer-sourced finance with direct bank quotes helps avoid hidden subvention or add-on markups.',
      },
      {
        title: 'Fixed EMI Protection',
        description: 'Most Indian auto loans lock your interest rate at sanction, shielding monthly budgets from mid-tenure rate hikes.',
      },
    ],
    useCases: [
      'Purchasing a new family hatchback, sedan, or SUV',
      'Transitioning to an electric vehicle with lower running costs',
      'Acquiring a certified pre-owned vehicle within 5 years of manufacture',
      'Replacing an aging commuter car with predictable monthly outlays',
    ],
    eligibilityCriteria: [
      { label: 'Applicant Age', detail: '21 to 65 years at end of loan tenure' },
      { label: 'Income Stability', detail: 'Minimum 1 year employment stability or 2 years self-employed financials' },
      { label: 'Vehicle Age Cap', detail: 'Used cars typically must be under 8–10 years old by loan maturity' },
      { label: 'Insurance', detail: 'Comprehensive motor insurance with lender hypothecation endorsement required' },
    ],
    requiredDocuments: [
      {
        group: 'Applicant Details',
        items: ['Identity & address verification', 'Last 3 months salary slips / 2 years ITR', 'Last 3–6 months bank statements'],
      },
      {
        group: 'Vehicle Documentation',
        items: ['Dealer proforma invoice (new vehicle)', 'RC copy & independent valuation report (used vehicle)', 'Motor insurance cover note'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Compare On-Road vs Loan Ratio', description: 'Keep a healthy 15%–20% down payment to reduce depreciation mismatch.' },
      { step: '02', title: 'Review Fixed Rate & Fees', description: 'Check documentation charges, stamp duty, and hypothecation removal costs.' },
      { step: '03', title: 'Sanction & Delivery Order', description: 'Lender issues delivery order to dealership upon down-payment receipt.' },
      { step: '04', title: 'Hypothecation & NOC', description: 'Upon full repayment, obtain Form 35 & lender NOC to clear RC hypothecation.' },
    ],
    advantages: [
      'Lower interest rates than unsecured personal loans due to vehicle security',
      'Preserves personal liquid savings while acquiring essential mobility',
      'Fixed monthly EMI simplifies multi-year household planning',
    ],
    limitations: [
      'Vehicles depreciate rapidly; overly long 7-year tenures increase total interest paid',
      'Foreclosure charges often apply on fixed-rate auto loans',
      'Used car loans typically carry higher rates than brand-new car financing',
    ],
    faqs: [
      {
        question: 'Should I choose a 5-year or 7-year car loan tenure?',
        answer: 'A 3-to-5-year tenure usually balances affordable EMIs against vehicle depreciation and cumulative interest. Use our EMI calculator to compare total interest before extending to 7 years.',
      },
      {
        question: 'Do electric vehicles qualify for different terms?',
        answer: 'Several Indian lenders offer slightly lower introductory spreads or zero processing fee campaigns on EVs, subject to lender terms at the time of application.',
      },
      {
        question: 'What happens after the final EMI is paid?',
        answer: 'The lender issues a No Objection Certificate (NOC) and signed Form 35, which you submit to the Regional Transport Office (RTO) to remove the hypothecation entry.',
      },
    ],
    relatedSlugs: ['personal-loan', 'home-loan', 'business-loan'],
  },
  {
    slug: 'education-loan',
    name: 'Education Loans',
    shortName: 'Education Loan',
    category: 'Asset-Backed',
    tagline: 'Structured academic funding for premier domestic and international universities.',
    summary: 'Covers tuition, living costs, and travel with moratorium options during the study period.',
    overview:
      'Education loans bridge the cost of undergraduate, postgraduate, and specialized vocational programs in India and abroad. Distinct from standard term loans, education loans generally offer a study-period moratorium so full EMIs begin after course completion.',
    illustrativeRateRange: '8.85% – 13.75% p.a. (Illustrative)',
    illustrativeAmountRange: '₹2 Lakhs – ₹1.5 Cr+ (Illustrative)',
    illustrativeTenureRange: 'Up to 15 Years (post moratorium)',
    processingFeeNote: 'Often Nil – 1% (frequently refundable or waived at PSU banks)',
    defaultCalculator: {
      principal: 2000000,
      minPrincipal: 200000,
      maxPrincipal: 15000000,
      stepPrincipal: 50000,
      annualRate: 10.25,
      minRate: 8,
      maxRate: 15,
      tenureMonths: 120,
      minTenureMonths: 24,
      maxTenureMonths: 180,
    },
    keyHighlights: [
      'Covers tuition, hostel/living, books, and international travel',
      'Moratorium period covers course duration plus 6–12 months',
      'Non-collateral options available for select premier institutions',
    ],
    features: [
      {
        title: 'Moratorium & Simple Interest Nuance',
        description: 'Full EMIs begin after the moratorium, though servicing simple interest during study prevents compounding.',
      },
      {
        title: 'Domestic & Global Universities',
        description: 'Supports accredited Indian institutions as well as STEM, MBA, and postgraduate degrees overseas.',
      },
      {
        title: 'Co-Applicant & Collateral Tiers',
        description: 'Smaller loans or premier-institute admits may be unsecured; higher overseas limits typically require property or FD collateral.',
      },
      {
        title: 'Disbursal Direct to Institution',
        description: 'Tuition tranches are remitted directly to the university per semester schedule, avoiding idle interest.',
      },
    ],
    useCases: [
      'Postgraduate MBA, engineering, medical, or design degrees in India',
      'Overseas Master’s or STEM programs in North America, Europe, or APAC',
      'Covering university hostel, health insurance, and flight expenses',
      'Skill-intensive executive fellowships at recognized universities',
    ],
    eligibilityCriteria: [
      { label: 'Admission Proof', detail: 'Confirmed offer letter from a recognized domestic or foreign institution' },
      { label: 'Co-Borrower', detail: 'Parent, guardian, or earning spouse as mandatory co-applicant in most cases' },
      { label: 'Collateral Threshold', detail: 'Usually required above lender-specified unsecured caps (varies by institute tier)' },
      { label: 'Academic Record', detail: 'Consistent prior academic transcripts and entrance test scores' },
    ],
    requiredDocuments: [
      {
        group: 'Student Academic Pack',
        items: ['University admission letter & official fee structure', 'Prior marksheets & standardized test scorecards (GRE/GMAT/IELTS/JEE/CAT)', 'Passport & visa documents (for overseas study)'],
      },
      {
        group: 'Co-Applicant & Collateral',
        items: ['Co-applicant KYC, income proof & 6-month bank statements', 'Collateral property or fixed deposit papers (if secured)'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Map Total Cost of Attendance', description: 'Include tuition, living expenses, currency buffer, and forex charges.' },
      { step: '02', title: 'Compare Moratorium Interest Rules', description: 'Check if paying simple interest while studying lowers total repayment.' },
      { step: '03', title: 'Submit Admission & Co-Applicant Pack', description: 'Sanction letters often support university visa financial-proof requirements.' },
      { step: '04', title: 'Semester-Wise Tranche Release', description: 'Interest accrues only on funds actually disbursed each term.' },
    ],
    advantages: [
      'Moratorium flexibility eases financial pressure during full-time study',
      'Interest accrued only on disbursed semester amounts rather than total sanction',
      'Zero prepayment penalties in most regulated education loan frameworks',
    ],
    limitations: [
      'Unpaid moratorium interest capitalizes into principal once full EMI begins',
      'Overseas loans carry foreign-exchange conversion costs if repaid from INR income',
      'Higher ticket amounts typically require tangible collateral and a strong co-applicant',
    ],
    faqs: [
      {
        question: 'What happens during the education loan moratorium?',
        answer: 'During the course period plus a grace window (typically 6–12 months), mandatory full EMIs are paused. However, simple interest continues accruing on disbursed funds.',
      },
      {
        question: 'Is collateral always required for studying abroad?',
        answer: 'Not always. Some banks and specialized NBFCs offer non-collateral education loans up to certain limits for high-ranking target universities, subject to co-applicant income and academic score.',
      },
      {
        question: 'Should we pay simple interest during the study period?',
        answer: 'If affordable, servicing monthly simple interest during college prevents that interest from capitalizing into a larger principal at the start of repayment.',
      },
    ],
    relatedSlugs: ['home-loan', 'personal-loan', 'loan-against-property'],
  },
  {
    slug: 'loan-against-property',
    name: 'Loan Against Property',
    shortName: 'Loan Against Property',
    category: 'Secured',
    tagline: 'Unlock long-term liquidity from residential or commercial real estate without selling.',
    summary: 'High-value mortgage-backed financing with lower rates and tenures up to 15 years.',
    overview:
      'Loan Against Property (LAP) lets property owners pledge self-occupied, rented, or commercial real estate to raise substantial capital for business expansion, debt consolidation, or major family commitments—at significantly lower rates than unsecured loans.',
    illustrativeRateRange: '9.25% – 12.75% p.a. (Illustrative)',
    illustrativeAmountRange: '₹5 Lakhs – ₹5 Cr+ (Illustrative)',
    illustrativeTenureRange: '3 – 15 Years',
    processingFeeNote: 'Typically 0.50% – 1.50% + legal & technical valuation charges',
    defaultCalculator: {
      principal: 3500000,
      minPrincipal: 500000,
      maxPrincipal: 25000000,
      stepPrincipal: 100000,
      annualRate: 10.1,
      minRate: 8.5,
      maxRate: 15,
      tenureMonths: 144,
      minTenureMonths: 36,
      maxTenureMonths: 180,
    },
    keyHighlights: [
      'Continue occupying or earning rent on your mortgaged property',
      'Substantially lower rates than unsecured personal/business credit',
      'Typically 50%–70% of assessed market property value (LTV)',
    ],
    features: [
      {
        title: 'High Ticket Eligibility',
        description: 'Leverage built-up real estate equity for larger capital requirements without liquidating long-term assets.',
      },
      {
        title: 'Broad End-Use Permissibility',
        description: 'Suitable for business working capital, consolidating costly unsecured debt, medical needs, or education.',
      },
      {
        title: 'Residential & Commercial Collateral',
        description: 'Lenders accept clear-title residential flats, independent houses, and approved commercial premises.',
      },
      {
        title: 'Extended 15-Year Amortization',
        description: 'Spread large loan sizes over up to 180 months to keep monthly cash-flow commitments manageable.',
      },
    ],
    useCases: [
      'Consolidating multiple high-interest unsecured business loans into one lower-rate mortgage',
      'Funding long-horizon capital expenditure or factory expansion',
      'Bridging large family healthcare or overseas education costs',
      'Refinancing an existing high-cost LAP via balance transfer',
    ],
    eligibilityCriteria: [
      { label: 'Property Ownership', detail: 'Clear, marketable title free of prior encumbrances or disputes' },
      { label: 'Loan-to-Value (LTV)', detail: 'Generally 50%–70% of current fair market value determined by valuer' },
      { label: 'Income Servicing', detail: 'Demonstrable salary, business profits, or rental cash flows to cover EMI' },
      { label: 'Property Age & Type', detail: 'Approved construction within lender-specified structural age limits' },
    ],
    requiredDocuments: [
      {
        group: 'Borrower & Income Records',
        items: ['Identity & address proof of all property co-owners', 'Last 3 years ITR, balance sheet & P&L (self-employed) or salary proofs', 'Last 6–12 months primary bank statements'],
      },
      {
        group: 'Collateral Property Chain',
        items: ['Original registered Sale Deed & past ownership chain', 'Approved building plan & occupancy certificate', 'Latest property tax receipts & society NOC'],
      },
    ],
    processSteps: [
      { step: '01', title: 'Assess Property Equity & Cash Flow', description: 'Remember lenders evaluate both property value AND monthly repayment capacity.' },
      { step: '02', title: 'Compare Term Loan vs Overdraft', description: 'Evaluate fixed EMI term LAP against drop-line overdraft structures if cash flows fluctuate.' },
      { step: '03', title: 'Legal & Technical Inspection', description: 'Independent empanelled lawyers and engineers verify title chain and valuation.' },
      { step: '04', title: 'Mortgage Creation & Disbursal', description: 'Equitable/registered mortgage is recorded prior to tranche release.' },
    ],
    advantages: [
      'Much lower interest cost compared to unsecured personal or business loans',
      'Retain full possession and rental yield of the pledged property',
      'Longer tenures up to 15 years preserve monthly liquidity',
    ],
    limitations: [
      'Property remains mortgaged as security; default risks collateral enforcement',
      'Legal and technical property verification takes longer than unsecured loans',
      'Strict documentation required for older or joint-inherited properties',
    ],
    faqs: [
      {
        question: 'Can I still live in or rent out the property pledged under LAP?',
        answer: 'Yes. You retain full usage and rental rights of the property while servicing the loan; the lender holds a security charge on the title documents until closure.',
      },
      {
        question: 'Why is the sanctioned amount sometimes lower than 70% of property value?',
        answer: 'Lenders cap loan size at the lower of property LTV limit OR income-based repayment capacity (FOIR). Even high-value property requires sufficient demonstrable income to service the EMI.',
      },
      {
        question: 'Is LAP different from a Home Loan?',
        answer: 'Yes. Home loans finance buying/building a house at slightly lower rates, whereas LAP unlocks equity from an already-owned property for broader personal or business uses.',
      },
    ],
    relatedSlugs: ['home-loan', 'business-loan', 'personal-loan'],
  },
];

export const LOAN_BY_SLUG: Record<LoanSlug, LoanProduct> = LOAN_PRODUCTS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<LoanSlug, LoanProduct>,
);
