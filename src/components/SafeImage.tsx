import { useState } from 'react';
import { CarFront } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18181D] via-[#111114] to-[#09090B] text-zinc-400 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-8 h-8 text-[#C9A45C]/60 mb-2" strokeWidth={1.5} />
        <span className="text-xs text-zinc-400 line-clamp-2 max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
