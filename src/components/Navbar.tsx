import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/kitchen';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBookTrial: () => void;
}

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Weekly Menu', href: '#weekly-menu' },
  { label: 'Plans', href: '#plans' },
  { label: 'Delivery Areas', href: '#delivery-areas' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar({ onBookTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-[#EAE4DC] shadow-[0_2px_16px_rgba(38,41,54,0.04)]'
          : 'bg-[#FAF8F5]/75 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Title (single line) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52] rounded-xl"
        >
          <BrandMark className="w-9 h-9 shrink-0" />
          <span className="font-serif text-[19px] sm:text-[20px] font-semibold tracking-tight text-[#262936]">
            {BRAND_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#5B6170]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#262936] relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D96B52] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookTrial}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full bg-[#D96B52] hover:bg-[#C25A42] text-white text-[13.5px] font-semibold transition-all duration-200 shadow-[0_6px_18px_rgba(217,107,82,0.22)] hover:shadow-[0_8px_22px_rgba(217,107,82,0.3)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D96B52]"
          >
            Book Trial Meal
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#EAE4DC] bg-white text-[#262936] hover:bg-[#FAF8F5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B52]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#EAE4DC] px-4 pt-3 pb-5 shadow-warm-md animate-panel-enter">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-[15px] font-medium text-[#262936] hover:bg-[#FAF8F5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookTrial();
            }}
            className="mt-3 w-full inline-flex items-center justify-center py-3 px-5 rounded-full bg-[#D96B52] hover:bg-[#C25A42] text-white text-[14px] font-semibold shadow-warm-sm transition-colors cursor-pointer"
          >
            Book Trial Meal
          </button>
        </div>
      )}
    </header>
  );
}
