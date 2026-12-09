import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Info,
  Plus,
  Check,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { getBackdropUrl } from '../../services/mediaService';
import { useWatchlist } from '../../context/WatchlistContext';
import { formatYear, formatRating, getGenreNames } from '../../utils/formatters';
import { HeroSkeleton } from '../Loading/Loading';

export default function HeroBanner({ items = [], loading = false }) {
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [watchlistBusy, setWatchlistBusy] = useState(false);

  const featuredItems = items.slice(0, 6);

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  useEffect(() => {
    if (paused || featuredItems.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredItems.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [paused, featuredItems.length]);

  if (loading) {
    return <HeroSkeleton />;
  }

  if (featuredItems.length === 0) {
    return null;
  }

  const current = featuredItems[activeIndex] || featuredItems[0];
  const backdropUrl = getBackdropUrl(current.backdrop_path, 'original');
  const mediaType = current.mediaType || 'movie';
  const detailsPath =
    mediaType === 'tv' ? `/tv/${current.id}` : `/movie/${current.id}`;
  const inWatchlist = isInWatchlist(current.id, mediaType);
  const genres = getGenreNames(current.genre_ids).slice(0, 3);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? featuredItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredItems.length);
  };

  const handleWatchlistClick = async () => {
    if (watchlistBusy) return;
    setWatchlistBusy(true);
    try {
      await toggleWatchlist(current);
    } catch (err) {
      console.error('Watchlist update failed:', err.message);
    } finally {
      setWatchlistBusy(false);
    }
  };

  return (
    <section
      className="relative w-full h-[64vh] sm:h-[70vh] min-h-[450px] max-h-[760px] overflow-hidden bg-[#0F171E]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Titles"
    >
      {/* Backdrop Image */}
      {backdropUrl ? (
        <img
          key={current.id}
          src={backdropUrl}
          alt={current.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#19232D] to-[#0F171E]" />
      )}

      {/* Prime Video Gradient Overlays */}
      <div className="absolute inset-0 prime-hero-gradient" />
      <div className="absolute inset-0 prime-hero-bottom-gradient" />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 sm:px-10 lg:px-14 flex flex-col justify-end pb-14 sm:pb-16">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#00A8E1] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#00A8E1]" />
              Included with StreamPrime
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg leading-[1.08]">
            {current.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#AAB4BE] font-medium">
            <span className="inline-flex items-center gap-1 rounded bg-[#19232D]/90 border border-white/15 px-2 py-0.5 text-white font-semibold">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {formatRating(current.vote_average)}
            </span>
            <span>{formatYear(current.release_date)}</span>
            {genres.length > 0 && (
              <>
                <span aria-hidden="true">&bull;</span>
                <span className="text-white/90">{genres.join(' · ')}</span>
              </>
            )}
            <span className="rounded border border-white/25 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white">
              4K UHD
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#D3DCE6] line-clamp-3 leading-relaxed max-w-xl">
            {current.overview ||
              'Stream this acclaimed feature in high definition on StreamPrime.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                navigate(`/watch/${current.id}?type=${mediaType}`)
              }
              className="inline-flex items-center gap-2.5 rounded-md bg-white hover:bg-[#00A8E1] text-[#0F171E] hover:text-white px-6 py-3 text-sm sm:text-base font-bold shadow-xl transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Watch Now
            </button>

            <button
              type="button"
              onClick={() => navigate(detailsPath)}
              className="inline-flex items-center gap-2 rounded-md bg-[#19232D]/90 hover:bg-[#263442] border border-white/20 text-white px-5 py-3 text-sm sm:text-base font-semibold backdrop-blur-sm transition-all cursor-pointer"
            >
              <Info className="w-5 h-5" />
              More Details
            </button>

            <button
              type="button"
              onClick={handleWatchlistClick}
              disabled={watchlistBusy}
              aria-label={
                inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'
              }
              title={inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all cursor-pointer ${
                inWatchlist
                  ? 'bg-[#00A8E1] border-[#00A8E1] text-white'
                  : 'bg-[#19232D]/90 border-white/25 text-white hover:border-[#00A8E1]'
              }`}
            >
              {inWatchlist ? (
                <Check className="w-5 h-5" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Arrows */}
      {featuredItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured movie"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-14 items-center justify-center rounded-md bg-[#0F171E]/55 hover:bg-[#0F171E]/90 text-white border border-white/10 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured movie"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-14 items-center justify-center rounded-md bg-[#0F171E]/55 hover:bg-[#0F171E]/90 text-white border border-white/10 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 right-6 sm:right-12 z-20 flex items-center gap-2">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show featured slide ${idx + 1}: ${item.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[#00A8E1]'
                    : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
