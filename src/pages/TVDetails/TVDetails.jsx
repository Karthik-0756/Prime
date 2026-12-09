import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Play,
  Youtube,
  Plus,
  Check,
  ArrowLeft,
  Star,
  Calendar,
  Tv,
  User,
} from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import MovieRow from '../../components/MovieRow/MovieRow';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getTVById,
  getTVSeasonEpisodes,
  getBackdropUrl,
  getPosterUrl,
  getProfileUrl,
  pickOfficialTrailer,
} from '../../services/mediaService';
import { formatRating, formatRuntime } from '../../utils/formatters';

export default function TVDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trailerRef = useRef(null);
  const { isInWatchlist, toggleWatchlist, getItemProgress } = useWatchlist();
  const [watchlistBusy, setWatchlistBusy] = useState(false);

  const show = getTVById(id);
  const firstSeasonNum =
    show?.seasons?.find((s) => s.season_number >= 1)?.season_number || 1;
  const [selectedSeason, setSelectedSeason] = useState(firstSeasonNum);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (show?.seasons?.length) {
      setSelectedSeason(show.seasons[0].season_number);
    }
  }, [id, show?.seasons]);

  if (!show) {
    return (
      <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
        <Header />
        <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">
            TV Show Not Available
          </h1>
          <p className="text-sm text-[#AAB4BE]">
            We could not find details for this TV series.
          </p>
          <button
            type="button"
            onClick={() => navigate('/tv-shows')}
            className="inline-flex items-center gap-2 rounded-md bg-[#00A8E1] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to TV Shows
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(show.backdrop_path);
  const posterUrl = getPosterUrl(show.poster_path);
  const trailer = pickOfficialTrailer(show.videos);
  const cast = (show.credits?.cast || []).slice(0, 12);
  const seasons = (show.seasons || []).filter((s) => s.season_number >= 1);
  const episodes = getTVSeasonEpisodes(show.id, selectedSeason);
  const inWatchlist = isInWatchlist(show.id, 'tv');
  const savedProgress = getItemProgress(show.id, 'tv');

  const handleToggleWatchlist = async () => {
    if (watchlistBusy) return;
    setWatchlistBusy(true);
    try {
      await toggleWatchlist({ ...show, mediaType: 'tv' });
    } finally {
      setWatchlistBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Details */}
        <section className="relative overflow-hidden border-b border-white/10">
          {backdropUrl ? (
            <img
              src={backdropUrl}
              alt={show.title}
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
              onClick={() => navigate('/tv-shows')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#AAB4BE] hover:text-white mb-8 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to TV Shows
            </button>

            <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="md:col-span-4 lg:col-span-3 max-w-[280px] mx-auto md:mx-0 w-full">
                <div className="aspect-[2/3] rounded-xl overflow-hidden bg-[#19232D] border border-white/15 shadow-2xl">
                  {posterUrl ? (
                    <img
                      src={posterUrl}
                      alt={show.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <Tv className="w-12 h-12 text-[#00A8E1] mb-2" />
                      <p className="text-sm font-semibold">{show.title}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9 space-y-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00A8E1]">
                    <span className="w-2 h-2 rounded-full bg-[#00A8E1]" />
                    StreamPrime Series
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                    {show.title}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#D3DCE6]">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#19232D] border border-white/15 px-2.5 py-1 font-bold text-white">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    {formatRating(show.vote_average)} / 10
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#00A8E1]" />
                    Premiered: {show.release_date || 'N/A'}
                  </span>
                  <span className="rounded bg-[#19232D] border border-white/15 px-2.5 py-1 text-xs font-semibold">
                    {show.number_of_seasons} Season
                    {show.number_of_seasons === 1 ? '' : 's'} &bull;{' '}
                    {show.number_of_episodes} Episodes
                  </span>
                </div>

                {show.genres?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {show.genres.map((genre) => (
                      <Link
                        key={genre.id}
                        to={`/tv-shows?genre=${encodeURIComponent(genre.name)}`}
                        className="rounded-full bg-[#19232D] hover:bg-[#00A8E1]/20 border border-white/15 hover:border-[#00A8E1] px-3.5 py-1 text-xs font-semibold text-white transition-colors"
                      >
                        {genre.name}
                      </Link>
                    ))}
                  </div>
                )}

                <p className="text-sm sm:text-base text-[#D3DCE6] leading-relaxed max-w-3xl">
                  {show.overview || 'No series overview is available.'}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/watch/${show.id}?type=tv`)}
                    className="inline-flex items-center gap-2.5 rounded-md bg-white hover:bg-[#00A8E1] text-[#0F171E] hover:text-white px-6 py-3 text-sm sm:text-base font-bold shadow-xl transition-all cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    {savedProgress?.progressPercent > 0
                      ? `Resume (${savedProgress.progressPercent}%)`
                      : 'Watch Now'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      trailerRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      })
                    }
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
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seasons & Episodes */}
        {seasons.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Episodes
              </h2>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="season-select"
                  className="text-sm text-[#AAB4BE]"
                >
                  Season:
                </label>
                <select
                  id="season-select"
                  value={selectedSeason}
                  onChange={(e) => setSelectedSeason(Number(e.target.value))}
                  className="rounded-md bg-[#19232D] border border-white/20 px-3 py-2 text-sm font-semibold text-white focus:outline-none focus:border-[#00A8E1]"
                >
                  {seasons.map((s) => (
                    <option key={s.id} value={s.season_number}>
                      {s.name || `Season ${s.season_number}`} ({s.episode_count}{' '}
                      episodes)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {episodes.length === 0 ? (
              <p className="text-sm text-[#AAB4BE]">
                No episode details available for this season.
              </p>
            ) : (
              <div className="space-y-3">
                {episodes.map((ep) => {
                  const stillUrl = getBackdropUrl(ep.still_path);
                  return (
                    <div
                      key={ep.id}
                      className="rounded-xl bg-[#19232D] border border-white/10 hover:border-[#00A8E1]/50 p-4 flex flex-col sm:flex-row gap-4 transition-colors"
                    >
                      <div className="sm:w-52 aspect-video rounded-lg overflow-hidden bg-[#0F171E] shrink-0 relative">
                        {stillUrl ? (
                          <img
                            src={stillUrl}
                            alt={ep.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#AAB4BE]">
                            <Tv className="w-8 h-8" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-white">
                              {ep.episode_number}. {ep.name}
                            </h3>
                            <span className="text-xs text-[#AAB4BE]">
                              {ep.air_date || 'TBA'}
                              {ep.runtime
                                ? ` · ${formatRuntime(ep.runtime)}`
                                : ''}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#AAB4BE] mt-1.5 line-clamp-2">
                            {ep.overview || 'Episode synopsis unavailable.'}
                          </p>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/watch/${show.id}?type=tv`)
                            }
                            className="inline-flex items-center gap-1.5 rounded bg-[#00A8E1]/15 hover:bg-[#00A8E1] text-[#00A8E1] hover:text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Watch Episode
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Official Trailer */}
        <section
          ref={trailerRef}
          className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8"
        >
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
            Official Trailer
          </h2>
          {trailer ? (
            <div className="max-w-4xl aspect-video rounded-xl overflow-hidden border border-white/15 bg-black shadow-2xl">
              <iframe
                title={`${show.title} Official Trailer`}
                src={`https://www.youtube.com/embed/${trailer.key}?rel=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-xl bg-[#19232D] border border-white/10 p-6 text-sm text-[#AAB4BE]">
              No official YouTube trailer is listed for this series.
            </div>
          )}
        </section>

        {/* Cast */}
        {cast.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
              Cast
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {cast.map((person) => {
                const avatar = getProfileUrl(person.profile_path);
                return (
                  <div
                    key={person.id || person.name}
                    className="rounded-lg bg-[#19232D] border border-white/10 overflow-hidden"
                  >
                    <div className="aspect-[3/4] bg-[#0F171E] flex items-center justify-center">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={person.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-[#AAB4BE]/40" />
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

        {show.similar?.length > 0 && (
          <MovieRow
            title="More TV Shows"
            items={show.similar}
            getProgressForItem={getItemProgress}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
