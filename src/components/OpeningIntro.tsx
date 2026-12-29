import React, { useLayoutEffect, useRef, useState } from 'react';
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

  useLayoutEffect(() => {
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

      // Use generous negative horizontal/vertical inset margins so italic Kaushan Script strokes (e.g. final "l") never clip
      gsap.set('.intro-write-real', { clipPath: 'inset(-18% 100% -18% -6%)' });
      gsap.set('.intro-write-fresh', { clipPath: 'inset(-18% 100% -18% -6%)' });
      gsap.set('.intro-leaf', { scale: 0.4, opacity: 0, transformOrigin: 'bottom left' });
      gsap.set('.intro-coin', { scale: 0.4, rotation: -20, opacity: 0 });
      gsap.set('.intro-sub-track', { opacity: 0.25, letterSpacing: '0.28em' });
      gsap.set('.intro-address-line', { opacity: 0.35, y: 6 });

      const tl = gsap.timeline({
        onComplete: finishNow,
      });
      tlRef.current = tl;

      // 1. Cursive "Real" brush sweep completes 100% (well past italic "l" right swash)
      tl.to(
        '.intro-write-real',
        {
          clipPath: 'inset(-18% -22% -18% -6%)',
          duration: 0.36,
          ease: 'power2.out',
        },
        0,
      );

      if (path) {
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
          0.02,
        );
      }

      // 2. "Fresh" + botanical leaves + coin settle crisply
      tl.to(
        '.intro-write-fresh',
        {
          clipPath: 'inset(-18% -18% -18% -6%)',
          duration: 0.32,
          ease: 'power3.out',
        },
        0.18,
      )
        .to(
          '.intro-leaf',
          {
            scale: 1,
            opacity: 1,
            duration: 0.26,
            stagger: 0.05,
            ease: 'back.out(1.6)',
          },
          0.32,
        )
        .to(
          '.intro-coin',
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.26,
            ease: 'back.out(1.5)',
          },
          0.3,
        )
        .to(
          '.intro-sub-track',
          {
            opacity: 1,
            letterSpacing: '0.22em',
            duration: 0.26,
            ease: 'power2.out',
          },
          0.38,
        )
        .to(
          '.intro-address-line',
          {
            opacity: 1,
            y: 0,
            duration: 0.26,
            stagger: 0.05,
            ease: 'power2.out',
          },
          0.4,
        );

      // 3. Brief clean view of the complete unclipped logo, then silky upward opening-curtain reveal
      tl.to(
        '.intro-stage-content',
        {
          y: -36,
          opacity: 0,
          duration: 0.32,
          ease: 'power2.in',
        },
        0.84,
      )
        .call(
          () => {
            if (!completedRef.current) onComplete();
          },
          [],
          0.9,
        )
        .to(
          rootRef.current,
          {
            yPercent: -102,
            duration: 0.56,
            ease: 'power3.inOut',
          },
          0.9,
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
      yPercent: -102,
      duration: 0.28,
      ease: 'power3.inOut',
      onComplete: finishNow,
    });
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Opening signature showcase for Real Fresh Paratha"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden border-b-4 border-[#F2B233] bg-[#14432A] px-6 text-[#FBF5E8] shadow-[0_20px_50px_rgba(29,26,23,0.38)] will-change-transform"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(242, 178, 51, 0.18) 0%, rgba(244, 114, 150, 0.09) 38%, rgba(20, 67, 42, 0) 70%)',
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
        <div className="relative inline-flex flex-col items-center">
          <div className="relative inline-flex items-baseline gap-1 sm:gap-2">
            {/* Extra horizontal padding on cursive italic "Real" ensures the final "l" tail renders completely */}
            <span
              className="intro-write-real inline-block px-2 text-5xl leading-[1.15] tracking-[-0.01em] sm:px-3 sm:text-7xl"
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
                className="pointer-events-none absolute -right-2 -top-4 h-5 w-8 sm:-right-2.5 sm:-top-5 sm:h-6 sm:w-9"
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
                className="intro-write-fresh inline-block pr-2 text-5xl leading-[1.15] tracking-[-0.02em] text-[#FBF5E8] sm:text-7xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Fresh
              </span>
            </span>
          </div>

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
            <span className="intro-sub-track text-xs font-bold uppercase tracking-[0.22em] text-[#F6E7C8] sm:text-sm">
              PARATHA
            </span>
          </div>
        </div>

        <p className="intro-address-line m-0 mt-5 font-display text-2xl tracking-[-0.015em] text-[#F2B233] sm:text-3xl">
          44 Station Street · Wentworthville
        </p>

        <p className="intro-address-line m-0 mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6E7C8] sm:text-sm">
          {SHOP_INFO.tagline}
        </p>
      </div>
    </div>
  );
};
