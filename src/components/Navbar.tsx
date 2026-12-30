import React, { useState } from 'react';
import { Moon, Sun, Menu, X, Phone } from 'lucide-react';
import { PageId, RESTAURANT } from '../data/restaurant';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2D9C5] bg-[#FAF6EE]/95 backdrop-blur-md dark:border-[#2C352D] dark:bg-[#121613]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#1E5631] dark:text-[#E8AF38] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {RESTAURANT.shortName}
        </button>

        {/* Zone 2: Primary Navigation (5 concise links) */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#1E5631] dark:text-[#E8AF38]'
                    : 'text-[#4B554C] hover:text-[#1D231E] dark:text-[#B2BBB3] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left rounded-full bg-[#1E5631] dark:bg-[#E8AF38] ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                  style={{ transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms' }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark/Light Mode Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#D4CAB2] bg-[#F2ECE0] px-3.5 py-2 text-xs font-semibold text-[#1D231E] hover:border-[#1E5631] hover:bg-[#E9E1CF] dark:border-[#3A433C] dark:bg-[#1E251F] dark:text-[#F4EFE6] dark:hover:border-[#E8AF38] dark:hover:bg-[#273028] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#E8AF38]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#1E5631]" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4CAB2] text-[#1D231E] hover:bg-[#F2ECE0] md:hidden dark:border-[#3A433C] dark:text-[#F4EFE6] dark:hover:bg-[#1E251F] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2D9C5] bg-[#FAF6EE] px-4 pt-2 pb-5 md:hidden dark:border-[#2C352D] dark:bg-[#121613]">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#E2D9C5]/60 px-2 text-left text-base font-medium dark:border-[#2C352D]/60 ${
                    isActive
                      ? 'text-[#1E5631] dark:text-[#E8AF38]'
                      : 'text-[#1D231E] dark:text-[#F4EFE6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-normal text-[#8F6008] dark:text-[#E8AF38]">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
          <a
            href={`tel:${RESTAURANT.phoneTel}`}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E5631] px-4 py-2.5 text-sm font-medium text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] dark:hover:bg-[#389455]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {RESTAURANT.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
