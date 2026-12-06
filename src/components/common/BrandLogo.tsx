interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const sizes = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-12 w-12',
  };

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="2"
          stroke="#B39458"
          strokeWidth="1.5"
        />
        <rect
          x="7"
          y="7"
          width="50"
          height="50"
          rx="1"
          stroke="#B39458"
          strokeWidth="0.75"
          strokeOpacity="0.6"
        />
        {/* Minimal botanical crest + T monogram in Antique Gold */}
        <path
          d="M19 21H45M32 21V45"
          stroke="#B39458"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M25 45C27.5 40 30 37 32 34C34 37 36.5 40 39 45"
          stroke="#B39458"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="15.5" r="1.5" fill="#B39458" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.26em] text-[#B39458] uppercase">
          TRISHEYA
        </span>
        <span className="mt-0.5 text-[8px] tracking-[0.34em] text-[#B39458]/80 uppercase">
          ATELIER INDIA
        </span>
      </span>
    </span>
  );
}
