import DealTimer from '@/components/home/DealTimer';
import ProductCarousel from '@/components/product/ProductCarousel';

/**
 * Today's Deals product carousel with countdown timer.
 */
export default function DealsSection() {
  return (
    <ProductCarousel
      title="Today’s Deals"
      deals
      headerAddon={<DealTimer />}
    />
  );
}
