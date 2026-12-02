import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const reduced = usePrefersReducedMotion();

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-brand-primary via-brand-electric to-brand-mint"
    />
  );
}

export function ScrollParallaxLayer({
  children,
  className = '',
  yRange = [28, -28],
  xRange = [0, 0],
  rotateRange = [0, 0],
}: {
  children: ReactNode;
  className?: string;
  yRange?: [number, number];
  xRange?: [number, number];
  rotateRange?: [number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, x, rotate }}>{children}</motion.div>
    </div>
  );
}

export function ScrollRevealImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.04]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {reduced ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ scale }}
          className="h-full w-full object-cover will-change-transform"
        />
      )}
    </div>
  );
}

export function FloatingSymbol({
  symbol,
  className = '',
  duration = 5,
}: {
  symbol: string;
  className?: string;
  duration?: number;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <span className={className} aria-hidden="true">{symbol}</span>;
  }

  return (
    <motion.span
      aria-hidden="true"
      animate={{ y: [-8, 8, -8], rotate: [-4, 4, -4] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {symbol}
    </motion.span>
  );
}
