import { useNavigate } from 'react-router-dom';
import CartSummary from '@/components/cart/CartSummary';
import AddressForm from '@/components/checkout/AddressForm';
import CheckoutSteps from '@/components/checkout/CheckoutSteps';
import DeliverySlot from '@/components/checkout/DeliverySlot';
import OrderSummary from '@/components/checkout/OrderSummary';
import PaymentMethods from '@/components/checkout/PaymentMethods';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

const STEP_HEADINGS = [
  'Where should we deliver?',
  'Choose your delivery time',
  'How would you like to pay?',
  'One last look at your order',
];

/**
 * Four-step interactive demo checkout page.
 */
export default function CheckoutPage() {
  const navigate = useNavigate();
  const { completeOrder } = useCart();
  const { checkoutStep, setCheckoutStep } = useUI();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (checkoutStep < 3) {
      setCheckoutStep(checkoutStep + 1);
      return;
    }
    completeOrder();
    navigate(ROUTES.ORDER_CONFIRMATION);
  };

  return (
    <>
      <h1 className="mb-3 font-heading text-3xl font-semibold">
        Secure checkout
      </h1>
      <p className="mb-7 text-sm text-gray-600">
        Interactive preview — no payment is collected or order sent.
      </p>

      <CheckoutSteps />

      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <form className="rounded-xl bg-white p-6" onSubmit={handleSubmit}>
          <h2 className="mb-6 text-xl font-semibold">
            {STEP_HEADINGS[checkoutStep]}
          </h2>

          {checkoutStep === 0 && <AddressForm />}
          {checkoutStep === 1 && <DeliverySlot />}
          {checkoutStep === 2 && <PaymentMethods />}
          {checkoutStep === 3 && <OrderSummary />}

          <div className="mt-6 flex justify-between gap-4">
            {checkoutStep > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setCheckoutStep(checkoutStep - 1)}
              >
                Back
              </Button>
            )}
            <Button type="submit" variant="amber" className="ml-auto">
              {checkoutStep === 3 ? 'Place demo order' : 'Continue'}
            </Button>
          </div>
        </form>

        <CartSummary />
      </div>
    </>
  );
}
