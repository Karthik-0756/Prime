import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tv } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import MovieCard from '../../components/MovieCard/MovieCard';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getAllTVShows,
  getTVShowsByGenre,
  getTVGenres,
} from '../../services/mediaService';

export default function TVShows() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGenre = searchParams.get('genre') || '';

  const { getItemProgress } = useWatchlist();
  const genres = getTVGenres();

  const shows = useMemo(() => {
    if (activeGenre) return getTVShowsByGenre(activeGenre);
    return getAllTVShows();
  }, [activeGenre]);

  const selectGenre = (genreName) => {
    if (!genreName) setSearchParams({});
    else setSearchParams({ genre: genreName });
  };

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Tv className="w-7 h-7 text-[#00A8E1]" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {activeGenre ? `${activeGenre} TV Shows` : 'TV Shows'}
            </h1>
            <span className="text-xs font-semibold text-[#AAB4BE] bg-[#19232D] px-2.5 py-1 rounded-full border border-white/10">
              {shows.length} series
            </span>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => selectGenre('')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
              !activeGenre
                ? 'bg-white text-[#0F171E] border-white'
                : 'bg-[#19232D] text-[#AAB4BE] border-white/15 hover:text-white'
            }`}
          >
            All Genres
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              type="button"
              onClick={() => selectGenre(genre.name)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                activeGenre === genre.name
                  ? 'bg-[#00A8E1] text-white border-[#00A8E1]'
                  : 'bg-[#19232D] text-[#AAB4BE] border-white/15 hover:text-white'
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>

        {shows.length === 0 ? (
          <p className="text-sm text-[#AAB4BE]">
            No TV shows found for this filter.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {shows.map((show) => (
              <MovieCard
                key={show.id}
                movie={show}
                fluid
                progress={getItemProgress(show.id, 'tv')}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
