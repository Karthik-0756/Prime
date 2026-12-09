import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, Film, PlayCircle, Play } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import MovieCard from '../../components/MovieCard/MovieCard';
import { CardSkeleton } from '../../components/Loading/Loading';
import { useWatchlist } from '../../context/WatchlistContext';
import { formatDurationTime } from '../../utils/formatters';

export default function Watchlist() {
  const navigate = useNavigate();
  const {
    watchlist,
    continueWatching,
    loading,
    removeWatchlistItem,
    removeProgressItem,
    getItemProgress,
  } = useWatchlist();
  const [filter, setFilter] = useState('all');

  const filteredItems = watchlist.filter((item) => {
    if (filter === 'all') return true;
    return item.mediaType === filter;
  });

  const handleRemove = (mediaId, mediaType) => {
    removeWatchlistItem(mediaId, mediaType);
  };

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-12">
        {/* Continue Watching Section */}
        {continueWatching.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <PlayCircle className="w-7 h-7 text-[#00A8E1]" />
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Continue Watching
                </h2>
                <p className="text-xs sm:text-sm text-[#AAB4BE]">
                  Pick up right where you left off
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
              {continueWatching.map((item) => (
                <div
                  key={`cw-${item.mediaType}-${item.mediaId}`}
                  className="space-y-2"
                >
                  <MovieCard movie={item} fluid progress={item} />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/watch/${item.mediaId}?type=${item.mediaType}`)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-md bg-[#00A8E1] hover:bg-[#0092C4] py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      {formatDurationTime(item.currentTime)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        removeProgressItem(item.mediaId, item.mediaType)
                      }
                      aria-label={`Remove ${item.title} from continue watching`}
                      title="Remove from Continue Watching"
                      className="inline-flex items-center justify-center rounded-md bg-[#19232D] hover:bg-red-500/20 border border-white/10 px-2.5 py-1.5 text-[#AAB4BE] hover:text-red-300 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Watchlist Section */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Bookmark className="w-7 h-7 text-[#00A8E1]" />
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold">
                  My Stuff &amp; Watchlist
                </h1>
                <p className="text-xs sm:text-sm text-[#AAB4BE]">
                  Saved movies and series stored locally in your browser
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {[
                { key: 'all', label: `All (${watchlist.length})` },
                {
                  key: 'movie',
                  label: `Movies (${watchlist.filter((i) => i.mediaType === 'movie').length})`,
                },
                {
                  key: 'tv',
                  label: `TV Shows (${watchlist.filter((i) => i.mediaType === 'tv').length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    filter === tab.key
                      ? 'bg-[#00A8E1] text-white'
                      : 'bg-[#19232D] text-[#AAB4BE] hover:text-white border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <CardSkeleton count={8} />
          ) : filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-[#19232D] border border-white/10 p-12 text-center space-y-4 max-w-xl mx-auto my-10">
              <div className="w-14 h-14 rounded-full bg-[#00A8E1]/15 text-[#00A8E1] flex items-center justify-center mx-auto">
                <Film className="w-7 h-7" />
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                Your Watchlist is Empty
              </h2>
              <p className="text-sm text-[#AAB4BE]">
                Add movies and TV shows to your Watchlist so you can easily find
                them whenever you&apos;re ready to watch.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <Link
                  to="/movies"
                  className="rounded-md bg-[#00A8E1] hover:bg-[#0092C4] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Explore Movies
                </Link>
                <Link
                  to="/tv-shows"
                  className="rounded-md bg-[#0F171E] hover:bg-[#222E3A] border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Explore TV Shows
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
              {filteredItems.map((item) => (
                <div
                  key={`${item.mediaType}-${item.mediaId}`}
                  className="space-y-2"
                >
                  <MovieCard
                    movie={item}
                    fluid
                    progress={getItemProgress(item.mediaId, item.mediaType)}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(item.mediaId, item.mediaType)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#19232D] hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 py-1.5 text-xs font-medium text-[#AAB4BE] hover:text-red-300 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
