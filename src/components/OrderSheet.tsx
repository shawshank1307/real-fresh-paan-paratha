import React, { useEffect, useRef } from 'react';
import { ExternalLink, MessageCircle, Phone, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface OrderSheetProps {
  open: boolean;
  onClose: () => void;
}

export const OrderSheet: React.FC<OrderSheetProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstActionRef = useRef<HTMLAnchorElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      firstActionRef.current?.focus();
    }, 0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1D1A17]/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-sheet-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md rounded-t-xl border border-[#8C7A5B]/65 bg-[#FBF5E8] p-6 text-[#1D1A17] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#8C7A5B]/35 pb-4">
          <div>
            <h2 id="order-sheet-title" className="m-0 text-2xl text-[#14432A]">
              Order from Real Fresh Paratha
            </h2>
            <p className="m-0 mt-1 text-sm text-[#4F463D]">
              Message on WhatsApp, call the counter for pickup, or open delivery options at{' '}
              {SHOP_INFO.shortAddress}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ordering options"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[#8C7A5B]/55 bg-[#F6E7C8] text-[#1D1A17] hover:border-[#14432A] hover:text-[#14432A]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <a
            ref={firstActionRef}
            href={SHOP_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pressable flex min-h-[52px] items-center justify-between rounded-md bg-[#C8321E] px-5 py-3 text-base font-bold text-[#FFF8EB] transition-colors hover:bg-[#AE2816]"
          >
            <span>Order on WhatsApp</span>
            <MessageCircle size={18} aria-hidden="true" />
          </a>

          <a
            href={SHOP_INFO.phoneHref}
            className="btn-pressable flex min-h-[52px] items-center justify-between rounded-md border border-[#14432A] bg-[#14432A] px-5 py-3 text-base font-bold text-[#FBF5E8] transition-colors hover:bg-[#0E311E]"
          >
            <span>Call Pickup: {SHOP_INFO.phoneDisplay}</span>
            <Phone size={18} aria-hidden="true" />
          </a>

          <a
            href={SHOP_INFO.googleOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pressable flex min-h-[52px] items-center justify-between rounded-md border border-[#14432A]/45 bg-[#F6E7C8] px-5 py-3 text-base font-bold text-[#14432A] transition-colors hover:border-[#14432A] hover:bg-[#EFE2C6]"
          >
            <span>Uber Eats &amp; DoorDash AU (via Google)</span>
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </div>

        <p className="m-0 mt-4 text-xs text-[#4F463D]">
          44 Station Street, Wentworthville NSW 2145 · Open daily 6:30 am – 11:00 pm.
        </p>
      </div>
    </div>
  );
};
