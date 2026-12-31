import { useState, useEffect } from 'react';
import { Clock, Menu, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/kitchen';
import { getKitchenStatus } from '../utils/orderUtils';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBookTrial: () => void;
}

const NAV_LINKS = [
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'weekly-menu', label: 'Weekly Menu', href: '#weekly-menu' },
  { id: 'quick-bites', label: 'Quick Bites', href: '#quick-bites' },
  { id: 'plans', label: 'Plans', href: '#plans' },
  { id: 'delivery-areas', label: 'Areas', href: '#delivery-areas' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
];

export function Navbar({ onBookTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => getKitchenStatus());

  // Tick live IST cutoff countdown every 30 seconds
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getKitchenStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll shadow & thin brand progress hairline
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy active section highlighting
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );
    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Skip-to-content link for keyboard & screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#222530] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Quiet Editorial Bhopal Live Status & Utility Bar */}
      <div className="bg-[#222530] text-[#FAF8F5] text-[12px] leading-snug">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full bg-[#7EC4AC] shrink-0 animate-live-pulse"
              aria-hidden="true"
            />
            <span className="sm:hidden truncate font-medium tabular-nums">
              Cutoff in {status.countdown}
            </span>
            <span className="hidden sm:inline font-medium tabular-nums">{status.shortLabel}</span>
            <span className="hidden md:inline text-[#FAF8F5]/55">·</span>
            <span className="hidden md:inline text-[#FAF8F5]/80">Ayodhya Bypass, Bhopal</span>
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[#F4E4C1] tabular-nums">
              <Clock className="w-3 h-3" />
              Next cutoff: {status.nextCutoffLabel}
            </span>
            <a
              href={`tel:+${BRAND_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F4E4C1] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3 h-3" />
              <span>{BRAND_CONFIG.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-[#E8E0D5] shadow-[0_4px_20px_rgba(34,37,48,0.045)]'
            : 'bg-[#FAF8F5]/85 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E] rounded-xl group"
          >
            <BrandMark className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[19px] sm:text-[20.5px] font-semibold tracking-tight text-[#222530]">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[10.5px] tracking-[0.12em] uppercase text-[#525866] mt-0.5 font-medium">
                {BRAND_CONFIG.shortMotto}
              </span>
            </div>
          </a>

          {/* Single-line navigation links with active scroll-spy indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#525866]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap shrink-0 relative py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E] rounded after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#C8563E] after:transition-all after:duration-200 ${
                    isActive
                      ? 'text-[#222530] font-semibold after:w-full'
                      : 'hover:text-[#222530] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="nav-book-trial"
              onClick={onBookTrial}
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full bg-[#C8563E] hover:bg-[#B14630] text-white text-[13.5px] font-semibold transition-all duration-200 shadow-cta hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8563E]"
            >
              Book Trial Meal
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E8E0D5] bg-white text-[#222530] hover:bg-[#F4EFE6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8563E]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Hairline tri-color reading progress bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full transition-[width] duration-75 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #C8563E 0%, #D6A146 50%, #3F695C 100%)',
            }}
          />
        </div>

        {/* Mobile Navigation Sheet */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E8E0D5] px-4 pt-3 pb-5 shadow-warm-md animate-panel-enter">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors flex items-center justify-between ${
                    activeId === link.id
                      ? 'bg-[#F4EFE6] text-[#222530] font-semibold'
                      : 'text-[#222530] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeId === link.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8563E]" aria-hidden="true" />
                  )}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookTrial();
              }}
              className="mt-3 w-full inline-flex items-center justify-center py-3 px-5 rounded-full bg-[#C8563E] hover:bg-[#B14630] text-white text-[14px] font-semibold shadow-cta transition-colors cursor-pointer"
            >
              Book Trial Meal
            </button>
          </div>
        )}
      </header>
    </>
  );
}
