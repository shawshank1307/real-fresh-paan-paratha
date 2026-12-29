import React, { useEffect, useRef } from 'react';

interface BlossomPetalsBackdropProps {
  enabled: boolean;
  isPhone: boolean;
}

interface BlossomParticle {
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
  kind: 'petal' | 'flower' | 'leaf';
  color: string;
  innerColor: string;
}

const PINK_PETALS = [
  { main: '#F47296', inner: '#FBC7D6' },
  { main: '#F68DAB', inner: '#FDE0E9' },
  { main: '#EA638C', inner: '#F8B1C6' },
  { main: '#F9ADC2', inner: '#FFF0F5' },
] as const;

const SPRING_LEAVES = [
  { main: '#579253', inner: '#89BF80' },
  { main: '#6CA663', inner: '#A1D197' },
] as const;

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

    const count = isPhone ? 18 : 36;
    const spawn = (randomY: boolean): BlossomParticle => {
      const roll = Math.random();
      const kind: BlossomParticle['kind'] =
        roll < 0.62 ? 'petal' : roll < 0.8 ? 'flower' : 'leaf';
      const swatch =
        kind === 'leaf'
          ? SPRING_LEAVES[Math.floor(Math.random() * SPRING_LEAVES.length)]
          : PINK_PETALS[Math.floor(Math.random() * PINK_PETALS.length)];

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -28 - Math.random() * 80,
        size:
          kind === 'flower'
            ? 8.5 + Math.random() * 4.5
            : kind === 'leaf'
              ? 8 + Math.random() * 5
              : 8.5 + Math.random() * 6,
        speedY: 24 + Math.random() * 26,
        speedX: 6 + (Math.random() - 0.35) * 16,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 14 + Math.random() * 18,
        opacity: isPhone
          ? kind === 'flower'
            ? 0.56 + Math.random() * 0.16
            : 0.48 + Math.random() * 0.18
          : kind === 'flower'
            ? 0.68 + Math.random() * 0.2
            : 0.62 + Math.random() * 0.24,
        kind,
        color: swatch.main,
        innerColor: swatch.inner,
      };
    };

    const particles: BlossomParticle[] = Array.from({ length: count }, () => spawn(true));
    let lastTime = performance.now();

    const drawParticle = (p: BlossomParticle, elapsedSec: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const tumble = p.kind === 'flower' ? 0.82 + 0.18 * Math.sin(elapsedSec * 1.8 + p.swayPhase) : 0.58 + 0.42 * Math.sin(elapsedSec * 2.3 + p.swayPhase);
      ctx.scale(1, tumble);
      ctx.globalAlpha = p.opacity;

      const s = p.size;

      if (p.kind === 'petal') {
        // Notched sakura pink petal with luminous soft center highlight
        const grad = ctx.createRadialGradient(0, s * 0.15, 1, 0, 0, s * 1.05);
        grad.addColorStop(0, p.innerColor);
        grad.addColorStop(1, p.color);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, s * 0.92);
        ctx.bezierCurveTo(-s * 0.88, s * 0.58, -s * 0.9, -s * 0.45, -s * 0.26, -s * 0.95);
        ctx.lineTo(0, -s * 0.68); // delicate sakura petal notch
        ctx.lineTo(s * 0.26, -s * 0.95);
        ctx.bezierCurveTo(s * 0.9, -s * 0.45, s * 0.88, s * 0.58, 0, s * 0.92);
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === 'flower') {
        // Full 5-petal pink blossom rotating gently
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 5);
          ctx.fillStyle = i % 2 === 0 ? p.color : p.innerColor;
          ctx.beginPath();
          ctx.ellipse(0, -s * 0.54, s * 0.34, s * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#F2B233';
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Fresh spring green leaf with delicate central vein
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-s * 1.15, 0);
        ctx.quadraticCurveTo(0, -s * 0.62, s * 1.15, 0);
        ctx.quadraticCurveTo(0, s * 0.62, -s * 1.15, 0);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = p.innerColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-s * 0.85, 0);
        ctx.lineTo(s * 0.85, 0);
        ctx.stroke();
      }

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
        p.x += (p.speedX + Math.sin(elapsedSec * 1.2 + p.swayPhase) * p.swayAmp) * dt;
        p.angle += p.spin * dt;

        if (p.y > height + 36 || p.x < -48 || p.x > width + 48) {
          particles[i] = spawn(false);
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
