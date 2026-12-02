import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  PROMO_DISCOUNT_RATE,
} from '@/constants/config';

/**
 * Compute cart totals, discount amount, delivery fee, and free delivery progress.
 * @param {number} subtotal
 * @param {boolean} hasDiscount
 * @returns {{
 *   discountAmount: number,
 *   deliveryFee: number,
 *   total: number,
 *   remainingForFreeDelivery: number,
 *   freeDeliveryProgress: number,
 *   hasFreeDelivery: boolean
 * }}
 */
export function calculateCartTotals(subtotal, hasDiscount) {
  const hasFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = hasFreeDelivery ? 0 : DELIVERY_FEE;
  const discountAmount = hasDiscount ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const total = subtotal * (hasDiscount ? 1 - PROMO_DISCOUNT_RATE : 1) + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100),
  );

  return {
    discountAmount,
    deliveryFee,
    total,
    remainingForFreeDelivery,
    freeDeliveryProgress,
    hasFreeDelivery,
  };
}
