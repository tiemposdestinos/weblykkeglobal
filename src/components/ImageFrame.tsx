import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ImageFrameProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
}

export function ImageFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E1726] via-[#172844] to-[#1D3B6B] text-white/80 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-9 w-9 stroke-[1.25] text-[#B59461]" />
        {fallbackLabel ? (
          <span className="mt-3 px-6 text-center font-serif text-lg tracking-wide text-white/90">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECEFF4] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
      />
    </div>
  );
}
