import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageShell } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs } from '../components/common/CommonUi';
import { ResourceThumbnail } from '../components/sections/ResourceThumbnail';
import { RESOURCE_ARTICLES } from '../data/resources';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const CATEGORIES = ['All', 'Fundamentals', 'Calculators & Rates', 'Credit Health', 'Documentation'] as const;

export default function ResourcesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  useDocumentMeta({
    title: 'Financial Resources & Loan Guides | Lonova Finserv',
    description:
      'Read clear, practical guides on personal loans, reducing-balance EMIs, credit scores, secured vs unsecured credit, and APR.',
    canonicalPath: '/resources',
  });

  const activeSlug = searchParams.get('article');
  const activeArticle = useMemo(
    () => RESOURCE_ARTICLES.find((a) => a.slug === activeSlug) ?? RESOURCE_ARTICLES[0],
    [activeSlug],
  );

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setQuery(qParam);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCE_ARTICLES.filter((article) => {
      const catOk = selectedCategory === 'All' || article.category === selectedCategory;
      const qOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Financial Knowledge Hub
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Financial Resources & Guides
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Practical, jargon-free articles explaining EMIs, interest benchmarks, documentation checklists, and credit discipline.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Financial Resources' }]} />

        <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="grid grid-cols-1 items-center md:grid-cols-12">
            <div className="p-6 sm:p-8 md:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Learn Before You Borrow</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-brand-navy">
                Simple Guides Built for Real-World Decisions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Browse practical breakdowns of monthly EMIs, credit scores, secured vs unsecured credit, and document checklists.
              </p>
            </div>
            <div className="md:col-span-5">
              <img
                src="/images/resources-guide.webp"
                alt="Financial guides and calculator illustration"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white'
                    : 'bg-brand-surface text-brand-muted hover:text-brand-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-brand-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter articles..."
              aria-label="Filter financial guides"
              className="w-full rounded-xl border border-slate-200 bg-brand-surface py-2 pl-9 pr-3 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Two-column Article Index + Full Reader */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-brand-muted">
                No guides matched “{query}”. Try clearing the filter.
              </div>
            ) : (
              filtered.map((article) => {
                const selected = article.slug === activeArticle.slug;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setSearchParams({ article: article.slug })}
                    className={`w-full rounded-3xl border p-5 text-left transition-all ${
                      selected
                        ? 'border-brand-primary bg-white shadow-card-hover ring-1 ring-brand-primary/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="mb-3">
                      <ResourceThumbnail slug={article.slug} />
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-full bg-brand-surface px-2.5 py-0.5 text-brand-primary">
                        {article.category}
                      </span>
                      <span className="text-brand-muted">{article.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-base font-bold text-brand-navy">{article.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">{article.excerpt}</p>
                  </button>
                );
              })
            )}
          </div>

          {/* Reader Panel */}
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-brand-primary">
                {activeArticle.category}
              </span>
              <span className="text-brand-muted">{activeArticle.readTime}</span>
              <span className="text-brand-muted">· {activeArticle.updatedAt}</span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
              {activeArticle.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">{activeArticle.excerpt}</p>

            <div className="mt-6 rounded-2xl bg-brand-surface p-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-navy">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-brand-ink">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mintDark" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 space-y-6">
              {activeArticle.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-display text-lg font-bold text-brand-navy">{section.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">{section.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <span className="text-xs text-brand-muted">Educational guide only — not personalized financial advice.</span>
              <Link
                to="/emi-calculator"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
              >
                Test Numbers in EMI Calculator <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </PageShell>
  );
}
