import React, { useState } from 'react';
import { Bookmark, Compass, Menu, X } from 'lucide-react';

export default function Navbar({ savedCount, onOpenSavedDrawer }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Plan a Trip', href: '#planner' },
    { label: 'Explore India', href: '#explore' },
    { label: 'Budget', href: '#budget-widget' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#EAE3D9] bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Travel Saathi Home"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#C85A32] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1E242B] leading-none">
              Travel Saathi
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold tracking-[0.18em] text-[#525C68] uppercase">
              Curated India
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#525C68] transition-colors hover:text-[#C85A32]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSavedDrawer}
            data-testid="nav-saved-trips-btn"
            className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full border border-[#EAE3D9] bg-white px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-semibold text-[#1E242B] shadow-xs transition-all hover:border-[#1F5E5B]/40 hover:bg-[#F3EDE3] cursor-pointer"
          >
            <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C85A32]" />
            <span>Saved Trips</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1F5E5B] px-1.5 text-xs font-bold text-white">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE3D9] bg-white text-[#1E242B] md:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EAE3D9] bg-[#FAF7F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#1E242B] hover:bg-[#F3EDE3]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
