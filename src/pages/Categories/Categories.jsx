import { Link } from 'react-router-dom';
import { LayoutGrid, ArrowRight } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { BROWSE_CATEGORIES } from '../../utils/constants';
import { getMoviesByCategory } from '../../services/mediaService';

export default function Categories() {
  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <LayoutGrid className="w-7 h-7 text-[#00A8E1]" />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Browse Categories
            </h1>
            <p className="text-sm text-[#AAB4BE]">
              Jump straight into our curated movie collections.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BROWSE_CATEGORIES.map((category) => {
            const count = getMoviesByCategory(category.id).length;
            return (
              <Link
                key={category.id}
                to={`/movies?category=${encodeURIComponent(category.id)}`}
                className="group rounded-xl bg-gradient-to-br from-[#19232D] to-[#121B24] border border-white/10 hover:border-[#00A8E1]/60 p-6 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-white group-hover:text-[#00A8E1] transition-colors">
                      {category.name}
                    </h2>
                    <span className="rounded-full bg-[#0F171E] border border-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#AAB4BE]">
                      {count} movies
                    </span>
                  </div>
                  <p className="text-sm text-[#AAB4BE] mt-2 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A8E1]">
                  Explore {category.name}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
