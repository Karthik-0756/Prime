import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo/BrandLogo';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#0B1117] text-[#AAB4BE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <BrandLogo size="sm" />
          <p className="text-xs text-[#AAB4BE] text-center md:text-left">
            StreamPrime — Curated Movies, Originals &amp; Series Showcase.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium">
          <Link to="/" className="hover:text-[#00A8E1] transition-colors">
            Home
          </Link>
          <Link to="/movies" className="hover:text-[#00A8E1] transition-colors">
            Movies
          </Link>
          <Link
            to="/tv-shows"
            className="hover:text-[#00A8E1] transition-colors"
          >
            TV Shows
          </Link>
          <Link
            to="/categories"
            className="hover:text-[#00A8E1] transition-colors"
          >
            Categories
          </Link>
          <Link to="/search" className="hover:text-[#00A8E1] transition-colors">
            Search
          </Link>
          <Link
            to="/watchlist"
            className="hover:text-[#00A8E1] transition-colors"
          >
            My Stuff
          </Link>
        </nav>

        <p className="text-xs">
          &copy; {new Date().getFullYear()} StreamPrime
        </p>
      </div>
    </footer>
  );
}
