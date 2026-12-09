import { useCallback } from 'react';
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Plus,
  Check,
  Info,
  AlertCircle,
} from 'lucide-react';
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getMovieById,
  getTVById,
  getBackdropUrl,
  getPosterUrl,
  pickOfficialTrailer,
} from '../../services/mediaService';
import { SAMPLE_STREAMS } from '../../utils/constants';
import {
  formatYear,
  formatRating,
  formatRuntime,
  getSampleStreamForId,
} from '../../utils/formatters';

export default function Player() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const mediaType = searchParams.get('type') === 'tv' ? 'tv' : 'movie';
  const initialMode =
    searchParams.get('mode') === 'trailer' ? 'trailer' : 'stream';

  const {
    isInWatchlist,
    toggleWatchlist,
    getItemProgress,
    saveProgress,
  } = useWatchlist();

  const media = mediaType === 'tv' ? getTVById(id) : getMovieById(id);
  const savedProgress = getItemProgress(id, mediaType);

  const handleProgressUpdate = useCallback(
    (currentTime, duration) => {
      if (!media || !duration || duration <= 0) return;
      saveProgress({
        mediaId: Number(id),
        mediaType,
        title: media.title,
        posterPath: media.poster_path || '',
        backdropPath: media.backdrop_path || '',
        releaseDate: media.release_date || '',
        voteAverage: media.vote_average || 0,
        currentTime,
        duration,
      });
    },
    [id, media, mediaType, saveProgress]
  );

  const sampleStream = getSampleStreamForId(id, SAMPLE_STREAMS);
  const trailer = media ? pickOfficialTrailer(media.videos) : null;
  const inWatchlist = isInWatchlist(id, mediaType);
  const detailsUrl = mediaType === 'tv' ? `/tv/${id}` : `/movie/${id}`;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Player Bar */}
      <header className="border-b border-white/10 bg-black/95 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-md bg-[#19232D] hover:bg-[#243240] border border-white/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="font-display text-base sm:text-xl font-bold text-white truncate">
              {media?.title || `StreamPrime Player (#${id})`}
            </h1>
          </div>

          {media && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleWatchlist({ ...media, mediaType })}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  inWatchlist
                    ? 'bg-[#00A8E1]/20 border-[#00A8E1] text-[#00A8E1]'
                    : 'bg-[#19232D] border-white/15 text-white hover:border-[#00A8E1]'
                }`}
              >
                {inWatchlist ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span className="hidden sm:inline">In Watchlist</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Watchlist</span>
                  </>
                )}
              </button>

              <Link
                to={detailsUrl}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#19232D] hover:bg-[#243240] border border-white/15 px-3 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Info className="w-4 h-4 text-[#00A8E1]" />
                <span className="hidden sm:inline">Details</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 space-y-8">
        <VideoPlayer
          title={media?.title || 'StreamPrime Feature'}
          streamUrl={sampleStream.url}
          streamCredit={sampleStream.sourceCredit}
          posterUrl={
            media?.backdrop_path ? getBackdropUrl(media.backdrop_path) : ''
          }
          trailerKey={trailer?.key || null}
          initialMode={initialMode}
          initialTime={savedProgress?.currentTime || 0}
          onProgressUpdate={handleProgressUpdate}
        />

        <div className="rounded-xl bg-[#111820] border border-white/10 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#AAB4BE]">
          <AlertCircle className="w-5 h-5 text-[#00A8E1] shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-white">Playback Notice:</span>{' '}
            Switch between the authorized open-source demo stream (
            {sampleStream.sourceCredit}) with automatic Continue Watching
            progress tracking, or the Official YouTube Trailer above.
          </p>
        </div>

        {/* Movie Info Below Player */}
        {media && (
          <section className="rounded-xl bg-[#0F171E] border border-white/10 p-6 grid md:grid-cols-12 gap-6 items-start">
            {media.poster_path && (
              <div className="md:col-span-3 lg:col-span-2 max-w-[160px]">
                <img
                  src={getPosterUrl(media.poster_path)}
                  alt={media.title}
                  referrerPolicy="no-referrer"
                  className="w-full rounded-lg border border-white/10 shadow-lg"
                />
              </div>
            )}

            <div className="md:col-span-9 lg:col-span-10 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-display text-2xl font-bold text-white">
                  {media.title}
                </h2>
                <span className="inline-flex items-center gap-1 rounded bg-[#19232D] px-2 py-0.5 text-xs font-semibold text-white">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {formatRating(media.vote_average)}
                </span>
                <span className="text-xs text-[#AAB4BE]">
                  {formatYear(media.release_date)}
                </span>
                {media.runtime > 0 && (
                  <span className="text-xs text-[#AAB4BE]">
                    {formatRuntime(media.runtime)}
                  </span>
                )}
              </div>

              {media.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {media.genres.map((g) => (
                    <span
                      key={g.id || g}
                      className="rounded-full bg-[#19232D] border border-white/10 px-3 py-0.5 text-xs text-[#00A8E1] font-medium"
                    >
                      {typeof g === 'string' ? g : g.name}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-sm text-[#D3DCE6] leading-relaxed">
                {media.overview}
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
