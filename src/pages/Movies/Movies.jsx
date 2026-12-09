import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Film } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import MovieCard from '../../components/MovieCard/MovieCard';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getAllMovies,
  getMoviesByCategory,
  getMoviesByGenre,
  getMovieCategories,
  getMovieGenres,
} from '../../services/mediaService';

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';
  const activeGenre = searchParams.get('genre') || '';

  const { getItemProgress } = useWatchlist();
  const categories = getMovieCategories();
  const genres = getMovieGenres();

  const movies = useMemo(() => {
    if (activeCategory) return getMoviesByCategory(activeCategory);
    if (activeGenre) return getMoviesByGenre(activeGenre);
    return getAllMovies();
  }, [activeCategory, activeGenre]);

  const selectCategory = (cat) => {
    if (!cat) {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const selectGenre = (genreName) => {
    if (!genreName) {
      setSearchParams({});
    } else {
      setSearchParams({ genre: genreName });
    }
  };

  const heading = activeCategory
    ? `${activeCategory}`
    : activeGenre
      ? `${activeGenre} Movies`
      : 'All Movies';

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Film className="w-7 h-7 text-[#00A8E1]" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {heading}
            </h1>
            <span className="text-xs font-semibold text-[#AAB4BE] bg-[#19232D] px-2.5 py-1 rounded-full border border-white/10">
              {movies.length} titles
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectCategory('')}
              className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                !activeCategory && !activeGenre
                  ? 'bg-[#00A8E1] text-white'
                  : 'bg-[#19232D] text-[#AAB4BE] hover:text-white border border-white/10'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => selectCategory(cat)}
                className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#00A8E1] text-white'
                    : 'bg-[#19232D] text-[#AAB4BE] hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Genre Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => selectGenre('')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
              !activeGenre && !activeCategory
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

        {movies.length === 0 ? (
          <p className="text-sm text-[#AAB4BE]">
            No movies found for this filter.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                fluid
                progress={getItemProgress(movie.id, 'movie')}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
