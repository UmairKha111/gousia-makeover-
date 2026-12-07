import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  aspectClass?: string;
  className?: string;
  imgPositionClass?: string;
  variant?: 'nude' | 'blush' | 'beige' | 'dark';
  priority?: boolean;
  showPlaceholderBadge?: boolean;
}

const variantClasses: Record<NonNullable<MediaFrameProps['variant']>, string> = {
  nude: 'bg-gradient-to-br from-[#FAF7F3] via-[#E8D8CA] to-[#D8C1AA]/70 text-[#352923]',
  blush: 'bg-gradient-to-br from-[#FAF7F3] via-[#F3E5E3] to-[#E8D8CA]/80 text-[#352923]',
  beige: 'bg-gradient-to-br from-[#E8D8CA] via-[#D8C1AA]/75 to-[#C6A477]/35 text-[#352923]',
  dark: 'bg-gradient-to-br from-[#352923] via-[#2B231F] to-[#24201E] text-[#FAF7F3]',
};

export function MediaFrame({
  src,
  alt,
  placeholderLabel,
  aspectClass = 'aspect-[3/4]',
  className = '',
  imgPositionClass = 'object-top',
  variant = 'nude',
  priority = false,
  showPlaceholderBadge = true,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src && src.trim().length > 0 && !hasError);

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${variantClasses[variant]} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center select-none">
          {/* Subtle architectural hairline inner frame */}
          <div
            className={`pointer-events-none absolute inset-4 border ${
              variant === 'dark' ? 'border-[#C6A477]/35' : 'border-[#C6A477]/45'
            }`}
          />
          {/* Minimal editorial arch SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 150"
            className={`mb-4 h-20 w-16 ${
              variant === 'dark' ? 'text-[#C6A477]/60' : 'text-[#8A6A42]/55'
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M20 140V60C20 32.3858 37.9086 10 60 10C82.0914 10 100 32.3858 100 60V140" />
            <circle cx="60" cy="54" r="16" />
            <path d="M36 122C36 102 46 88 60 88C74 88 84 102 84 122" />
            <line x1="12" y1="140" x2="108" y2="140" />
          </svg>

          {showPlaceholderBadge && (
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase opacity-75">
              <Camera className="h-3 w-3 text-[#C6A477]" aria-hidden="true" />
              <span>Photo Slot</span>
            </div>
          )}

          <p className="max-w-[22ch] font-serif text-base leading-snug italic opacity-85 sm:text-lg">
            {placeholderLabel}
          </p>
        </div>
      )}
    </div>
  );
}
