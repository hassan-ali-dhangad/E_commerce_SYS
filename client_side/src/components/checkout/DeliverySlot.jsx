import { DELIVERY_SLOTS } from '@/constants/config';

export default function DeliverySlot({ slot, onChange }) {
  return (
    <div className="space-y-3">
      {DELIVERY_SLOTS.map((option) => (
        <label
          key={option}
          className="flex min-h-14 items-center gap-3 rounded-lg border border-gray-200 p-4 text-sm"
        >
          <input
            type="radio"
            checked={slot === option}
            onChange={() => onChange(option)}
          />
          {option}
        </label>
      ))}
    </div>
  );
}
