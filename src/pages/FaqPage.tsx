import { HelpCircle, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageShell } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { AccordionList, Breadcrumbs } from '../components/common/CommonUi';
import { FAQ_CATEGORIES } from '../data/faqs';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function FaqPage() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'Frequently Asked Questions | Lonova Finserv',
    description:
      'Answers to common questions about Lonova Finserv’s showcase role, EMI calculations, FOIR eligibility demos, and financial transparency.',
    canonicalPath: '/faq',
  });

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_CATEGORIES.filter((cat) => selectedCat === 'all' || cat.id === selectedCat)
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) => !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q),
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCat, query]);

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Help Center
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Clear answers about how our calculators work, why figures are illustrative, and how borrower privacy is protected.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'FAQ' }]} />

        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                selectedCat === 'all' ? 'bg-brand-primary text-white' : 'bg-brand-surface text-brand-muted'
              }`}
            >
              All Topics
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  selectedCat === cat.id ? 'bg-brand-primary text-white' : 'bg-brand-surface text-brand-muted'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-brand-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQs"
              className="w-full rounded-xl border border-slate-200 bg-brand-surface py-2 pl-9 pr-3 text-sm focus:border-brand-primary focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-10">
          {visibleCategories.length === 0 ? (
            <p className="rounded-3xl border border-slate-200 bg-white p-6 text-center text-sm text-brand-muted">
              No questions matched “{query}”.
            </p>
          ) : (
            visibleCategories.map((cat) => (
              <section key={cat.id}>
                <h2 className="font-display text-xl font-bold text-brand-navy">{cat.title}</h2>
                <p className="mb-4 mt-1 text-sm text-brand-muted">{cat.description}</p>
                <AccordionList items={cat.items} />
              </section>
            ))
          )}
        </div>
      </div>
    </PageShell>
  );
}
