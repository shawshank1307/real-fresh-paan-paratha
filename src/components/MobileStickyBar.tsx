import React from 'react';
import { Phone } from 'lucide-react';
import { useActiveEffects } from '../config/effectsConfig';
import { SHOP_INFO } from '../data/shopData';

interface MobileStickyBarProps {
  onOpenOrder: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenOrder }) => {
  const { flags } = useActiveEffects();

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 sm:hidden ${flags.stickyBarGlassmorphism
        ? 'border-[#8C7A5B]/45 bg-[#FBF5E8]/78 backdrop-blur-md backdrop-saturate-150'
        : 'border-[#8C7A5B]/55 bg-[#FBF5E8]'
        }`}
      role="region"
      aria-label="Quick order and call actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SHOP_INFO.phoneHref}
          className="btn-pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#14432A] bg-[#14432A] px-3 text-sm font-bold text-[#FBF5E8]"
        >
          <Phone size={16} aria-hidden="true" />
          Call {SHOP_INFO.phoneDisplay}
        </a>
        <button
          type="button"
          onClick={onOpenOrder}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md bg-[#C8321E] px-3 text-sm font-bold text-[#FFF8EB]"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};
