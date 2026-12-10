import { useEffect } from 'react';
import { X, Film } from 'lucide-react';
import { CinemaVideoPlayer } from './CinemaVideoPlayer';

export interface VideoModalData {
  title: string;
  category: string;
  duration: string;
  aspectLabel: '16:9' | '9:16' | '4:3' | '1:1';
  role: string;
  summary: string;
  videoUrl: string;
  posterUrl?: string;
}

interface VideoModalProps {
  video: VideoModalData | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [video, onClose]);

  if (!video) return null;

  const isVertical = video.aspectLabel === '9:16';
  const isSquare = video.aspectLabel === '1:1';
  const isFourThree = video.aspectLabel === '4:3';
  const isSplitPortrait = isVertical || isSquare;

  const stageAspectBoxClass = isVertical
    ? 'h-[min(100cqh,calc(100cqw*16/9))] w-[min(100cqw,calc(100cqh*9/16))]'
    : isSquare
      ? 'h-[min(100cqh,100cqw)] w-[min(100cqw,100cqh)]'
      : isFourThree
        ? 'h-[min(100cqh,calc(100cqw*3/4))] w-[min(100cqw,calc(100cqh*4/3))]'
        : 'h-[min(100cqh,calc(100cqw*9/16))] w-[min(100cqw,calc(100cqh*16/9))]';

  if (isSplitPortrait) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-6 md:p-8"
        onClick={onClose}
      >
        <div
          className="relative flex h-[90dvh] w-full max-w-[480px] flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0D0D0F] shadow-2xl md:h-[min(90dvh,820px)] md:max-w-[920px] md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Video Stage (middle on mobile, spacious left cinema canvas on desktop) */}
          <div className="order-2 md:order-1 flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
            <div className="flex h-full w-full items-center justify-center [container-type:size]">
              <div className={`relative bg-black ${stageAspectBoxClass}`}>
                <CinemaVideoPlayer
                  src={video.videoUrl}
                  poster={video.posterUrl}
                  title={video.title}
                  aspectRatio={video.aspectLabel}
                  autoPlay
                />
              </div>
            </div>
          </div>

          {/* Separate Metadata & Description Panel (header top & description bottom on mobile, right panel on desktop) */}
          <div className="contents md:order-2 md:flex md:w-[320px] lg:w-[360px] md:shrink-0 md:flex-col md:border-l md:border-white/10 md:bg-[#0A0A0C]">
            <div className="order-1 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#0D0D0F] px-5 py-4 md:bg-transparent">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#F97316] truncate">
                  {video.category} · {video.duration} · {video.aspectLabel}
                </p>
                <h3
                  id="video-modal-title"
                  className="mt-0.5 font-display text-lg font-semibold text-[#F8F7F4] truncate md:whitespace-normal md:overflow-visible md:text-clip"
                >
                  {video.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#161619] text-[#F8F7F4] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="order-3 flex shrink-0 max-h-[26dvh] flex-col justify-between gap-4 overflow-y-auto border-t border-white/10 bg-[#0A0A0C] px-5 py-4 md:max-h-none md:flex-1 md:border-t-0 md:bg-transparent md:py-6">
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {video.summary}
              </p>
              <div className="flex items-center gap-2 border-t border-white/8 pt-4 text-xs font-mono text-[#71717A]">
                <Film className="h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                <span>{video.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-6 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-[1120px] flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0D0D0F] shadow-2xl sm:h-[min(88dvh,780px)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Metadata & Close Bar */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-mono text-[#F97316] truncate">
              {video.category} · {video.duration} · {video.aspectLabel}
            </p>
            <h3
              id="video-modal-title"
              className="mt-0.5 font-display text-lg font-semibold text-[#F8F7F4] truncate"
            >
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#161619] text-[#F8F7F4] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Responsive Landscape Video Stage */}
        <div className="flex h-[min(56vw,44dvh)] w-full items-center justify-center overflow-hidden bg-black p-2 sm:h-auto sm:min-h-0 sm:flex-1 sm:p-4">
          <div className="flex h-full w-full items-center justify-center [container-type:size]">
            <div className={`relative bg-black ${stageAspectBoxClass}`}>
              <CinemaVideoPlayer
                src={video.videoUrl}
                poster={video.posterUrl}
                title={video.title}
                aspectRatio={video.aspectLabel}
                autoPlay
              />
            </div>
          </div>
        </div>

        {/* Separate Bottom Description Bar */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-white/10 bg-[#0A0A0C] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
            {video.summary}
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] shrink-0">
            <Film className="h-3.5 w-3.5 text-[#F97316]" />
            <span>{video.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
