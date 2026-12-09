import { BRAND } from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-5 md:flex-row md:items-center md:px-10">
        <div>
          <p className="font-display text-base font-bold tracking-[0.14em] text-[#F8F7F4]">
            {BRAND.name}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {BRAND.tagline} · Founded by {BRAND.founder}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]"
        >
          <a href="#showreel" className="hover:text-[#F8F7F4] transition-colors">
            Showreel
          </a>
          <a href="#work" className="hover:text-[#F8F7F4] transition-colors">
            Selected Work
          </a>
          <a href="#about" className="hover:text-[#F8F7F4] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#F8F7F4] transition-colors">
            Services
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F97316] hover:text-[#FB923C] transition-colors"
          >
            {BRAND.instagramHandle}
          </a>
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
