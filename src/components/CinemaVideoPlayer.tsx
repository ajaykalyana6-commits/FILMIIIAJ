import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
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

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CinemaVideoPlayer({
  src,
  poster,
  title,
  aspectRatio = '16:9',
  autoPlay = true,
}: CinemaVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setHasError(false);
    setIsBuffering(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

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
    const onFsChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(document.fullscreenElement || doc.webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el || hasError) return;
    if (el.paused || el.ended) {
      try {
        await el.play();
      } catch {
        // Browser prevented playback; user can tap Play directly
        setIsPlaying(false);
        setIsBuffering(false);
      }
    } else {
      el.pause();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement> | React.FormEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el) return;
    const nextTime = Number(e.currentTarget.value);
    if (Number.isFinite(nextTime)) {
      el.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el) return;
    const nextVol = Number(e.target.value);
    el.volume = nextVol;
    el.muted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.volume === 0) {
      el.volume = 0.8;
      setVolume(0.8);
    }
  };

  const toggleFullscreen = async () => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const container = containerRef.current as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    }) | null;
    const videoEl = videoRef.current as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (videoEl?.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      } else if (container?.webkitRequestFullscreen) {
        await container.webkitRequestFullscreen();
      }
    } catch {
      if (videoEl?.webkitEnterFullscreen) {
        try {
          videoEl.webkitEnterFullscreen();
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

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const aspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '1:1'
        ? 'aspect-square'
        : aspectRatio === '4:3'
          ? 'aspect-[4/3]'
          : 'aspect-video';

  return (
    <div
      ref={containerRef}
      className={`group relative flex h-full w-full items-center justify-center overflow-hidden bg-black ${aspectClass}`}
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
            autoPlay={autoPlay}
            playsInline
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            preload="auto"
            onClick={togglePlay}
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
            onLoadedMetadata={(e) => {
              const target = e.currentTarget;
              setDuration(target.duration || 0);
              setIsBuffering(false);
            }}
            onTimeUpdate={(e) => {
              setCurrentTime(e.currentTarget.currentTime);
            }}
            onError={() => {
              setIsBuffering(false);
              setHasError(true);
            }}
            className="h-full max-h-full w-full cursor-pointer bg-black object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>

          {/* Center Play Overlay when paused */}
          {!isPlaying && !isBuffering && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play ${title}`}
              className="absolute inset-0 z-10 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/35 focus-visible:outline-none"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F97316]/60 bg-[#F97316] text-[#050505] shadow-xl transition-transform duration-200 hover:scale-105">
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </span>
            </button>
          )}

          {/* Subtle Loading Indicator */}
          {isBuffering && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/30">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-[#F97316]" />
            </div>
          )}

          {/* Custom Cinema Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-3.5 pt-8 transition-opacity duration-200"
          >
            {/* Seek Bar */}
            <div className="relative mb-2.5 flex items-center">
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full bg-[#F97316]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <input
                type="range"
                aria-label="Seek video"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                onInput={handleSeek}
                className="absolute inset-0 h-6 w-full cursor-pointer opacity-0 touch-none"
              />
            </div>

            {/* Controls Row: Play/Pause, Timecode, Volume, Fullscreen */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#F8F7F4] transition-colors hover:bg-[#F97316] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  )}
                </button>

                <span className="font-mono text-xs tabular-nums text-[#E4E4E7]">
                  {formatTimecode(currentTime)} / {formatTimecode(duration)}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Volume Toggle + Slider */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#F8F7F4] transition-colors hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    aria-label="Volume"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="hidden h-1.5 w-16 cursor-pointer accent-[#F97316] sm:block"
                  />
                </div>

                {/* Fullscreen Toggle */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#F8F7F4] transition-colors hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  {isFullscreen ? (
                    <Minimize className="h-4 w-4" />
                  ) : (
                    <Maximize className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
