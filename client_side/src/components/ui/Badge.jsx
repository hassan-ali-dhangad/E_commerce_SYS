import { cn } from '@/utils/cn';

const VARIANT_CLASSES = {
  green: 'bg-green-50 text-green-800',
  sale: 'bg-red-50 text-red-700',
  surface: 'bg-white text-green-900',
  hot: 'bg-orange-100 text-orange-900',
};

export default function Badge({ children, variant = 'green', className = '' }) {
  return (
    <span
      className={cn(
        'inline-block rounded px-2 py-1 text-xs font-medium',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
