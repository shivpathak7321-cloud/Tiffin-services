import { useState, useEffect } from 'react';
import { Maximize2, X, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, CAFE_QUICK_MENU, MEDIA_ASSETS } from '../config/kitchen';
import { formatInr } from '../utils/orderUtils';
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

  useEffect(() => {
    if (!activePoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePoster(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activePoster]);

  const directMenuWhatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND_CONFIG.name}! I saw your Breakfast & Snacks menu card and would like to place a quick order.`
  )}`;

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-[#EAE4DC]/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#4F776B] mb-2">
            From Our Actual Kitchen
          </p>
          <h2
            className="font-serif text-[30px] sm:text-[40px] font-semibold text-[#262936] leading-[1.16]"
            style={{ textWrap: 'balance' }}
          >
            Official menu cards &amp; everyday breakfast bites
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#5B6170]">
            Real menu posters straight from our Ayodhya Bypass tiffin center. Tap either card to
            inspect the full poster up close, or check our everyday counter rates below.
          </p>
        </RevealSection>

        {/* Two Authentic Kitchen Posters */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {REAL_POSTERS.map((poster) => (
            <RevealSection key={poster.id}>
              <article className="group bg-[#FAF8F5] border border-[#EAE4DC] rounded-[24px] p-4 sm:p-5 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 h-full flex flex-col">
                <button
                  type="button"
                  onClick={() => setActivePoster(poster)}
                  aria-label={`Zoom ${poster.title}`}
                  className="relative w-full overflow-hidden rounded-[18px] bg-white border border-[#EAE4DC] aspect-[4/3] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52]"
                >
                  <SafeImage
                    src={poster.src}
                    alt={poster.alt}
                    className="w-full h-full object-contain bg-[#FBF5EC] p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={poster.title}
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#262936]/82 backdrop-blur-sm text-white text-[12px] font-medium opacity-95 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Tap to zoom
                  </span>
                </button>
                <div className="pt-4 px-1">
                  <h3 className="font-serif text-[21px] font-semibold text-[#262936]">
                    {poster.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#5B6170] leading-relaxed">
                    {poster.caption}
                  </p>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>

        {/* Scannable Quick Bites / Breakfast Rates from the real card */}
        <RevealSection className="mt-10 bg-[#FAF8F5] border border-[#EAE4DC] rounded-[24px] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#EAE4DC]">
            <div>
              <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#262936]">
                Morning &amp; Evening Quick Bites
              </h3>
              <p className="text-[14px] text-[#5B6170] mt-1">
                Same freshly prepared prices directly from our kitchen card — ideal for breakfast &amp; chai cravings.
              </p>
            </div>
            <a
              href={directMenuWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#4F776B] hover:bg-[#3F6156] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Order Quick Bites
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {CAFE_QUICK_MENU.map((category) => {
              const titleColor =
                category.accent === 'sage'
                  ? 'text-[#4F776B]'
                  : category.accent === 'turmeric'
                  ? 'text-[#8C6A22]'
                  : 'text-[#D96B52]';
              return (
                <div key={category.title}>
                  <h4 className={`font-sans text-[13px] font-bold tracking-wide mb-3 ${titleColor}`}>
                    {category.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-3 text-[14px] border-b border-dashed border-[#DFD7CA] pb-1.5"
                      >
                        <span className="text-[#262936]">{item.name}</span>
                        <span className="font-semibold text-[#262936] tabular-nums shrink-0">
                          {formatInr(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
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
            className="absolute inset-0 bg-[#262936]/75 backdrop-blur-sm animate-backdrop-in"
            onClick={() => setActivePoster(null)}
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white rounded-[24px] overflow-hidden shadow-warm-lg flex flex-col animate-panel-enter">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#EAE4DC]">
              <div>
                <h3 className="font-serif text-[20px] font-semibold text-[#262936]">
                  {activePoster.title}
                </h3>
                <p className="text-[12.5px] text-[#5B6170]">{activePoster.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close poster preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#EAE4DC] text-[#262936] hover:bg-[#FAF8F5] transition-colors cursor-pointer shrink-0"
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
