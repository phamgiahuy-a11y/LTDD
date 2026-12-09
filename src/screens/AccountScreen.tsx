import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Headphones,
  Heart,
  MapPin,
  Package,
  ShoppingCart,
} from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import AddressEditor from '@/components/AddressEditor';
import { useAddressStore } from '@/state/addressStore';

const menu = [
  { to: '/orders', label: 'Đơn hàng của tôi', icon: Package },
  { to: '/cart', label: 'Giỏ hàng', icon: ShoppingCart },
  { to: '/search', label: 'Duyệt sản phẩm', icon: Heart },
];

export default function AccountScreen() {
  const { address, setAddress } = useAddressStore();
  const [showAddress, setShowAddress] = useState(false);
  const [showSupport, setShowSupport] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <HeaderBar title="Tài khoản" />

      <div className="mx-auto max-w-lg p-3">
        <div className="flex items-center gap-3 rounded bg-white p-4 shadow-sm">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-shopee text-xl font-bold text-white">
            K
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">Khách.demo</p>
            <p className="text-xs text-gray-500">Tài khoản demo — không cần đăng nhập</p>
          </div>
        </div>

        <div className="mt-3 rounded bg-white shadow-sm">
          {menu.map(({ to, label, icon: Icon }) => (
            <Link
              key={to + label}
              to={to}
              className="flex items-center gap-3 border-b border-gray-50 px-4 py-3.5 text-sm text-gray-800 last:border-0 active:bg-gray-50"
            >
              <Icon size={18} className="text-shopee" />
              {label}
              <ChevronRight size={16} className="ml-auto text-gray-300" />
            </Link>
          ))}
        </div>

        <div className="mt-3 rounded bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setShowAddress((v) => !v)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-gray-800 active:bg-gray-50"
          >
            <MapPin size={18} className="text-shopee" />
            <span className="flex-1">Địa chỉ nhận hàng (mặc định)</span>
            {showAddress ? (
              <ChevronDown size={16} className="text-gray-400" />
            ) : (
              <ChevronRight size={16} className="text-gray-300" />
            )}
          </button>
          {showAddress && (
            <div className="border-t border-gray-100 px-4 pb-4 pt-2">
              <p className="text-xs text-gray-500">
                Hiện tại: <span className="font-medium text-gray-800">{address.name}</span> ·{' '}
                {address.phone}
              </p>
              <p className="mb-2 text-xs text-gray-500">{address.detail}</p>
              <AddressEditor
                address={address}
                onSave={(next) => {
                  setAddress(next);
                  setShowAddress(false);
                }}
                onCancel={() => setShowAddress(false)}
              />
            </div>
          )}
        </div>

        <div className="mt-3 rounded bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setShowSupport((v) => !v)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-gray-800 active:bg-gray-50"
          >
            <Headphones size={18} className="text-shopee" />
            <span className="flex-1">Hỗ trợ khách hàng</span>
            {showSupport ? (
              <ChevronDown size={16} className="text-gray-400" />
            ) : (
              <ChevronRight size={16} className="text-gray-300" />
            )}
          </button>
          {showSupport && (
            <div className="space-y-1.5 border-t border-gray-100 px-4 py-3 text-xs text-gray-600">
              <p>
                <span className="font-medium text-gray-800">Hotline demo:</span> 1900 1221 (8:00 -
                21:00)
              </p>
              <p>
                <span className="font-medium text-gray-800">Chính sách giao hàng:</span> Miễn phí
                vận chuyển cho đơn từ 500.000đ sau giảm giá.
              </p>
              <p>
                <span className="font-medium text-gray-800">Mã khuyến mãi gợi ý:</span> SALE10,
                FREESHIP, GIAM50K.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
