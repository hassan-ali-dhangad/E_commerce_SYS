import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  PROMO_DISCOUNT_RATE,
} from '@/constants/config';

/**
 * Calculate cart totals, delivery fee, discount, and free-delivery progress.
 * @param {number} subtotal
 * @param {boolean} discountApplied
 * @returns {{
 *   subtotal: number,
 *   discountAmount: number,
 *   deliveryFee: number,
 *   total: number,
 *   hasFreeDelivery: boolean,
 *   freeDeliveryRemaining: number,
 *   freeDeliveryProgress: number
 * }}
 */
export function calculateCartTotals(subtotal, discountApplied) {
  const discountAmount = discountApplied ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const hasFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = hasFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal * (discountApplied ? 1 - PROMO_DISCOUNT_RATE : 1) + deliveryFee;
  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    (subtotal / FREE_DELIVERY_THRESHOLD) * 100,
  );

  return {
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    hasFreeDelivery,
    freeDeliveryRemaining,
    freeDeliveryProgress,
  };
}
