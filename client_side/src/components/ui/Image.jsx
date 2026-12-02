import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import Icon from './Icon';

export default function Image({ src, alt, className = '', lazy = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className={cn('flex items-center justify-center bg-green-50 text-green-800', className)}>
        <Icon name="basket" className="h-12 w-12" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <img
      loading={lazy ? 'lazy' : 'eager'}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
