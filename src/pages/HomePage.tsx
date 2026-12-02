import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Lock,
  Quote,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroVisualWrapper } from '../components/3d/HeroVisualWrapper';
import { RealisticFallingCoins } from '../components/3d/RealisticFallingCoins';
import { AnimatedNumber, PageShell, ScrollReveal, StaggerGrid, StaggerItem } from '../components/animations/MotionPrimitives';
import { ScrollParallaxLayer, ScrollRevealImage } from '../components/animations/ScrollStorytelling';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { ComparisonMatrix } from '../components/calculators/ComparisonMatrix';
import { EmiCalculatorWidget } from '../components/calculators/EmiCalculatorWidget';
import { LoanProductCard } from '../components/cards/LoanProductCard';
import { AccordionList, DemoNotice } from '../components/common/CommonUi';
import { LoanVisualSpotlight } from '../components/sections/LoanVisualSpotlight';
import { ResourceThumbnail } from '../components/sections/ResourceThumbnail';
import { FloatingCalculatorGraphic, HowItWorksPhoneGraphic, RisingComparisonGraphic } from '../components/sections/SectionVisuals';
import { FAQ_CATEGORIES } from '../data/faqs';
import { LOAN_PRODUCTS } from '../data/loans';
import { RESOURCE_ARTICLES } from '../data/resources';
import { DEMO_TESTIMONIALS } from '../data/testimonials';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const TRUST_METRICS = [
  { icon: Layers, label: 'Loan Categories', value: 6, suffix: '', note: 'Personal, Business, Home, Car, Education & Property' },
  { icon: Scale, label: 'Lender Tiers Compared', value: 3, suffix: '', note: 'Public Banks, Private Banks & Regulated NBFCs' },
  { icon: Lock, label: 'Private & Browser-First', value: 100, suffix: '%', note: 'Plan safely without entering PAN or Aadhaar' },
  { icon: Sparkles, label: 'Platform Charges', value: 0, suffix: '₹', note: 'Free calculators & clear financial guides' },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Scale,
    title: 'Plain-English Cost Clarity',
    description: 'Understand your real monthly payment, processing fees, and total interest before speaking with any bank.',
  },
  {
    icon: Layers,
    title: 'Six Distinct Loan Guides',
    description: 'Explore secured and unsecured options side by side with clear pros, limitations, and paper checklists.',
  },
  {
    icon: Compass,
    title: 'Simple Step-by-Step Tools',
    description: 'Interactive calculators and 5-step affordability checks help you pick a comfortable budget.',
  },
  {
    icon: Smartphone,
    title: 'Smooth on Every Screen',
    description: 'Responsive 3D visuals, touch-friendly sliders, and fast pages built for both phones and laptops.',
  },
  {
    icon: Users,
    title: 'Built for Everyday Borrowers',
    description: 'No confusing jargon—every tool explains what numbers mean for your monthly household cash flow.',
  },
  {
    icon: Lock,
    title: 'Your Privacy Comes First',
    description: 'Test numbers freely without credit score pulls, spam calls, or sensitive document uploads.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore Loan Options',
    description: 'Pick the category that matches your goal—home, business, car, education, or personal needs.',
  },
  {
    step: '02',
    title: 'Compare Loans & Real Costs',
    description: 'Check sample interest ranges, fees, and repayment durations side by side.',
  },
  {
    step: '03',
    title: 'Check What You Can Afford',
    description: 'Use our monthly payment calculator and see how existing EMIs affect your borrowing limit.',
  },
  {
    step: '04',
    title: 'Apply Confidently with a Lender',
    description: 'Approach your chosen regulated bank or NBFC directly with documents prepared.',
  },
];

export default function HomePage() {
  useDocumentMeta({
    title: 'Lonova Finserv — Your Dreams, Goals & Loan Clarity',
    description:
      'Discover smarter ways to explore personal, business, home and other financing options. Compare, calculate and make informed financial decisions.',
    canonicalPath: '/',
  });

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const activeTestimonial = DEMO_TESTIMONIALS[testimonialIndex];
  const homeFaqs = FAQ_CATEGORIES.flatMap((c) => c.items).slice(0, 6);

  const stepsSectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsSectionRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScaleX = useTransform(stepsProgress, [0, 1], [0.05, 1]);

  return (
    <PageShell>
      {/* SECTION 2: LUXURY LAVENDER SILK & GOLD HERO + REALISTIC 3D FALLING RUPEE COINS */}
      <SectionBackdrop variant="hero" className="pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36">
        <RealisticFallingCoins className="z-0" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border border-brand-gold/45 bg-white/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-antiqueGold shadow-sm backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <span>Transparent Loan Discovery · Smart Financial Planning</span>
            </span>

            <h1 className="mt-6 font-editorial text-[2rem] font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-[3.45rem]">
              Your Dreams. Your Goals.{' '}
              <span className="bg-gradient-to-r from-brand-deepLavender via-brand-antiqueGold to-brand-gold bg-clip-text text-transparent">
                The Right Financial Support.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
              Discover smarter ways to explore personal, business, home and other financing options. Compare, calculate and make informed financial decisions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#loan-products"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-semibold text-brand-ivory shadow-navy-glow transition-all hover:-translate-y-0.5 hover:bg-brand-deepLavender"
              >
                <span>Explore Loans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#emi-calculator"
                className="inline-flex items-center gap-2 rounded-full border border-brand-gold/60 bg-brand-ivory/90 px-7 py-3.5 text-sm font-semibold text-brand-navy shadow-sm backdrop-blur-sm transition-colors hover:border-brand-deepLavender hover:text-brand-deepLavender"
              >
                <Calculator className="h-4 w-4 text-brand-antiqueGold" aria-hidden="true" />
                <span>Calculate EMI</span>
              </a>
            </div>

            <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-brand-lavenderPrimary/35 bg-white/75 px-4 py-2 text-xs font-medium text-brand-muted backdrop-blur-md">
              <span>Illustrative rates & examples · No PAN or Aadhaar needed</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <HeroVisualWrapper />
          </div>
        </div>
      </SectionBackdrop>

      {/* SECTION 3: TRUST INDICATORS WITH CIRCULAR GOLD-LAVENDER MEDALLIONS */}
      <section className="relative z-20 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Platform capabilities">
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-brand-gold/40 bg-white/90 p-6 shadow-card backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {TRUST_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="flex items-start gap-3.5 border-brand-lavenderSurface lg:border-r lg:pr-4 last:border-r-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-gold/60 bg-gradient-to-br from-brand-ivory via-brand-softLavender to-brand-goldLight/60 text-brand-deepLavender shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-editorial text-2xl font-extrabold text-brand-navy sm:text-3xl">
                    {metric.suffix === '₹' && '₹'}
                    <AnimatedNumber value={metric.value} formatter={(v) => Math.round(v).toString()} />
                    {metric.suffix !== '₹' && metric.suffix}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-brand-deepLavender">{metric.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">{metric.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE 3D FLIP LOAN CARDS */}
      <SectionBackdrop variant="loans" id="loan-products" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Six Financing Solutions</span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                Find the right loan for you
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted">
              Flexible options for the milestones and plans that matter most. Select any loan card to explore full details.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LOAN_PRODUCTS.map((loan) => (
              <StaggerItem key={loan.slug}>
                <LoanProductCard loan={loan} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </SectionBackdrop>

      {/* VISUAL LOAN STORYTELLING SPOTLIGHT */}
      <SectionBackdrop variant="spotlight" className="py-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollParallaxLayer
            yRange={[20, -25]}
            className="pointer-events-none absolute right-10 top-0 hidden select-none font-editorial text-7xl font-bold text-brand-mintDark/15 lg:block"
          >
            ₹
          </ScrollParallaxLayer>

          <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
                Visual Loan Discovery
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                Which Loan Fits Your Goal?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted">
              Switch categories below to inspect plain-English guidance, sample rates, and category visuals.
            </p>
          </ScrollReveal>

          <LoanVisualSpotlight />
        </div>
      </SectionBackdrop>

      {/* SECTION 5: INTERACTIVE EMI CALCULATOR */}
      <SectionBackdrop variant="calculator" id="emi-calculator" className="py-20">
        <ScrollParallaxLayer
          yRange={[35, -35]}
          className="pointer-events-none absolute -left-2 top-20 hidden select-none font-editorial text-8xl font-bold text-brand-gold/30 xl:block"
        >
          ₹
        </ScrollParallaxLayer>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Monthly Budget Planner</span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                How Much Will You Pay Every Month?
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <Link
                to="/emi-calculator"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
              >
                Open Full Calculator Page <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <FloatingCalculatorGraphic />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <EmiCalculatorWidget showPresets showScheduleToggle />
          </ScrollReveal>
        </div>
      </SectionBackdrop>

      {/* SECTION 6: WHY CHOOSE US — BENTO GRID + ARCHITECTURAL VISUAL */}
      <SectionBackdrop variant="why-us" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Why Lonova Finserv</span>
              <h2 className="mt-2 font-editorial text-3xl font-extrabold text-brand-navy sm:text-4xl">
                Clear Numbers. Friendly Language. Zero Guesswork.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                We explain loan terms the way a helpful advisor would—showing real trade-offs, transparent fees, and clear eligibility signals without hidden agendas.
              </p>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-brand-gold/35 bg-brand-ivory/95 p-3 shadow-card backdrop-blur-sm">
                <ScrollRevealImage
                  src="/images/lavender-bank.webp"
                  alt="Architectural lavender financial institution showcase"
                  className="aspect-[16/9] rounded-2xl"
                />
                <div
                  className="glimpse-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </ScrollReveal>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const spanClass =
                idx === 0 || idx === 5
                  ? 'lg:col-span-6 bg-gradient-to-br from-brand-ivory to-white/90'
                  : 'lg:col-span-3 bg-white/90';
              return (
                <StaggerItem key={item.title} className={spanClass}>
                  <div className="h-full rounded-3xl border border-brand-lavenderPrimary/25 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold/50 hover:shadow-card-hover">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-lavenderSurface text-brand-deepLavender">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </SectionBackdrop>

      {/* SECTION 7: HOW IT WORKS (Bright Lavender Silk + Curved Gold Line + Showcase Phone) */}
      <SectionBackdrop variant="how-it-works" className="py-20">
        <div ref={stepsSectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/45 bg-white/85 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-deepLavender shadow-sm">
              Simple & Quick Process
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-extrabold text-brand-navy sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">
              Prepare your borrowing plan in four transparent steps.
            </p>
          </ScrollReveal>

          <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-4">
            {/* Curved Gold Connecting Line on Desktop */}
            <div className="pointer-events-none absolute left-14 right-14 top-9 hidden h-1 overflow-hidden rounded-full bg-brand-lavenderPrimary/30 lg:block" aria-hidden="true">
              {!reducedMotion && (
                <motion.div
                  style={{ scaleX: lineScaleX }}
                  className="h-full origin-left bg-gradient-to-r from-brand-gold via-brand-deepLavender to-brand-gold"
                />
              )}
            </div>

            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <ScrollReveal
                key={item.step}
                delay={idx * 0.08}
                className="relative flex flex-col items-center rounded-3xl border border-brand-lavenderPrimary/30 bg-white/85 p-6 text-center shadow-card backdrop-blur-md transition-all hover:-translate-y-1 hover:border-brand-gold/60"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-gradient-to-br from-brand-ivory via-brand-softLavender to-brand-goldLight font-display text-base font-extrabold text-brand-deepLavender shadow-md">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.description}</p>
              </ScrollReveal>
            ))}
          </div>

          <HowItWorksPhoneGraphic />
        </div>
      </SectionBackdrop>

      {/* SECTION 8: LOAN COMPARISON PREVIEW */}
      <SectionBackdrop variant="comparison" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Side-by-Side Comparison</span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                Compare Loan Options and Understand the Costs
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <Link
                to="/compare-loans"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
              >
                Compare All Sample Offers <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <RisingComparisonGraphic />
            </div>
          </ScrollReveal>

          <ComparisonMatrix compact />
        </div>
      </SectionBackdrop>

      {/* SECTION 9: CUSTOMER TESTIMONIALS (Warm Champagne-Lavender Silk) */}
      <SectionBackdrop variant="testimonials" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lavenderSurface px-3 py-1 text-xs font-semibold text-brand-primary">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Sample Borrower Stories (Demo Content)
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                Real-World Scenarios Made Simple
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                See how everyday borrowers use payment schedules, fee comparisons, and document checklists before visiting a bank.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous demo story"
                  onClick={() => setTestimonialIndex((i) => (i - 1 + DEMO_TESTIMONIALS.length) % DEMO_TESTIMONIALS.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-lavenderPrimary/40 bg-white/80 text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next demo story"
                  onClick={() => setTestimonialIndex((i) => (i + 1) % DEMO_TESTIMONIALS.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-lavenderPrimary/40 bg-white/80 text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="ml-2 flex gap-1.5">
                  {DEMO_TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`Select story ${idx + 1}`}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === testimonialIndex ? 'w-7 bg-brand-primary' : 'w-2 bg-brand-lavenderPrimary/45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-3xl border border-brand-gold/35 bg-white/85 p-7 shadow-card backdrop-blur-md sm:p-10">
                <Quote className="h-9 w-9 text-brand-mintDark/50" aria-hidden="true" />
                <p className="mt-4 font-editorial text-xl font-medium leading-relaxed text-brand-navy sm:text-2xl">
                  “{activeTestimonial.quote}”
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-lavenderSurface pt-5">
                  <div>
                    <p className="font-display text-base font-bold text-brand-navy">
                      {activeTestimonial.name} · {activeTestimonial.city}
                    </p>
                    <p className="text-xs font-medium text-brand-primary">{activeTestimonial.loanCategory}</p>
                  </div>
                  <span className="rounded-full bg-brand-lavenderSurface px-3 py-1 text-[11px] font-semibold text-brand-muted">
                    {activeTestimonial.contextNote}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionBackdrop>

      {/* SECTION 10: FINANCIAL RESOURCES */}
      <SectionBackdrop variant="resources" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-brand-lavenderPrimary/30 bg-white/90 p-6 shadow-card backdrop-blur-md sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Financial Learning Hub</span>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
                Easy Guides for Smarter Money Decisions
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
                Learn how monthly payments work, why credit scores matter, and which papers lenders ask for—written without heavy jargon.
              </p>
              <Link
                to="/resources"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy"
              >
                Read All 6 Guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <ScrollRevealImage
                src="/images/resources-guide.webp"
                alt="Financial planning tablet, calculator, and notebook illustration"
                className="aspect-[16/10] rounded-2xl border border-brand-lavenderSurface"
              />
            </div>
          </div>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_ARTICLES.map((article) => (
              <StaggerItem key={article.id}>
                <Link
                  to={`/resources?article=${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-brand-lavenderPrimary/25 bg-white/90 p-5 shadow-card backdrop-blur-sm transition-all hover:-translate-y-1.5 hover:border-brand-gold/55 hover:shadow-card-hover"
                >
                  <div>
                    <ResourceThumbnail slug={article.slug} />
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-full bg-brand-lavenderSurface px-3 py-1 text-brand-deepLavender">
                        {article.category}
                      </span>
                      <span className="text-brand-muted">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-brand-navy group-hover:text-brand-deepLavender">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{article.excerpt}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-antiqueGold">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Guide</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </SectionBackdrop>

      {/* SECTION 11: FAQ */}
      <SectionBackdrop variant="faq" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Helpful Answers</span>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-navy sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>

          <AccordionList items={homeFaqs} />

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-brand-lavenderPrimary/30 bg-white/85 p-6 backdrop-blur-md sm:flex-row">
            <DemoNotice title="Have a question?" className="border-0 bg-transparent p-0">
              Explore all FAQ categories or try our validated inquiry form demo.
            </DemoNotice>
            <div className="flex shrink-0 gap-3">
              <Link
                to="/faq"
                className="rounded-full border border-brand-lavenderPrimary/40 bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary"
              >
                All FAQs
              </Link>
              <Link
                to="/contact"
                className="rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy"
              >
                Contact Demo
              </Link>
            </div>
          </div>
        </div>
      </SectionBackdrop>
    </PageShell>
  );
}
