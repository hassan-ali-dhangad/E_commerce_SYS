import Button from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';

export default function PromoCodeInput() {
  const { promo, setPromo, applyPromo } = useCart();

  return (
    <div className="my-4 flex gap-2">
      <input
        aria-label="Promo code"
        placeholder="Promo code (try FRESH10)"
        value={promo}
        onChange={(e) => setPromo(e.target.value)}
        className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-3 text-sm"
      />
      <Button className="bg-gray-100" onClick={applyPromo}>
        Apply
      </Button>
    </div>
  );
}
