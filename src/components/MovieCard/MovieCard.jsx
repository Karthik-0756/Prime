import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Plus, Check, Info, Star, Film } from 'lucide-react';
import { getPosterUrl } from '../../services/mediaService';
import { useWatchlist } from '../../context/WatchlistContext';
import { formatYear, formatRating, getGenreNames } from '../../utils/formatters';

export default function MovieCard({
  movie,
  progress = null,
  fluid = false,
}) {
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const [busy, setBusy] = useState(false);

  const mediaId = movie.id ?? movie.mediaId;
  const mediaType =
    movie.mediaType ||
    movie.media_type ||
    (movie.first_air_date ? 'tv' : 'movie');
  const title = movie.title || movie.name || 'Untitled';
  const posterPath = movie.poster_path || movie.posterPath || '';
  const releaseDate =
    movie.release_date || movie.first_air_date || movie.releaseDate || '';
  const voteAverage = movie.vote_average ?? movie.voteAverage ?? 0;
  const genres = getGenreNames(movie.genre_ids || movie.genreIds).slice(0, 2);

  const posterUrl = getPosterUrl(posterPath, 'w500');
  const detailsPath =
    mediaType === 'tv' ? `/tv/${mediaId}` : `/movie/${mediaId}`;
  const inWatchlist = isInWatchlist(mediaId, mediaType);

  const handleCardClick = () => {
    navigate(detailsPath);
  };

  const handleWatchNow = (e) => {
    e.stopPropagation();
    navigate(`/watch/${mediaId}?type=${mediaType}`);
  };

  const handleDetails = (e) => {
    e.stopPropagation();
    navigate(detailsPath);
  };

  const handleToggleWatchlist = async (e) => {
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      await toggleWatchlist({ ...movie, id: mediaId, mediaType });
    } catch (err) {
      console.error('Watchlist toggle error:', err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={`View details for ${title}`}
      className={`group relative rounded-lg overflow-hidden bg-[#19232D] border border-white/10 shadow-lg cursor-pointer transition-all duration-300 hover:scale-[1.05] hover:z-20 hover:border-[#00A8E1]/60 hover:shadow-2xl hover:shadow-black/70 focus:outline-none focus:ring-2 focus:ring-[#00A8E1] ${
        fluid
          ? 'w-full aspect-[2/3]'
          : 'w-[155px] sm:w-[185px] md:w-[205px] shrink-0 aspect-[2/3]'
      }`}
    >
      {/* Poster Image or Fallback */}
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#1E2A36] to-[#111820]">
          <Film className="w-10 h-10 text-[#00A8E1] mb-2 opacity-80" />
          <p className="text-xs font-semibold text-white line-clamp-3">
            {title}
          </p>
        </div>
      )}

      {/* Top Left Prime Badge */}
      <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
        <span className="rounded bg-[#0F171E]/85 backdrop-blur-sm border border-white/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00A8E1]">
          {mediaType === 'tv' ? 'Series' : 'Prime'}
        </span>
      </div>

      {/* Top Right Rating Pill */}
      <div className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 rounded bg-[#0F171E]/85 backdrop-blur-sm px-1.5 py-0.5 text-[11px] font-semibold text-white">
        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
        <span>{formatRating(voteAverage)}</span>
      </div>

      {/* Continue Watching Progress Bar */}
      {progress && progress.progressPercent > 0 && (
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#0F171E]/90 px-2.5 pt-1.5 pb-2">
          <div className="flex items-center justify-between text-[10px] text-[#AAB4BE] mb-1">
            <span className="truncate font-medium text-white">Resume</span>
            <span>{progress.progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#00A8E1] rounded-full"
              style={{ width: `${progress.progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Hover Dark Information Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-[#0F171E] via-[#0F171E]/85 to-transparent p-3.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-250">
        <div className="space-y-2">
          <h3 className="font-display text-sm font-bold text-white line-clamp-2 leading-snug">
            {title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#AAB4BE]">
            <span className="inline-flex items-center gap-0.5 text-white font-semibold">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              {formatRating(voteAverage)}
            </span>
            <span>{formatYear(releaseDate)}</span>
            {genres.length > 0 && (
              <span className="truncate text-[#00A8E1] font-medium">
                {genres.join(' · ')}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 pt-1">
            <button
              type="button"
              onClick={handleWatchNow}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded bg-[#00A8E1] hover:bg-[#0092C4] text-white px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Watch
            </button>

            <button
              type="button"
              onClick={handleDetails}
              title="More Details"
              aria-label={`More details for ${title}`}
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#19232D] hover:bg-[#293847] border border-white/20 text-white transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleToggleWatchlist}
              disabled={busy}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              aria-label={
                inWatchlist
                  ? `Remove ${title} from watchlist`
                  : `Add ${title} to watchlist`
              }
              className={`inline-flex items-center justify-center w-8 h-8 rounded border transition-colors cursor-pointer ${
                inWatchlist
                  ? 'bg-[#00A8E1]/25 border-[#00A8E1] text-[#00A8E1]'
                  : 'bg-[#19232D] hover:bg-[#293847] border-white/20 text-white'
              }`}
            >
              {inWatchlist ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
