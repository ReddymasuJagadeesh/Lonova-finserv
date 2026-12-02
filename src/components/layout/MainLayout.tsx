import { Calculator } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrollProgressBar } from '../animations/ScrollStorytelling';
import { GlobalLuxuryBackdrop } from '../background/LuxuryBackground';
import { BackToTopButton } from '../common/CommonUi';
import { SearchModal } from '../common/SearchModal';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';

export function MainLayout({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  const showFloatingCta = pathname !== '/emi-calculator' && pathname !== '/contact';

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip text-brand-ink">
      <GlobalLuxuryBackdrop />
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {showFloatingCta && (
        <Link
          to="/emi-calculator"
          className="fixed bottom-6 left-5 z-30 hidden items-center gap-2 rounded-full border border-brand-primary/25 bg-white px-4 py-2.5 text-xs font-semibold text-brand-navy shadow-card-hover transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary sm:inline-flex"
        >
          <Calculator className="h-4 w-4 text-brand-primary" aria-hidden="true" />
          <span>Quick EMI Calculator</span>
        </Link>
      )}

      <BackToTopButton />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
