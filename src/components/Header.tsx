import { useState } from 'react';
import { Globe, Menu, ShoppingBag, X } from 'lucide-react';
import type { Language } from '../types/store';
import { UI_COPY } from '../data/content';
import { buildGeneralWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({
  lang,
  onToggleLanguage,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: UI_COPY.navHome[lang] },
    { href: '#products', label: UI_COPY.navProducts[lang] },
    { href: '#audio-samples', label: UI_COPY.navAudio[lang] },
    { href: '#bulk-orders', label: UI_COPY.navBulk[lang] },
    { href: '#about', label: UI_COPY.navAbout[lang] },
    { href: '#contact', label: UI_COPY.navContact[lang] },
  ];

  return (
    <>
      {/* Top Announcement Bar (scrolls naturally so mobile sticky chrome stays well under 15%) */}
      <div className="w-full bg-[#6A1B1A] text-[#FFFDF7]">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-center text-xs sm:text-[13px] font-medium tracking-wide">
          <a
            href={buildGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F3E5B5] transition-colors"
          >
            {lang === 'en' ? (
              <>
                Pan-India Delivery <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">|</span> Cash on Delivery (COD) Available{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">|</span>{' '}
                <span className="tabular-nums underline decoration-[#D4AF37]/70 underline-offset-2">
                  Order on WhatsApp: {WHATSAPP_DISPLAY_NUMBER}
                </span>
              </>
            ) : (
              UI_COPY.announcement.hi
            )}
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#ECE2CE] bg-[#FFFDF7]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2 min-w-0 flex-1 xl:flex-none xl:shrink-0"
            aria-label={UI_COPY.brandName[lang]}
          >
            <svg
              viewBox="0 0 36 36"
              className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#6A1B1A]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="16.5" stroke="#D4AF37" strokeWidth="1.5" fill="#F7F2E7" />
              <path
                d="M18 7C14.8 11 13.5 14.5 13.5 17.5C13.5 20.1 15.5 22 18 22C20.5 22 22.5 20.1 22.5 17.5C22.5 14.5 21.2 11 18 7Z"
                fill="#E65100"
              />
              <path
                d="M18 12.2C16.7 14.2 16 15.9 16 17.4C16 18.7 16.9 19.6 18 19.6C19.1 19.6 20 18.7 20 17.4C20 15.9 19.3 14.2 18 12.2Z"
                fill="#F3E5B5"
              />
              <path
                d="M10.5 23.5C12.5 25.8 15.2 27 18 27C20.8 27 23.5 25.8 25.5 23.5H10.5Z"
                fill="#6A1B1A"
              />
            </svg>
            <span className="font-display text-sm sm:text-lg font-bold leading-none text-[#6A1B1A] truncate">
              {UI_COPY.brandName[lang]}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'मुख्य नेविगेशन'}
            className="hidden xl:flex items-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5F4A47] hover:text-[#6A1B1A] border-b-2 border-transparent hover:border-[#D4AF37] py-1 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls: Language Toggle + Cart + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={lang === 'en' ? 'Language selector' : 'भाषा चयन'}
              className="flex items-center rounded-lg border border-[#ECE2CE] bg-[#F7F2E7] p-0.5"
            >
              <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#5F4A47] hidden sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[34px] rounded-md px-2 sm:px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#6A1B1A] text-[#FFFDF7]'
                    : 'text-[#5F4A47] hover:text-[#6A1B1A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('hi')}
                aria-pressed={lang === 'hi'}
                className={`min-h-[34px] rounded-md px-2 sm:px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#6A1B1A] text-[#FFFDF7]'
                    : 'text-[#5F4A47] hover:text-[#6A1B1A]'
                }`}
              >
                हिंदी
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${UI_COPY.cartLabel[lang]} (${cartCount})`}
              className="relative flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg bg-[#6A1B1A] px-2.5 sm:px-4 text-sm font-semibold text-[#FFFDF7] hover:bg-[#4E1211] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{UI_COPY.cartLabel[lang]}</span>
              <span
                data-testid="cart-count"
                className="tabular-nums rounded bg-[#E65100] px-1.5 py-0.5 text-xs font-bold leading-none text-[#FFFDF7]"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? lang === 'en'
                    ? 'Close navigation menu'
                    : 'मेनू बंद करें'
                  : lang === 'en'
                  ? 'Open navigation menu'
                  : 'मेनू खोलें'
              }
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-[#ECE2CE] text-[#6A1B1A] hover:bg-[#F7F2E7] xl:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label={lang === 'en' ? 'Mobile navigation' : 'मोबाइल नेविगेशन'}
            className="border-t border-[#ECE2CE] bg-[#FFFDF7] px-4 py-3 xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2C1A18] hover:bg-[#F7F2E7] hover:text-[#6A1B1A]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
