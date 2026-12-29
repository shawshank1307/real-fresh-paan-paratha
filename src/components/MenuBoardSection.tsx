import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useActiveEffects } from '../config/effectsConfig';
import { MENU_EXTRAS, MENU_GROUPS, SHOP_INFO, type MenuGroup } from '../data/shopData';

interface MenuBoardSectionProps {
  onOpenOrder: () => void;
}

const VegMark: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect x="1" y="1" width="14" height="14" rx="2" stroke="#14432A" strokeWidth="1.5" fill="#FBF5E8" />
    <circle cx="8" cy="8" r="3.8" fill="#14432A" />
  </svg>
);

const VegClayBadge: React.FC<{ useClay: boolean; label?: string }> = ({
  useClay,
  label = 'Veg',
}) => (
  <span
    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#14432A] ${
      useClay
        ? 'effect-veg-clay'
        : 'border border-[#14432A]/30 bg-[#E3F1E5]'
    }`}
  >
    <VegMark size={11} />
    <span>{label}</span>
  </span>
);

const BestSellerPhotoTilt: React.FC<{
  enabled: boolean;
  zoomEnabled: boolean;
  layeredShadows: boolean;
  src: string;
  alt: string;
  aspectRatio?: string;
}> = ({ enabled, zoomEnabled, layeredShadows, src, alt, aspectRatio = '4 / 3' }) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tapZoomed, setTapZoomed] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const rotateY = Math.max(-4, Math.min(4, nx * 4));
    const rotateX = Math.max(-4, Math.min(4, -ny * 4));
    frameRef.current.style.transform = `perspective(520px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    setTapZoomed(false);
    if (frameRef.current) {
      frameRef.current.style.transform = '';
    }
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={() => {
        if (zoomEnabled) setTapZoomed((prev) => !prev);
      }}
      data-zoomed={zoomEnabled && tapZoomed ? 'true' : 'false'}
      className={`shrink-0 overflow-hidden rounded border border-[#8C7A5B]/45 transition-transform duration-150 ease-out ${
        layeredShadows ? 'effect-photo-shadow' : ''
      } ${zoomEnabled ? 'effect-menu-zoom cursor-pointer' : ''}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ aspectRatio }}
        className="block w-24 object-cover sm:w-28"
      />
    </div>
  );
};

const BoardColumn: React.FC<{
  group: MenuGroup;
  vegFilterOn: boolean;
  layeredShadows: boolean;
  useClayBadges: boolean;
  menuPhotoZoom: boolean;
  bestSellerTilt3D: boolean;
}> = ({
  group,
  vegFilterOn,
  layeredShadows,
  useClayBadges,
  menuPhotoZoom,
  bestSellerTilt3D,
}) => (
  <article
    className={`signboard-panel overflow-hidden rounded-lg ${
      layeredShadows ? 'effect-layered-shadow' : ''
    }`}
  >
    <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8C7A5B]/45 bg-[#F2B233] px-5 py-3 text-[#1D1A17]">
      <div className="flex items-center gap-2.5">
        <h3 className="m-0 text-xl tracking-[-0.01em] text-[#1D1A17] sm:text-2xl">
          {group.title}
        </h3>
        {vegFilterOn && <VegClayBadge useClay={useClayBadges} label="Pure Veg" />}
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-[#1D1A17]">
        Fresh Made
      </span>
    </header>

    <div className="p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure
            className={`m-0 overflow-hidden rounded-md border border-[#8C7A5B]/45 bg-[#EFE2C6] ${
              layeredShadows ? 'effect-photo-shadow' : ''
            } ${menuPhotoZoom ? 'effect-menu-zoom' : ''}`}
          >
            <img
              src={group.photo}
              alt={group.photoAlt}
              loading="lazy"
              style={{ aspectRatio: group.photoAspect }}
              className="block w-full object-cover"
            />
          </figure>
          <p className="m-0 mt-3 text-sm leading-relaxed text-[#4F463D]">{group.subtitle}</p>
        </div>

        <div className="lg:col-span-7">
          {group.columnLabels && (
            <div className="mb-2 flex justify-end gap-4 border-b border-[#8C7A5B]/35 pb-1.5 text-xs font-bold uppercase tracking-wider text-[#825300]">
              <span className="w-16 text-right">{group.columnLabels[0]}</span>
              <span className="w-18 text-right">{group.columnLabels[1]}</span>
            </div>
          )}

          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {group.items.map((item) => (
              <li
                key={item.id}
                className="border-b border-[#8C7A5B]/25 pb-2.5 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-2.5">
                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#1D1A17]">
                      {item.name}
                    </span>
                    {vegFilterOn && <VegClayBadge useClay={useClayBadges} label="Veg" />}
                    {item.bestSeller && (
                      <span className="shrink-0 rounded border border-[#825300]/45 bg-[#EFE2C6] px-1.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#825300]">
                        Popular
                      </span>
                    )}
                    <span className="board-leader hidden h-3 min-w-[20px] flex-1 sm:block" aria-hidden="true" />
                  </div>

                  {item.priceSecondary ? (
                    <div className="flex shrink-0 items-baseline gap-4 tabular-nums">
                      <span className="w-16 text-right text-base font-bold text-[#825300]">
                        {item.price}
                      </span>
                      <span className="w-18 text-right text-base font-bold text-[#14432A]">
                        {item.priceSecondary}
                      </span>
                    </div>
                  ) : item.price ? (
                    <span className="shrink-0 text-base font-bold tabular-nums text-[#825300]">
                      {item.price}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded border border-[#8C7A5B]/55 bg-[#EFE2C6] px-2 py-0.5 text-xs font-semibold text-[#4F463D]">
                      {item.priceLabel}
                    </span>
                  )}
                </div>

                {(item.note || item.image) && (
                  <div className="mt-1.5 flex items-center gap-3">
                    {item.image && (
                      <BestSellerPhotoTilt
                        enabled={Boolean(item.bestSeller && bestSellerTilt3D)}
                        zoomEnabled={menuPhotoZoom}
                        layeredShadows={layeredShadows}
                        src={item.image}
                        alt={item.name}
                        aspectRatio={item.imageAspect}
                      />
                    )}
                    {item.note && (
                      <p className="m-0 text-sm leading-snug text-[#4F463D]">{item.note}</p>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </article>
);

export const MenuBoardSection: React.FC<MenuBoardSectionProps> = ({ onOpenOrder }) => {
  const [activeId, setActiveId] = useState<string>(MENU_GROUPS[0].id);
  const [showAll, setShowAll] = useState(false);
  const [vegOnly, setVegOnly] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { flags } = useActiveEffects();

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % MENU_GROUPS.length
        : (idx - 1 + MENU_GROUPS.length) % MENU_GROUPS.length;
    setShowAll(false);
    setActiveId(MENU_GROUPS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative overflow-hidden border-b border-[#8C7A5B]/35 bg-[#EEDBB1]/45 py-14 sm:py-20"
    >
      {flags.paperGrainBackground && (
        <div aria-hidden="true" className="paper-grain-layer pointer-events-none absolute inset-0 z-0" />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="menu-heading"
              className="m-0 text-[clamp(2rem,4.4vw,3.3rem)] text-[#14432A]"
            >
              Shop Menu Board
            </h2>
            <p className="m-0 mt-2 max-w-[56ch] text-base text-[#1D1A17]">
              Pick one section at a time so it stays easy to scan, or open the whole board. Every
              price below is straight off our Station Street menu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            <VegClayBadge
              useClay={flags.vegBadgeClaymorphism}
              label={SHOP_INFO.dietaryBadge}
            />

            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#14432A] transition-shadow ${
                flags.vegToggleNeumorphism
                  ? vegOnly
                    ? 'effect-veg-neumorph-on'
                    : 'effect-veg-neumorph'
                  : vegOnly
                    ? 'border-2 border-[#14432A] bg-[#EFE2C6]'
                    : 'border border-[#8C7A5B] bg-[#FBF5E8]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                  vegOnly
                    ? 'border-[#14432A] bg-[#14432A] text-[#FBF5E8]'
                    : 'border-[#8C7A5B] bg-[#FBF5E8] text-transparent'
                }`}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <span>Veg Filter: {vegOnly ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Menu board sections"
            className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1"
          >
            {MENU_GROUPS.map((group, idx) => {
              const selected = !showAll && activeId === group.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${group.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${group.id}`}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => {
                    setShowAll(false);
                    setActiveId(group.id);
                  }}
                  className={`min-h-[44px] shrink-0 cursor-pointer rounded-md border px-4 py-2 text-sm font-bold transition-colors ${
                    selected
                      ? 'border-[#825300] bg-[#F2B233] text-[#1D1A17]'
                      : 'border-[#8C7A5B]/55 bg-[#FBF5E8] text-[#1D1A17] hover:border-[#14432A] hover:bg-[#EFE2C6] hover:text-[#14432A]'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-pressed={showAll}
            className={`min-h-[44px] cursor-pointer rounded-md border px-4 py-2 text-sm font-bold transition-colors ${
              showAll
                ? 'border-[#825300] bg-[#F2B233] text-[#1D1A17]'
                : 'border-[#14432A] bg-[#14432A] text-[#FBF5E8] hover:bg-[#0E311E]'
            }`}
          >
            {showAll ? 'Show one section' : 'View full board'}
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-6">
          {MENU_GROUPS.map((group) => {
            const isVisible = showAll || activeId === group.id;
            return (
              <div
                key={group.id}
                id={`panel-${group.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${group.id}`}
                hidden={!isVisible}
              >
                <BoardColumn
                  group={group}
                  vegFilterOn={vegOnly}
                  layeredShadows={flags.layeredSoftShadows}
                  useClayBadges={flags.vegBadgeClaymorphism}
                  menuPhotoZoom={flags.menuPhotoZoom}
                  bestSellerTilt3D={flags.bestSellerTilt3D}
                />
              </div>
            );
          })}
        </div>

        <div
          className={`signboard-panel mt-6 grid grid-cols-1 items-center gap-6 rounded-lg p-5 sm:p-6 lg:grid-cols-12 ${
            flags.layeredSoftShadows ? 'effect-layered-shadow' : ''
          }`}
        >
          <div className="lg:col-span-8">
            <h3 className="m-0 font-display text-2xl text-[#14432A]">
              Extras on the Side
            </h3>
            <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-x-6 gap-y-2 p-0 sm:grid-cols-3">
              {MENU_EXTRAS.map((extra) => (
                <li key={extra.name} className="flex items-baseline justify-between gap-2 text-sm font-semibold text-[#1D1A17]">
                  <span>{extra.name}</span>
                  <span className="board-leader-dark h-2 flex-1" aria-hidden="true" />
                  <span className="tabular-nums text-[#825300]">{extra.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-2 border-t border-[#8C7A5B]/35 pt-4 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="m-0 text-sm font-medium text-[#1D1A17]">
              Ready to eat or pick up on Station St?
            </p>
            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md bg-[#C8321E] px-6 py-3 text-base font-bold text-[#FFF8EB] transition-colors hover:bg-[#AE2816] sm:w-auto"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
