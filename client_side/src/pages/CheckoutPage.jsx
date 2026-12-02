import { useNavigate } from 'react-router-dom';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import AddressForm from '@/components/checkout/AddressForm';
import CheckoutSteps from '@/components/checkout/CheckoutSteps';
import DeliverySlot from '@/components/checkout/DeliverySlot';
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

export default function CheckoutPage() {
  const { cartItems, total, clearCart } = useCart();
  const {
    checkoutStep: step,
    setCheckoutStep: setStep,
    deliverySlot,
    setDeliverySlot,
    paymentMethod,
    setPaymentMethod,
    location,
    completeDemoOrder,
  } = useUI();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    const number = `MD-${Date.now().toString().slice(-7)}`;
    completeDemoOrder({
      number,
      total,
      purchasedIds: cartItems.map(({ product }) => product.id),
    });
    clearCart();
    navigate(ROUTES.ORDER_CONFIRMATION);
  };

  return (
    <>
      <h1 className="mb-3 font-heading text-3xl font-semibold">Secure checkout</h1>
      <p className="mb-7 text-sm text-gray-600">
        Interactive preview — no payment is collected or order sent.
      </p>

      <CheckoutSteps step={step} onSelectStep={setStep} />

      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <form className="rounded-xl bg-white p-6" onSubmit={handleSubmit}>
          <h2 className="mb-6 text-xl font-semibold">{STEP_HEADINGS[step]}</h2>

          {step === 0 && <AddressForm />}
          {step === 1 && <DeliverySlot slot={deliverySlot} onChange={setDeliverySlot} />}
          {step === 2 && (
            <PaymentMethods payment={paymentMethod} onChange={setPaymentMethod} />
          )}
          {step === 3 && (
            <>
              <div className="rounded-lg bg-green-50 p-4 text-sm leading-7">
                Delivery: {deliverySlot}
                <br />
                Payment: {paymentMethod}
                <br />
                Destination: {location}
              </div>
              {cartItems.map(({ product, quantity }) => (
                <CartItem key={product.id} product={product} quantity={quantity} />
              ))}
            </>
          )}

          <div className="mt-6 flex justify-between gap-4">
            {step > 0 && (
              <Button
                className="border border-gray-300"
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button type="submit" className="ml-auto bg-[#FFA41C]">
              {step === 3 ? 'Place demo order' : 'Continue'}
            </Button>
          </div>
        </form>

        <CartSummary />
      </div>
    </>
  );
}
