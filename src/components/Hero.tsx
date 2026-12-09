import { motion } from 'motion/react';
import { ArrowDownRight, Play } from 'lucide-react';
import { BRAND, HERO_BACKDROP_URL, SHOWREEL_CONFIG } from '../data/studioData';

interface HeroProps {
  onPlayShowreel: () => void;
}

export function Hero({ onPlayShowreel }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#050505] pt-28 pb-16 md:items-center md:pt-32 md:pb-24"
    >
      {/* Fullscreen Cinematic Showreel Visual Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={HERO_BACKDROP_URL}
          alt="FILMIIIAJ cinema studio production set with anamorphic camera rig"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-55 animate-cinema-drift"
        />
        {/* Measured contrast scrims for guaranteed legibility across viewport sizes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />
        <div className="cinema-grain absolute inset-0 opacity-40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Dominant Focal Typography Column */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 text-xs font-mono tracking-[0.22em] text-[#F97316]"
            >
              {BRAND.name} · {BRAND.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl font-display text-[clamp(2.45rem,5.2vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F8F7F4]"
            >
              {BRAND.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D8] md:text-lg"
            >
              A creative video production and post-production studio crafting commercials, brand films, and narrative visuals built to command attention.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-[#F97316] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#FB923C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/25 bg-[#101012]/70 px-6 py-3 text-sm font-medium text-[#F8F7F4] backdrop-blur-sm transition-colors duration-150 hover:border-[#F97316] hover:text-[#F97316] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Contact Us
              </a>
            </motion.div>
          </div>

          {/* Right Subtle Cinema Showreel Quick-Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:flex lg:justify-end"
          >
            <button
              type="button"
              onClick={onPlayShowreel}
              className="group flex w-full max-w-sm items-center gap-4 rounded-xl border border-white/15 bg-[#101012]/80 p-4 text-left backdrop-blur-md transition-colors duration-200 hover:border-[#F97316]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F97316] text-[#050505] transition-transform duration-200 group-hover:scale-105">
                <Play className="h-5 w-5 fill-current ml-0.5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] text-[#F97316]">
                  Official Showreel · {SHOWREEL_CONFIG.duration}
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold text-[#F8F7F4] truncate">
                  Watch Studio Reel
                </span>
                <span className="block text-xs text-[#A1A1AA] truncate">
                  {SHOWREEL_CONFIG.format}
                </span>
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
