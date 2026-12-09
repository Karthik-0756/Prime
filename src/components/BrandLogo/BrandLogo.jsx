export default function BrandLogo({ size = 'md', showTag = false }) {
  const sizes = {
    sm: { text: 'text-lg', icon: 'w-6 h-6', arc: 'w-14 h-2.5' },
    md: { text: 'text-xl sm:text-2xl', icon: 'w-7 h-7', arc: 'w-16 h-3' },
    lg: { text: 'text-3xl sm:text-4xl', icon: 'w-9 h-9', arc: 'w-24 h-3.5' },
  };
  const current = sizes[size] || sizes.md;

  return (
    <span className="inline-flex flex-col items-start select-none group">
      <span className="inline-flex items-center gap-2">
        <span className="inline-flex items-center justify-center rounded-md bg-[#00A8E1] p-1 shadow-md shadow-[#00A8E1]/25 group-hover:bg-[#19B5EB] transition-colors">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`${current.icon} text-white`}
            aria-hidden="true"
          >
            <path
              d="M8 6.5L18 12L8 17.5V6.5Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span
          className={`font-display font-extrabold tracking-tight text-white ${current.text}`}
        >
          stream<span className="text-[#00A8E1]">prime</span>
        </span>
        {showTag && (
          <span className="ml-1 rounded bg-[#19232D] border border-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#00A8E1]">
            Original
          </span>
        )}
      </span>
      <svg
        viewBox="0 0 120 14"
        fill="none"
        className={`${current.arc} ml-9 -mt-0.5 text-[#00A8E1]`}
        aria-hidden="true"
      >
        <path
          d="M4 3C36 12 82 12 114 3"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M107 1.5L115.5 3L111 9.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
