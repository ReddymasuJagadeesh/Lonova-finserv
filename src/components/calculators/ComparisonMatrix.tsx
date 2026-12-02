import { ArrowUpDown, CheckCircle2, Eye, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ILLUSTRATIVE_OFFERS } from '../../data/comparisonOffers';
import { LOAN_PRODUCTS } from '../../data/loans';
import type { IllustrativeOffer, LoanSlug } from '../../types/finance';
import { formatCompactINR } from '../../utils/formatting';
import { DemoNotice } from '../common/CommonUi';

interface ComparisonMatrixProps {
  initialCategory?: LoanSlug | 'all';
  compact?: boolean;
}

type SortKey = 'rate-asc' | 'rate-desc' | 'tenure-desc' | 'amount-desc';

export function ComparisonMatrix({ initialCategory = 'all', compact = false }: ComparisonMatrixProps) {
  const [category, setCategory] = useState<LoanSlug | 'all'>(initialCategory);
  const [lenderType, setLenderType] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('rate-asc');
  const [selectedOffer, setSelectedOffer] = useState<IllustrativeOffer | null>(null);

  const filtered = useMemo(() => {
    const base = ILLUSTRATIVE_OFFERS.filter((offer) => {
      const catMatch = category === 'all' || offer.loanSlug === category;
      const typeMatch = lenderType === 'all' || offer.lenderType === lenderType;
      return catMatch && typeMatch;
    });

    const sorted = [...base].sort((a, b) => {
      if (sortKey === 'rate-asc') return a.minRate - b.minRate;
      if (sortKey === 'rate-desc') return b.minRate - a.minRate;
      if (sortKey === 'tenure-desc') return b.maxTenureMonths - a.maxTenureMonths;
      return b.maxAmount - a.maxAmount;
    });

    return compact ? sorted.slice(0, 5) : sorted;
  }, [category, lenderType, sortKey, compact]);

  return (
    <div className="space-y-5">
      <DemoNotice title="Illustrative Sample Offers">
        Lender names, rate slabs, APR examples, and fees below are strictly illustrative samples for demonstrating comparison tools—not live offers or approval rankings.
      </DemoNotice>

      {/* Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-lavenderPrimary/30 bg-white/90 p-4 shadow-card backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              category === 'all' ? 'bg-brand-deepLavender text-white shadow-sm' : 'bg-brand-softLavender text-brand-muted hover:text-brand-ink'
            }`}
          >
            All Categories
          </button>
          {LOAN_PRODUCTS.map((loan) => (
            <button
              key={loan.slug}
              type="button"
              onClick={() => setCategory(loan.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === loan.slug
                  ? 'bg-brand-deepLavender text-white shadow-sm'
                  : 'bg-brand-softLavender text-brand-muted hover:text-brand-ink'
              }`}
            >
              {loan.shortName}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!compact && (
            <select
              aria-label="Filter by institution type"
              value={lenderType}
              onChange={(e) => setLenderType(e.target.value)}
              className="rounded-xl border border-slate-200 bg-brand-surface px-3 py-2 text-xs font-semibold text-brand-ink focus:border-brand-primary focus:outline-none"
            >
              <option value="all">All Institution Types</option>
              <option value="Public Sector Bank (Illustrative)">Public Sector Banks</option>
              <option value="Private Bank (Illustrative)">Private Banks</option>
              <option value="NBFC Partner (Illustrative)">NBFC Partners</option>
            </select>
          )}

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-brand-surface px-3 py-2 text-xs font-semibold text-brand-ink">
            <ArrowUpDown className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
            <select
              aria-label="Sort illustrative offers"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="bg-transparent focus:outline-none"
            >
              <option value="rate-asc">Interest Rate: Low to High</option>
              <option value="rate-desc">Interest Rate: High to Low</option>
              <option value="tenure-desc">Tenure: Longest First</option>
              <option value="amount-desc">Max Amount: Highest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Responsive Table / Cards */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-brand-surface text-xs font-semibold uppercase tracking-wider text-brand-muted">
              <tr>
                <th className="px-5 py-4">Illustrative Lender</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Rate Band & APR*</th>
                <th className="px-5 py-4">Amount Range</th>
                <th className="px-5 py-4">Tenure</th>
                <th className="px-5 py-4">Processing Fee</th>
                <th className="px-5 py-4 text-right">Terms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((offer) => (
                <tr key={offer.id} className="transition-colors hover:bg-brand-surface/50">
                  <td className="px-5 py-4">
                    <p className="font-display font-bold text-brand-navy">{offer.lenderName}</p>
                    <p className="text-xs text-brand-muted">{offer.lenderType}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-brand-surface px-2.5 py-1 text-xs font-semibold text-brand-ink">
                      {offer.loanLabel}
                    </span>
                  </td>
                  <td className="px-5 py-4 tabular-nums">
                    <p className="font-semibold text-brand-primary">
                      {offer.minRate.toFixed(2)}% – {offer.maxRate.toFixed(2)}%
                    </p>
                    <p className="text-xs text-brand-muted">{offer.aprExample}</p>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-brand-ink">
                    {formatCompactINR(offer.minAmount)} – {formatCompactINR(offer.maxAmount)}
                  </td>
                  <td className="px-5 py-4 tabular-nums text-brand-ink">
                    {offer.minTenureMonths} – {offer.maxTenureMonths} mo
                  </td>
                  <td className="px-5 py-4 text-brand-muted">{offer.processingFee}</td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOffer(offer)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-deepLavender to-brand-navy px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
                    >
                      <Eye className="h-3.5 w-3.5 text-brand-goldLight" aria-hidden="true" />
                      View Terms
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filtered.map((offer) => (
            <div key={offer.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-base font-bold text-brand-navy">{offer.lenderName}</p>
                  <p className="text-xs text-brand-muted">{offer.lenderType}</p>
                </div>
                <span className="rounded-full bg-brand-surface px-2.5 py-1 text-xs font-semibold text-brand-ink">
                  {offer.loanLabel}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-brand-surface p-3 text-xs tabular-nums">
                <div>
                  <p className="text-brand-muted">Rate Band</p>
                  <p className="font-semibold text-brand-primary">
                    {offer.minRate.toFixed(2)}% – {offer.maxRate.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-brand-muted">Illustrative APR</p>
                  <p className="font-semibold text-brand-ink">{offer.aprExample}</p>
                </div>
                <div>
                  <p className="text-brand-muted">Loan Size</p>
                  <p className="font-semibold text-brand-ink">
                    {formatCompactINR(offer.minAmount)} – {formatCompactINR(offer.maxAmount)}
                  </p>
                </div>
                <div>
                  <p className="text-brand-muted">Tenure</p>
                  <p className="font-semibold text-brand-ink">
                    {offer.minTenureMonths} – {offer.maxTenureMonths} mo
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-brand-muted">Fee: {offer.processingFee}</span>
                <button
                  type="button"
                  onClick={() => setSelectedOffer(offer)}
                  className="font-semibold text-brand-primary hover:underline"
                >
                  View Conditions →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Offer Details Modal */}
      {selectedOffer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Illustrative Offer Details"
          onClick={() => setSelectedOffer(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                  {selectedOffer.loanLabel} · Illustrative Sample
                </span>
                <h4 className="mt-2 font-display text-xl font-bold text-brand-navy">{selectedOffer.lenderName}</h4>
                <p className="text-xs text-brand-muted">{selectedOffer.lenderType}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOffer(null)}
                aria-label="Close offer details"
                className="rounded-lg p-1.5 text-brand-muted hover:bg-slate-100 hover:text-brand-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-brand-surface p-4 text-xs tabular-nums">
              <div>
                <p className="text-brand-muted">Interest Rate Range</p>
                <p className="mt-0.5 font-semibold text-brand-navy">
                  {selectedOffer.minRate}% – {selectedOffer.maxRate}% p.a.
                </p>
              </div>
              <div>
                <p className="text-brand-muted">Sample APR</p>
                <p className="mt-0.5 font-semibold text-brand-primary">{selectedOffer.aprExample}</p>
              </div>
              <div>
                <p className="text-brand-muted">Processing Fee</p>
                <p className="mt-0.5 font-semibold text-brand-navy">{selectedOffer.processingFee}</p>
              </div>
              <div>
                <p className="text-brand-muted">Process Note</p>
                <p className="mt-0.5 font-semibold text-brand-navy">{selectedOffer.turnaroundNote}</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">Important Conditions</p>
              <ul className="mt-2 space-y-2 text-sm text-brand-ink">
                {selectedOffer.conditions.map((cond) => (
                  <li key={cond} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-brand-muted">
              *APR example is purely illustrative. Actual terms depend on borrower credit profile, income verification, and the lender’s Key Fact Statement (KFS).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
