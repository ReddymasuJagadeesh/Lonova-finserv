import { formatCompactINR, formatINR } from '../../utils/formatting';

interface PrincipalInterestChartProps {
  principal: number;
  totalInterest: number;
  totalPayment: number;
  darkSurface?: boolean;
}

export function PrincipalInterestChart({
  principal,
  totalInterest,
  totalPayment,
  darkSurface = true,
}: PrincipalInterestChartProps) {
  const safeTotal = Math.max(1, totalPayment);
  const principalPct = Math.round((principal / safeTotal) * 1000) / 10;
  const interestPct = Math.round((totalInterest / safeTotal) * 1000) / 10;

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const interestLength = (totalInterest / safeTotal) * circumference;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex h-36 w-36 shrink-0 items-center justify-center sm:h-40 sm:w-40">
        <svg
          viewBox="0 0 150 150"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Principal ${principalPct}% versus Interest ${interestPct}%`}
        >
          <circle cx="75" cy="75" r={radius} fill="none" stroke="#C19BE8" strokeWidth="18" strokeLinecap="butt" />
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#D8B66E"
            strokeWidth="18"
            strokeDasharray={`${interestLength} ${circumference}`}
            strokeDashoffset="0"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`text-[10px] font-semibold uppercase tracking-wider ${darkSurface ? 'text-brand-lavenderSurface/80' : 'text-brand-muted'}`}>
            Total
          </span>
          <span className={`mt-0.5 font-display text-sm font-bold tabular-nums ${darkSurface ? 'text-brand-goldLight' : 'text-brand-navy'}`}>
            {formatCompactINR(totalPayment)}
          </span>
        </div>
      </div>

      <div className="w-full flex-1 space-y-2.5 text-xs">
        <div className={`rounded-2xl border p-3 ${darkSurface ? 'border-white/15 bg-white/10' : 'border-brand-lavenderSurface bg-brand-softLavender'}`}>
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center gap-2 font-medium ${darkSurface ? 'text-white/85' : 'text-brand-muted'}`}>
              <span className="h-2.5 w-2.5 rounded-full bg-brand-lavenderPrimary" aria-hidden="true" />
              Principal ({principalPct}%)
            </span>
            <span className={`font-display font-bold tabular-nums ${darkSurface ? 'text-white' : 'text-brand-navy'}`}>
              {formatINR(principal)}
            </span>
          </div>
        </div>

        <div className={`rounded-2xl border p-3 ${darkSurface ? 'border-white/15 bg-white/10' : 'border-brand-lavenderSurface bg-brand-softLavender'}`}>
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center gap-2 font-medium ${darkSurface ? 'text-white/85' : 'text-brand-muted'}`}>
              <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" aria-hidden="true" />
              Interest ({interestPct}%)
            </span>
            <span className={`font-display font-bold tabular-nums ${darkSurface ? 'text-brand-goldLight' : 'text-brand-navy'}`}>
              {formatINR(totalInterest)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
