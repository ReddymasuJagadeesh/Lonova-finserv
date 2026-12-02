import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LOAN_PRODUCTS } from '../../data/loans';
import type { EligibilityInput, LoanSlug } from '../../types/finance';
import { calculateIllustrativeEligibility } from '../../utils/calculations';
import { formatCompactINR, formatINR } from '../../utils/formatting';
import { DemoNotice } from '../common/CommonUi';

const INITIAL_INPUT: EligibilityInput = {
  fullName: '',
  age: 30,
  cityTier: 'Metro',
  employmentType: 'Salaried',
  workExperienceYears: 4,
  monthlyIncome: 85000,
  existingMonthlyEmis: 12000,
  desiredLoanSlug: 'personal-loan',
  desiredTenureMonths: 36,
  creditBand: '750+',
};

const STEP_LABELS = [
  'Personal Details',
  'Employment Profile',
  'Monthly Income',
  'Existing Obligations',
  'Sample Assessment',
];

export function EligibilityWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<EligibilityInput>(INITIAL_INPUT);
  const [stepError, setStepError] = useState('');

  const assessment = useMemo(() => calculateIllustrativeEligibility(form), [form]);

  const validateAndNext = () => {
    setStepError('');
    if (step === 1) {
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        setStepError('Please enter a name (or demo label) with at least 2 characters.');
        return;
      }
      if (form.age < 21 || form.age > 65) {
        setStepError('Indicative applicant age should be between 21 and 65 years.');
        return;
      }
    }
    if (step === 3 && form.monthlyIncome < 10000) {
      setStepError('Enter a monthly income of at least ₹10,000 to generate an illustrative estimate.');
      return;
    }
    if (step === 4 && form.existingMonthlyEmis < 0) {
      setStepError('Existing obligations cannot be negative.');
      return;
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const resetWizard = () => {
    setForm(INITIAL_INPUT);
    setStep(1);
    setStepError('');
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-brand-muted">
          <span>
            Step {step} of 5 — <span className="text-brand-navy">{STEP_LABELS[step - 1]}</span>
          </span>
          <span>{Math.round((step / 5) * 100)}% Complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-mint transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
        <div className="mt-3 hidden grid-cols-5 gap-2 sm:grid">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step;
            return (
              <div
                key={label}
                className={`text-[11px] font-medium ${
                  active ? 'font-semibold text-brand-primary' : done ? 'text-brand-antiqueGold' : 'text-brand-muted'
                }`}
              >
                {num}. {label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-brand-navy">Step 1: Personal Details (Demo)</h3>
            <p className="mt-1 text-sm text-brand-muted">
              No PAN, Aadhaar, or mobile OTP is requested in this browser-only demonstration.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="elig-name" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Full Name
              </label>
              <input
                id="elig-name"
                type="text"
                placeholder="e.g., Priya Nair"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="elig-age" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Age (Years)
              </label>
              <input
                id="elig-age"
                type="number"
                min={21}
                max={65}
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) || 21 })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="elig-city" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                City Category
              </label>
              <select
                id="elig-city"
                value={form.cityTier}
                onChange={(e) => setForm({ ...form, cityTier: e.target.value as EligibilityInput['cityTier'] })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
              >
                <option value="Metro">Metro City</option>
                <option value="Tier 1 / 2">Tier 1 / Tier 2 City</option>
                <option value="Other">Other Location</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-brand-navy">Step 2: Employment Information</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Employment structure and vintage influence lender documentation and underwriting benchmarks.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(['Salaried', 'Self-Employed Professional', 'Business Owner'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setForm({ ...form, employmentType: type })}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  form.employmentType === type
                    ? 'border-brand-primary bg-brand-primary/5 shadow-sm'
                    : 'border-slate-200 bg-brand-surface/50 hover:border-slate-300'
                }`}
              >
                <p className="font-display text-sm font-bold text-brand-navy">{type}</p>
                <p className="mt-1 text-xs text-brand-muted">
                  {type === 'Salaried'
                    ? 'Regular monthly payroll credits'
                    : type === 'Self-Employed Professional'
                      ? 'Doctors, CAs, architects, consultants'
                      : 'Proprietors, partners, MSME directors'}
                </p>
              </button>
            ))}
          </div>
          <div className="max-w-xs">
            <label htmlFor="elig-exp" className="mb-1.5 block text-xs font-semibold text-brand-ink">
              Total Experience / Business Vintage (Years)
            </label>
            <input
              id="elig-exp"
              type="number"
              min={0}
              max={45}
              value={form.workExperienceYears}
              onChange={(e) => setForm({ ...form, workExperienceYears: Math.max(0, Number(e.target.value) || 0) })}
              className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-brand-navy">Step 3: Monthly Income & Loan Goal</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Select your target loan category, preferred tenure, and net monthly income.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="elig-income" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Net Monthly Income (₹)
              </label>
              <input
                id="elig-income"
                type="number"
                min={10000}
                step={5000}
                value={form.monthlyIncome}
                onChange={(e) => setForm({ ...form, monthlyIncome: Math.max(0, Number(e.target.value) || 0) })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm font-semibold text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="elig-loan" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Loan Category
              </label>
              <select
                id="elig-loan"
                value={form.desiredLoanSlug}
                onChange={(e) => setForm({ ...form, desiredLoanSlug: e.target.value as LoanSlug })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
              >
                {LOAN_PRODUCTS.map((loan) => (
                  <option key={loan.slug} value={loan.slug}>
                    {loan.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="elig-tenure" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Preferred Tenure (Months)
              </label>
              <select
                id="elig-tenure"
                value={form.desiredTenureMonths}
                onChange={(e) => setForm({ ...form, desiredTenureMonths: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
              >
                {[12, 24, 36, 48, 60, 84, 120, 180, 240].map((m) => (
                  <option key={m} value={m}>
                    {m} months ({m / 12} {m === 12 ? 'year' : 'years'})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-brand-navy">Step 4: Existing Financial Obligations</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Lenders compute your Fixed Obligation to Income Ratio (FOIR) by subtracting ongoing EMIs.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="elig-emis" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Total Ongoing Monthly EMIs (₹)
              </label>
              <input
                id="elig-emis"
                type="number"
                min={0}
                step={1000}
                value={form.existingMonthlyEmis}
                onChange={(e) => setForm({ ...form, existingMonthlyEmis: Math.max(0, Number(e.target.value) || 0) })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm font-semibold text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="elig-credit" className="mb-1.5 block text-xs font-semibold text-brand-ink">
                Self-Assessed Credit Score Band
              </label>
              <select
                id="elig-credit"
                value={form.creditBand}
                onChange={(e) => setForm({ ...form, creditBand: e.target.value as EligibilityInput['creditBand'] })}
                className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
              >
                <option value="750+">750+ (Strong repayment track record)</option>
                <option value="700-749">700 – 749 (Good standing)</option>
                <option value="650-699">650 – 699 (Moderate / building history)</option>
                <option value="New to Credit">New to Credit / No score yet</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-goldLight/70 px-3 py-1 text-xs font-semibold text-brand-antiqueGold">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Illustrative Eligibility Output (Demo Only)
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-brand-navy">
                Sample Estimate for {form.fullName || 'Applicant'}
              </h3>
            </div>
            <span className="rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
              {assessment.indicativeBand}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-brand-navy p-5 text-white">
              <p className="text-xs text-slate-300">Illustrative Borrowing Capacity</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-brand-mint tabular-nums sm:text-3xl">
                {formatCompactINR(assessment.estimatedMaxLoan)}
              </p>
              <p className="mt-1 text-xs text-slate-300 tabular-nums">{formatINR(assessment.estimatedMaxLoan)}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-brand-surface p-5">
              <p className="text-xs font-medium text-brand-muted">Estimated Comfort Monthly EMI</p>
              <p className="mt-1 font-display text-2xl font-bold text-brand-navy tabular-nums">
                {formatINR(assessment.estimatedComfortEmi)}
              </p>
              <p className="mt-1 text-xs text-brand-muted">Over {form.desiredTenureMonths} months</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-brand-surface p-5">
              <p className="text-xs font-medium text-brand-muted">Existing Obligations Ratio (FOIR)</p>
              <p className="mt-1 font-display text-2xl font-bold text-brand-navy tabular-nums">
                {assessment.foirRatioPercent}%
              </p>
              <p className="mt-1 text-xs text-brand-muted">Of {formatINR(form.monthlyIncome)}/mo income</p>
            </div>
          </div>

          <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-brand-muted">
            {assessment.guidanceNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>

          <DemoNotice title="Not a Credit Approval or Bureau Check">
            This sample output uses simple browser-side FOIR arithmetic for educational planning only. It does not constitute loan approval, credit scoring, or a lender offer.
          </DemoNotice>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/loans/${form.desiredLoanSlug}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-electric"
            >
              Explore Selected Loan Guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/compare-loans"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary"
            >
              View Illustrative Offers
            </Link>
          </div>
        </div>
      )}

      {stepError && (
        <p className="mt-4 rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700" role="alert">
          {stepError}
        </p>
      )}

      {/* Navigation Buttons */}
      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => {
              setStepError('');
              setStep((prev) => Math.max(1, prev - 1));
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-brand-ink hover:bg-brand-surface"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
          </button>
        ) : (
          <span className="text-xs text-brand-muted">Browser-only demo · Zero data stored</span>
        )}

        {step < 5 ? (
          <button
            type="button"
            onClick={validateAndNext}
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-electric"
          >
            {step === 4 ? 'View Sample Assessment' : 'Continue'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={resetWizard}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-surface"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start New Estimate
          </button>
        )}
      </div>
    </div>
  );
}
