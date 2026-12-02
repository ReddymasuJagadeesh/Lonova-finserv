import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export function FloatingCalculatorGraphic() {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      animate={reduced ? undefined : { y: [-5, 5, -5], rotate: [-2, 2, -2] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-brand-gold/50 bg-gradient-to-br from-white via-brand-softLavender to-brand-lavenderSurface p-3 shadow-card lg:flex"
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="h-full w-full">
        <rect x="14" y="8" width="52" height="64" rx="10" fill="#622A83" />
        <rect x="20" y="15" width="40" height="14" rx="4" fill="#F6E6C1" />
        <circle cx="26" cy="40" r="4" fill="#E6D4F7" />
        <circle cx="40" cy="40" r="4" fill="#E6D4F7" />
        <circle cx="54" cy="40" r="4" fill="#D8B66E" />
        <circle cx="26" cy="52" r="4" fill="#E6D4F7" />
        <circle cx="40" cy="52" r="4" fill="#E6D4F7" />
        <rect x="50" y="48" width="8" height="16" rx="4" fill="#D8B66E" />
        <rect x="22" y="60" width="22" height="6" rx="3" fill="#C19BE8" />
      </svg>
    </motion.div>
  );
}

export function RisingComparisonGraphic() {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      animate={reduced ? undefined : { y: [-4, 4, -4] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden h-24 w-28 shrink-0 items-center justify-center rounded-3xl border border-brand-gold/50 bg-gradient-to-br from-white via-brand-softLavender to-brand-goldLight/40 p-3 shadow-card lg:flex"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 80" className="h-full w-full">
        <rect x="14" y="48" width="14" height="22" rx="4" fill="#E6D4F7" />
        <rect x="34" y="36" width="14" height="34" rx="4" fill="#C19BE8" />
        <rect x="54" y="24" width="14" height="46" rx="4" fill="#9669C6" />
        <rect x="74" y="14" width="14" height="56" rx="4" fill="#622A83" />
        <path d="M12 42 L44 26 L82 10" fill="none" stroke="#D8B66E" strokeWidth="4" strokeLinecap="round" />
        <circle cx="30" cy="22" r="11" fill="#F6E6C1" stroke="#D8B66E" strokeWidth="2" />
        <text x="30" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#622A83">
          ₹
        </text>
      </svg>
    </motion.div>
  );
}

export function HowItWorksPhoneGraphic() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative mx-auto mt-10 flex max-w-md flex-col items-center justify-center">
      {/* Golden Pedestal Disc */}
      <div className="relative flex items-end justify-center">
        <motion.div
          animate={reduced ? undefined : { y: [-5, 5, -5] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-56 rounded-[2rem] border-4 border-brand-deepLavender bg-gradient-to-b from-white via-brand-softLavender to-brand-lavenderSurface p-5 text-center shadow-2xl"
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-brand-lavenderPrimary/50" />
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-goldLight via-brand-gold to-brand-antiqueGold text-white shadow-md">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-sm font-extrabold text-brand-navy">Plan Prepared</p>
          <p className="mt-1 text-[11px] leading-relaxed text-brand-muted">
            Ready to review lender Key Fact Statements & terms.
          </p>
          <div className="mt-4 rounded-xl bg-brand-deepLavender px-3 py-1.5 text-[11px] font-semibold text-brand-goldLight">
            Transparent Checklist
          </div>
        </motion.div>

        {/* Left & Right Floating Gold ₹ Coins */}
        {!reduced && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ y: [-6, 6, -6], rotateY: [0, 360] }}
              transition={{ y: { duration: 4.2, repeat: Infinity }, rotateY: { duration: 6.5, repeat: Infinity, ease: 'linear' } }}
              className="absolute -left-5 bottom-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-goldLight bg-gradient-to-br from-brand-goldLight via-brand-gold to-brand-antiqueGold font-display text-xl font-extrabold text-brand-ivory shadow-xl sm:-left-14 sm:h-14 sm:w-14 sm:text-2xl"
            >
              ₹
            </motion.div>
            <motion.div
              aria-hidden="true"
              animate={{ y: [6, -6, 6], rotateY: [360, 0] }}
              transition={{ y: { duration: 5.0, repeat: Infinity }, rotateY: { duration: 7.5, repeat: Infinity, ease: 'linear' } }}
              className="absolute -right-5 top-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-goldLight bg-gradient-to-br from-brand-goldLight via-brand-gold to-brand-antiqueGold font-display text-lg font-extrabold text-brand-ivory shadow-xl sm:-right-12 sm:h-12 sm:w-12 sm:text-xl"
            >
              ₹
            </motion.div>
          </>
        )}
      </div>
      <div className="h-4 w-72 rounded-full bg-gradient-to-r from-brand-lavenderPrimary/40 via-brand-gold/55 to-brand-lavenderPrimary/40 blur-[1px]" />
    </div>
  );
}
