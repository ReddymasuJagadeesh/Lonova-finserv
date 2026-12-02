import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';

const HomePage = lazy(() => import('../pages/HomePage'));
const LoanDetailPage = lazy(() => import('../pages/LoanDetailPage'));
const LoanComparisonPage = lazy(() => import('../pages/LoanComparisonPage'));
const EmiCalculatorPage = lazy(() => import('../pages/EmiCalculatorPage'));
const EligibilityPage = lazy(() => import('../pages/EligibilityPage'));
const HowItWorksPage = lazy(() => import('../pages/HowItWorksPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const PartnersPage = lazy(() => import('../pages/PartnersPage'));
const ResourcesPage = lazy(() => import('../pages/ResourcesPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const FaqPage = lazy(() => import('../pages/FaqPage'));
const LegalPage = lazy(() => import('../pages/LegalPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        attempts += 1;
        if (attempts < 15) {
          window.setTimeout(tryScroll, 60);
        }
      };
      tryScroll();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center pt-24">
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-brand-muted shadow-sm">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-primary" />
        Loading Lonova Finserv...
      </div>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/loans/personal-loan" element={<LoanDetailPage slug="personal-loan" />} />
            <Route path="/loans/business-loan" element={<LoanDetailPage slug="business-loan" />} />
            <Route path="/loans/home-loan" element={<LoanDetailPage slug="home-loan" />} />
            <Route path="/loans/car-loan" element={<LoanDetailPage slug="car-loan" />} />
            <Route path="/loans/education-loan" element={<LoanDetailPage slug="education-loan" />} />
            <Route path="/loans/loan-against-property" element={<LoanDetailPage slug="loan-against-property" />} />
            <Route path="/compare-loans" element={<LoanComparisonPage />} />
            <Route path="/emi-calculator" element={<EmiCalculatorPage />} />
            <Route path="/loan-eligibility" element={<EligibilityPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
