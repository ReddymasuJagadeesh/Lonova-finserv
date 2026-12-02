import type { FaqCategory } from '../types/finance';

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'platform-transparency',
    title: 'Platform & Transparency',
    description: 'How Lonova Finserv works and what our showcase demonstrations provide.',
    items: [
      {
        question: 'Is Lonova Finserv a bank or an NBFC?',
        answer:
          'No. Lonova Finserv is presented as a digital loan showcase, financial education, and comparison interface. It is not a bank or NBFC and does not directly underwrite, sanction, or disburse loans.',
      },
      {
        question: 'Are the lender rates and offers shown on this site live binding quotes?',
        answer:
          'All lender names, interest rate bands, APR examples, and comparison figures on this website are strictly illustrative demonstrations. Actual rates, fees, and sanctions depend entirely on the regulated lender’s assessment.',
      },
      {
        question: 'Does Lonova Finserv collect PAN, Aadhaar, or bank login credentials?',
        answer:
          'No. Our static showcase tools (EMI calculator, eligibility estimator, and contact form demo) never ask for PAN, Aadhaar, bank credentials, or OTPs.',
      },
    ],
  },
  {
    id: 'emi-and-rates',
    title: 'EMI Calculator & Interest Rates',
    description: 'How monthly instalments, reducing-balance math, and APR are calculated.',
    items: [
      {
        question: 'Which formula does the Lonova EMI calculator use?',
        answer:
          'It uses the standard reducing-balance EMI formula: EMI = P × r × (1+r)^n / ((1+r)^n − 1), matching how regulated Indian banks and NBFCs compute monthly term loan instalments.',
      },
      {
        question: 'Why does total interest increase sharply when I extend loan tenure?',
        answer:
          'Longer tenures reduce your monthly EMI by slowing down principal repayment each month. Because interest accrues on the unpaid principal balance, carrying that balance for extra years raises total cumulative interest.',
      },
      {
        question: 'What is the difference between Interest Rate and APR?',
        answer:
          'The headline interest rate applies only to the principal balance, whereas Annual Percentage Rate (APR) expresses the total annualized cost of credit including processing fees and mandatory lender charges.',
      },
    ],
  },
  {
    id: 'eligibility-and-docs',
    title: 'Eligibility & Documentation',
    description: 'Understanding FOIR, credit history, and standard lender document packs.',
    items: [
      {
        question: 'Does the Loan Eligibility Demo affect my credit score?',
        answer:
          'No. The eligibility walkthrough runs completely in your browser using illustrative FOIR math and never connects to a credit bureau or triggers a hard enquiry.',
      },
      {
        question: 'What is FOIR (Fixed Obligation to Income Ratio)?',
        answer:
          'FOIR measures the percentage of your gross or net monthly income already committed to existing EMIs and fixed obligations. Lenders generally prefer total EMIs including the proposed loan to stay within 45%–55% of income.',
      },
      {
        question: 'Can I compare secured and unsecured options before applying?',
        answer:
          'Yes. Use our Loan Comparison page and individual loan guides to weigh unsecured speed (Personal or Business Loans) against lower-rate secured facilities (Home Loan or Loan Against Property).',
      },
    ],
  },
];
