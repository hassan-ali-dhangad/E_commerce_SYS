import { PAYMENT_METHODS } from '@/constants/config';

export default function PaymentMethods({ payment, onChange }) {
  return (
    <>
      <div className="space-y-3">
        {PAYMENT_METHODS.map((option) => (
          <label
            key={option}
            className="flex min-h-14 items-center gap-3 rounded-lg border border-gray-200 p-4 text-sm"
          >
            <input
              type="radio"
              checked={payment === option}
              onChange={() => onChange(option)}
            />
            {option}
          </label>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Demo selection only. Do not enter real payment information.
      </p>
    </>
  );
}
