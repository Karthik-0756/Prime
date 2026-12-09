import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Youtube,
  Film,
  Info,
} from 'lucide-react';
import { formatDurationTime } from '../../utils/formatters';

export default function VideoPlayer({
  title,
  streamUrl,
  streamCredit,
  posterUrl,
  trailerKey = null,
  initialMode = 'stream',
  initialTime = 0,
  onProgressUpdate,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const lastSavedRef = useRef(0);
  const restoredTimeRef = useRef(false);

  const [mode, setMode] = useState(
    initialMode === 'trailer' && trailerKey ? 'trailer' : 'stream'
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoError, setVideoError] = useState('');

  useEffect(() => {
    if (initialMode === 'trailer' && trailerKey) {
      setMode('trailer');
    } else if (initialMode === 'stream') {
      setMode('stream');
    }
  }, [initialMode, trailerKey]);

  useEffect(() => {
    restoredTimeRef.current = false;
    setVideoError('');
  }, [streamUrl]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const emitProgress = useCallback(
    (time, totalDuration, force = false) => {
      if (!onProgressUpdate || !totalDuration || totalDuration <= 0) return;
      if (force || Math.abs(time - lastSavedRef.current) >= 5) {
        lastSavedRef.current = time;
        onProgressUpdate(time, totalDuration);
      }
    },
    [onProgressUpdate]
  );

  // Save final progress when leaving player
  useEffect(() => {
    return () => {
      const video = videoRef.current;
      if (video && video.duration > 0 && video.currentTime > 1) {
        onProgressUpdate?.(video.currentTime, video.duration);
      }
    };
  }, [onProgressUpdate]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setDuration(video.duration || 0);
    video.volume = volume;
    video.muted = isMuted;

    if (
      !restoredTimeRef.current &&
      initialTime > 1 &&
      initialTime < (video.duration || 0) - 2
    ) {
      video.currentTime = initialTime;
      setCurrentTime(initialTime);
      restoredTimeRef.current = true;
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTime(video.currentTime);
    emitProgress(video.currentTime, video.duration);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
      emitProgress(video.currentTime, video.duration, true);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const nextTime = Number(e.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    emitProgress(nextTime, duration, true);
  };

  const skipSeconds = (delta) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const nextTime = Math.min(Math.max(0, video.currentTime + delta), duration);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    emitProgress(nextTime, duration, true);
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    if (videoRef.current) {
      videoRef.current.volume = nextVol;
      videoRef.current.muted = nextVol === 0;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors if blocked by browser policy
    }
  };

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg bg-[#19232D] p-1 border border-white/10">
          <button
            type="button"
            onClick={() => setMode('stream')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'stream'
                ? 'bg-[#00A8E1] text-white'
                : 'text-[#AAB4BE] hover:text-white'
            }`}
          >
            <Film className="w-4 h-4" />
            Demo Feature Player
          </button>

          {trailerKey && (
            <button
              type="button"
              onClick={() => {
                if (videoRef.current && !videoRef.current.paused) {
                  videoRef.current.pause();
                  setIsPlaying(false);
                }
                setMode('trailer');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'trailer'
                  ? 'bg-[#00A8E1] text-white'
                  : 'text-[#AAB4BE] hover:text-white'
              }`}
            >
              <Youtube className="w-4 h-4" />
              Official YouTube Trailer
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#AAB4BE]">
          <Info className="w-3.5 h-3.5 text-[#00A8E1]" />
          {mode === 'trailer'
            ? 'Playing official YouTube trailer'
            : streamCredit || 'Authorized public demo stream for playback demonstration'}
        </span>
      </div>

      {/* Player Container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-white/15 shadow-2xl"
      >
        {mode === 'trailer' && trailerKey ? (
          <iframe
            title={`${title} Official Trailer`}
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            <video
              ref={videoRef}
              src={streamUrl}
              poster={posterUrl || undefined}
              onClick={togglePlay}
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onPlay={() => setIsPlaying(true)}
              onPause={() => {
                setIsPlaying(false);
                if (videoRef.current) {
                  emitProgress(
                    videoRef.current.currentTime,
                    videoRef.current.duration,
                    true
                  );
                }
              }}
              onEnded={() => {
                setIsPlaying(false);
                if (videoRef.current) {
                  emitProgress(
                    videoRef.current.duration,
                    videoRef.current.duration,
                    true
                  );
                }
              }}
              onError={() =>
                setVideoError(
                  'Unable to load the demo stream. Try switching to the Official YouTube Trailer.'
                )
              }
              playsInline
              className="w-full h-full object-contain cursor-pointer"
            />

            {videoError && (
              <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-6 text-center gap-3">
                <p className="text-sm text-red-300 max-w-md">{videoError}</p>
                {trailerKey && (
                  <button
                    type="button"
                    onClick={() => setMode('trailer')}
                    className="rounded-md bg-[#00A8E1] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                  >
                    Watch Official Trailer Instead
                  </button>
                )}
              </div>
            )}

            {/* Center Play Button Overlay when paused */}
            {!isPlaying && !videoError && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00A8E1]/90 hover:bg-[#00A8E1] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </span>
              </button>
            )}

            {/* Custom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pt-8 pb-3 space-y-2.5">
              {/* Progress Bar */}
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Seek playback position"
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#00A8E1]"
                  style={{
                    background: `linear-gradient(to right, #00A8E1 ${progressPercent}%, rgba(255,255,255,0.25) ${progressPercent}%)`,
                  }}
                />
              </div>

              {/* Control Buttons Row */}
              <div className="flex items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-current" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => skipSeconds(-10)}
                    aria-label="Rewind 10 seconds"
                    title="Rewind 10s"
                    className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => skipSeconds(10)}
                    aria-label="Forward 10 seconds"
                    title="Forward 10s"
                    className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>

                  {/* Volume */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                      className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Volume"
                      className="hidden sm:block w-20 h-1 accent-[#00A8E1] cursor-pointer"
                    />
                  </div>

                  {/* Time */}
                  <span className="text-xs sm:text-sm font-mono text-[#D3DCE6] ml-1">
                    {formatDurationTime(currentTime)} /{' '}
                    {formatDurationTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden md:inline text-xs font-medium text-[#AAB4BE] truncate max-w-[200px]">
                    {title}
                  </span>
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={
                      isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'
                    }
                    className="p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize className="w-5 h-5" />
                    ) : (
                      <Maximize className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
