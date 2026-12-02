import { Calculator, ChevronDown, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LOAN_PRODUCTS } from '../../data/loans';
import { calculateReducingBalanceEmi } from '../../utils/calculations';
import { formatCompactINR, formatINR, formatTenureLabel } from '../../utils/formatting';
import { AnimatedNumber } from '../animations/MotionPrimitives';
import { PrincipalInterestChart } from '../charts/PrincipalInterestChart';

interface EmiCalculatorWidgetProps {
  initialPrincipal?: number;
  minPrincipal?: number;
  maxPrincipal?: number;
  stepPrincipal?: number;
  initialRate?: number;
  minRate?: number;
  maxRate?: number;
  initialTenureMonths?: number;
  minTenureMonths?: number;
  maxTenureMonths?: number;
  showPresets?: boolean;
  showScheduleToggle?: boolean;
  title?: string;
}

function sliderBackground(value: number, min: number, max: number) {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return {
    background: `linear-gradient(to right, #D8B66E 0%, #D8B66E ${pct}%, #E6D4F7 ${pct}%, #E6D4F7 100%)`,
  };
}

export function EmiCalculatorWidget({
  initialPrincipal = 1000000,
  minPrincipal = 50000,
  maxPrincipal = 10000000,
  stepPrincipal = 25000,
  initialRate = 10.5,
  minRate = 7.5,
  maxRate = 24,
  initialTenureMonths = 60,
  minTenureMonths = 12,
  maxTenureMonths = 360,
  showPresets = false,
  showScheduleToggle = true,
  title = 'Find Out How Much You Need to Pay Every Month',
}: EmiCalculatorWidgetProps) {
  const [activePreset, setActivePreset] = useState<string>('custom');
  const [principal, setPrincipal] = useState(initialPrincipal);
  const [rate, setRate] = useState(initialRate);
  const [tenureMonths, setTenureMonths] = useState(initialTenureMonths);
  const [bounds, setBounds] = useState({
    minPrincipal,
    maxPrincipal,
    stepPrincipal,
    minRate,
    maxRate,
    minTenureMonths,
    maxTenureMonths,
  });
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const result = useMemo(
    () => calculateReducingBalanceEmi(principal, rate, tenureMonths),
    [principal, rate, tenureMonths],
  );

  const applyPreset = (slug: string) => {
    const product = LOAN_PRODUCTS.find((item) => item.slug === slug);
    if (!product) return;
    const cfg = product.defaultCalculator;
    setActivePreset(slug);
    setBounds({
      minPrincipal: cfg.minPrincipal,
      maxPrincipal: cfg.maxPrincipal,
      stepPrincipal: cfg.stepPrincipal,
      minRate: cfg.minRate,
      maxRate: cfg.maxRate,
      minTenureMonths: cfg.minTenureMonths,
      maxTenureMonths: cfg.maxTenureMonths,
    });
    setPrincipal(cfg.principal);
    setRate(cfg.annualRate);
    setTenureMonths(cfg.tenureMonths);
  };

  const handleReset = () => {
    setActivePreset('custom');
    setBounds({
      minPrincipal,
      maxPrincipal,
      stepPrincipal,
      minRate,
      maxRate,
      minTenureMonths,
      maxTenureMonths,
    });
    setPrincipal(initialPrincipal);
    setRate(initialRate);
    setTenureMonths(initialTenureMonths);
  };

  const clampNumber = (val: number, low: number, high: number) => Math.min(high, Math.max(low, val));

  return (
    <div className="rounded-3xl border border-brand-lavenderPrimary/35 bg-white/85 p-5 shadow-card backdrop-blur-md sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-brand-navy sm:text-2xl">{title}</h3>
          <p className="mt-1 text-xs text-brand-muted sm:text-sm">
            Slide the bars below to see your monthly payment, total interest, and full repayment in real time.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-lavenderSurface bg-brand-softLavender px-3.5 py-1.5 text-xs font-semibold text-brand-deepLavender transition-colors hover:border-brand-gold hover:text-brand-navy"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {showPresets && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Loan calculator presets">
          {LOAN_PRODUCTS.map((loan) => (
            <button
              key={loan.slug}
              type="button"
              onClick={() => applyPreset(loan.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activePreset === loan.slug
                  ? 'bg-brand-deepLavender text-white shadow-sm'
                  : 'bg-brand-softLavender text-brand-muted hover:bg-brand-lavenderSurface hover:text-brand-navy'
              }`}
            >
              {loan.shortName}
            </button>
          ))}
        </div>
      )}

      {/* Two-Panel IMAGE 2 Layout: Light Lavender Inputs (Left) + Deep Purple Results (Right) */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-brand-lavenderSurface bg-gradient-to-br from-white via-brand-softLavender/65 to-brand-ivory p-5 sm:p-7 lg:col-span-6">
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-brand-lavenderSurface pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-goldLight/70 text-brand-antiqueGold">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold text-brand-navy">Loan Details</span>
            </div>

            {/* Loan Amount */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="emi-principal" className="text-sm font-semibold text-brand-ink">
                  Loan Amount
                </label>
                <div className="flex items-center rounded-xl border border-brand-lavenderPrimary/40 bg-white px-3 py-1.5 shadow-sm">
                  <span className="mr-1 text-sm font-semibold text-brand-deepLavender">₹</span>
                  <input
                    id="emi-principal"
                    type="number"
                    min={bounds.minPrincipal}
                    max={bounds.maxPrincipal}
                    step={bounds.stepPrincipal}
                    value={principal}
                    onChange={(e) => {
                      const num = Number(e.target.value);
                      if (!Number.isNaN(num)) setPrincipal(clampNumber(num, bounds.minPrincipal, bounds.maxPrincipal));
                    }}
                    className="w-28 bg-transparent text-right font-display text-sm font-bold text-brand-navy tabular-nums focus:outline-none"
                  />
                </div>
              </div>
              <input
                type="range"
                aria-label="Loan Amount Slider"
                min={bounds.minPrincipal}
                max={bounds.maxPrincipal}
                step={bounds.stepPrincipal}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                style={sliderBackground(principal, bounds.minPrincipal, bounds.maxPrincipal)}
                className="fintech-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-brand-muted tabular-nums">
                <span>{formatCompactINR(bounds.minPrincipal)}</span>
                <span>{formatCompactINR(bounds.maxPrincipal)}</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="emi-rate" className="text-sm font-semibold text-brand-ink">
                  Interest Rate (p.a.)
                </label>
                <div className="flex items-center rounded-xl border border-brand-lavenderPrimary/40 bg-white px-3 py-1.5 shadow-sm">
                  <input
                    id="emi-rate"
                    type="number"
                    min={bounds.minRate}
                    max={bounds.maxRate}
                    step={0.1}
                    value={rate}
                    onChange={(e) => {
                      const num = Number(e.target.value);
                      if (!Number.isNaN(num)) setRate(clampNumber(num, bounds.minRate, bounds.maxRate));
                    }}
                    className="w-16 bg-transparent text-right font-display text-sm font-bold text-brand-navy tabular-nums focus:outline-none"
                  />
                  <span className="ml-1 text-sm font-semibold text-brand-deepLavender">%</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Annual Interest Rate Slider"
                min={bounds.minRate}
                max={bounds.maxRate}
                step={0.05}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                style={sliderBackground(rate, bounds.minRate, bounds.maxRate)}
                className="fintech-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-brand-muted tabular-nums">
                <span>{bounds.minRate}%</span>
                <span>{bounds.maxRate}%</span>
              </div>
            </div>

            {/* Tenure */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="emi-tenure" className="text-sm font-semibold text-brand-ink">
                  Loan Tenure
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-brand-muted">{formatTenureLabel(tenureMonths)}</span>
                  <div className="flex items-center rounded-xl border border-brand-lavenderPrimary/40 bg-white px-3 py-1.5 shadow-sm">
                    <input
                      id="emi-tenure"
                      type="number"
                      min={bounds.minTenureMonths}
                      max={bounds.maxTenureMonths}
                      step={6}
                      value={tenureMonths}
                      onChange={(e) => {
                        const num = Number(e.target.value);
                        if (!Number.isNaN(num)) {
                          setTenureMonths(clampNumber(num, bounds.minTenureMonths, bounds.maxTenureMonths));
                        }
                      }}
                      className="w-14 bg-transparent text-right font-display text-sm font-bold text-brand-navy tabular-nums focus:outline-none"
                    />
                    <span className="ml-1 text-xs font-semibold text-brand-deepLavender">mo</span>
                  </div>
                </div>
              </div>
              <input
                type="range"
                aria-label="Loan Tenure Slider"
                min={bounds.minTenureMonths}
                max={bounds.maxTenureMonths}
                step={6}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                style={sliderBackground(tenureMonths, bounds.minTenureMonths, bounds.maxTenureMonths)}
                className="fintech-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-brand-muted tabular-nums">
                <span>{formatTenureLabel(bounds.minTenureMonths)}</span>
                <span>{formatTenureLabel(bounds.maxTenureMonths)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setScheduleOpen(true)}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-deepLavender to-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-navy-glow transition-all hover:brightness-110"
          >
            <Calculator className="h-4 w-4 text-brand-goldLight" aria-hidden="true" />
            <span>Calculate EMI & Breakdown</span>
          </button>
        </div>

        {/* Right Deep-Purple Results Panel */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-[#622A83] via-[#4C206A] to-[#30183F] p-6 text-white shadow-navy-glow sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-goldLight">Your Monthly EMI</p>
            <p className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-brand-goldLight sm:text-5xl">
              <AnimatedNumber value={result.emi} formatter={formatINR} />
              <span className="ml-2 text-base font-medium text-white/75">/month</span>
            </p>

            <div className="mt-6 divide-y divide-white/15 border-y border-white/15 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">Principal Amount</span>
                <span className="font-display font-bold text-white tabular-nums">{formatINR(result.principal)}</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">Total Interest</span>
                <span className="font-display font-bold text-brand-goldLight tabular-nums">{formatINR(result.totalInterest)}</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-white/80">Total Repayment</span>
                <span className="font-display font-bold text-white tabular-nums">{formatINR(result.totalPayment)}</span>
              </div>
            </div>
          </div>

          <PrincipalInterestChart
            principal={result.principal}
            totalInterest={result.totalInterest}
            totalPayment={result.totalPayment}
            darkSurface
          />
        </div>
      </div>

      {/* Yearly Payment Breakdown */}
      {showScheduleToggle && result.yearlySchedule.length > 0 && (
        <div className="mt-7 border-t border-brand-lavenderSurface pt-5">
          <button
            type="button"
            onClick={() => setScheduleOpen((prev) => !prev)}
            aria-expanded={scheduleOpen}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deepLavender hover:text-brand-antiqueGold"
          >
            <span>{scheduleOpen ? 'Hide' : 'See'} Year-by-Year Payment Breakdown</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${scheduleOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {scheduleOpen && (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-lavenderSurface">
              <table className="min-w-full divide-y divide-brand-lavenderSurface text-left text-xs sm:text-sm">
                <thead className="bg-brand-softLavender font-semibold text-brand-navy">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3">Principal Paid</th>
                    <th className="px-4 py-3">Interest Paid</th>
                    <th className="px-4 py-3">Closing Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-lavenderSurface/60 bg-white tabular-nums">
                  {result.yearlySchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-brand-softLavender/50">
                      <td className="px-4 py-2.5 font-semibold text-brand-ink">Year {row.year}</td>
                      <td className="px-4 py-2.5 text-brand-deepLavender">{formatINR(row.principalPaid)}</td>
                      <td className="px-4 py-2.5 font-semibold text-brand-antiqueGold">{formatINR(row.interestPaid)}</td>
                      <td className="px-4 py-2.5 font-medium text-brand-ink">{formatINR(row.closingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
