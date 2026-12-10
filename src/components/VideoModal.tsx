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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92dvh] w-full flex-col ${
          isVertical
            ? 'max-w-[440px]'
            : isSquare
              ? 'max-w-[640px]'
              : 'max-w-[1060px]'
        } rounded-xl border border-white/12 bg-[#0D0D0F] shadow-2xl overflow-hidden`}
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

        {/* Responsive Video Player */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
          <div
            className={`relative w-full bg-black ${
              isVertical
                ? 'aspect-[9/16] max-h-[64dvh] max-w-[360px] sm:max-w-[400px]'
                : isSquare
                  ? 'aspect-square max-h-[64dvh] max-w-[540px]'
                  : 'aspect-video max-h-[68dvh]'
            }`}
          >
            <CinemaVideoPlayer
              src={video.videoUrl}
              poster={video.posterUrl}
              title={video.title}
              aspectRatio={video.aspectLabel}
              autoPlay
            />
          </div>
        </div>

        {/* Bottom Description Bar */}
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
