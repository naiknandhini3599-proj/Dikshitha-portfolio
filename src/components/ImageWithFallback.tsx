import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  containerClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  title,
  subtitle = 'Preview pending upload',
  className = 'w-full h-full object-cover',
  containerClassName = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF4FF] via-sky-50 to-indigo-50 border border-blue-100 text-[#334E7B] p-6 text-center ${containerClassName}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white/95 border border-blue-200 flex items-center justify-center shadow-xs mb-3">
          <Monitor className="w-5 h-5 text-[#1D4ED8]" strokeWidth={1.75} />
        </div>
        <span className="text-sm font-semibold text-[#0F2557] max-w-xs">{title || alt}</span>
        <span className="text-xs text-[#4A6491] mt-1">{subtitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
