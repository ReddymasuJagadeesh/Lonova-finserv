import { useEffect, useRef } from 'react';
import { useIsVisible } from '../../hooks/useIntersection';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

interface CoinParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  thickness: number;
  pitch: number;
  pitchSpeed: number;
  roll: number;
  rollSpeed: number;
  flutterPhase: number;
  flutterSpeed: number;
  flutterAmp: number;
  depth: number; // 0.45..1.0 controls scale, opacity, and fall speed
}

function createCoin(width: number, height: number, spawnAbove: boolean): CoinParticle {
  const depth = 0.52 + Math.random() * 0.48;
  const isDesktop = width >= 960;
  // On desktop, frame coins cleanly around the hero artwork & right margin so headline text stays crisp;
  // on narrow screens, spawn gently across full width below initial fold or right edge.
  const xBias = isDesktop ? 0.44 + Math.random() * 0.54 : 0.08 + Math.random() * 0.86;
  const startY = spawnAbove
    ? -35 - Math.random() * height * 0.45
    : isDesktop
      ? Math.random() * height
      : height * (0.45 + Math.random() * 0.52);
  return {
    x: xBias * width,
    y: startY,
    vx: (Math.random() - 0.5) * 14,
    vy: (52 + Math.random() * 44) * depth,
    radius: (13 + Math.random() * 11) * depth,
    thickness: 4.5 * depth,
    pitch: Math.random() * Math.PI * 2,
    pitchSpeed: (1.5 + Math.random() * 2.1) * (Math.random() < 0.5 ? 1 : -1),
    roll: (Math.random() - 0.5) * 0.7,
    rollSpeed: (Math.random() - 0.5) * 0.9,
    flutterPhase: Math.random() * Math.PI * 2,
    flutterSpeed: 1.4 + Math.random() * 1.4,
    flutterAmp: (10 + Math.random() * 14) * depth,
    depth,
  };
}

function drawRealisticCoin(ctx: CanvasRenderingContext2D, c: CoinParticle) {
  const cosPitch = Math.cos(c.pitch);
  const sinPitch = Math.sin(c.pitch);
  const scaleY = Math.max(0.14, Math.abs(cosPitch));
  const rimOffsetY = sinPitch * c.thickness;

  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(c.roll);
  ctx.globalAlpha = 0.32 + c.depth * 0.52;

  // 1. Extruded 3D Metallic Rim Edge
  if (Math.abs(rimOffsetY) > 0.4) {
    const rimGrad = ctx.createLinearGradient(-c.radius, 0, c.radius, 0);
    rimGrad.addColorStop(0, '#785213');
    rimGrad.addColorStop(0.25, '#D8B66E');
    rimGrad.addColorStop(0.55, '#FFF1BE');
    rimGrad.addColorStop(0.8, '#A77B36');
    rimGrad.addColorStop(1, '#68450E');

    const steps = Math.max(2, Math.ceil(Math.abs(rimOffsetY)));
    const dyStep = -rimOffsetY / steps;
    ctx.fillStyle = rimGrad;
    for (let i = steps; i >= 1; i -= 1) {
      ctx.beginPath();
      ctx.ellipse(0, i * dyStep, c.radius, c.radius * scaleY, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Coin Face with Dynamic Specular Highlight Based on Tilt Angle
  ctx.save();
  ctx.scale(1, scaleY);

  const specShift = sinPitch * c.radius * 0.55;
  const faceGrad = ctx.createLinearGradient(-c.radius, -c.radius + specShift, c.radius, c.radius + specShift);
  faceGrad.addColorStop(0, '#FFF8DD');
  faceGrad.addColorStop(0.28, '#F1D48A');
  faceGrad.addColorStop(0.62, '#D8B66E');
  faceGrad.addColorStop(1, '#9E732B');

  ctx.beginPath();
  ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Outer milled border & inner bevel ring
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#FFF5D0';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, c.radius * 0.78, 0, Math.PI * 2);
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(120, 82, 19, 0.55)';
  ctx.stroke();

  // Moving specular sheen sweep
  const glint = ctx.createRadialGradient(
    -c.radius * 0.25,
    specShift * 0.4,
    c.radius * 0.05,
    0,
    0,
    c.radius * 0.9,
  );
  glint.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  glint.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.arc(0, 0, c.radius * 0.94, 0, Math.PI * 2);
  ctx.fill();

  // Embossed Rupee ₹ glyph (flip only slightly dims back-face without unreadable mirroring)
  ctx.font = `800 ${Math.round(c.radius * 0.98)}px "Plus Jakarta Sans", Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(98, 42, 131, 0.35)';
  ctx.fillText('₹', 0.8, 1.4);
  ctx.fillStyle = cosPitch >= 0 ? '#6E4C14' : '#855E1C';
  ctx.fillText('₹', 0, 0.6);

  ctx.restore();
  ctx.restore();
}

export function RealisticFallingCoins({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisible = useIsVisible(containerRef, '120px');
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !isVisible) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 1200;
    let height = container.clientHeight || 680;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 1200;
      height = container.clientHeight || 680;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const coinCount = width < 640 ? 9 : 16;
    const coins: CoinParticle[] = Array.from({ length: coinCount }, () =>
      createCoin(width, height, false),
    );
    coins.sort((a, b) => a.depth - b.depth);

    let lastTime = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < coins.length; i += 1) {
        const c = coins[i];
        c.flutterPhase += c.flutterSpeed * dt;
        c.x += (c.vx + Math.sin(c.flutterPhase) * c.flutterAmp) * dt;
        c.y += c.vy * dt;
        c.pitch += c.pitchSpeed * dt;
        c.roll += c.rollSpeed * dt;

        if (c.y > height + c.radius * 2 + 20) {
          coins[i] = createCoin(width, height, true);
        } else {
          drawRealisticCoin(ctx, c);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isVisible, reduced]);

  if (reduced) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
