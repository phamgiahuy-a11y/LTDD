import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Banknote, CreditCard, MapPin, Pencil, ShieldCheck } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import AddressEditor from '@/components/AddressEditor';
import SafeImage from '@/components/SafeImage';
import { mockApi } from '@/services/mock_api/api';
import type { PaymentMethod } from '@/models/order';
import type { Voucher } from '@/models/cart';
import { useCartStore } from '@/state/cartStore';
import { useOrderStore } from '@/state/orderStore';
import { useAddressStore } from '@/state/addressStore';
import { formatVnd } from '@/lib/format';
import { calculateOrderTotals } from '@/lib/pricing';

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const { items, voucherCode, clearSelected, applyVoucher } = useCartStore();
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const { address, setAddress } = useAddressStore();
  const [editingAddress, setEditingAddress] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    mockApi.getVouchers().then((list) => {
      if (active) setVouchers(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const selectedItems = useMemo(() => items.filter((i) => i.selected), [items]);
  const activeVoucher = vouchers.find((v) => v.code === voucherCode) ?? null;
  const { subtotal, discount, shippingFee, total } = useMemo(
    () => calculateOrderTotals(selectedItems, activeVoucher),
    [selectedItems, activeVoucher],
  );

  if (selectedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 pb-20">
        <HeaderBar title="Thanh toán" showBack />
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <p className="text-sm text-gray-500">Không có sản phẩm nào để thanh toán</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-4 rounded-sm bg-shopee px-6 py-2 text-sm font-semibold text-white"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (submitting || editingAddress) return;
    setSubmitting(true);
    setError(null);
    try {
      await placeOrder({
        items: selectedItems,
        address,
        paymentMethod: payment,
        voucher: activeVoucher,
      });
      clearSelected();
      applyVoucher(null);
      navigate('/orders', { state: { justOrdered: true }, replace: true });
    } catch {
      setError('Không thể đặt hàng lúc này. Vui lòng kiểm tra kết nối và thử lại.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-36">
      <HeaderBar title="Thanh toán" showBack />

      <div className="mx-auto max-w-lg space-y-2 p-3">
        <div className="rounded bg-white p-3 shadow-sm">
          <div className="mb-1 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
              <MapPin size={15} className="text-shopee" /> Địa chỉ nhận hàng
            </p>
            {!editingAddress && (
              <button
                type="button"
                onClick={() => setEditingAddress(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-shopee"
              >
                <Pencil size={12} /> Thay đổi
              </button>
            )}
          </div>

          {editingAddress ? (
            <AddressEditor
              address={address}
              onSave={(next) => {
                setAddress(next);
                setEditingAddress(false);
              }}
              onCancel={() => setEditingAddress(false)}
            />
          ) : (
            <div className="pl-6">
              <p className="text-sm text-gray-800">
                {address.name} <span className="text-gray-400">· {address.phone}</span>
              </p>
              <p className="text-xs text-gray-500">{address.detail}</p>
              <span className="mt-1 inline-block rounded bg-shopee-50 px-1.5 py-0.5 text-[10px] font-medium text-shopee">
                Mặc định
              </span>
            </div>
          )}
        </div>

        <div className="rounded bg-white shadow-sm">
          <p className="border-b border-gray-100 px-3 py-2 text-sm font-medium text-gray-900">
            Sản phẩm ({selectedItems.length})
          </p>
          <ul>
            {selectedItems.map((i) => (
              <li key={i.id} className="flex items-center gap-2 border-b border-gray-50 p-3 last:border-0">
                <SafeImage src={i.image} alt={i.name} className="h-12 w-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-xs text-gray-800">{i.name}</p>
                  {(i.colorLabel || i.sizeLabel) && (
                    <p className="text-[10px] text-gray-400">
                      {[i.colorLabel, i.sizeLabel].filter(Boolean).join(', ')}
                    </p>
                  )}
                  <p className="text-[10px] text-gray-400">x{i.quantity}</p>
                </div>
                <span className="text-xs font-semibold text-shopee">
                  {formatVnd(i.unitPrice * i.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded bg-white p-3 shadow-sm">
          <p className="mb-2 text-sm font-medium text-gray-900">Phương thức thanh toán</p>
          {(
            [
              { key: 'cod', label: 'Thanh toán khi nhận hàng (COD)', icon: Banknote },
              { key: 'bank_transfer', label: 'Chuyển khoản / Ví điện tử', icon: CreditCard },
            ] as { key: PaymentMethod; label: string; icon: typeof Banknote }[]
          ).map(({ key, label, icon: Icon }) => (
            <label
              key={key}
              className={`mb-2 flex cursor-pointer items-center gap-2 rounded border p-2.5 text-sm last:mb-0 ${
                payment === key ? 'border-shopee bg-shopee-50' : 'border-gray-200'
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={payment === key}
                onChange={() => setPayment(key)}
                className="h-4 w-4 accent-shopee"
              />
              <Icon size={16} className="text-shopee" />
              {label}
            </label>
          ))}
        </div>

        <div className="rounded bg-white p-3 text-sm shadow-sm">
          <div className="flex justify-between py-0.5 text-gray-600">
            <span>Tổng tiền hàng</span>
            <span>{formatVnd(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between py-0.5 text-gray-600">
              <span>Giảm giá {activeVoucher ? `(${activeVoucher.code})` : ''}</span>
              <span className="text-green-600">-{formatVnd(discount)}</span>
            </div>
          )}
          <div className="flex justify-between py-0.5 text-gray-600">
            <span>Phí vận chuyển</span>
            <span>{shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-gray-100 pt-2 font-semibold">
            <span>Tổng thanh toán</span>
            <span className="text-shopee">{formatVnd(total)}</span>
          </div>
        </div>

        {error && <p className="rounded bg-red-50 p-2.5 text-xs text-red-600">{error}</p>}
      </div>

      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg border-t border-gray-200 bg-white">
        <div className="flex items-center justify-between gap-3 p-3">
          <div>
            <p className="text-xs text-gray-500">Tổng thanh toán</p>
            <p className="text-base font-bold text-shopee">{formatVnd(total)}</p>
          </div>
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={submitting || editingAddress}
            className="flex items-center gap-1.5 rounded-sm bg-shopee px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <ShieldCheck size={16} />
            {submitting ? 'Đang xử lý...' : 'Đặt hàng'}
          </button>
        </div>
      </div>
    </div>
  );
}
