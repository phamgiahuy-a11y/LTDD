import { Search, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/state/cartStore';

export default function HomeHeader() {
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  return (
    <header className="sticky top-0 z-30 bg-shopee px-3 py-2">
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="flex flex-1 items-center gap-2 rounded-sm bg-white px-3 py-1.5 text-left"
        >
          <Search size={16} className="shrink-0 text-gray-400" />
          <span className="truncate text-sm text-gray-400">
            Tìm sản phẩm, danh mục, thương hiệu...
          </span>
        </button>
        <button
          type="button"
          aria-label="Giỏ hàng"
          className="relative p-1 text-white"
          onClick={() => navigate('/cart')}
        >
          <ShoppingCart size={22} />
          {itemCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-yellow-300 px-1 text-[10px] font-bold text-shopee">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
