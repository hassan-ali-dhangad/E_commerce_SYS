import { cn } from '@/utils/cn';

const STEPS = ['Address', 'Delivery', 'Payment', 'Review'];

export default function CheckoutSteps({ step, onSelectStep }) {
  return (
    <div className="mb-7 grid grid-cols-4 gap-2">
      {STEPS.map((label, index) => (
        <button
          key={label}
          type="button"
          disabled={index > step}
          onClick={() => onSelectStep(index)}
          className={cn(
            'min-h-11 border-b-4 pb-3 text-sm',
            index <= step
              ? 'border-green-700 font-semibold text-green-800'
              : 'border-gray-300 text-gray-600',
          )}
        >
          {index + 1}. {label}
        </button>
      ))}
    </div>
  );
}
