import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/state/cartStore';

interface Props {
  title: string;
  showBack?: boolean;
  right?: React.ReactNode;
}

export default function HeaderBar({ title, showBack = false, right }: Props) {
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  const handleBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-shopee text-white">
      <div className="mx-auto flex h-12 max-w-lg items-center gap-2 px-3">
        {showBack && (
          <button
            type="button"
            aria-label="Quay lại"
            onClick={handleBack}
            className="-ml-1 rounded p-1 active:bg-white/10"
          >
            <ChevronLeft size={22} />
          </button>
        )}
        <h1 className="flex-1 truncate text-base font-semibold">{title}</h1>
        {right ?? (
          <Link to="/cart" aria-label="Giỏ hàng" className="relative p-1">
            <ShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-yellow-300 px-1 text-[10px] font-bold text-shopee">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
        )}
      </div>
    </header>
  );
}
