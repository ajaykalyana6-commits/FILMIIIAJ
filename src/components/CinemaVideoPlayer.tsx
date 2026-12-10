import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Maximize,
  Minimize,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

export interface CinemaVideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  aspectRatio?: '16:9' | '9:16' | '4:3' | '1:1';
  autoPlay?: boolean;
}

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
};

type FullscreenElement = HTMLDivElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
};

type WebkitVideoElement = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
  webkitRequestFullscreen?: () => Promise<void> | void;
};

export function CinemaVideoPlayer({
  src,
  poster,
  title,
  autoPlay = true,
}: CinemaVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setHasError(false);
    setIsBuffering(false);
    setIsPlaying(false);

    const el = videoRef.current;
    if (!el || !autoPlay) return;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // iOS Safari may block unmuted programmatic autoplay; keep Play button visible
        setIsPlaying(false);
        setIsBuffering(false);
      });
    }
  }, [src, retryCount, autoPlay]);

  useEffect(() => {
    const doc = document as FullscreenDocument;
    const videoEl = videoRef.current as WebkitVideoElement | null;

    const onFsChange = () => {
      setIsFullscreen(
        Boolean(
          document.fullscreenElement ||
            doc.webkitFullscreenElement ||
            doc.mozFullScreenElement ||
            doc.msFullscreenElement ||
            videoEl?.webkitDisplayingFullscreen
        )
      );
    };

    const onWebkitBegin = () => setIsFullscreen(true);
    const onWebkitEnd = () => setIsFullscreen(false);

    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    document.addEventListener('mozfullscreenchange', onFsChange);
    document.addEventListener('MSFullscreenChange', onFsChange);
    videoEl?.addEventListener('webkitbeginfullscreen', onWebkitBegin);
    videoEl?.addEventListener('webkitendfullscreen', onWebkitEnd);

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      document.removeEventListener('mozfullscreenchange', onFsChange);
      document.removeEventListener('MSFullscreenChange', onFsChange);
      videoEl?.removeEventListener('webkitbeginfullscreen', onWebkitBegin);
      videoEl?.removeEventListener('webkitendfullscreen', onWebkitEnd);
    };
  }, [src, retryCount]);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el || hasError) return;
    if (el.paused || el.ended) {
      try {
        await el.play();
      } catch {
        setIsPlaying(false);
        setIsBuffering(false);
      }
    } else {
      el.pause();
    }
  };

  const toggleFullscreen = async () => {
    const doc = document as FullscreenDocument;
    const container = containerRef.current as FullscreenElement | null;
    const videoEl = videoRef.current as WebkitVideoElement | null;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
        return;
      }
      if (doc.mozFullScreenElement && doc.mozCancelFullScreen) {
        await doc.mozCancelFullScreen();
        return;
      }
      if (doc.msFullscreenElement && doc.msExitFullscreen) {
        await doc.msExitFullscreen();
        return;
      }
      if (videoEl?.webkitDisplayingFullscreen && videoEl.webkitExitFullscreen) {
        videoEl.webkitExitFullscreen();
        return;
      }

      if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (container?.webkitRequestFullscreen) {
        await container.webkitRequestFullscreen();
      } else if (container?.mozRequestFullScreen) {
        await container.mozRequestFullScreen();
      } else if (container?.msRequestFullscreen) {
        await container.msRequestFullscreen();
      } else if (videoEl?.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      } else if (videoEl?.requestFullscreen) {
        await videoEl.requestFullscreen();
      }
    } catch {
      // Fallback to native video element fullscreen (especially iPhone Safari)
      if (videoEl?.webkitEnterFullscreen) {
        try {
          videoEl.webkitEnterFullscreen();
          return;
        } catch {
          try {
            await videoEl.play();
            videoEl.webkitEnterFullscreen();
            return;
          } catch {
            // Ignore if iOS blocks fullscreen
          }
        }
      }
      if (videoEl?.requestFullscreen) {
        try {
          await videoEl.requestFullscreen();
        } catch {
          // Ignore fullscreen rejection if blocked by policy
        }
      }
    }
  };

  const handleRetry = () => {
    setHasError(false);
    setIsBuffering(false);
    setRetryCount((c) => c + 1);
  };

  return (
    <div
      ref={containerRef}
      className="group relative flex h-full w-full items-center justify-center overflow-hidden bg-black"
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B0B0D] px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F97316]/40 bg-[#F97316]/10 text-[#F97316]">
            <AlertCircle className="h-6 w-6" />
          </div>
          <p className="mt-4 font-display text-base font-semibold text-[#F8F7F4]">
            Video failed to load
          </p>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#A1A1AA]">
            We couldn&apos;t stream <span className="text-[#E4E4E7]">{title}</span> right now. Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#FB923C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retry Video</span>
          </button>
        </div>
      ) : (
        <>
          <video
            key={`${src}-${retryCount}`}
            ref={videoRef}
            src={src}
            poster={poster}
            controls
            autoPlay={autoPlay}
            playsInline
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            preload="auto"
            onPlay={() => {
              setIsPlaying(true);
              setIsBuffering(false);
            }}
            onPlaying={() => {
              setIsPlaying(true);
              setIsBuffering(false);
            }}
            onPause={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onEnded={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onWaiting={() => setIsBuffering(true)}
            onSuspend={() => setIsBuffering(false)}
            onLoadedData={() => setIsBuffering(false)}
            onCanPlay={() => setIsBuffering(false)}
            onCanPlayThrough={() => setIsBuffering(false)}
            onLoadedMetadata={() => setIsBuffering(false)}
            onError={() => {
              setIsBuffering(false);
              setHasError(true);
            }}
            className="h-full max-h-full w-full bg-black object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>

          {/* Persistent Fullscreen Button on every video player */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="absolute left-3.5 top-3.5 z-20 inline-flex h-9 items-center gap-1.5 rounded-md border border-white/20 bg-black/75 px-3 text-xs font-medium text-[#F8F7F4] backdrop-blur-sm transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            {isFullscreen ? (
              <Minimize className="h-3.5 w-3.5" />
            ) : (
              <Maximize className="h-3.5 w-3.5" />
            )}
            <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>

          {/* Center Play Button when paused (leaves native bottom controls unobstructed) */}
          {!isPlaying && !isBuffering && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={`Play ${title}`}
                className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F97316]/60 bg-[#F97316] text-[#050505] shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </button>
            </div>
          )}

          {/* Subtle Loading Indicator */}
          {isBuffering && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/25">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-[#F97316]" />
            </div>
          )}
        </>
      )}
    </div>
  );
}
