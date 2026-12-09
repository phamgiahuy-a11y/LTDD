import type { ProductVariant } from './product';

export interface CartItem {
  id: string; // duy nhất theo product + biến thể
  productId: string;
  name: string;
  shop: string;
  image: string;
  unitPrice: number; // giá sau giảm + biến thể
  colorId?: string;
  colorLabel?: string;
  sizeId?: string;
  sizeLabel?: string;
  variant?: ProductVariant;
  maxStock?: number;
  quantity: number;
  selected: boolean;
}

export interface Voucher {
  id: string;
  code: string;
  description: string;
  discountType: 'percent' | 'fixed';
  discountValue: number; // % hoặc số tiền
  maxDiscount?: number; // áp cho percent
  minSubtotal: number; // giá trị đơn tối thiểu
}

export interface AppliedVoucher {
  voucher: Voucher;
  discountAmount: number;
}
