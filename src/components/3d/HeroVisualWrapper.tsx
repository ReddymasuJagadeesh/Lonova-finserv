import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { MouseEvent } from 'react';
import heroLifestyleImg from '../../assets/images/hero-lifestyle-composite.webp';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export function HeroVisualWrapper() {
  const reduced = usePrefersReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 160, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 160, damping: 22 });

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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1200 relative mx-auto flex min-h-[340px] w-full items-center justify-center sm:min-h-[420px] lg:min-h-[470px]"
    >
      {/* Subtle Ambient Gold & Lavender Glows Behind Composition */}
      <div
        className="pointer-events-none absolute right-4 top-6 h-72 w-72 rounded-full bg-brand-goldLight/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-4 left-6 h-56 w-56 rounded-full bg-brand-lavenderPrimary/30 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Art-Directed Lifestyle & Financial Objects Composite */}
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY }}
        initial={reduced ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
        animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[720px]"
      >
        <img
          src={heroLifestyleImg}
          alt="Smiling Indian woman exploring loans on laptop surrounded by luxury home, purple car, rising financial chart, and gold Indian Rupee coin stacks"
          decoding="async"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 92% 90% at 52% 52%, #000 66%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 92% 90% at 52% 52%, #000 66%, transparent 100%)',
          }}
          className="h-auto w-full object-contain"
        />
      </motion.div>
    </div>
  );
}
