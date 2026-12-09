import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WatchlistProvider } from './context/WatchlistContext';

import Home from './pages/Home/Home';
import Movies from './pages/Movies/Movies';
import TVShows from './pages/TVShows/TVShows';
import LiveTV from './pages/LiveTV/LiveTV';
import Categories from './pages/Categories/Categories';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import TVDetails from './pages/TVDetails/TVDetails';
import Search from './pages/Search/Search';
import Watchlist from './pages/Watchlist/Watchlist';
import Player from './pages/Player/Player';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/tv-shows" element={<TVShows />} />
      <Route path="/live-tv" element={<LiveTV />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/tv/:id" element={<TVDetails />} />
      <Route path="/watch/:id" element={<Player />} />
      <Route path="/search" element={<Search />} />
      <Route path="/watchlist" element={<Watchlist />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <AppRoutes />
      </WatchlistProvider>
    </BrowserRouter>
  );
}
