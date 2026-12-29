import React, { useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface NavbarProps {
  onOpenOrder: () => void;
  onNavigateSection?: (targetId: 'top' | 'menu') => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#story', label: 'Our Story' },
  { href: '#kitchen', label: 'Kitchen' },
  { href: '#visit', label: 'Visit' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenOrder, onNavigateSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigateSection && (href === '#top' || href === '#menu')) {
      e.preventDefault();
      setMobileOpen(false);
      onNavigateSection(href === '#top' ? 'top' : 'menu');
      return;
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#8C7A5B]/35 bg-[#FBF5E8]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex min-h-[44px] items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#14432A]"
            aria-label={`${SHOP_INFO.name} home`}
          >
            <img
              src="/assets/logo/real-fresh-logo.png"
              alt="Real Fresh Paratha logo"
              className="h-10 w-auto shrink-0 object-contain sm:h-11"
            />
          </a>
          <span className="inline-flex shrink-0 items-center rounded border border-[#8C7A5B]/60 bg-[#EFE2C6] px-2 py-0.5 text-xs font-semibold tracking-wide text-[#14432A]">
            Demo concept
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2.5 text-base font-semibold text-[#1D1A17] transition-colors hover:text-[#14432A] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenOrder}
            className="hidden min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#C8321E] px-5 py-2 text-sm font-bold tracking-wide text-[#FFF8EB] transition-colors hover:bg-[#AE2816] sm:inline-flex"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[#8C7A5B]/55 bg-[#F6E7C8] text-[#1D1A17] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? 'mobile-nav-menu' : undefined}
            aria-label={mobileOpen ? 'Close menu links' : 'Open menu links'}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <MenuIcon size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#8C7A5B]/35 bg-[#F6E7C8] px-4 py-3 md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[44px] items-center rounded px-2 text-base font-semibold text-[#1D1A17] hover:bg-[#EFE2C6] hover:text-[#14432A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
