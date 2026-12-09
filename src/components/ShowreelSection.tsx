import { useState } from 'react';
import { Maximize2, Play, RotateCcw } from 'lucide-react';
import {
  SHOWREEL_CONFIG,
  resolveShowreelPoster,
} from '../data/studioData';
import type { VideoModalData } from './VideoModal';
import { CinemaVideoPlayer } from './CinemaVideoPlayer';

interface ShowreelSectionProps {
  onOpenModal: (video: VideoModalData) => void;
}

export function ShowreelSection({ onOpenModal }: ShowreelSectionProps) {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  const activeChapter = SHOWREEL_CONFIG.chapters[activeChapterIdx];
  const activePosterUrl = resolveShowreelPoster(activeChapter);

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setIsPlayingInline(true);
  };

  return (
    <section
      id="showreel"
      className="relative border-t border-white/10 bg-[#08080A] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#F97316]">
              01. Studio Showreel
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F7F4] md:text-4xl">
              Crafted Frame by Frame
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#A1A1AA]">
            <span>{SHOWREEL_CONFIG.format}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeChapter.duration}</span>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  title: activeChapter.title,
                  category: 'Studio Showreel',
                  duration: activeChapter.duration,
                  aspectLabel: activeChapter.aspectLabel,
                  role: 'Direction · Editing · Color Grading',
                  summary: SHOWREEL_CONFIG.subtitle,
                  videoUrl: activeChapter.videoUrl,
                  posterUrl: activePosterUrl,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#121215] px-3 py-1.5 text-xs font-sans font-medium text-[#F8F7F4] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Cinema View</span>
            </button>
          </div>
        </div>

        {/* Main Cinema Player Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-2xl">
          {isPlayingInline ? (
            <>
              <CinemaVideoPlayer
                src={activeChapter.videoUrl}
                poster={activePosterUrl}
                title={activeChapter.title}
                aspectRatio={activeChapter.aspectLabel}
                autoPlay
              />
              <button
                type="button"
                onClick={() => setIsPlayingInline(false)}
                className="absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-3 py-1.5 text-xs font-medium text-[#F8F7F4] backdrop-blur-sm transition-colors hover:border-[#F97316] hover:text-[#F97316]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Poster</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsPlayingInline(true)}
              aria-label={`Play ${activeChapter.title}`}
              className="group relative block h-full w-full bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              {/* Subtle ambient backdrop derived from the same video frame */}
              <img
                src={activePosterUrl}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
              />
              {/* Crisp centered video frame preserving original aspect ratio */}
              <img
                src={activePosterUrl}
                alt={`${activeChapter.title} video preview`}
                referrerPolicy="no-referrer"
                className="relative z-10 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/35" />

              {/* Center Play Control */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#F97316]/60 bg-[#F97316] text-[#050505] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play className="h-8 w-8 fill-current ml-1" />
                </span>
                <span className="mt-5 font-display text-xl font-semibold text-[#F8F7F4] md:text-2xl">
                  {activeChapter.title}
                </span>
                <span className="mt-1.5 text-xs font-mono text-[#D4D4D8]">
                  {SHOWREEL_CONFIG.subtitle}
                </span>
              </div>

              {/* Subtle Viewfinder Corner Brackets */}
              <span className="pointer-events-none absolute left-5 top-5 z-20 h-4 w-4 border-l border-t border-white/35" />
              <span className="pointer-events-none absolute right-5 top-5 z-20 h-4 w-4 border-r border-t border-white/35" />
              <span className="pointer-events-none absolute bottom-5 left-5 z-20 h-4 w-4 border-b border-l border-white/35" />
              <span className="pointer-events-none absolute bottom-5 right-5 z-20 h-4 w-4 border-b border-r border-white/35" />
            </button>
          )}
        </div>

        {/* Showreel Chapters Bar */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SHOWREEL_CONFIG.chapters.map((chapter, idx) => {
            const isActive = idx === activeChapterIdx && isPlayingInline;
            return (
              <button
                key={chapter.title}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isActive
                    ? 'border-[#F97316]/70 bg-[#141417]'
                    : 'border-white/10 bg-[#101012] hover:border-white/25'
                }`}
              >
                <div className="min-w-0">
                  <span className="block font-mono text-xs tabular-nums text-[#F97316]">
                    {chapter.label} · {chapter.duration}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#F8F7F4] truncate">
                    {chapter.title}
                  </span>
                </div>
                <Play className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
