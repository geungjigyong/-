import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenInquiry: () => void;
}

const NAV_ITEMS: { label: string; page: PageView }[] = [
  { label: 'ABOUT', page: 'about' },
  { label: 'ARCHIVE', page: 'works' },
  { label: 'SERVICE', page: 'service' },
  { label: 'CONTACT', page: 'contact' },
  { label: 'ADMIN', page: 'admin' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenInquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageView) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-14">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-base font-bold tracking-[-0.02em] text-[#161616] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
        >
          GEUNGJIGYONG®
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="주 메뉴"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'works' && currentPage === 'work-detail');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`relative py-1 text-[12px] font-medium tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616] ${
                  isActive
                    ? 'text-[#161616]'
                    : 'text-[#666666] hover:text-[#161616]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#161616] transition-transform duration-200 origin-left ${
                    isActive ? 'w-full scale-x-100' : 'w-full scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 border-b border-[#161616] pb-0.5 text-[12px] font-medium tracking-[0.06em] text-[#161616] whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
          >
            <span>PROJECT INQUIRY</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center text-[#161616] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#EAEAE6] bg-white px-5 py-6 md:hidden">
          <nav className="flex flex-col divide-y divide-[#EAEAE6]" aria-label="모바일 메뉴">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center justify-between py-3.5 text-left text-sm font-medium tracking-[0.05em] text-[#161616]"
            >
              <span>HOME</span>
              <span className="font-mono-tabular text-xs text-[#888884]">00</span>
            </button>
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className="flex items-center justify-between py-3.5 text-left text-sm font-medium tracking-[0.05em] text-[#161616]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tabular text-xs text-[#888884]">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 bg-[#161616] px-4 py-3 text-xs font-medium tracking-[0.08em] text-white"
          >
            <span>PROJECT INQUIRY</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
};
