import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { Address, Order, OrderStatus, PaymentMethod } from '@/models/order';
import type { CartItem, Voucher } from '@/models/cart';
import { calculateOrderTotals } from '@/lib/pricing';

interface OrderRow {
  id: string;
  code: string;
  status: string;
  items: unknown;
  address: unknown;
  payment_method: string;
  subtotal: number | string;
  discount: number | string;
  shipping_fee: number | string;
  total: number | string;
  voucher_code: string | null;
  created_at: string;
}

interface OrderState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  placeOrder: (opts: {
    items: CartItem[];
    address: Address;
    paymentMethod: PaymentMethod;
    voucher?: Voucher | null;
  }) => Promise<Order>;
  fetchOrders: () => Promise<void>;
}

/** Generates a UUID v4 safely on both HTTPS and plain HTTP LAN origins (e.g. phone scan). */
function generateSafeUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
    const r = Math.floor(Math.random() * 16);
    const v = ch === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function makeOrderCode(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SP-${ymd}-${rand}`;
}

function mapRowToOrder(row: OrderRow): Order {
  return {
    id: row.id,
    code: row.code,
    status: row.status as OrderStatus,
    items: Array.isArray(row.items) ? (row.items as CartItem[]) : [],
    address: row.address as Address,
    paymentMethod: row.payment_method as PaymentMethod,
    subtotal: Number(row.subtotal),
    discount: Number(row.discount),
    shippingFee: Number(row.shipping_fee),
    total: Number(row.total),
    voucherCode: row.voucher_code ?? undefined,
    createdAt: row.created_at,
  };
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  loading: false,
  error: null,

  placeOrder: async ({ items, address, paymentMethod, voucher }) => {
    const { subtotal, discount, shippingFee, total } = calculateOrderTotals(items, voucher);
    const code = makeOrderCode();

    const { data, error } = await supabase
      .from('orders')
      .insert({
        code,
        status: 'pending',
        items,
        address,
        payment_method: paymentMethod,
        subtotal,
        discount,
        shipping_fee: shippingFee,
        total,
        voucher_code: voucher?.code ?? null,
      })
      .select()
      .single();

    if (error) throw error;

    const order: Order = data
      ? mapRowToOrder(data as OrderRow)
      : {
          id: generateSafeUuid(),
          code,
          status: 'pending',
          items,
          address,
          paymentMethod,
          subtotal,
          discount,
          shippingFee,
          total,
          voucherCode: voucher?.code,
          createdAt: new Date().toISOString(),
        };

    set((state) => ({ orders: [order, ...state.orders], error: null }));
    return order;
  },

  fetchOrders: async () => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      set({ loading: false, error: 'Không thể tải danh sách đơn hàng. Vui lòng thử lại.' });
      throw error;
    }

    const orders = (data ?? []).map((row) => mapRowToOrder(row as OrderRow));
    set({ orders, loading: false, error: null });
  },
}));
