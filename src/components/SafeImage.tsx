import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Opssy Solar Installation',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#072463] px-6 text-center text-[#dce9ff] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sun className="mb-2 h-7 w-7 text-[#9dc0fb]" strokeWidth={1.6} aria-hidden="true" />
        <p className="text-xs font-medium tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
