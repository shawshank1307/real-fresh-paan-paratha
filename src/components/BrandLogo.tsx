import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'intro' | 'footer';
}

/**
 * Custom typographic wordmark faithfully styled after the real storefront & menu banner
 * ("Real Fresh — PAAN & PARATHA") using self-hosted Kaushan Script + Yatra One + Karla,
 * replacing cropped raster logos with razor-sharp typography & vector paan/paratha accents.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  const isDarkSurface = variant === 'intro' || variant === 'footer';
  const isCompact = variant === 'header';

  const realGold = isDarkSurface ? '#F2B233' : '#8F5900';
  const realChilli = isDarkSurface ? '#EF6B58' : '#B52B1A';
  const freshInk = isDarkSurface ? '#FBF5E8' : '#14432A';
  const leafDark = isDarkSurface ? '#7EC48D' : '#1F6A3B';
  const leafBright = isDarkSurface ? '#A4DBAE' : '#4C9344';
  const subInk = isDarkSurface ? '#F6E7C8' : '#7A251A';
  const barGold = isDarkSurface ? '#F2B233' : '#C98A1B';

  return (
    <span
      className={`inline-flex flex-col select-none leading-none ${
        variant === 'intro' ? 'items-center' : 'items-start'
      }`}
    >
      {/* Top Row: "Real" script + "Fresh" signboard display + 2 paan leaves */}
      <span className="relative inline-flex items-baseline gap-1.5">
        <span
          className={
            variant === 'intro'
              ? 'text-4xl tracking-[-0.02em] sm:text-5xl'
              : isCompact
                ? 'text-[1.45rem] tracking-[-0.02em] sm:text-[1.7rem]'
                : 'text-3xl tracking-[-0.02em]'
          }
          style={{ fontFamily: 'var(--font-script)' }}
        >
          <span style={{ color: realGold }}>R</span>
          <span style={{ color: realChilli }}>e</span>
          <span style={{ color: realGold }}>a</span>
          <span style={{ color: realChilli }}>l</span>
        </span>

        <span className="relative inline-block">
          {/* Twin sprouting paan leaves above "sh" matching real banner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 28 16"
            className={`pointer-events-none absolute ${
              variant === 'intro'
                ? '-right-2 -top-3.5 h-4 w-7'
                : isCompact
                  ? '-right-1.5 -top-2 h-2.5 w-4.5'
                  : '-right-2 -top-3 h-3.5 w-6'
            }`}
          >
            <path
              d="M2 14 C2 7 8 2 14 2 C14 9 9 14 2 14 Z"
              fill={leafDark}
            />
            <path
              d="M15 11 C17 6 22 4 26 5 C25 10 20 13 15 11 Z"
              fill={leafBright}
            />
          </svg>

          <span
            className={
              variant === 'intro'
                ? 'text-4xl tracking-[-0.02em] sm:text-5xl'
                : isCompact
                  ? 'text-[1.5rem] tracking-[-0.02em] sm:text-[1.75rem]'
                  : 'text-3xl tracking-[-0.02em]'
            }
            style={{ fontFamily: 'var(--font-display)', color: freshInk }}
          >
            Fresh
          </span>
        </span>
      </span>

      {/* Bottom Row: Tiny golden paratha tawa badge + "PAAN & PARATHA" + amber rule */}
      <span className="mt-0.5 flex w-full items-center gap-1.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 18 18"
          className={variant === 'intro' ? 'h-4 w-4 shrink-0' : 'h-3 w-3 shrink-0'}
        >
          <circle cx="9" cy="9" r="7.5" fill="#F2BE54" stroke={barGold} strokeWidth="1.5" />
          <circle cx="6.5" cy="7.5" r="1.1" fill="#8C5318" />
          <circle cx="11" cy="7" r="0.9" fill="#8C5318" />
          <circle cx="9" cy="11.5" r="1.2" fill="#8C5318" />
        </svg>

        <span
          className={`font-bold uppercase ${
            variant === 'intro'
              ? 'text-xs tracking-[0.22em] sm:text-sm'
              : isCompact
                ? 'text-[10px] tracking-[0.16em] sm:text-[11px]'
                : 'text-xs tracking-[0.18em]'
          }`}
          style={{ color: subInk }}
        >
          PAAN &amp; PARATHA
        </span>

        <span
          aria-hidden="true"
          className="h-[2px] min-w-[18px] flex-1 rounded-full"
          style={{ backgroundColor: barGold }}
        />
      </span>
    </span>
  );
};
