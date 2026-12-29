import React, { useEffect, useRef } from 'react';

interface BlossomPetalsBackdropProps {
  enabled: boolean;
  isPhone: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  opacity: number;
  kind: 'petal' | 'leaf';
  color: string;
}

const PETAL_COLORS = ['#EFA89A', '#F4C1AC', '#F2BE5C', '#F7D2BE'] as const;
const LEAF_COLORS = ['#7FA47B', '#678C65', '#9AB890'] as const;

export const BlossomPetalsBackdrop: React.FC<BlossomPetalsBackdropProps> = ({
  enabled,
  isPhone,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = isPhone ? 10 : 20;
    const spawnPetal = (randomY: boolean): Petal => {
      const isLeaf = Math.random() < 0.34;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -24 - Math.random() * 60,
        size: isLeaf ? 6 + Math.random() * 4.5 : 5.5 + Math.random() * 4.5,
        speedY: 22 + Math.random() * 24,
        speedX: (Math.random() - 0.35) * 14,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 10 + Math.random() * 14,
        opacity: 0.36 + Math.random() * 0.24,
        kind: isLeaf ? 'leaf' : 'petal',
        color: isLeaf
          ? LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      };
    };

    const particles: Petal[] = Array.from({ length: count }, () => spawnPetal(true));
    let lastTime = performance.now();

    const drawParticle = (p: Petal, elapsedSec: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const tilt = 0.65 + 0.35 * Math.sin(elapsedSec * 2.2 + p.swayPhase);
      ctx.scale(1, tilt);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      const s = p.size;
      ctx.beginPath();
      if (p.kind === 'petal') {
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.72, s * 0.75, 0, s * 0.95);
        ctx.bezierCurveTo(-s * 0.72, s * 0.75, -s * 0.85, -s * 0.45, 0, -s);
      } else {
        ctx.moveTo(-s * 1.1, 0);
        ctx.quadraticCurveTo(0, -s * 0.65, s * 1.1, 0);
        ctx.quadraticCurveTo(0, s * 0.65, -s * 1.1, 0);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsedSec = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY * dt;
        p.x += (p.speedX + Math.sin(elapsedSec * 1.15 + p.swayPhase) * p.swayAmp) * dt;
        p.angle += p.spin * dt;

        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          particles[i] = spawnPetal(false);
        }

        drawParticle(particles[i], elapsedSec);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, isPhone]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
};
