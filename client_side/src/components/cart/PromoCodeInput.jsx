import Button from '@/components/ui/Button';
import { PROMO_CODE } from '@/constants/config';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Promo code input and apply button inside CartSummary.
 */
export default function PromoCodeInput() {
  const { promoCode, setPromoCode, applyPromo } = useCart();
  const { showToast } = useUI();

  const handleApply = () => {
    const valid = applyPromo();
    showToast(
      valid ? '10% discount applied' : `Try ${PROMO_CODE} for 10% off`,
    );
  };

  return (
    <div className="my-4 flex gap-2">
      <input
        aria-label="Promo code"
        placeholder={`Promo code (try ${PROMO_CODE})`}
        value={promoCode}
        onChange={(e) => setPromoCode(e.target.value)}
        className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-3 text-sm"
      />
      <Button variant="muted" onClick={handleApply}>
        Apply
      </Button>
    </div>
  );
}
