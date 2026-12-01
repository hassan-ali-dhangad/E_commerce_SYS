import CartItem from '@/components/cart/CartItem';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Step 4 checkout order review showing selected delivery slot, payment method, and cart items.
 */
export default function OrderSummary() {
  const { cartProducts } = useCart();
  const { deliverySlot, paymentMethod, location } = useUI();

  return (
    <>
      <div className="rounded-lg bg-green-50 p-4 text-sm leading-7">
        Delivery: {deliverySlot}
        <br />
        Payment: {paymentMethod}
        <br />
        Destination: {location}
      </div>
      {cartProducts.map((product) => (
        <CartItem key={product.id} product={product} />
      ))}
    </>
  );
}
