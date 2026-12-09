import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Voucher } from '@/models/cart';
import { calculateVoucherDiscount, SHIPPING_FEE } from '@/lib/pricing';

export { SHIPPING_FEE };

const MAX_CART_QTY = 99;

interface AddItemOptions {
  selectOnly?: boolean;
}

interface CartState {
  items: CartItem[];
  voucherCode: string | null;
  addItem: (
    item: Omit<CartItem, 'id' | 'selected' | 'quantity'>,
    quantity?: number,
    options?: AddItemOptions,
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleSelected: (id: string) => void;
  setSelectedAll: (selected: boolean) => void;
  clearSelected: () => void;
  applyVoucher: (code: string | null) => void;
  subtotal: () => number;
  discount: (
    voucher: Pick<Voucher, 'discountType' | 'discountValue' | 'maxDiscount' | 'minSubtotal'> | null,
  ) => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      voucherCode: null,

      addItem: (item, quantity = 1, options) => {
        const id = [item.productId, item.colorId ?? '-', item.sizeId ?? '-'].join('|');
        const selectOnly = options?.selectOnly ?? false;

        set((state) => {
          const existing = state.items.find((i) => i.id === id);
          const limit = Math.min(item.maxStock ?? existing?.maxStock ?? MAX_CART_QTY, MAX_CART_QTY);
          if (limit <= 0) return state;

          const baseItems = selectOnly
            ? state.items.map((i) => ({ ...i, selected: false }))
            : state.items;

          const items = existing
            ? baseItems.map((i) =>
                i.id === id
                  ? {
                      ...i,
                      unitPrice: item.unitPrice,
                      maxStock: limit,
                      quantity: selectOnly
                        ? Math.max(1, Math.min(quantity, limit))
                        : Math.min(i.quantity + quantity, limit),
                      selected: true,
                    }
                  : i,
              )
            : [
                ...baseItems,
                {
                  ...item,
                  id,
                  maxStock: limit,
                  quantity: Math.max(1, Math.min(quantity, limit)),
                  selected: true,
                },
              ];

          return { items };
        });
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) => {
            if (i.id !== id) return i;
            const limit = Math.min(i.maxStock ?? MAX_CART_QTY, MAX_CART_QTY);
            return { ...i, quantity: Math.max(1, Math.min(quantity, limit)) };
          }),
        })),

      toggleSelected: (id) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i)),
        })),

      setSelectedAll: (selected) =>
        set((state) => ({ items: state.items.map((i) => ({ ...i, selected })) })),

      clearSelected: () =>
        set((state) => ({ items: state.items.filter((i) => !i.selected) })),

      applyVoucher: (code) => set({ voucherCode: code }),

      subtotal: () =>
        get()
          .items.filter((i) => i.selected)
          .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),

      discount: (voucher) => calculateVoucherDiscount(get().subtotal(), voucher),
    }),
    {
      name: 'shopee-demo-cart',
      partialize: (state) => ({
        items: state.items,
        voucherCode: state.voucherCode,
      }),
    },
  ),
);
