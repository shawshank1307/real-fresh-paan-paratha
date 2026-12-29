import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SHOP_INFO } from '../data/shopData';

interface OpeningIntroProps {
  enabled: boolean;
  onComplete: () => void;
}

export const OpeningIntro: React.FC<OpeningIntroProps> = ({ enabled, onComplete }) => {
  const [done, setDone] = useState(() => !enabled);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const flourishRef = useRef<SVGPathElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const finishNow = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
    setDone(true);
  };

  useEffect(() => {
    if (!enabled) {
      finishNow();
      return;
    }

    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const path = flourishRef.current;
      const pathLen = path ? path.getTotalLength() : 320;
      if (path) {
        gsap.set(path, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
      }

      gsap.set('.intro-write-real', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.intro-write-fresh', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.intro-leaf', { scale: 0.3, opacity: 0, transformOrigin: 'bottom left' });
      gsap.set('.intro-coin', { scale: 0.2, rotation: -35, opacity: 0 });
      gsap.set('.intro-sub-track', { opacity: 0, letterSpacing: '0.36em' });
      gsap.set('.intro-address-line', { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        onComplete: finishNow,
      });
      tlRef.current = tl;

      // 1. Hand-written calligraphic script sweep + golden signature underline stroke
      tl.to(
        '.intro-write-real',
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.72,
          ease: 'power2.inOut',
        },
        0.1,
      );

      if (path) {
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: 'power2.inOut',
          },
          0.16,
        );
      }

      // 2. Crisp "Fresh" wordmark sweeps in as ink pen passes center, leaves & coin settle organically
      tl.to(
        '.intro-write-fresh',
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.56,
          ease: 'power3.out',
        },
        0.48,
      )
        .to(
          '.intro-leaf',
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'back.out(1.7)',
          },
          0.82,
        )
        .to(
          '.intro-coin',
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.48,
            ease: 'back.out(1.6)',
          },
          0.76,
        );

      // 3. Signature sub-banner & Station Street address glide gently into focus
      tl.to(
        '.intro-sub-track',
        {
          opacity: 1,
          letterSpacing: '0.24em',
          duration: 0.52,
          ease: 'power3.out',
        },
        0.92,
      ).to(
        '.intro-address-line',
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.1,
          ease: 'power3.out',
        },
        1.05,
      );

      // 4. Silky reveal: start hero physics slightly early as signature lifts and forest veil fades softly
      tl.to(
        '.intro-stage-content',
        {
          y: -16,
          opacity: 0,
          duration: 0.38,
          ease: 'power2.in',
        },
        1.98,
      )
        .call(() => {
          if (!completedRef.current) onComplete();
        }, [], 2.15)
        .to(
          rootRef.current,
          {
            opacity: 0,
            scale: 1.02,
            duration: 0.52,
            ease: 'power2.inOut',
          },
          2.16,
        );
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  const handleSkip = () => {
    if (!rootRef.current) {
      finishNow();
      return;
    }
    tlRef.current?.kill();
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: finishNow,
    });
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Opening signature showcase for Real Fresh Paan and Paratha"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#14432A] px-6 text-[#FBF5E8] will-change-[opacity,transform]"
    >
      {/* Warm tawa & soft sakura ambient glow behind signature */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(242, 178, 51, 0.16) 0%, rgba(244, 114, 150, 0.09) 36%, rgba(20, 67, 42, 0) 68%)',
        }}
      />

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-[#F6E7C8]/35 bg-[#0E311E]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F6E7C8] transition-colors hover:border-[#F2B233] hover:text-[#F2B233] sm:right-6 sm:top-6"
      >
        Skip intro
      </button>

      <div className="intro-stage-content relative z-10 flex max-w-xl flex-col items-center text-center">
        {/* Hand-lettered freeform signature lockup (zero rectangular card box) */}
        <div className="relative inline-flex flex-col items-center">
          <div className="relative inline-flex items-baseline gap-2 sm:gap-3">
            <span
              className="intro-write-real inline-block text-5xl tracking-[-0.02em] sm:text-7xl"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              <span className="text-[#F2B233]">R</span>
              <span className="text-[#EF6B58]">e</span>
              <span className="text-[#F2B233]">a</span>
              <span className="text-[#EF6B58]">l</span>
            </span>

            <span className="relative inline-block">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 18"
                className="pointer-events-none absolute -right-2.5 -top-4 h-5 w-8 sm:-right-3 sm:-top-5 sm:h-6 sm:w-9"
              >
                <path
                  className="intro-leaf"
                  d="M2 15 C2 7 9 2 16 2 C16 10 10 15 2 15 Z"
                  fill="#7EC48D"
                />
                <path
                  className="intro-leaf"
                  d="M17 12 C19 6 25 4 30 5 C29 11 23 14 17 12 Z"
                  fill="#F794B1"
                />
              </svg>

              <span
                className="intro-write-fresh inline-block text-5xl tracking-[-0.02em] text-[#FBF5E8] sm:text-7xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Fresh
              </span>
            </span>
          </div>

          {/* Ink-drawn signature flourish SVG stroke under "Real Fresh" */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 26"
            className="-mt-1 h-5 w-64 overflow-visible sm:h-6 sm:w-80"
            fill="none"
          >
            <path
              ref={flourishRef}
              d="M 10 16 C 72 6, 152 22, 232 11 C 266 7, 294 9, 310 14"
              stroke="#F2B233"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>

          {/* Paratha coin + sub-label */}
          <div className="mt-1 flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="intro-coin h-4 w-4 shrink-0 sm:h-5 sm:w-5"
            >
              <circle cx="10" cy="10" r="8.5" fill="#F2BE54" stroke="#F2B233" strokeWidth="1.5" />
              <circle cx="7" cy="8" r="1.2" fill="#8C5318" />
              <circle cx="12.5" cy="7.5" r="1" fill="#8C5318" />
              <circle cx="10" cy="13" r="1.3" fill="#8C5318" />
            </svg>
            <span className="intro-sub-track text-xs font-bold uppercase text-[#F6E7C8] sm:text-sm">
              PAAN &amp; PARATHA
            </span>
          </div>
        </div>

        <p className="intro-address-line m-0 mt-6 font-display text-2xl tracking-[-0.015em] text-[#F2B233] sm:text-3xl">
          44 Station Street · Wentworthville
        </p>

        <p className="intro-address-line m-0 mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6E7C8] sm:text-sm">
          {SHOP_INFO.tagline}
        </p>
      </div>
    </div>
  );
};
