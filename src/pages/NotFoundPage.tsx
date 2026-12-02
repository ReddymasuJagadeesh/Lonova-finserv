import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/animations/MotionPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Lonova Finserv',
    description: 'The requested page could not be found on Lonova Finserv.',
  });

  return (
    <PageShell>
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 pb-16 pt-28 text-center">
        <span className="rounded-full bg-brand-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-primary">
          404 Error
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
          The route you requested does not exist or may have moved. Explore our loan categories or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-electric"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/emi-calculator"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary"
          >
            EMI Calculator
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
