import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import MovieRow from '../../components/MovieRow/MovieRow';
import { useWatchlist } from '../../context/WatchlistContext';
import {
  getMoviesByCategory,
  getAllTVShows,
} from '../../services/mediaService';

export default function Home() {
  const { continueWatching, getItemProgress } = useWatchlist();

  const trending = getMoviesByCategory('Trending');
  const popular = getMoviesByCategory('Popular Movies');
  const action = getMoviesByCategory('Action');
  const comedy = getMoviesByCategory('Comedy');
  const romance = getMoviesByCategory('Romance');
  const horror = getMoviesByCategory('Horror');
  const sciFi = getMoviesByCategory('Sci-Fi');
  const popularTV = getAllTVShows();

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroBanner items={trending} />

        <div className="-mt-6 relative z-20 space-y-2 pb-6">
          {/* Continue Watching */}
          {continueWatching.length > 0 ? (
            <MovieRow
              title="Continue Watching"
              items={continueWatching}
              viewAllTo="/watchlist"
              getProgressForItem={getItemProgress}
            />
          ) : (
            <section className="py-4 sm:py-5 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  Continue Watching
                </h2>
              </div>
              <div className="rounded-xl bg-[#19232D]/80 border border-white/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <PlayCircle className="w-9 h-9 text-[#00A8E1] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      No titles in progress yet
                    </p>
                    <p className="text-xs text-[#AAB4BE]">
                      Start watching any movie or show and your playback
                      position will be saved automatically.
                    </p>
                  </div>
                </div>
                <Link
                  to="/movies"
                  className="rounded-md bg-[#00A8E1]/15 hover:bg-[#00A8E1]/25 border border-[#00A8E1]/40 px-4 py-2 text-xs font-semibold text-[#00A8E1] transition-colors shrink-0"
                >
                  Browse Movies
                </Link>
              </div>
            </section>
          )}

          {/* Trending */}
          <MovieRow
            title="Trending"
            items={trending}
            viewAllTo="/movies?category=Trending"
            getProgressForItem={getItemProgress}
          />

          {/* Popular Movies */}
          <MovieRow
            title="Popular Movies"
            items={popular}
            viewAllTo="/movies?category=Popular%20Movies"
            getProgressForItem={getItemProgress}
          />

          {/* Action */}
          <MovieRow
            title="Action"
            items={action}
            viewAllTo="/movies?category=Action"
            getProgressForItem={getItemProgress}
          />

          {/* Comedy */}
          <MovieRow
            title="Comedy"
            items={comedy}
            viewAllTo="/movies?category=Comedy"
            getProgressForItem={getItemProgress}
          />

          {/* Romance */}
          <MovieRow
            title="Romance"
            items={romance}
            viewAllTo="/movies?category=Romance"
            getProgressForItem={getItemProgress}
          />

          {/* Horror */}
          <MovieRow
            title="Horror"
            items={horror}
            viewAllTo="/movies?category=Horror"
            getProgressForItem={getItemProgress}
          />

          {/* Sci-Fi */}
          <MovieRow
            title="Sci-Fi"
            items={sciFi}
            viewAllTo="/movies?category=Sci-Fi"
            getProgressForItem={getItemProgress}
          />

          {/* Popular TV Shows */}
          <MovieRow
            title="Popular TV Shows"
            items={popularTV}
            viewAllTo="/tv-shows"
            getProgressForItem={getItemProgress}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
