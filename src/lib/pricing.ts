import type { CartItem, Voucher } from '@/models/cart';

export const SHIPPING_FEE = 30000;
export const FREE_SHIPPING_THRESHOLD = 500000;

/** Computes the unit selling price after discount and optional variant price delta. */
export function getDiscountedPrice(
  basePrice: number,
  discountPercent: number,
  variantDelta = 0,
): number {
  return Math.round((basePrice + variantDelta) * (1 - discountPercent / 100));
}

/** Computes the voucher discount amount for a given subtotal. */
export function calculateVoucherDiscount(
  subtotal: number,
  voucher: Pick<Voucher, 'discountType' | 'discountValue' | 'maxDiscount' | 'minSubtotal'> | null | undefined,
): number {
  if (!voucher || subtotal < voucher.minSubtotal || subtotal <= 0) return 0;
  if (voucher.discountType === 'fixed') {
    return Math.min(voucher.discountValue, subtotal);
  }
  const percentDiscount = Math.floor((subtotal * voucher.discountValue) / 100);
  return voucher.maxDiscount != null
    ? Math.min(percentDiscount, voucher.maxDiscount)
    : percentDiscount;
}

/** Computes shipping fee after applying voucher discount. */
export function calculateShippingFee(subtotal: number, discount: number): number {
  if (subtotal <= 0) return 0;
  return subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

/** Computes subtotal, discount, shipping fee, and grand total for selected items. */
export function calculateOrderTotals(
  items: CartItem[],
  voucher: Pick<Voucher, 'discountType' | 'discountValue' | 'maxDiscount' | 'minSubtotal'> | null | undefined,
) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = calculateVoucherDiscount(subtotal, voucher);
  const shippingFee = calculateShippingFee(subtotal, discount);
  const total = Math.max(0, subtotal - discount + shippingFee);
  return { subtotal, discount, shippingFee, total };
}
