import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { MouseEvent } from 'react';
import loanBusinessImg from '../../assets/images/loan-business.webp';
import loanCarImg from '../../assets/images/loan-car.webp';
import loanEducationImg from '../../assets/images/loan-education.webp';
import loanHomeImg from '../../assets/images/loan-home.webp';
import loanPersonalImg from '../../assets/images/loan-personal.webp';
import loanPropertyImg from '../../assets/images/loan-property.webp';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import type { LoanSlug } from '../../types/finance';

export const LOAN_VISUAL_IMAGES: Record<LoanSlug, string> = {
  'personal-loan': loanPersonalImg,
  'business-loan': loanBusinessImg,
  'home-loan': loanHomeImg,
  'car-loan': loanCarImg,
  'education-loan': loanEducationImg,
  'loan-against-property': loanPropertyImg,
};

export function LoanCategory3DWrapper({ slug, label }: { slug: LoanSlug; label: string }) {
  const reduced = usePrefersReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="perspective-1200 relative h-64 w-full sm:h-72"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY }}
        animate={reduced ? undefined : { y: [-3, 3, -3] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-brand-gold/45 bg-brand-softLavender shadow-2xl"
      >
        <img
          src={LOAN_VISUAL_IMAGES[slug]}
          alt={`${label} visual`}
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />

        {/* Subtle Specular Light Glimpse Sweep */}
        {!reduced && (
          <div
            className="glimpse-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}
