import { NavLink } from 'react-router-dom';
import { Home, Search, ShoppingCart, ReceiptText, User } from 'lucide-react';
import { useCartStore } from '@/state/cartStore';

const tabs = [
  { to: '/', label: 'Trang chủ', icon: Home },
  { to: '/search', label: 'Tìm kiếm', icon: Search },
  { to: '/cart', label: 'Giỏ hàng', icon: ShoppingCart },
  { to: '/orders', label: 'Đơn hàng', icon: ReceiptText },
  { to: '/account', label: 'Tài khoản', icon: User },
];

export default function BottomNav() {
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-lg border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="flex h-14 items-center">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] transition-colors ${
                isActive ? 'font-medium text-shopee' : 'text-gray-500'
              }`
            }
          >
            <span className="relative">
              <Icon size={20} />
              {to === '/cart' && itemCount > 0 && (
                <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-shopee px-1 text-[9px] font-bold text-white">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </span>
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
