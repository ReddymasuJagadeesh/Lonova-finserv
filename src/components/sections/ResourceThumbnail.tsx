/**
 * Renders a distinct, topic-matched Lavender & Champagne Gold visual thumbnail
 * for each of the 6 financial education articles so no two blog cards look identical.
 */
export function ResourceThumbnail({ slug }: { slug: string }) {
  return (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-brand-lavenderPrimary/30 bg-gradient-to-br from-brand-softLavender via-white to-brand-goldLight/45 p-4">
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-lavenderPrimary/20 blur-xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-brand-gold/20 blur-xl"
        aria-hidden="true"
      />

      {slug === 'understanding-personal-loans' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <rect x="34" y="28" width="112" height="62" rx="14" fill="#29213B" />
          <rect x="44" y="40" width="92" height="14" rx="4" fill="#8060B5" />
          <rect x="44" y="64" width="46" height="8" rx="4" fill="#D4AF65" />
          <circle cx="158" cy="56" r="24" fill="#F4E6C5" stroke="#D4AF65" strokeWidth="3" />
          <text x="158" y="65" textAnchor="middle" fontSize="24" fontWeight="700" fill="#A77B36">
            ₹
          </text>
        </svg>
      )}

      {slug === 'how-emi-works' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <circle cx="72" cy="55" r="30" fill="none" stroke="#EEE5FA" strokeWidth="14" />
          <circle cx="72" cy="55" r="30" fill="none" stroke="#8060B5" strokeWidth="14" strokeDasharray="125 188" />
          <circle cx="72" cy="55" r="30" fill="none" stroke="#D4AF65" strokeWidth="14" strokeDasharray="63 188" strokeDashoffset="-125" />
          <rect x="122" y="34" width="66" height="12" rx="6" fill="#8060B5" />
          <rect x="122" y="54" width="52" height="12" rx="6" fill="#D4AF65" />
          <rect x="122" y="74" width="38" height="8" rx="4" fill="#B99AE5" />
        </svg>
      )}

      {slug === 'credit-scores-eligibility' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <path d="M52 78 A58 58 0 0 1 168 78" fill="none" stroke="#EEE5FA" strokeWidth="14" strokeLinecap="round" />
          <path d="M52 78 A58 58 0 0 1 154 44" fill="none" stroke="#8060B5" strokeWidth="14" strokeLinecap="round" />
          <path d="M138 30 A58 58 0 0 1 168 78" fill="none" stroke="#D4AF65" strokeWidth="14" strokeLinecap="round" />
          <line x1="110" y1="78" x2="146" y2="42" stroke="#29213B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="110" cy="78" r="7" fill="#D4AF65" />
          <text x="110" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill="#29213B">
            750+ SCORE BAND
          </text>
        </svg>
      )}

      {slug === 'secured-vs-unsecured-loans' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <rect x="28" y="24" width="74" height="62" rx="12" fill="#FFFFFF" stroke="#B99AE5" strokeWidth="2" />
          <path d="M65 36 L82 43 V56 C82 66 65 73 65 73 C65 73 48 66 48 56 V43 Z" fill="#8060B5" />
          <rect x="118" y="24" width="74" height="62" rx="12" fill="#FFFCF6" stroke="#D4AF65" strokeWidth="2" />
          <circle cx="155" cy="55" r="16" fill="#F4E6C5" stroke="#A77B36" strokeWidth="2.5" />
          <text x="155" y="61" textAnchor="middle" fontSize="18" fontWeight="700" fill="#A77B36">
            ₹
          </text>
        </svg>
      )}

      {slug === 'documents-required-for-loans' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <rect x="58" y="16" width="84" height="78" rx="10" fill="#EEE5FA" />
          <rect x="70" y="24" width="84" height="74" rx="10" fill="#FFFFFF" stroke="#B99AE5" strokeWidth="2" />
          <rect x="84" y="40" width="48" height="7" rx="3.5" fill="#29213B" />
          <rect x="84" y="54" width="56" height="6" rx="3" fill="#B99AE5" />
          <rect x="84" y="66" width="42" height="6" rx="3" fill="#B99AE5" />
          <circle cx="152" cy="74" r="16" fill="#D4AF65" />
          <path d="M145 74 L150 79 L160 68" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {slug === 'understanding-interest-rates' && (
        <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
          <rect x="34" y="64" width="22" height="28" rx="5" fill="#EEE5FA" />
          <rect x="64" y="50" width="22" height="42" rx="5" fill="#B99AE5" />
          <rect x="94" y="36" width="22" height="56" rx="5" fill="#8060B5" />
          <path d="M40 52 L75 38 L106 24" fill="none" stroke="#D4AF65" strokeWidth="4" strokeLinecap="round" />
          <circle cx="164" cy="54" r="24" fill="#29213B" />
          <text x="164" y="62" textAnchor="middle" fontSize="22" fontWeight="700" fill="#D4AF65">
            %
          </text>
        </svg>
      )}
    </div>
  );
}
