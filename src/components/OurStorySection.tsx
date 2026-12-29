import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useActiveEffects } from '../config/effectsConfig';
import { STORY_TIMELINE } from '../data/shopData';

gsap.registerPlugin(ScrollTrigger);

export const OurStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const { flags } = useActiveEffects();

  useEffect(() => {
    if (!sectionRef.current || !progressRef.current) return;
    if (!flags.storyScrollTimeline) {
      gsap.set(progressRef.current, { scaleY: 1, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.story-step-card').forEach((card) => {
        gsap.from(card, {
          y: 18,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [flags.storyScrollTimeline]);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="relative overflow-hidden border-b border-[#8C7A5B]/35 bg-transparent py-14 sm:py-20"
    >
      {flags.paperGrainBackground && (
        <div aria-hidden="true" className="paper-grain-layer pointer-events-none absolute inset-0 z-0" />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="story-heading" className="m-0 text-[clamp(2rem,4.4vw,3.3rem)] text-[#14432A]">
            Our Story on Station Street
          </h2>
          <p className="m-0 mt-2 text-base text-[#1D1A17]">
            What actually happens inside 44 Station Street each day — plus an open spot where the
            owners can drop in their own founding history.
          </p>
        </div>

        <div className="relative mt-10 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-[#8C7A5B]/30 sm:left-3.5"
          />
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-0.5 origin-top bg-[#14432A] sm:left-3.5"
          />

          <ol className="m-0 flex list-none flex-col gap-10 p-0">
            {STORY_TIMELINE.map((entry, index) => (
              <li
                key={entry.id}
                className="story-step-card relative grid grid-cols-1 items-center gap-6 md:grid-cols-12"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-2 h-4 w-4 rounded-full border-2 sm:-left-[33px] ${
                    entry.isPlaceholder
                      ? 'border-[#825300] bg-[#FBF5E8]'
                      : 'border-[#FBF5E8] bg-[#14432A]'
                  }`}
                />

                <div
                  className={`md:col-span-6 ${
                    entry.isPlaceholder
                      ? 'rounded-lg border border-dashed border-[#825300]/75 bg-[#EFE2C6] p-5'
                      : 'rounded-lg border border-[#8C7A5B]/55 bg-[#F6E7C8] p-5'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="m-0 text-2xl text-[#14432A] sm:text-3xl">
                      {entry.heading}
                    </h3>
                    <span className="rounded border border-[#8C7A5B]/60 bg-[#FBF5E8] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-[#825300]">
                      {entry.tag}
                    </span>
                  </div>
                  <p className="m-0 mt-2.5 text-base leading-relaxed text-[#1D1A17]">
                    {entry.body}
                  </p>
                </div>

                <div className="md:col-span-6">
                  {index === 0 && flags.storyParathaCircleMask ? (
                    <figure className="relative mx-auto m-0 aspect-square w-full max-w-[330px] p-3">
                      <svg
                        viewBox="0 0 100 100"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        aria-hidden="true"
                      >
                        <defs>
                          <clipPath id="paratha-circle-mask" clipPathUnits="objectBoundingBox">
                            <path d="M0.50,0.03 C0.63,0.02 0.77,0.08 0.87,0.18 C0.96,0.28 0.98,0.42 0.97,0.54 C0.96,0.68 0.91,0.82 0.80,0.90 C0.69,0.97 0.56,0.98 0.43,0.97 C0.29,0.96 0.16,0.90 0.08,0.78 C0.02,0.67 0.02,0.52 0.04,0.39 C0.07,0.25 0.15,0.13 0.27,0.07 C0.35,0.03 0.42,0.04 0.50,0.03 Z" />
                          </clipPath>
                        </defs>
                        <path
                          d="M50,3 C63,2 77,8 87,18 C96,28 98,42 97,54 C96,68 91,82 80,90 C69,97 56,98 43,97 C29,96 16,90 8,78 C2,67 2,52 4,39 C7,25 15,13 27,7 C35,3 42,4 50,3 Z"
                          fill="#EFE2C6"
                          stroke="#8C7A5B"
                          strokeOpacity="0.65"
                          strokeWidth="0.65"
                        />
                      </svg>
                      <div
                        className={`h-full w-full overflow-hidden bg-[#F6E7C8] ${
                          flags.layeredSoftShadows ? 'effect-photo-shadow' : ''
                        }`}
                        style={{ clipPath: 'url(#paratha-circle-mask)' }}
                      >
                        <img
                          src={entry.photo}
                          alt={entry.photoAlt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </figure>
                  ) : (
                    <figure
                      className={`m-0 overflow-hidden rounded-lg border border-[#8C7A5B]/55 bg-[#F6E7C8] ${
                        flags.layeredSoftShadows ? 'effect-photo-shadow' : ''
                      }`}
                    >
                      <img
                        src={entry.photo}
                        alt={entry.photoAlt}
                        loading="lazy"
                        style={{ aspectRatio: entry.photoAspect }}
                        className="block w-full object-cover"
                      />
                    </figure>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
