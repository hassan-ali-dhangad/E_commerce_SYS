import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

/**
 * Image component with graceful fallback placeholder when an image fails to load.
 * @param {{ src: string, alt: string, className?: string, lazy?: boolean }} props
 */
export default function ImageWithFallback({
  src,
  alt,
  className = '',
  lazy = false,
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-green-50 text-green-800',
          className,
        )}
      >
        <Icon name="basket" className="h-12 w-12" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : undefined}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
