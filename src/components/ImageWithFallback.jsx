'use client';

/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';

export default function ImageWithFallback({ src, fallback, alt = '', className, loading = 'lazy', ...rest }) {
  const resolvedSrc = typeof src === 'string' && src.trim() ? src.trim() : fallback;
  const [failedSrc, setFailedSrc] = useState(null);
  const currentSrc = failedSrc === resolvedSrc ? fallback : resolvedSrc;

  return (
    <img
      {...rest}
      src={currentSrc || fallback}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (failedSrc !== resolvedSrc) setFailedSrc(resolvedSrc);
      }}
    />
  );
}
