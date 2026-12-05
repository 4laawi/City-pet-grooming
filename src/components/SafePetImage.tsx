import { useState } from 'react';
import { PawPrint } from 'lucide-react';
import {
  buildWebpSrcSet,
  getResponsiveImageSpec,
} from '../utils/imageManifest';

interface SafePetImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  eager?: boolean;
  sizes?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafePetImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle = 'City Pet Grooming',
  eager = false,
  sizes,
  fetchPriority,
}: SafePetImageProps) {
  const [failed, setFailed] = useState(false);
  const spec = getResponsiveImageSpec(src);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE6DC] text-[#555956] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="w-8 h-8 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  const resolvedPriority = fetchPriority ?? (eager ? 'high' : 'auto');

  return (
    <picture className="contents">
      {spec && (
        <source
          type="image/webp"
          srcSet={buildWebpSrcSet(spec)}
          sizes={sizes ?? spec.defaultSizes}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={spec?.width}
        height={spec?.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={resolvedPriority}
        referrerPolicy="no-referrer"
        style={{ objectPosition }}
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
