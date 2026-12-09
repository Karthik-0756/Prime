export function FullScreenLoader({ message = 'Loading StreamPrime...' }) {
  return (
    <div className="min-h-screen bg-[#0F171E] flex flex-col items-center justify-center gap-4 px-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-[#19232D]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#00A8E1] animate-spin" />
      </div>
      <p className="text-sm font-medium text-[#AAB4BE] tracking-wide">
        {message}
      </p>
    </div>
  );
}

export function CardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="aspect-[2/3] rounded-lg bg-[#19232D] animate-pulse border border-white/5"
        />
      ))}
    </div>
  );
}

export function RowSkeleton() {
  return (
    <div className="space-y-3 px-4 sm:px-8 lg:px-12 py-4">
      <div className="h-6 w-48 rounded bg-[#19232D] animate-pulse" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div
            key={idx}
            className="w-[155px] sm:w-[185px] md:w-[210px] shrink-0 aspect-[2/3] rounded-lg bg-[#19232D] animate-pulse border border-white/5"
          />
        ))}
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative w-full h-[68vh] min-h-[460px] max-h-[760px] bg-[#19232D] animate-pulse overflow-hidden">
      <div className="absolute bottom-16 left-6 sm:left-12 space-y-4 max-w-xl">
        <div className="h-5 w-32 rounded bg-[#222E3A]" />
        <div className="h-12 w-80 sm:w-[440px] rounded bg-[#222E3A]" />
        <div className="h-4 w-72 sm:w-96 rounded bg-[#222E3A]" />
        <div className="flex gap-3 pt-2">
          <div className="h-12 w-36 rounded-md bg-[#222E3A]" />
          <div className="h-12 w-36 rounded-md bg-[#222E3A]" />
        </div>
      </div>
    </div>
  );
}
