import { useState, useEffect, useRef } from 'react';
import { Maximize2, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG, CAFE_QUICK_MENU, MEDIA_ASSETS } from '../config/kitchen';
import {
  buildQuickBitesWhatsAppUrl,
  calculateQuickBitesCart,
  formatInr,
} from '../utils/orderUtils';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

interface PosterItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

const REAL_POSTERS: PosterItem[] = [
  {
    id: 'tiffin-poster',
    title: 'Daily Tiffin & Sunday Special Card',
    caption: 'Lunch · Dinner · Sunday Special Meal (Kheer, Pudi, Paneer, Jeera Rice, Chole Bhature)',
    src: MEDIA_ASSETS.posterTiffinService,
    alt: 'Official Three Hearts Kitchen tiffin service menu poster listing Lunch, Dinner, Sunday Special Meal, Bhopal Ayodhya Bypass address, and WhatsApp order numbers',
  },
  {
    id: 'cafe-poster',
    title: 'Breakfast & Quick Bites Menu Card',
    caption: 'Poha ₹15 · Samosa ₹12 · Idli Sambhar ₹25 · Masala Dosa ₹50 · Sandwiches · Maggie · Chai',
    src: MEDIA_ASSETS.posterCafeMenu,
    alt: 'Official Three Hearts Kitchen cafe and breakfast menu card showing Breakfast, South Indian, Sandwiches, Fries, Daily Specials, and Beverages prices',
  },
];

export function OfficialMenuGallery() {
  const [activePoster, setActivePoster] = useState<PosterItem | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activePoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePoster(null);
        lastTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activePoster]);

  const updateItemQty = (name: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, Math.min(30, (prev[name] ?? 0) + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: next };
    });
  };

  const cartSummary = calculateQuickBitesCart(cart);
  const whatsappUrl =
    cartSummary.totalCount > 0
      ? buildQuickBitesWhatsAppUrl(cart, BRAND_CONFIG.whatsappNumber)
      : `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
          `Namaste ${BRAND_CONFIG.name}! I saw your Breakfast & Snacks menu card and would like to place a quick order.`
        )}`;

  const closeLightbox = () => {
    setActivePoster(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section id="quick-bites" className="py-16 sm:py-24 bg-white border-t border-[#E8E0D5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-2xl">
          <p className="heart-rule text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3F695C] mb-3">
            From Our Actual Kitchen
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[42px] font-semibold text-[#222530] leading-[1.14] tracking-[-0.015em]"
            style={{ textWrap: 'balance' }}
          >
            Official menu cards &amp; everyday breakfast bites
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#525866]">
            Real menu posters straight from our Ayodhya Bypass tiffin center. Tap either card to
            zoom in, or tap <strong className="text-[#222530]">+</strong> on any breakfast snack below
            to build an instant WhatsApp order.
          </p>
        </RevealSection>

        {/* Two Authentic Kitchen Posters */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {REAL_POSTERS.map((poster) => (
            <RevealSection key={poster.id}>
              <article className="group bg-[#FAF8F5] border border-[#E8E0D5] rounded-[24px] p-4 sm:p-5 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 h-full flex flex-col">
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActivePoster(poster);
                  }}
                  aria-label={`Zoom ${poster.title}`}
                  className="relative w-full overflow-hidden rounded-[18px] bg-[#FBF5EC] border border-[#E8E0D5] aspect-[4/3] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E]"
                >
                  <SafeImage
                    src={poster.src}
                    alt={poster.alt}
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={poster.title}
                    loading="lazy"
                  />
                </button>
                <div className="pt-4 px-1 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-[21px] font-semibold text-[#222530]">
                      {poster.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#525866] leading-relaxed">
                      {poster.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setActivePoster(poster);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#222530] hover:text-white border border-[#E8E0D5] text-[#222530] text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Zoom
                  </button>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>

        {/* Interactive Quick Bites Builder Card */}
        <RevealSection className="mt-10 bg-[#FAF8F5] border border-[#E8E0D5] rounded-[26px] overflow-hidden shadow-warm-sm">
          {/* Editorial quick bites hero banner */}
          <div className="relative h-[220px] sm:h-[240px] overflow-hidden">
            <SafeImage
              src={MEDIA_ASSETS.quickBitesSpread}
              alt="Crisp golden masala dosa with coconut chutney and sambhar, flaky triangle samosas with mint chutney, and hot steaming masala chai on warm travertine stone"
              className="w-full h-full object-cover"
              fallbackLabel="Fresh Masala Dosa, Samosa & Chai"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#222530]/92 via-[#222530]/66 to-[#222530]/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#222530]/60 via-transparent to-transparent sm:hidden"
            />
            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end sm:justify-center max-w-lg text-white">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#F4E4C1]">
                Fresh Counter &amp; Quick Delivery
              </p>
              <h3 className="font-serif text-[26px] sm:text-[32px] font-semibold leading-tight mt-1">
                Morning &amp; Evening Quick Bites
              </h3>
              <p className="text-[13.5px] sm:text-[14.5px] text-white/95 mt-1.5 leading-relaxed">
                Exact rates from our printed kitchen card. Add items below to build a quick snack
                tray for WhatsApp.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CAFE_QUICK_MENU.map((category) => {
                const titleColor =
                  category.accent === 'sage'
                    ? 'text-[#3F695C]'
                    : category.accent === 'turmeric'
                    ? 'text-[#7E5D1A]'
                    : 'text-[#C8563E]';
                const accentDot =
                  category.accent === 'sage'
                    ? 'bg-[#3F695C]'
                    : category.accent === 'turmeric'
                    ? 'bg-[#D6A146]'
                    : 'bg-[#C8563E]';

                return (
                  <div key={category.title}>
                    <h4
                      className={`font-sans text-[12.5px] font-bold uppercase tracking-[0.08em] mb-3.5 flex items-center gap-2 ${titleColor}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${accentDot}`} aria-hidden="true" />
                      {category.title}
                    </h4>
                    <ul className="space-y-3">
                      {category.items.map((item) => {
                        const qty = cart[item.name] ?? 0;
                        return (
                          <li
                            key={item.name}
                            className="flex items-center justify-between gap-2 text-[13.5px] border-b border-dashed border-[#DDD4C5] pb-2"
                          >
                            <div className="min-w-0">
                              <p className="text-[#222530] font-medium leading-snug">
                                {item.name}
                              </p>
                              <p className="text-[12.5px] font-semibold text-[#525866] tabular-nums">
                                {formatInr(item.price)}
                              </p>
                            </div>

                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.name, 1)}
                                aria-label={`Add ${item.name}`}
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#D6CBB9] bg-white hover:bg-[#C8563E] hover:border-[#C8563E] hover:text-white text-[#222530] transition-colors shrink-0 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <div className="inline-flex items-center gap-1 bg-white border border-[#C8563E]/40 rounded-full px-1 py-0.5 shrink-0 shadow-xs">
                                <button
                                  type="button"
                                  onClick={() => updateItemQty(item.name, -1)}
                                  aria-label={`Remove one ${item.name}`}
                                  className="w-6 h-6 rounded-full hover:bg-[#FCEEE9] text-[#C8563E] flex items-center justify-center cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-5 text-center text-[12.5px] font-bold text-[#222530] tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateItemQty(item.name, 1)}
                                  aria-label={`Add one more ${item.name}`}
                                  className="w-6 h-6 rounded-full bg-[#C8563E] text-white hover:bg-[#B14630] flex items-center justify-center cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Live Quick Bites Tray Bar */}
            <div className="mt-8 pt-6 border-t border-[#E8E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {cartSummary.totalCount > 0 ? (
                <>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EBF2F0] flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5 text-[#3F695C]" />
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-[#222530] tabular-nums">
                        {cartSummary.totalCount} item{cartSummary.totalCount > 1 ? 's' : ''} in tray
                        · Total {formatInr(cartSummary.totalPrice)}
                      </p>
                      <p className="text-[12.5px] text-[#525866] leading-snug mt-0.5">
                        {cartSummary.items.map((it) => `${it.name} × ${it.qty}`).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCart({})}
                      aria-label="Clear quick bites tray"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E0D5] bg-white hover:bg-[#FCEEE9] hover:text-[#C8563E] text-[#525866] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#3F695C] hover:bg-[#2F5247] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shadow-warm-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order Tray · {formatInr(cartSummary.totalPrice)}
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[13.5px] text-[#525866]">
                    Tap <span className="font-semibold text-[#222530]">+</span> beside any snack or
                    beverage to calculate your total and send on WhatsApp.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#3F695C] hover:bg-[#2F5247] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order Quick Bites
                  </a>
                </>
              )}
            </div>
          </div>
        </RevealSection>
      </div>

      {/* Accessible Poster Lightbox Modal */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-[#222530]/78 backdrop-blur-sm animate-backdrop-in"
            onClick={closeLightbox}
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white rounded-[24px] overflow-hidden shadow-warm-lg flex flex-col animate-panel-enter">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E8E0D5]">
              <div>
                <h3 className="font-serif text-[20px] font-semibold text-[#222530]">
                  {activePoster.title}
                </h3>
                <p className="text-[12.5px] text-[#525866]">{activePoster.caption}</p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close poster preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E0D5] text-[#222530] hover:bg-[#FAF8F5] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 sm:p-5 overflow-auto bg-[#FAF8F5] flex items-center justify-center">
              <SafeImage
                src={activePoster.src}
                alt={activePoster.alt}
                className="max-h-[72vh] w-auto rounded-xl object-contain"
                fallbackLabel={activePoster.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
