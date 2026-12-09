import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Showreel', href: '#showreel' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#050505]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-4 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-base font-bold tracking-[0.14em] text-[#F8F7F4] whitespace-nowrap shrink-0 transition-colors hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-sm"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] hover:text-[#F8F7F4] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#F97316] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#F97316] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#050505] transition-colors duration-150 hover:bg-[#FB923C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#101012] text-[#F8F7F4] transition-colors hover:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0B]/98 backdrop-blur-lg px-5 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/8 py-2 text-base font-medium text-[#E4E4E7] hover:text-[#F97316] transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F97316] px-5 py-3 text-sm font-semibold text-[#050505] hover:bg-[#FB923C] transition-colors"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
