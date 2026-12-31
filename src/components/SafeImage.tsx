import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Three Hearts Kitchen',
  loading = 'eager',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4E4C1]/60 via-[#FAF8F5] to-[#EBF2F0] text-[#3F695C] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-8 h-8 mb-2 opacity-70" />
        <span className="font-serif text-base font-medium text-[#222530]">{fallbackLabel}</span>
        <span className="text-xs text-[#525866] mt-1">Freshly Cooked in Bhopal</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'lazy' ? 'async' : 'sync'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
