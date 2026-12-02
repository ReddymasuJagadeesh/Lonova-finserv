import { ArrowRight, Calculator, FileText, HelpCircle, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FAQ_CATEGORIES } from '../../data/faqs';
import { LOAN_PRODUCTS } from '../../data/loans';
import { RESOURCE_ARTICLES } from '../../data/resources';

interface SearchEntry {
  title: string;
  subtitle: string;
  category: 'Loan Product' | 'Tool' | 'Resource' | 'FAQ';
  to: string;
}

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const loans: SearchEntry[] = LOAN_PRODUCTS.map((loan) => ({
      title: loan.name,
      subtitle: loan.tagline,
      category: 'Loan Product',
      to: `/loans/${loan.slug}`,
    }));

    const tools: SearchEntry[] = [
      { title: 'EMI Calculator', subtitle: 'Reducing-balance monthly EMI & amortization breakdown', category: 'Tool', to: '/emi-calculator' },
      { title: 'Loan Comparison', subtitle: 'Filter & sort illustrative bank and NBFC offers', category: 'Tool', to: '/compare-loans' },
      { title: 'Loan Eligibility Demo', subtitle: '5-step non-binding FOIR affordability estimator', category: 'Tool', to: '/loan-eligibility' },
      { title: 'How It Works', subtitle: 'Four-step transparent discovery journey', category: 'Tool', to: '/how-it-works' },
    ];

    const articles: SearchEntry[] = RESOURCE_ARTICLES.map((art) => ({
      title: art.title,
      subtitle: art.excerpt,
      category: 'Resource',
      to: `/resources?article=${art.slug}`,
    }));

    const faqs: SearchEntry[] = FAQ_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        title: item.question,
        subtitle: item.answer,
        category: 'FAQ' as const,
        to: '/faq',
      })),
    );

    return [...loans, ...tools, ...articles, ...faqs];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.subtitle.toLowerCase().includes(q) ||
          entry.category.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [entries, query]);

  if (!open) return null;

  const iconForCategory = (cat: SearchEntry['category']) => {
    if (cat === 'Tool') return <Calculator className="h-4 w-4 text-brand-primary" aria-hidden="true" />;
    if (cat === 'Resource') return <FileText className="h-4 w-4 text-brand-antiqueGold" aria-hidden="true" />;
    if (cat === 'FAQ') return <HelpCircle className="h-4 w-4 text-brand-deepLavender" aria-hidden="true" />;
    return <ArrowRight className="h-4 w-4 text-brand-navy" aria-hidden="true" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-brand-navy/60 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Lonova Finserv"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
          <Search className="h-5 w-5 text-brand-muted" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search loans, EMI calculator, eligibility, or guides..."
            className="w-full bg-transparent text-sm text-brand-ink placeholder:text-brand-muted focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-brand-muted transition-colors hover:bg-slate-100 hover:text-brand-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-brand-muted">
              No matching loans, tools, or articles found for “{query}”.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={`${item.category}-${item.title}`}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(item.to);
                      onClose();
                    }}
                    className="flex w-full items-start gap-3 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-brand-surface"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                      {iconForCategory(item.category)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-display text-sm font-semibold text-brand-ink">{item.title}</p>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-brand-muted">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-brand-muted">{item.subtitle}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
