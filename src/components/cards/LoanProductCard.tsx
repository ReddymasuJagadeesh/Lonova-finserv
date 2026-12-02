import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { LoanProduct } from '../../types/finance';
import { LOAN_VISUAL_IMAGES } from '../3d/LoanCategory3DWrapper';
import { LoanIconBadge } from '../common/CommonUi';

export function LoanProductCard({ loan }: { loan: LoanProduct }) {
  return (
    <Link
      to={`/loans/${loan.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-gold/45 bg-gradient-to-b from-white via-white to-brand-softLavender/65 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-card-hover"
    >
      {/* Top Header Strip */}
      <div className="flex items-center gap-3 px-5 pb-3 pt-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-gold/45 bg-brand-ivory shadow-sm">
          <LoanIconBadge slug={loan.slug} size="sm" />
        </div>
        <h3 className="font-display text-lg font-extrabold tracking-tight text-brand-navy transition-colors group-hover:text-brand-deepLavender sm:text-xl">
          {loan.shortName}
        </h3>
      </div>

      {/* Large Prominent Full-Width 3D Illustration */}
      <div className="relative mx-4 overflow-hidden rounded-2xl border border-brand-lavenderSurface/80 bg-brand-softLavender">
        <img
          src={LOAN_VISUAL_IMAGES[loan.slug]}
          alt={`${loan.name} illustration`}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="glimpse-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-75"
          aria-hidden="true"
        />
      </div>

      {/* Concise Plain-English Description & Champagne Gold Explore CTA */}
      <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-4">
        <p className="line-clamp-2 text-sm leading-relaxed text-brand-muted">
          {loan.tagline}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/70 bg-gradient-to-r from-brand-goldLight via-[#EED49B] to-brand-gold px-4 py-2 text-xs font-bold text-brand-navy shadow-sm transition-all group-hover:brightness-105">
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>

          <span className="text-right text-[11px] font-semibold text-brand-deepLavender">
            {loan.illustrativeRateRange.replace(' (Illustrative)', '')}
          </span>
        </div>
      </div>
    </Link>
  );
}
