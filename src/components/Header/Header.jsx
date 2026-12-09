import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Bookmark,
  Menu,
  X,
  ChevronDown,
  Tv,
  Film,
  Home,
  LayoutGrid,
} from 'lucide-react';
import { useWatchlist } from '../../context/WatchlistContext';
import BrandLogo from '../BrandLogo/BrandLogo';
import SearchBar from '../SearchBar/SearchBar';
import { BROWSE_CATEGORIES } from '../../utils/constants';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/movies', label: 'Movies', icon: Film },
  { to: '/tv-shows', label: 'TV Shows', icon: Tv },
  { to: '/categories', label: 'Categories', icon: LayoutGrid },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/watchlist', label: 'My Stuff', icon: Bookmark },
];

export default function Header() {
  const { watchlist } = useWatchlist();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const categoryRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (q) => {
    const trimmed = q.trim();
    if (!trimmed) {
      navigate('/search');
    } else {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0F171E]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo + Navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link to="/" aria-label="StreamPrime Home" className="shrink-0">
            <BrandLogo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              if (item.label === 'Categories') {
                return (
                  <div
                    key={item.to}
                    ref={categoryRef}
                    className="relative"
                    onMouseEnter={() => setCategoriesOpen(true)}
                    onMouseLeave={() => setCategoriesOpen(false)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-white bg-white/10'
                            : 'text-[#AAB4BE] hover:text-white hover:bg-white/5'
                        }`
                      }
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </NavLink>

                    {categoriesOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[360px]">
                        <div className="rounded-xl bg-[#19232D] border border-white/15 shadow-2xl p-4 grid grid-cols-2 gap-1.5">
                          {BROWSE_CATEGORIES.map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/movies?category=${encodeURIComponent(cat.id)}`}
                              onClick={() => setCategoriesOpen(false)}
                              className="px-3 py-2 rounded-md text-xs font-medium text-[#AAB4BE] hover:text-white hover:bg-[#00A8E1]/15 transition-colors"
                            >
                              {cat.name}
                            </Link>
                          ))}
                          <Link
                            to="/categories"
                            onClick={() => setCategoriesOpen(false)}
                            className="col-span-2 mt-1 pt-2 border-t border-white/10 text-center text-xs font-semibold text-[#00A8E1] hover:underline"
                          >
                            Explore All Categories &rarr;
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-[#AAB4BE] hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                  {item.to === '/watchlist' && watchlist.length > 0 && (
                    <span className="ml-0.5 rounded-full bg-[#00A8E1]/20 px-1.5 py-0.2 text-[11px] font-bold text-[#00A8E1]">
                      {watchlist.length}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Right: Quick Search & My Stuff */}
        <div className="flex items-center gap-2 sm:gap-3">
          {searchOpen ? (
            <div className="hidden sm:flex items-center gap-2 w-64 md:w-80">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleSearchSubmit}
                onClear={() => setSearchQuery('')}
                autoFocus
                className="w-full"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search bar"
                className="p-2 text-[#AAB4BE] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-[#AAB4BE] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          {/* Mobile direct search button */}
          <button
            type="button"
            onClick={() => navigate('/search')}
            aria-label="Search"
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#AAB4BE] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* My Stuff Quick Button */}
          <Link
            to="/watchlist"
            aria-label="My Stuff Watchlist"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#19232D] hover:bg-[#243240] border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#00A8E1]" />
            <span>My Stuff</span>
            {watchlist.length > 0 && (
              <span className="rounded-full bg-[#00A8E1] px-1.5 py-0.2 text-[10px] font-bold text-white">
                {watchlist.length}
              </span>
            )}
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md text-[#AAB4BE] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0F171E] px-4 py-4 space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleSearchSubmit}
            onClear={() => setSearchQuery('')}
          />

          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#00A8E1]/20 text-white border border-[#00A8E1]/40'
                        : 'bg-[#19232D] text-[#AAB4BE] hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-[#00A8E1]" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
