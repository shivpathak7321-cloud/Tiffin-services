import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, SUBSCRIPTION_PLANS } from '../config/kitchen';
import { formatInr } from '../utils/orderUtils';

interface MobileActionBarProps {
  onBookTrial: () => void;
}

/**
 * Thumb-friendly sticky mobile CTA bar (< lg screens).
 * Appears smoothly once the user scrolls past the hero.
 */
export function MobileActionBar({ onBookTrial }: MobileActionBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const trialPrice = SUBSCRIPTION_PLANS[0].prices.lunch;
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND_CONFIG.name}! I would like to try your homemade tiffin in Bhopal.`
  )}`;

  return (
    <div
      data-mobile-action-bar="true"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E8E0D5] shadow-[0_-8px_24px_rgba(34,37,48,0.08)] px-4 pt-2.5 pb-safe animate-bar-up"
    >
      <div className="flex items-center gap-2.5 max-w-[520px] mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-[#3F695C]/30 bg-white text-[#3F695C] text-[13.5px] font-semibold whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={onBookTrial}
          className="flex-1 inline-flex items-center justify-center py-3 px-5 rounded-full bg-[#C8563E] active:bg-[#B14630] text-white text-[14px] font-semibold shadow-cta cursor-pointer whitespace-nowrap tabular-nums"
        >
          Book 3-Day Trial · {formatInr(trialPrice)}
        </button>
      </div>
    </div>
  );
}
