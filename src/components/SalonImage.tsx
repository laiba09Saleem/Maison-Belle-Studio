import { useState } from 'react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9E0D5] px-6 text-center text-[#2B211D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B89B72]"
        >
          <rect x="4" y="4" width="28" height="28" stroke="currentColor" strokeWidth="1" />
          <path d="M18 9C18 14 14 18 9 18C14 18 18 22 18 27C18 22 22 18 27 18C22 18 18 14 18 9Z" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-serif text-lg tracking-wide">
          {fallbackTitle || 'Maison Belle Studio'}
        </span>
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
