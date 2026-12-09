import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Play,
  Youtube,
  Plus,
  Check,
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  Globe,
  TrendingUp,
  Film,
} from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import MovieRow from '../../components/MovieRow/MovieRow';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getMovieById,
  getBackdropUrl,
  getPosterUrl,
  getProfileUrl,
  pickOfficialTrailer,
} from '../../services/mediaService';
import { formatRuntime, formatRating } from '../../utils/formatters';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trailerRef = useRef(null);
  const { isInWatchlist, toggleWatchlist, getItemProgress } = useWatchlist();
  const [watchlistBusy, setWatchlistBusy] = useState(false);

  const movie = getMovieById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
        <Header />
        <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">
            Movie Not Available
          </h1>
          <p className="text-sm text-[#AAB4BE]">
            We could not find details for this movie in our catalog.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-md bg-[#00A8E1] hover:bg-[#0092C4] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path);
  const trailer = pickOfficialTrailer(movie.videos);
  const director = movie.credits?.crew?.find((c) => c.job === 'Director');
  const cast = (movie.credits?.cast || []).slice(0, 12);
  const inWatchlist = isInWatchlist(movie.id, 'movie');
  const savedProgress = getItemProgress(movie.id, 'movie');

  const handleToggleWatchlist = async () => {
    if (watchlistBusy) return;
    setWatchlistBusy(true);
    try {
      await toggleWatchlist({ ...movie, mediaType: 'movie' });
    } finally {
      setWatchlistBusy(false);
    }
  };

  const handlePlayTrailer = () => {
    if (trailerRef.current) {
      trailerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      navigate(`/watch/${movie.id}?type=movie&mode=trailer`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Cinematic Backdrop Header */}
        <section className="relative overflow-hidden border-b border-white/10">
          {backdropUrl ? (
            <img
              src={backdropUrl}
              alt={movie.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#19232D] to-[#0F171E]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F171E] via-[#0F171E]/90 to-[#0F171E]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F171E] via-transparent to-[#0F171E]/40" />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-14">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#AAB4BE] hover:text-white mb-8 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>

            <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: Movie Poster */}
              <div className="md:col-span-4 lg:col-span-3 max-w-[280px] mx-auto md:mx-0 w-full">
                <div className="aspect-[2/3] rounded-xl overflow-hidden bg-[#19232D] border border-white/15 shadow-2xl">
                  {posterUrl ? (
                    <img
                      src={posterUrl}
                      alt={movie.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <Film className="w-12 h-12 text-[#00A8E1] mb-2" />
                      <p className="text-sm font-semibold">{movie.title}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Movie Info */}
              <div className="md:col-span-8 lg:col-span-9 space-y-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00A8E1]">
                    <span className="w-2 h-2 rounded-full bg-[#00A8E1]" />
                    Included with StreamPrime &bull; {movie.category}
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                    {movie.title}
                  </h1>
                </div>

                {/* Metadata Badges */}
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#D3DCE6]">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#19232D] border border-white/15 px-2.5 py-1 font-bold text-white">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    {formatRating(movie.vote_average)} / 10
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#00A8E1]" />
                    {movie.year || movie.release_date || 'N/A'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#00A8E1]" />
                    {formatRuntime(movie.runtime)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 uppercase">
                    <Globe className="w-4 h-4 text-[#00A8E1]" />
                    {movie.original_language || 'EN'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#00A8E1]" />
                    Popularity: {Math.round(movie.popularity || 0)}
                  </span>
                </div>

                {/* Genres */}
                {movie.genres?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.map((genre) => (
                      <Link
                        key={genre.id}
                        to={`/movies?genre=${encodeURIComponent(genre.name)}`}
                        className="rounded-full bg-[#19232D] hover:bg-[#00A8E1]/20 border border-white/15 hover:border-[#00A8E1] px-3.5 py-1 text-xs font-semibold text-white transition-colors"
                      >
                        {genre.name}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Overview */}
                <p className="text-sm sm:text-base text-[#D3DCE6] leading-relaxed max-w-3xl">
                  {movie.overview || 'No synopsis is available for this title.'}
                </p>

                {/* Director & Top Cast Summary */}
                <div className="grid sm:grid-cols-2 gap-4 pt-1 text-sm max-w-3xl">
                  {director && (
                    <div>
                      <span className="text-[#AAB4BE] block text-xs uppercase tracking-wider">
                        Director
                      </span>
                      <span className="font-semibold text-white">
                        {director.name}
                      </span>
                    </div>
                  )}
                  {cast.length > 0 && (
                    <div>
                      <span className="text-[#AAB4BE] block text-xs uppercase tracking-wider">
                        Starring
                      </span>
                      <span className="font-semibold text-white">
                        {cast
                          .slice(0, 4)
                          .map((c) => c.name)
                          .join(', ')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/watch/${movie.id}?type=movie`)}
                    className="inline-flex items-center gap-2.5 rounded-md bg-white hover:bg-[#00A8E1] text-[#0F171E] hover:text-white px-6 py-3 text-sm sm:text-base font-bold shadow-xl transition-all cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    {savedProgress?.progressPercent > 0
                      ? `Resume (${savedProgress.progressPercent}%)`
                      : 'Watch Now'}
                  </button>

                  <button
                    type="button"
                    onClick={handlePlayTrailer}
                    className="inline-flex items-center gap-2 rounded-md bg-[#19232D] hover:bg-[#243240] border border-white/20 text-white px-5 py-3 text-sm sm:text-base font-semibold transition-all cursor-pointer"
                  >
                    <Youtube className="w-5 h-5 text-[#00A8E1]" />
                    Play Trailer
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleWatchlist}
                    disabled={watchlistBusy}
                    className={`inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                      inWatchlist
                        ? 'bg-[#00A8E1]/20 border-[#00A8E1] text-[#00A8E1]'
                        : 'bg-[#19232D] hover:bg-[#243240] border-white/20 text-white'
                    }`}
                  >
                    {inWatchlist ? (
                      <>
                        <Check className="w-5 h-5" />
                        In Watchlist
                      </>
                    ) : (
                      <>
                        <Plus className="w-5 h-5" />
                        Add to Watchlist
                      </>
                    )}
                  </button>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-md bg-transparent hover:bg-white/5 border border-white/15 text-[#AAB4BE] hover:text-white px-4 py-3 text-sm font-semibold transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Trailer Section */}
        <section
          ref={trailerRef}
          className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10"
        >
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
            Official Trailer
          </h2>
          {trailer ? (
            <div className="max-w-4xl aspect-video rounded-xl overflow-hidden border border-white/15 bg-black shadow-2xl">
              <iframe
                title={`${movie.title} Official Trailer`}
                src={`https://www.youtube.com/embed/${trailer.key}?rel=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-xl bg-[#19232D] border border-white/10 p-6 text-sm text-[#AAB4BE]">
              Official trailer unavailable. You can still open the{' '}
              <Link
                to={`/watch/${movie.id}?type=movie`}
                className="text-[#00A8E1] hover:underline font-semibold"
              >
                Watch Now demo player
              </Link>
              .
            </div>
          )}
        </section>

        {/* Cast & Crew */}
        {cast.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
              Cast &amp; Crew
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {cast.map((person) => {
                const avatar = getProfileUrl(person.profile_path);
                const initials = person.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <div
                    key={person.id || person.name}
                    className="rounded-lg bg-[#19232D] border border-white/10 overflow-hidden"
                  >
                    <div className="aspect-[3/4] bg-gradient-to-br from-[#1C2A38] to-[#0F171E] flex items-center justify-center">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={person.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="w-16 h-16 rounded-full bg-[#00A8E1]/15 border border-[#00A8E1]/40 text-[#00A8E1] font-display text-xl font-bold flex items-center justify-center">
                          {initials}
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold text-white truncate">
                        {person.name}
                      </p>
                      <p className="text-xs text-[#AAB4BE] truncate mt-0.5">
                        {person.character || 'Cast'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Similar Movies */}
        {movie.similar?.length > 0 && (
          <MovieRow
            title="Similar Movies"
            items={movie.similar}
            getProgressForItem={getItemProgress}
          />
        )}

        {/* Recommended Movies */}
        {movie.recommendations?.length > 0 && (
          <MovieRow
            title="Recommended Movies"
            items={movie.recommendations}
            getProgressForItem={getItemProgress}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
