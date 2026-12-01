import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Pill-shaped quantity increment/decrement stepper for a product in the cart.
 * @param {{ product: { id: number, name: string } }} props
 */
export default function QuantityStepper({ product }) {
  const { cart, updateQuantity } = useCart();
  const { showToast } = useUI();

  const handleStep = (delta) => {
    updateQuantity(product.id, delta);
    if (delta > 0) {
      showToast('Added to cart');
    }
  };

  return (
    <div className="flex min-h-11 items-center justify-between rounded-full border border-yellow-400 bg-[#fff7cd]">
      <button
        type="button"
        aria-label={`Remove one ${product.name}`}
        onClick={() => handleStep(-1)}
        className="min-h-11 w-11 text-xl"
      >
        −
      </button>
      <span className="text-sm font-semibold">{cart[product.id]}</span>
      <button
        type="button"
        aria-label={`Add one ${product.name}`}
        onClick={() => handleStep(1)}
        className="min-h-11 w-11 text-xl"
      >
        +
      </button>
    </div>
  );
}
