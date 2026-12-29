import React, { useEffect, useState } from 'react';
import { SHOP_INFO } from '../data/shopData';

interface OpeningIntroProps {
  enabled: boolean;
  onComplete: () => void;
}

export const OpeningIntro: React.FC<OpeningIntroProps> = ({ enabled, onComplete }) => {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() =>
    enabled ? 'enter' : 'done',
  );

  useEffect(() => {
    if (!enabled) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 1150);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1620);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [enabled, onComplete]);

  const handleSkip = () => {
    setPhase('done');
    onComplete();
  };

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Opening Real Fresh Paan and Paratha showcase"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#14432A] px-6 text-[#FBF5E8] transition-all duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'exit' ? '-translate-y-full opacity-95' : 'translate-y-0 opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(242, 178, 51, 0.16) 0%, rgba(20, 67, 42, 0) 58%)',
        }}
      />

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-[#F6E7C8]/35 bg-[#0E311E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F6E7C8] transition-colors hover:border-[#F2B233] hover:text-[#F2B233] sm:right-6 sm:top-6"
      >
        Skip intro
      </button>

      <div className="relative z-10 flex max-w-lg flex-col items-center text-center">
        <div className="rounded-xl border border-[#F2B233]/45 bg-[#FBF5E8] px-5 py-3 shadow-sm">
          <img
            src="/assets/logo/real-fresh-logo.png"
            alt="Real Fresh Paan & Paratha"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </div>

        <div
          aria-hidden="true"
          className="mt-6 h-[2px] w-28 origin-center bg-[#F2B233]"
        />

        <p className="m-0 mt-5 font-display text-3xl tracking-[-0.02em] text-[#F2B233] sm:text-4xl">
          44 Station Street · Wentworthville
        </p>

        <p className="m-0 mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#F6E7C8]">
          {SHOP_INFO.dietaryBadge} · Off the Tawa Since 6:30 am
        </p>
      </div>
    </div>
  );
};
