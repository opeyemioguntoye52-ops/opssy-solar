interface BrandMarkProps {
  className?: string;
}

/**
 * Geometric half-sun horizon emblem echoing the attached reference layout.
 */
export function BrandMark({ className = 'h-6 w-8 text-white' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 21H38" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M11 21C11 16.0294 15.0294 12 20 12C24.9706 12 29 16.0294 29 21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M20 3V8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M12.5 5.5L15 9.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M27.5 5.5L25 9.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M6.8 11.2L10.3 13.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M33.2 11.2L29.7 13.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
