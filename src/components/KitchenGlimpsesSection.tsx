import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { useActiveEffects } from '../config/effectsConfig';
import { KITCHEN_GLIMPSES, type KitchenPhoto } from '../data/shopData';

gsap.registerPlugin(ScrollTrigger);

export const KitchenGlimpsesSection: React.FC = () => {
  const wallRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { flags } = useActiveEffects();
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<KitchenPhoto | null>(null);

  useEffect(() => {
    if (!wallRef.current) return;
    const tiles = gsap.utils.toArray<HTMLElement>('.kitchen-depth-tile');
    if (!flags.kitchenParallax) {
      gsap.set(tiles, { clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      tiles.forEach((tile, index) => {
        const shift = index % 2 === 0 ? -10 : 10;
        gsap.fromTo(
          tile,
          { y: shift },
          {
            y: -shift,
            ease: 'none',
            scrollTrigger: {
              trigger: wallRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      });
    }, wallRef);

    return () => ctx.revert();
  }, [flags.kitchenParallax]);

  useEffect(() => {
    if (!selectedPhoto) {
      triggerRef.current?.focus();
      return;
    }
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedPhoto]);

  const handleWallMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!flags.galleryCustomCursor || e.pointerType !== 'mouse') return;
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }
    if (!cursorVisible) setCursorVisible(true);
  };

  const handleWallLeave = () => {
    if (cursorVisible) setCursorVisible(false);
  };

  return (
    <section
      id="kitchen"
      aria-labelledby="kitchen-heading"
      className="relative overflow-hidden border-b border-[#8C7A5B]/35 bg-[#EEDBB1]/45 py-14 sm:py-20"
    >
      {flags.paperGrainBackground && (
        <div aria-hidden="true" className="paper-grain-layer pointer-events-none absolute inset-0 z-0" />
      )}

      {flags.galleryCustomCursor && !selectedPhoto && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F2B233] bg-[#14432A] text-xs font-bold uppercase tracking-wider text-[#FBF5E8] transition-opacity duration-150 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ willChange: 'transform' }}
        >
          View
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="kitchen-heading" className="m-0 text-[clamp(2rem,4.4vw,3.3rem)] text-[#14432A]">
              Kitchen Glimpses
            </h2>
            <p className="m-0 mt-2 max-w-[54ch] text-base text-[#1D1A17]">
              Unretouched snapshots from the Station Street counter, marigold-strung dining room,
              and hot snack trays.
            </p>
          </div>
          <p className="m-0 text-sm font-medium text-[#4F463D]">
            44 Station St · Genuine shop photos only
          </p>
        </div>

        <div
          ref={wallRef}
          onPointerMove={handleWallMouseMove}
          onPointerLeave={handleWallLeave}
          className={`mt-8 grid grid-cols-1 gap-4 sm:auto-rows-[240px] sm:grid-cols-12 sm:gap-5 ${
            flags.galleryCustomCursor ? 'md:cursor-none' : ''
          }`}
        >
          {KITCHEN_GLIMPSES.map((photo, index) => {
            const layoutByIndex = [
              'sm:col-span-6 sm:row-span-2',
              'sm:col-span-3',
              'sm:col-span-3',
              'sm:col-span-6',
              'sm:col-span-3',
              'sm:col-span-3',
              'sm:col-span-6',
            ][index] ?? 'sm:col-span-4';

            return (
              <figure
                key={photo.id}
                className={`kitchen-depth-tile m-0 flex flex-col overflow-hidden rounded-lg border border-[#8C7A5B]/55 bg-[#FBF5E8] ${
                  flags.layeredSoftShadows ? 'effect-photo-shadow' : ''
                } ${layoutByIndex}`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setSelectedPhoto(photo);
                  }}
                  aria-label={`View larger photo: ${photo.caption}`}
                  className={`min-h-0 flex-1 overflow-hidden border-0 bg-transparent p-0 text-left ${
                    flags.galleryCustomCursor ? 'md:cursor-none' : 'cursor-pointer'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[16/10] h-full w-full object-cover sm:aspect-auto"
                  />
                </button>
                <figcaption className="shrink-0 border-t border-[#8C7A5B]/25 px-3.5 py-2.5 text-sm font-semibold text-[#1D1A17]">
                  {photo.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kitchen-photo-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1A17]/75 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#8C7A5B] bg-[#FBF5E8] text-[#1D1A17]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#8C7A5B]/35 px-4 py-3">
              <p id="kitchen-photo-dialog-title" className="m-0 font-bold text-[#14432A]">
                {selectedPhoto.caption}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[#8C7A5B]/55 bg-[#F6E7C8] text-[#1D1A17] hover:border-[#14432A] hover:text-[#14432A]"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[75vh] w-full bg-[#EFE2C6] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
