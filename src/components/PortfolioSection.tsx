import { useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  resolveProjectThumbnail,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import type { VideoModalData } from './VideoModal';

interface PortfolioSectionProps {
  onSelectProject: (video: VideoModalData) => void;
}

function CinemaGraphicFallback({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141417] via-[#0B0B0D] to-[#1A120B] p-6">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.25" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${project.id})`} />
        <rect x="145" y="32" width="110" height="196" rx="10" fill="none" stroke="#F97316" strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="165" y1="250" x2="235" y2="250" stroke="#F97316" strokeWidth="2" />
        <circle cx="200" cy="130" r="24" fill="none" stroke="#F8F7F4" strokeWidth="1" strokeOpacity="0.5" />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
        <span>{project.aspectLabel} FORMAT</span>
        <span className="text-[#F97316]">{project.duration}</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono text-[11px] text-[#A1A1AA]">{project.category}</p>
        <p className="mt-1 font-display text-xl font-semibold text-[#F8F7F4]">
          {project.title}
        </p>
      </div>
    </div>
  );
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory);

  const openProject = (project: PortfolioProject) => {
    onSelectProject({
      title: project.title,
      category: project.category,
      duration: project.duration,
      aspectLabel: project.aspectLabel,
      role: project.role,
      summary: project.summary,
      videoUrl: project.videoUrl,
      posterUrl: resolveProjectThumbnail(project),
    });
  };

  return (
    <section
      id="work"
      className="border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#F97316]">
              02. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F7F4] md:text-4xl">
              Portfolio &amp; Productions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Explore commercial films and vertical reels produced with precision pacing, sound design, and color grading.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-6"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isActive
                    ? 'bg-[#F97316] text-[#050505] font-semibold'
                    : 'bg-[#101012] text-[#A1A1AA] border border-white/10 hover:border-white/25 hover:text-[#F8F7F4]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Media-First Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const posterUrl = resolveProjectThumbnail(project);
            const showImage = Boolean(posterUrl) && !failedThumbnails[project.id];

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F] transition-colors duration-200 hover:border-[#F97316]/50"
              >
                {/* Playable Thumbnail Frame */}
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`Play ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#101012] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  {showImage ? (
                    <>
                      <img
                        src={posterUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() =>
                          setFailedThumbnails((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    </>
                  ) : (
                    <CinemaGraphicFallback project={project} />
                  )}

                  {/* Center Play Affordance */}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/70 text-[#F8F7F4] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-[#050505]">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </span>

                  {/* Unboxed bottom-left duration & format readout */}
                  <span className="absolute bottom-3.5 left-4 font-mono text-xs text-[#E4E4E7] tabular-nums">
                    {project.duration} · {project.aspectLabel}
                  </span>
                </button>

                {/* Clean Unboxed Card Metadata & Title */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="text-[#F97316] font-medium">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#F8F7F4] transition-colors group-hover:text-[#F97316]">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="text-left focus-visible:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-[#71717A]">
                    <span className="truncate pr-3">{project.role}</span>
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1 font-medium text-[#F8F7F4] hover:text-[#F97316] transition-colors shrink-0 whitespace-nowrap"
                    >
                      <span>Watch Film</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
