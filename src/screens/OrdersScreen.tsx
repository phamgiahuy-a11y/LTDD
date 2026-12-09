import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Package, RefreshCw } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import SafeImage from '@/components/SafeImage';
import { ORDER_STATUS_LABEL, PAYMENT_METHOD_LABEL } from '@/models/order';
import type { Order, OrderStatus } from '@/models/order';
import { useOrderStore } from '@/state/orderStore';
import { formatDateTime, formatVnd } from '@/lib/format';

const TABS: { key: OrderStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'pending', label: ORDER_STATUS_LABEL.pending },
  { key: 'shipping', label: ORDER_STATUS_LABEL.shipping },
  { key: 'delivered', label: ORDER_STATUS_LABEL.delivered },
];

export default function OrdersScreen() {
  const location = useLocation();
  const { orders, loading, error, fetchOrders } = useOrderStore();
  const [tab, setTab] = useState<OrderStatus | 'all'>('all');
  const justOrdered = (location.state as { justOrdered?: boolean } | null)?.justOrdered ?? false;

  useEffect(() => {
    fetchOrders().catch(() => undefined);
  }, [fetchOrders]);

  const filtered = tab === 'all' ? orders : orders.filter((o) => o.status === tab);

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <HeaderBar title="Đơn hàng" />

      {justOrdered && orders.length > 0 && (
        <div className="mx-auto mt-2 max-w-lg px-3">
          <p className="flex items-center gap-1.5 rounded bg-green-50 p-2.5 text-xs font-medium text-green-700">
            <CheckCircle2 size={15} /> Đặt hàng thành công! Đơn của bạn đang được xử lý.
          </p>
        </div>
      )}

      <div className="sticky top-12 z-20 mx-auto max-w-lg bg-white shadow-sm">
        <div className="flex">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`flex-1 border-b-2 py-2.5 text-xs font-medium transition-colors ${
                tab === t.key
                  ? 'border-shopee text-shopee'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-lg space-y-2 p-3">
        {loading && <p className="py-8 text-center text-sm text-gray-400">Đang tải...</p>}

        {!loading && error && (
          <div className="rounded bg-white p-6 text-center shadow-sm">
            <AlertCircle size={32} className="mx-auto mb-2 text-red-400" />
            <p className="text-sm text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => fetchOrders().catch(() => undefined)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-sm bg-shopee px-4 py-1.5 text-xs font-semibold text-white"
            >
              <RefreshCw size={13} /> Thử lại
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="rounded bg-white p-10 text-center shadow-sm">
            <Package size={36} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm text-gray-500">Chưa có đơn hàng nào</p>
          </div>
        )}

        {filtered.map((order: Order) => (
          <div key={order.id} className="rounded bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
              <div>
                <span className="text-xs font-medium text-gray-600">#{order.code}</span>
                {order.createdAt && (
                  <span className="ml-2 text-[10px] text-gray-400">
                    {formatDateTime(order.createdAt)}
                  </span>
                )}
              </div>
              <span
                className={`text-xs font-semibold ${
                  order.status === 'pending'
                    ? 'text-orange-500'
                    : order.status === 'shipping'
                      ? 'text-blue-600'
                      : 'text-green-600'
                }`}
              >
                {ORDER_STATUS_LABEL[order.status]}
              </span>
            </div>
            <ul className="px-3">
              {order.items.map((i) => {
                const variantText = [i.colorLabel, i.sizeLabel].filter(Boolean).join(', ');
                return (
                  <li
                    key={i.id}
                    className="flex items-center gap-2 border-b border-gray-50 py-2 last:border-0"
                  >
                    <SafeImage
                      src={i.image}
                      alt={i.name}
                      className="h-12 w-12 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-xs text-gray-800">{i.name}</p>
                      <p className="text-[10px] text-gray-400">
                        {variantText ? `${variantText} · ` : ''}x{i.quantity}
                      </p>
                    </div>
                    <span className="text-xs text-gray-600">
                      {formatVnd(i.unitPrice * i.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-gray-100 px-3 py-2">
              <span className="text-[11px] text-gray-400">
                {PAYMENT_METHOD_LABEL[order.paymentMethod]}
              </span>
              <span className="text-sm">
                Tổng: <span className="font-bold text-shopee">{formatVnd(order.total)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
