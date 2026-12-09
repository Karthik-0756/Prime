import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from '../MovieCard/MovieCard';
import { RowSkeleton } from '../Loading/Loading';

export default function MovieRow({
  title,
  items = [],
  viewAllTo = '',
  loading = false,
  getProgressForItem = null,
}) {
  const rowRef = useRef(null);

  if (loading) {
    return <RowSkeleton />;
  }

  if (!items || items.length === 0) {
    return null;
  }

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    const distance = Math.max(rowRef.current.clientWidth * 0.78, 320);
    rowRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative py-4 sm:py-5 group/row">
      {/* Row Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
            {title}
          </h2>
        </div>

        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="text-xs sm:text-sm font-semibold text-[#00A8E1] hover:text-[#63D2FF] transition-colors inline-flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Scrollable Carousel */}
      <div className="relative max-w-[1440px] mx-auto">
        <button
          type="button"
          onClick={() => scrollRow('left')}
          aria-label={`Scroll ${title} left`}
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-20 items-center justify-center rounded-lg bg-[#0F171E]/85 hover:bg-[#0F171E] text-white border border-white/15 shadow-xl opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-12 py-2 scroll-smooth"
        >
          {items.map((item) => {
            const mediaId = item.id ?? item.mediaId;
            const mediaType =
              item.mediaType ||
              item.media_type ||
              (item.first_air_date ? 'tv' : 'movie');
            const progress = getProgressForItem
              ? getProgressForItem(mediaId, mediaType)
              : item.progressPercent
                ? item
                : null;

            return (
              <MovieCard
                key={`${mediaType}-${mediaId}`}
                movie={item}
                progress={progress}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRow('right')}
          aria-label={`Scroll ${title} right`}
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-20 items-center justify-center rounded-lg bg-[#0F171E]/85 hover:bg-[#0F171E] text-white border border-white/15 shadow-xl opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
