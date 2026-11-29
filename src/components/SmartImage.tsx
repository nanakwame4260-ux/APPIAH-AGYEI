import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  darkFallback = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-4 select-none ${
          darkFallback
            ? 'bg-primary-container text-white/80'
            : 'bg-surface-container-low text-on-surface-variant'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 ${
            darkFallback ? 'bg-white/10 text-secondary-container' : 'bg-white text-primary-container shadow-xs'
          }`}
        >
          <Wrench className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
          {fallbackLabel || 'AutoVault OEM Part'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
