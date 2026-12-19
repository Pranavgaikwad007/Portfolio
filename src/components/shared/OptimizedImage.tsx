interface OptimizedImageProps {
  avif: string;
  webp: string;
  fallback?: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function OptimizedImage({
  avif,
  webp,
  fallback,
  avifSrcSet,
  webpSrcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: OptimizedImageProps) {
  return (
    <picture>
      <source srcSet={avifSrcSet ?? avif} sizes={sizes} type="image/avif" />
      <source srcSet={webpSrcSet ?? webp} sizes={sizes} type="image/webp" />
      <img
        src={fallback ?? webp}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
