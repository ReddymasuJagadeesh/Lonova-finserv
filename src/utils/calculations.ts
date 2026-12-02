import type { EligibilityAssessment, EligibilityInput, EmiResult } from '../types/finance';

/**
 * Computes monthly EMI and yearly amortization schedule using the standard
 * reducing-balance formula: EMI = P * r * (1 + r)^n / ((1 + r)^n - 1).
 */
export function calculateReducingBalanceEmi(
  principalInput: number,
  annualRatePercent: number,
  tenureMonthsInput: number,
): EmiResult {
  const principal = Math.max(0, Number.isFinite(principalInput) ? principalInput : 0);
  const tenureMonths = Math.max(1, Math.round(Number.isFinite(tenureMonthsInput) ? tenureMonthsInput : 12));
  const ratePercent = Math.max(0, Number.isFinite(annualRatePercent) ? annualRatePercent : 0);
  const monthlyRate = ratePercent / 12 / 100;

  let exactEmi = 0;
  if (principal === 0) {
    exactEmi = 0;
  } else if (monthlyRate === 0) {
    exactEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    exactEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  let balance = principal;
  const yearlySchedule: EmiResult['yearlySchedule'] = [];
  let yearPrincipal = 0;
  let yearInterest = 0;
  let totalInterestExact = 0;

  for (let month = 1; month <= tenureMonths; month += 1) {
    const interestForMonth = balance * monthlyRate;
    const principalForMonth = Math.min(balance, exactEmi - interestForMonth);
    balance = Math.max(0, balance - principalForMonth);

    yearInterest += interestForMonth;
    yearPrincipal += principalForMonth;
    totalInterestExact += interestForMonth;

    if (month % 12 === 0 || month === tenureMonths) {
      yearlySchedule.push({
        year: Math.ceil(month / 12),
        principalPaid: Math.round(yearPrincipal),
        interestPaid: Math.round(yearInterest),
        closingBalance: Math.round(balance),
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  const emi = Math.round(exactEmi);
  const totalInterest = Math.round(totalInterestExact);
  const totalPayment = Math.round(principal + totalInterestExact);
  const interestRatioPercent = totalPayment > 0 ? Math.round((totalInterest / totalPayment) * 1000) / 10 : 0;

  return {
    emi,
    principal: Math.round(principal),
    totalInterest,
    totalPayment,
    interestRatioPercent,
    yearlySchedule,
  };
}

/**
 * Calculates an illustrative, non-binding borrowing capacity estimate using a
 * standard FOIR (Fixed Obligation to Income Ratio) heuristic. Not a credit check.
 */
export function calculateIllustrativeEligibility(input: EligibilityInput): EligibilityAssessment {
  const income = Math.max(0, input.monthlyIncome);
  const existingEmis = Math.max(0, input.existingMonthlyEmis);

  // Illustrative maximum FOIR cap based on income & credit band
  let targetFoir = 0.45;
  if (income >= 100000) targetFoir = 0.55;
  else if (income >= 50000) targetFoir = 0.5;

  if (input.creditBand === '650-699') targetFoir -= 0.05;
  if (input.creditBand === 'New to Credit') targetFoir -= 0.07;

  const maxAllowedObligation = income * targetFoir;
  const availableMonthlyEmi = Math.max(0, Math.round(maxAllowedObligation - existingEmis));
  const currentFoirPercent = income > 0 ? Math.min(100, Math.round((existingEmis / income) * 100)) : 0;

  // Indicative sample annual interest rate strictly for mathematical demonstration
  const benchmarkRateBySlug: Record<EligibilityInput['desiredLoanSlug'], number> = {
    'home-loan': 9.0,
    'loan-against-property': 10.25,
    'car-loan': 9.75,
    'education-loan': 10.5,
    'personal-loan': 12.5,
    'business-loan': 14.5,
  };

  const sampleRate = benchmarkRateBySlug[input.desiredLoanSlug];
  const r = sampleRate / 12 / 100;
  const n = Math.max(6, input.desiredTenureMonths);
  const factor = Math.pow(1 + r, n);
  const estimatedMaxLoan = availableMonthlyEmi > 0 ? Math.round((availableMonthlyEmi * (factor - 1)) / (r * factor)) : 0;

  let indicativeBand: EligibilityAssessment['indicativeBand'] = 'Conservative Illustrative Profile';
  if (availableMonthlyEmi >= 15000 && (input.creditBand === '750+' || input.creditBand === '700-749') && currentFoirPercent <= 35) {
    indicativeBand = 'Strong Illustrative Profile';
  } else if (availableMonthlyEmi >= 5000 && currentFoirPercent <= 50) {
    indicativeBand = 'Moderate Illustrative Profile';
  }

  const guidanceNotes: string[] = [
    `This illustrative model reserves roughly ${Math.round(targetFoir * 100)}% of monthly income as total EMI capacity before subtracting existing obligations.`,
    `Sample principal estimate assumes an illustrative benchmark rate of ${sampleRate}% p.a. over ${n} months purely for calculation.`,
  ];

  if (currentFoirPercent > 40) {
    guidanceNotes.push('Existing monthly obligations exceed 40% of declared income; lenders commonly inspect debt-to-income ratios closely.');
  }
  if (input.workExperienceYears < 1) {
    guidanceNotes.push('Shorter employment or business vintage may require additional income continuity documents with lending partners.');
  }
  if (input.creditBand === 'New to Credit') {
    guidanceNotes.push('Applicants new to credit often begin with smaller ticket sizes or secured/co-applicant structures.');
  }

  return {
    estimatedMaxLoan,
    estimatedComfortEmi: availableMonthlyEmi,
    foirRatioPercent: currentFoirPercent,
    indicativeBand,
    guidanceNotes,
  };
}
