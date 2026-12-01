import { PAYMENT_METHODS } from '@/constants/config';
import { useUI } from '@/hooks/useUI';

/**
 * Step 3 checkout payment method radio list.
 */
export default function PaymentMethods() {
  const { paymentMethod, setPaymentMethod } = useUI();

  return (
    <>
      <div className="space-y-3">
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method}
            className="flex min-h-14 items-center gap-3 rounded-lg border border-gray-200 p-4 text-sm"
          >
            <input
              type="radio"
              checked={paymentMethod === method}
              onChange={() => setPaymentMethod(method)}
            />
            {method}
          </label>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Demo selection only. Do not enter real payment information.
      </p>
    </>
  );
}
