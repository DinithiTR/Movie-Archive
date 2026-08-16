import { useState } from 'react';

export default function ArtworkImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);
  const shouldShowImage = src && !failed;

  if (!shouldShowImage) {
    return (
      <div
        className={`flex items-center justify-center bg-ink-800 text-center text-sm font-medium text-stone-500 ${fallbackClassName || className}`}
        aria-label={alt}
        role="img"
      >
        <span className="px-3">Artwork unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
