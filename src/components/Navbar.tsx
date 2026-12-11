import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageCode, TranslationDictionary } from '../data/tours';

interface NavbarProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  t: TranslationDictionary;
}

const LANGUAGES: Array<{ code: LanguageCode; short: string; native: string }> = [
  { code: 'ar', short: 'AR', native: 'العربية' },
  { code: 'fr', short: 'FR', native: 'Français' },
  { code: 'en', short: 'EN', native: 'English' },
  { code: 'es', short: 'ES', native: 'Español' },
  { code: 'de', short: 'DE', native: 'Deutsch' },
];

export default function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
          dir="ltr"
        >
          Med kech activités
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          <a
            href="#activities"
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            {t.navActivities}
          </a>
          <a
            href="#experience"
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            {t.navExperience}
          </a>
          <a
            href="#booking"
            className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            {t.navBooking}
          </a>
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center p-1 bg-stone-100 border border-stone-200 rounded-lg"
            dir="ltr"
          >
            {LANGUAGES.map((item) => {
              const isActive = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  title={item.native}
                  aria-pressed={isActive}
                  className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                    isActive
                      ? 'bg-[#141413] text-white'
                      : 'text-stone-600 hover:text-[#141413]'
                  }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 text-[#141413] hover:bg-stone-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-stone-200 bg-[#FAF9F6] px-4 py-3 flex flex-col gap-1">
          <a
            href="#activities"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 text-sm font-medium text-[#141413] hover:text-[#B45309]"
          >
            {t.navActivities}
          </a>
          <a
            href="#experience"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 text-sm font-medium text-[#141413] hover:text-[#B45309] border-t border-stone-100"
          >
            {t.navExperience}
          </a>
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 text-sm font-medium text-[#141413] hover:text-[#B45309] border-t border-stone-100"
          >
            {t.navBooking}
          </a>
        </nav>
      )}
    </header>
  );
}
