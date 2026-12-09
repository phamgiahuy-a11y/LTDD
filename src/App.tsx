import { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import BottomNav from '@/components/BottomNav';
import HomeScreen from '@/screens/HomeScreen';

const SearchScreen = lazy(() => import('@/screens/SearchScreen'));
const ProductDetailScreen = lazy(() => import('@/screens/ProductDetailScreen'));
const CartScreen = lazy(() => import('@/screens/CartScreen'));
const CheckoutScreen = lazy(() => import('@/screens/CheckoutScreen'));
const OrdersScreen = lazy(() => import('@/screens/OrdersScreen'));
const AccountScreen = lazy(() => import('@/screens/AccountScreen'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ScreenFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-gray-400">
      Đang tải...
    </div>
  );
}

export default function App() {
  return (
    <div className="mx-auto min-h-screen max-w-lg bg-gray-100 shadow-sm">
      <ScrollToTop />
      <Suspense fallback={<ScreenFallback />}>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/product/:id" element={<ProductDetailScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/orders" element={<OrdersScreen />} />
          <Route path="/account" element={<AccountScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <BottomNav />
    </div>
  );
}
