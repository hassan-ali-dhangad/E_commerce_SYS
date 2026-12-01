import { DELIVERY_SLOTS } from '@/constants/config';
import { useUI } from '@/hooks/useUI';

/**
 * Step 2 checkout delivery time slot radio list.
 */
export default function DeliverySlot() {
  const { deliverySlot, setDeliverySlot } = useUI();

  return (
    <div className="space-y-3">
      {DELIVERY_SLOTS.map((slot) => (
        <label
          key={slot}
          className="flex min-h-14 items-center gap-3 rounded-lg border border-gray-200 p-4 text-sm"
        >
          <input
            type="radio"
            checked={deliverySlot === slot}
            onChange={() => setDeliverySlot(slot)}
          />
          {slot}
        </label>
      ))}
    </div>
  );
}
