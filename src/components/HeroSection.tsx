import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle, RotateCcw } from 'lucide-react';
import { useActiveEffects } from '../config/effectsConfig';
import { SHOP_INFO } from '../data/shopData';
import { HeroScene3D } from './HeroScene3D';

interface HeroSectionProps {
  introDone?: boolean;
  onOpenOrder: () => void;
  onNavigateMenu?: () => void;
}

const HEADLINE_LINES = ['Hot Samosas.', 'Buttered Parathas.', 'Off the Tawa.'] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  introDone = true,
  onOpenOrder,
  onNavigateMenu,
}) => {
  const [runId, setRunId] = useState(1);
  const { reducedMotion, flags } = useActiveEffects();
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const headlineRevealedRef = useRef(false);
  const magneticWrapRef = useRef<HTMLSpanElement | null>(null);
  const prevIntroDoneRef = useRef(introDone);

  useEffect(() => {
    if (!prevIntroDoneRef.current && introDone) {
      setRunId((prev) => prev + 1);
    }
    prevIntroDoneRef.current = introDone;
  }, [introDone]);

  const handleMagneticMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!flags.heroMagneticOrderButton || e.pointerType !== 'mouse' || !magneticWrapRef.current) {
      return;
    }
    const rect = magneticWrapRef.current.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * 0.2));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * 0.2));
    magneticWrapRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (magneticWrapRef.current) {
      magneticWrapRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  useEffect(() => {
    if (!introDone || !flags.heroHeadlineReveal || headlineRevealedRef.current || !headlineRef.current) return;
    headlineRevealedRef.current = true;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal-line', {
        yPercent: 105,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, headlineRef);
    return () => ctx.revert();
  }, [flags.heroHeadlineReveal, introDone]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#8C7A5B]/35 bg-transparent pb-10 pt-3 sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-12"
    >
      {flags.paperGrainBackground && (
        <div aria-hidden="true" className="paper-grain-layer pointer-events-none absolute inset-0 z-0" />
      )}

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 sm:gap-6 sm:px-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          {flags.heroWarmTawaGlow && (
            <div
              aria-hidden="true"
              className="hero-tawa-glow pointer-events-none absolute inset-x-2 inset-y-2 z-0 rounded-full sm:inset-x-4"
            />
          )}

          <div className="relative z-10">
            <HeroScene3D
              runId={runId}
              reducedMotion={reducedMotion}
              layeredShadows={flags.layeredSoftShadows}
              physicsEnabled={flags.heroPhysicsDrop}
              steamEnabled={flags.heroSteamParticles}
              depthOfFieldEnabled={flags.heroDepthOfField}
            />
          </div>

          <div className="relative z-10 mt-1 flex items-center justify-between gap-2 border-t border-[#8C7A5B]/35 pt-2.5">
            <p className="m-0 text-xs font-medium text-[#4F463D]">
              {SHOP_INFO.dietaryBadge} · {SHOP_INFO.googleRating}★ ({SHOP_INFO.googleReviewCount} Google reviews)
            </p>

            {flags.heroPhysicsDrop && (
              <button
                type="button"
                onClick={() => setRunId((prev) => prev + 1)}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#8C7A5B]/60 bg-[#F6E7C8] px-3.5 py-2 text-xs font-bold text-[#1D1A17] transition-colors hover:border-[#14432A] hover:bg-[#EFE2C6] hover:text-[#14432A]"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Replay plate
              </button>
            )}
          </div>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-6">
          <h1
            ref={headlineRef}
            id="hero-heading"
            className="m-0 max-w-[14ch] text-[clamp(2.15rem,5.4vw,4.35rem)] leading-[1.03] tracking-[-0.02em] text-[#14432A]"
          >
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <span className="hero-reveal-line inline-block">
                  {line}
                  {i < HEADLINE_LINES.length - 1 ? ' ' : ''}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-[#1D1A17] sm:mt-4 sm:text-lg">
            We cook 100% pure vegetarian North Indian street food fresh all day at{' '}
            <strong className="font-bold text-[#14432A]">44 Station Street, Wentworthville</strong>.
            Crisp samosas at $2.90, stuffed parathas with melting butter, live pani puri and homestyle thalis.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
            <span
              ref={magneticWrapRef}
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className="inline-block transition-transform duration-150 ease-out will-change-transform"
            >
              <button
                type="button"
                onClick={onOpenOrder}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md bg-[#C8321E] px-6 py-3 text-base font-bold tracking-wide text-[#FFF8EB] transition-colors hover:bg-[#AE2816]"
              >
                Order Now
              </button>
            </span>

            <a
              href={SHOP_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#14432A] bg-[#14432A] px-5 py-3 text-base font-bold text-[#FBF5E8] transition-colors hover:bg-[#0E311E]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#menu"
              onClick={(e) => {
                if (onNavigateMenu) {
                  e.preventDefault();
                  onNavigateMenu();
                }
              }}
              className="btn-pressable inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#14432A]/45 bg-[#F6E7C8] px-5 py-3 text-base font-bold text-[#14432A] transition-colors hover:border-[#14432A] hover:bg-[#EFE2C6]"
            >
              See Menu Board
            </a>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#8C7A5B]/35 pt-4 text-sm text-[#4F463D] sm:mt-6 sm:grid-cols-2">
            <div>
              <dt className="font-bold text-[#14432A]">Shop Hours</dt>
              <dd className="m-0 mt-0.5 tabular-nums text-[#1D1A17]">
                Mon – Sun (Open Daily)
                <br />
                6:30 am – 11:00 pm
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#14432A]">Wentworthville Shop</dt>
              <dd className="m-0 mt-0.5 text-[#1D1A17]">
                44 Station Street, NSW 2145
                <br />
                <a
                  href={SHOP_INFO.phoneHref}
                  className="font-bold text-[#14432A] underline decoration-[#825300]/70 hover:text-[#825300]"
                >
                  {SHOP_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
