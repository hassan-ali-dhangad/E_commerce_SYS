import { formatPrice } from '@/utils/formatPrice';
import { cn } from '@/utils/cn';

/**
 * Formatted currency display component.
 * @param {{ amount: number, className?: string }} props
 */
export default function PriceTag({ amount, className = '' }) {
  return (
    <strong className={cn('font-body text-xl font-bold tracking-tight', className)}>
      {formatPrice(amount)}
    </strong>
  );
}
