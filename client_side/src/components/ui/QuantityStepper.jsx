import { cn } from '@/utils/cn';

export default function QuantityStepper({
  productName,
  quantity,
  onDecrement,
  onIncrement,
  buttonClassName = 'min-h-11 w-11 text-xl',
}) {
  return (
    <div className="flex min-h-11 items-center justify-between rounded-full border border-yellow-400 bg-[#fff7cd]">
      <button
        type="button"
        aria-label={`Remove one ${productName}`}
        onClick={onDecrement}
        className={cn(buttonClassName)}
      >
        −
      </button>
      <span className="text-sm font-semibold">{quantity}</span>
      <button
        type="button"
        aria-label={`Add one ${productName}`}
        onClick={onIncrement}
        className={cn(buttonClassName)}
      >
        +
      </button>
    </div>
  );
}
