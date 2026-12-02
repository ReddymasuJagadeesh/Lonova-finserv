import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import bgSilkLuminous from '../../assets/images/bg-silk-luminous.webp';
import bgSilkPlum from '../../assets/images/bg-silk-plum.webp';
import bgSilkRibbon from '../../assets/images/bg-silk-ribbon.webp';
import bgSilkWarm from '../../assets/images/bg-silk-warm.webp';
import heroMatchedSilk from '../../assets/images/hero-matched-silk.webp';
import { useIsVisible } from '../../hooks/useIntersection';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export type BackdropVariant =
  | 'hero'
  | 'loans'
  | 'spotlight'
  | 'calculator'
  | 'why-us'
  | 'how-it-works'
  | 'comparison'
  | 'testimonials'
  | 'resources'
  | 'faq'
  | 'plum-header'
  | 'soft-page'
  | 'personal-loan'
  | 'business-loan'
  | 'home-loan'
  | 'car-loan'
  | 'education-loan'
  | 'loan-against-property';

const DARK_VARIANTS = new Set<BackdropVariant>([
  'plum-header',
  'personal-loan',
  'business-loan',
  'home-loan',
  'car-loan',
  'education-loan',
  'loan-against-property',
]);

function pickSilkTexture(variant: BackdropVariant): string {
  if (variant === 'hero') return heroMatchedSilk;
  if (DARK_VARIANTS.has(variant)) return bgSilkPlum;
  if (variant === 'calculator' || variant === 'testimonials' || variant === 'resources') return bgSilkWarm;
  if (variant === 'loans' || variant === 'comparison' || variant === 'faq' || variant === 'how-it-works') return bgSilkRibbon;
  return bgSilkLuminous;
}

/**
 * Global ambient lavender & gold background layer mounted once in MainLayout.
 * Moves gently with page scroll so transitions feel continuous across routes.
 */
export function GlobalLuxuryBackdrop() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbMidX = useTransform(scrollYProgress, [0, 1], [-40, 80]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-brand-softLavender" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-ivory via-brand-softLavender to-brand-lavenderSurface/80" />

      {!reduced && (
        <>
          <motion.div
            style={{ y: orbTopY }}
            className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-brand-lavenderPrimary/20 blur-3xl will-change-transform"
          />
          <motion.div
            style={{ x: orbMidX }}
            className="absolute left-[-120px] top-[35%] h-[420px] w-[420px] rounded-full bg-brand-goldLight/45 blur-3xl will-change-transform"
          />
        </>
      )}
    </div>
  );
}

function GoldRibbonOverlay({
  variant,
  isDark,
  xShift,
}: {
  variant: BackdropVariant;
  isDark: boolean;
  xShift: ReturnType<typeof useTransform<number, number>> | number;
}) {
  const strokeGold = isDark ? 'rgba(212, 175, 101, 0.34)' : 'rgba(212, 175, 101, 0.38)';
  const strokeLav = isDark ? 'rgba(185, 154, 229, 0.24)' : 'rgba(185, 154, 229, 0.32)';

  return (
    <motion.svg
      style={typeof xShift === 'number' ? undefined : { x: xShift }}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-full w-[112%] -ml-[6%] opacity-80 will-change-transform"
      aria-hidden="true"
    >
      {/* Flowing Champagne Gold Ribbons */}
      <path
        d="M-40,220 C240,120 480,290 780,170 C1080,50 1280,190 1500,110"
        fill="none"
        stroke={strokeGold}
        strokeWidth="2.2"
      />
      <path
        d="M-40,255 C310,165 560,310 860,195 C1150,85 1320,210 1500,145"
        fill="none"
        stroke={strokeLav}
        strokeWidth="1.6"
      />

      {/* Category-Specific Subtle Geometric Accents */}
      {variant === 'business-loan' && (
        <g stroke={strokeGold} strokeWidth="1.5" fill="none" opacity="0.55">
          <rect x="1140" y="130" width="38" height="140" rx="4" />
          <rect x="1192" y="95" width="38" height="175" rx="4" />
          <rect x="1244" y="55" width="38" height="215" rx="4" />
          <path d="M1080,220 L1160,150 L1215,115 L1295,45" strokeWidth="2.5" />
        </g>
      )}
      {variant === 'car-loan' && (
        <g stroke={strokeGold} strokeWidth="1.8" fill="none" opacity="0.55">
          <path d="M780,255 Q1120,210 1480,240" />
          <path d="M840,275 Q1150,235 1480,262" />
        </g>
      )}
      {(variant === 'home-loan' || variant === 'loan-against-property') && (
        <g stroke={strokeGold} strokeWidth="1.3" fill="none" opacity="0.4">
          <path d="M1120,240 L1220,140 L1320,240" />
          <rect x="1145" y="215" width="150" height="75" />
        </g>
      )}
    </motion.svg>
  );
}

function FloatingParticlesLayer({ isDark }: { isDark: boolean }) {
  const dots = [
    { left: '8%', top: '22%', size: 6, dur: 5.2 },
    { left: '24%', top: '72%', size: 5, dur: 6.4 },
    { left: '46%', top: '18%', size: 7, dur: 5.8 },
    { left: '68%', top: '66%', size: 5, dur: 7.0 },
    { left: '84%', top: '28%', size: 8, dur: 6.1 },
    { left: '91%', top: '78%', size: 5, dur: 5.5 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {dots.map((d, idx) => (
        <motion.span
          key={idx}
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: d.dur, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.45 }}
          style={{ left: d.left, top: d.top, width: d.size, height: d.size }}
          className={`absolute rounded-full ${
            isDark ? 'bg-brand-gold shadow-[0_0_12px_rgba(212,175,101,0.75)]' : 'bg-brand-gold/65 shadow-[0_0_10px_rgba(212,175,101,0.45)]'
          }`}
        />
      ))}
    </div>
  );
}

export function SectionBackdrop({
  variant,
  children,
  className = '',
  id,
}: {
  variant: BackdropVariant;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIsVisible(sectionRef, '150px');
  const reduced = usePrefersReducedMotion();
  const isDark = DARK_VARIANTS.has(variant);
  const texture = pickSilkTexture(variant);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const ribbonX = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative overflow-hidden ${isDark ? 'bg-brand-navy text-white' : 'text-brand-ink'} ${className}`}
    >
      {/* Layer 1: Parallax Optimized WebP Lavender-Gold Silk Texture */}
      <motion.div
        style={reduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={texture}
          alt=""
          loading={variant === 'hero' || variant === 'plum-header' ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full object-cover ${isDark ? 'opacity-55' : 'opacity-85'}`}
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-br from-brand-navy/82 via-brand-navyLight/65 to-brand-navy/88'
              : variant === 'hero'
                ? 'bg-gradient-to-r from-[#FAF2FE]/80 via-[#F5E6FC]/35 to-transparent'
                : 'bg-gradient-to-b from-brand-softLavender/70 via-transparent to-brand-lavenderSurface/65'
          }`}
        />
      </motion.div>

      {/* Layer 2: Scroll-Linked Champagne Gold Flowing Ribbons */}
      <GoldRibbonOverlay variant={variant} isDark={isDark} xShift={reduced ? 0 : ribbonX} />

      {/* Layer 3: Subtle Glowing Particles (paused outside viewport / reduced motion) */}
      {isVisible && !reduced && <FloatingParticlesLayer isDark={isDark} />}

      {/* Layer 4: Foreground Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
