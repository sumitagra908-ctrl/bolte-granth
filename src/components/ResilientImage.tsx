import { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F2E7] via-[#F3E5B5]/45 to-[#ECE2CE] text-[#6A1B1A] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#FFFDF7]">
          <Volume2 className="h-6 w-6 text-[#E65100]" aria-hidden="true" />
        </div>
        <span className="mt-2 px-4 text-center text-xs font-medium text-[#5F4A47]">
          {alt}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
