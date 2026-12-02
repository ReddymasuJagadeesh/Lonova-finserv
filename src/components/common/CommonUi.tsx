import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Briefcase,
  Building2,
  Car,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Home,
  Info,
  Wallet,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LoanFaqItem, LoanSlug } from '../../types/finance';

export function DemoNotice({
  title = 'Illustrative Showcase Notice',
  children,
  tone = 'info',
  className = '',
}: {
  title?: string;
  children: React.ReactNode;
  tone?: 'info' | 'navy';
  className?: string;
}) {
  const styles =
    tone === 'navy'
      ? 'border-white/15 bg-white/10 text-white/90'
      : 'border-brand-primary/20 bg-brand-primary/5 text-brand-ink';

  return (
    <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${styles} ${className}`}>
      <Info
        className={`mt-0.5 h-4 w-4 shrink-0 ${tone === 'navy' ? 'text-brand-mint' : 'text-brand-primary'}`}
        aria-hidden="true"
      />
      <div>
        <span className="font-semibold">{title}: </span>
        <span className={tone === 'navy' ? 'text-white/80' : 'text-brand-muted'}>{children}</span>
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-brand-muted">
      <Link to="/" className="transition-colors hover:text-brand-primary">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-brand-muted/60" aria-hidden="true" />
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className="transition-colors hover:text-brand-primary">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-brand-ink" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function LoanIconBadge({ slug, size = 'md' }: { slug: LoanSlug; size?: 'sm' | 'md' | 'lg' }) {
  const iconMap: Record<LoanSlug, { icon: typeof Wallet; bg: string; fg: string }> = {
    'personal-loan': { icon: Wallet, bg: 'bg-brand-goldLight/60 border-brand-gold/40', fg: 'text-brand-antiqueGold' },
    'business-loan': { icon: Briefcase, bg: 'bg-brand-lavenderSurface border-brand-lavenderPrimary/40', fg: 'text-brand-deepLavender' },
    'home-loan': { icon: Home, bg: 'bg-brand-softLavender border-brand-lavenderPrimary/40', fg: 'text-brand-navy' },
    'car-loan': { icon: Car, bg: 'bg-brand-goldLight/60 border-brand-gold/40', fg: 'text-brand-antiqueGold' },
    'education-loan': { icon: GraduationCap, bg: 'bg-brand-lavenderSurface border-brand-lavenderPrimary/40', fg: 'text-brand-deepLavender' },
    'loan-against-property': { icon: Building2, bg: 'bg-brand-goldLight/60 border-brand-gold/40', fg: 'text-brand-antiqueGold' },
  };

  const entry = iconMap[slug];
  const Icon = entry.icon;
  const sizeClass =
    size === 'sm' ? 'h-9 w-9 rounded-xl' : size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-12 w-12 rounded-2xl';
  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';

  return (
    <div className={`inline-flex items-center justify-center border ${entry.bg} ${entry.fg} ${sizeClass}`}>
      <Icon className={iconSize} strokeWidth={1.85} aria-hidden="true" />
    </div>
  );
}

export function AccordionList({ items }: { items: LoanFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-shadow hover:shadow-card"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-brand-ink transition-colors hover:text-brand-primary sm:px-6 sm:py-5"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-muted transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-brand-muted sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
