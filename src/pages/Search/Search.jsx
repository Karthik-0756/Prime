import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Film, Tv } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SearchBar from '../../components/SearchBar/SearchBar';
import MovieCard from '../../components/MovieCard/MovieCard';
import useDebounce from '../../hooks/useDebounce';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  searchCatalog,
  getMoviesByCategory,
} from '../../services/mediaService';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query.trim(), 200);
  const [filterType, setFilterType] = useState('all');

  const { getItemProgress } = useWatchlist();
  const trendingFallback = useMemo(
    () => [
      ...getMoviesByCategory('Trending'),
      ...getMoviesByCategory('Popular Movies'),
    ],
    []
  );

  useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    if (paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const results = useMemo(() => {
    if (!debouncedQuery) return [];
    return searchCatalog(debouncedQuery);
  }, [debouncedQuery]);

  const filteredResults = results.filter((item) => {
    if (filterType === 'all') return true;
    return item.mediaType === filterType;
  });

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleClear = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <div className="space-y-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Search Movies &amp; TV Shows
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              onSubmit={(val) => handleQueryChange(val)}
              onClear={handleClear}
              placeholder="Search by title, genre, actor, or director..."
              autoFocus
              className="flex-1 max-w-2xl"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-md bg-[#19232D] hover:bg-[#243240] border border-white/15 px-4 py-2.5 text-sm font-semibold text-[#AAB4BE] hover:text-white transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>

          {debouncedQuery && (
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: 'All Results', icon: SearchIcon },
                { key: 'movie', label: 'Movies', icon: Film },
                { key: 'tv', label: 'TV Shows', icon: Tv },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterType(tab.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      filterType === tab.key
                        ? 'bg-[#00A8E1] border-[#00A8E1] text-white'
                        : 'bg-[#19232D] border-white/15 text-[#AAB4BE] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {debouncedQuery ? (
          filteredResults.length === 0 ? (
            <div className="rounded-xl bg-[#19232D] border border-white/10 p-12 text-center space-y-3">
              <SearchIcon className="w-10 h-10 text-[#AAB4BE] mx-auto" />
              <h2 className="font-display text-xl font-bold text-white">
                No results found for &ldquo;{debouncedQuery}&rdquo;
              </h2>
              <p className="text-sm text-[#AAB4BE]">
                Try searching for another movie title, genre (e.g. Sci-Fi,
                Horror), actor, or director.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-2 rounded-md bg-[#00A8E1] hover:bg-[#0092C4] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-sm text-[#AAB4BE]">
                Showing {filteredResults.length} results for{' '}
                <span className="text-white font-semibold">
                  &ldquo;{debouncedQuery}&rdquo;
                </span>
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filteredResults.map((item) => (
                  <MovieCard
                    key={`${item.mediaType}-${item.id}`}
                    movie={item}
                    fluid
                    progress={getItemProgress(item.id, item.mediaType)}
                  />
                ))}
              </div>
            </div>
          )
        ) : (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Popular &amp; Trending Picks
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {trendingFallback.map((item) => (
                <MovieCard
                  key={`${item.mediaType}-${item.id}`}
                  movie={item}
                  fluid
                  progress={getItemProgress(item.id, item.mediaType)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
