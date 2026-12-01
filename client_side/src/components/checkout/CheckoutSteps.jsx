import { CHECKOUT_STEPS } from '@/constants/config';
import { useUI } from '@/hooks/useUI';

/**
 * Four-step checkout progress header tabs.
 */
export default function CheckoutSteps() {
  const { checkoutStep, setCheckoutStep } = useUI();

  return (
    <div className="mb-7 grid grid-cols-4 gap-2">
      {CHECKOUT_STEPS.map((label, index) => (
        <button
          key={label}
          type="button"
          disabled={index > checkoutStep}
          onClick={() => setCheckoutStep(index)}
          className={`min-h-11 border-b-4 pb-3 text-sm ${
            index <= checkoutStep
              ? 'border-green-700 font-semibold text-green-800'
              : 'border-gray-300 text-gray-600'
          }`}
        >
          {index + 1}. {label}
        </button>
      ))}
    </div>
  );
}
