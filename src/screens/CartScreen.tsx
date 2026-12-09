import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, Trash2 } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import QuantityStepper from '@/components/QuantityStepper';
import SafeImage from '@/components/SafeImage';
import VoucherBadge from '@/components/VoucherBadge';
import { mockApi } from '@/services/mock_api/api';
import type { Voucher } from '@/models/cart';
import { useCartStore } from '@/state/cartStore';
import { formatVnd } from '@/lib/format';
import { calculateVoucherDiscount } from '@/lib/pricing';

export default function CartScreen() {
  const navigate = useNavigate();
  const {
    items,
    voucherCode,
    updateQuantity,
    removeItem,
    toggleSelected,
    setSelectedAll,
    applyVoucher,
  } = useCartStore();
  const [vouchers, setVouchers] = useState<Voucher[]>([]);

  useEffect(() => {
    let active = true;
    mockApi.getVouchers().then((list) => {
      if (active) setVouchers(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const shops = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const item of items) {
      const list = map.get(item.shop) ?? [];
      list.push(item);
      map.set(item.shop, list);
    }
    return [...map.entries()];
  }, [items]);

  const selectedItems = useMemo(() => items.filter((i) => i.selected), [items]);
  const subtotal = useMemo(
    () => selectedItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0),
    [selectedItems],
  );
  const allSelected = items.length > 0 && selectedItems.length === items.length;
  const activeVoucher = vouchers.find((v) => v.code === voucherCode) ?? null;
  const discount = calculateVoucherDiscount(subtotal, activeVoucher);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 pb-20">
        <HeaderBar title="Giỏ hàng" right={<span className="w-7" />} />
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <p className="text-sm text-gray-500">Giỏ hàng của bạn đang trống</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-4 rounded-sm bg-shopee px-6 py-2 text-sm font-semibold text-white"
          >
            Mua sắm ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-36">
      <HeaderBar title={`Giỏ hàng (${items.length})`} right={<span className="w-7" />} />

      <div className="mx-auto max-w-lg space-y-2 p-3">
        {shops.map(([shop, shopItems]) => (
          <div key={shop} className="rounded bg-white shadow-sm">
            <p className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-2 text-sm font-medium text-gray-800">
              <Store size={15} className="text-shopee" /> {shop}
            </p>
            <ul>
              {shopItems.map((item) => (
                <li key={item.id} className="flex gap-2 border-b border-gray-50 p-3 last:border-0">
                  <input
                    type="checkbox"
                    aria-label="Chọn sản phẩm"
                    checked={item.selected}
                    onChange={() => toggleSelected(item.id)}
                    className="mt-8 h-4 w-4 accent-shopee"
                  />
                  <Link to={`/product/${item.productId}`} className="shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${item.productId}`}
                      className="line-clamp-2 text-xs text-gray-800 hover:text-shopee"
                    >
                      {item.name}
                    </Link>
                    {(item.colorLabel || item.sizeLabel) && (
                      <p className="mt-0.5 inline-block rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
                        {[item.colorLabel, item.sizeLabel].filter(Boolean).join(', ')}
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-shopee">
                        {formatVnd(item.unitPrice)}
                      </span>
                      <QuantityStepper
                        quantity={item.quantity}
                        max={item.maxStock ?? 99}
                        onChange={(q) => updateQuantity(item.id, q)}
                        small
                      />
                    </div>
                    <button
                      type="button"
                      aria-label="Xóa khỏi giỏ"
                      onClick={() => removeItem(item.id)}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] text-gray-400 hover:text-shopee"
                    >
                      <Trash2 size={12} /> Xóa
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="rounded bg-white p-3 shadow-sm">
          <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Voucher khuyến mãi</p>
          <div className="flex flex-wrap gap-2">
            {vouchers.map((v) => (
              <VoucherBadge
                key={v.id}
                code={v.code}
                description={v.description}
                active={voucherCode === v.code}
                onClick={() => applyVoucher(voucherCode === v.code ? null : v.code)}
              />
            ))}
          </div>
          {activeVoucher && subtotal < activeVoucher.minSubtotal && (
            <p className="mt-2 text-[11px] text-red-500">
              Mua thêm {formatVnd(activeVoucher.minSubtotal - subtotal)} để dùng mã {activeVoucher.code}
            </p>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg border-t border-gray-200 bg-white">
        <div className="flex items-center gap-3 p-3">
          <label className="flex items-center gap-1.5 text-xs text-gray-600">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) => setSelectedAll(e.target.checked)}
              className="h-4 w-4 accent-shopee"
            />
            Tất cả
          </label>
          <div className="ml-auto text-right">
            <p className="text-xs text-gray-500">
              Tổng thanh toán:{' '}
              <span className="text-base font-bold text-shopee">
                {formatVnd(Math.max(0, subtotal - discount))}
              </span>
            </p>
            {discount > 0 && (
              <p className="text-[11px] text-gray-400">Tiết kiệm {formatVnd(discount)}</p>
            )}
          </div>
          <button
            type="button"
            disabled={selectedItems.length === 0}
            onClick={() => navigate('/checkout')}
            className="rounded-sm bg-shopee px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            Thanh toán ({selectedItems.length})
          </button>
        </div>
      </div>
    </div>
  );
}
