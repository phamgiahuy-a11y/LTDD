import { useState, type ImgHTMLAttributes } from 'react';

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Cpath d='M65 130l25-30 22 25 16-18 27 33H65z' fill='%23d1d5db'/%3E%3Ccircle cx='82' cy='76' r='12' fill='%23d1d5db'/%3E%3C/svg%3E";

export default function SafeImage({
  src,
  alt,
  className = '',
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = !src || failedSrc === src ? FALLBACK_IMAGE : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={`bg-gray-100 ${className}`}
      onError={() => {
        if (src && failedSrc !== src) setFailedSrc(src);
      }}
      {...rest}
    />
  );
}
