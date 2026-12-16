import { useState } from 'react';

interface MediaPlaceholderProps {
  src?: string;
  alt: string;
  label?: string;
  sublabel?: string;
  color?: string;
  textColor?: string;
  className?: string;
  aspectClass?: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  eager?: boolean;
}

/**
 * Renders a real lazy-loaded image when `src` is supplied, OR a crisp
 * solid colour-block placeholder with a clear label until media is added.
 */
export function MediaPlaceholder({
  src,
  alt,
  label = 'IMAGE PLACEHOLDER',
  sublabel,
  color = '#FF1777',
  textColor = '#FAF6F0',
  className = '',
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'object-center',
  fit = 'cover',
  eager = false,
}: MediaPlaceholderProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div
        className={`overflow-hidden ${aspectClass} ${className}`}
        style={fit === 'contain' ? { backgroundColor: color } : undefined}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } ${objectPosition}`}
        />
      </div>
    );
  }

  return (
    /* PLACEHOLDER VISUAL: Supply `src` in the matching src/data/*.js file to replace this color block */
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center p-5 text-center select-none overflow-hidden ${aspectClass} ${className}`}
      style={{ backgroundColor: color, color: textColor }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-3 border-2 border-dashed rounded-md opacity-35 pointer-events-none"
        style={{ borderColor: textColor }}
      />
      <span className="font-mono-label text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border-2 border-current mb-2">
        {label}
      </span>
      {sublabel && (
        <span className="text-sm font-bold leading-snug max-w-[85%] opacity-90">
          {sublabel}
        </span>
      )}
    </div>
  );
}
