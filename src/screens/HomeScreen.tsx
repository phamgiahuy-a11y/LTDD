import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { mockApi } from '@/services/mock_api/api';
import type { Banner } from '@/services/mock_api/mock_data';
import type { Category, Product } from '@/models/product';
import HomeHeader from '@/components/HomeHeader';
import ProductCard from '@/components/ProductCard';
import SafeImage from '@/components/SafeImage';
import { formatSold, formatVnd } from '@/lib/format';
import { getDiscountedPrice } from '@/lib/pricing';

function useCountdown() {
  // Đếm ngược tới mốc 4 tiếng kế tiếp (00:00, 04:00, 08:00, ...).
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const next = new Date(now);
      const nextHour = (Math.floor(now.getHours() / 4) + 1) * 4;
      next.setHours(nextHour, 0, 0, 0);
      setRemaining(Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000)));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    hours: pad(Math.floor(remaining / 3600)),
    minutes: pad(Math.floor((remaining % 3600) / 60)),
    seconds: pad(remaining % 60),
  };
}

export default function HomeScreen() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [bannerIndex, setBannerIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const { hours, minutes, seconds } = useCountdown();

  useEffect(() => {
    let active = true;
    Promise.all([
      mockApi.getBanners(),
      mockApi.getCategories(),
      mockApi.getProducts(),
    ]).then(([b, c, p]) => {
      if (!active) return;
      setBanners(b);
      setCategories(c);
      setProducts(p);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (banners.length < 2) return;
    const id = setInterval(
      () => setBannerIndex((i) => (i + 1) % banners.length),
      3500,
    );
    return () => clearInterval(id);
  }, [banners.length]);

  const flashSaleItems = useMemo(
    () => products.filter((p) => p.flashSale).slice(0, 6),
    [products],
  );
  const suggestions = useMemo(
    () => [...products].sort((a, b) => b.sold - a.sold),
    [products],
  );

  const handleBannerSwipe = (endX: number) => {
    if (touchStartX.current === null || banners.length < 2) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 35) return;
    setBannerIndex((i) =>
      delta < 0 ? (i + 1) % banners.length : (i - 1 + banners.length) % banners.length,
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <HomeHeader />

      <div className="bg-shopee pb-4">
        <div className="mx-auto max-w-lg px-3 pt-1">
          <div
            className="relative h-36 overflow-hidden rounded bg-shopee-600/40"
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => handleBannerSwipe(e.changedTouches[0]?.clientX ?? 0)}
          >
            {banners.length > 0 && (
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
              >
                {banners.map((b) => (
                  <div key={b.id} className="relative h-full w-full shrink-0">
                    <SafeImage src={b.image} alt={b.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/65 to-transparent p-3">
                      <p className="text-lg font-bold text-white drop-shadow">{b.title}</p>
                      <p className="text-sm text-white/90">{b.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {banners.length > 1 && (
              <div className="absolute bottom-2 right-3 flex gap-1">
                {banners.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Banner ${i + 1}`}
                    onClick={() => setBannerIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === bannerIndex ? 'w-4 bg-white' : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-lg px-3">
        <div className="-mt-2 rounded bg-white p-3 shadow-sm">
          <div className="grid grid-cols-4 gap-2">
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1 p-1">
                    <span className="h-12 w-12 animate-pulse rounded-full bg-gray-200" />
                    <span className="h-3 w-12 animate-pulse rounded bg-gray-200" />
                  </div>
                ))
              : categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/search?category=${c.id}`}
                    className="flex flex-col items-center gap-1 rounded p-1 transition-colors hover:bg-shopee-50 active:bg-shopee-50"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-shopee-50 text-2xl">
                      {c.icon}
                    </span>
                    <span className="text-center text-[11px] leading-tight text-gray-700">
                      {c.name}
                    </span>
                  </Link>
                ))}
          </div>
        </div>

        <div className="mt-3 rounded bg-white p-3 shadow-sm">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="bg-shopee px-1.5 py-0.5 text-xs font-bold uppercase text-white">
              Flash Sale
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs">
              <span className="rounded bg-gray-900 px-1 py-0.5 font-mono text-white">{hours}</span>
              :
              <span className="rounded bg-gray-900 px-1 py-0.5 font-mono text-white">{minutes}</span>
              :
              <span className="rounded bg-gray-900 px-1 py-0.5 font-mono text-white">{seconds}</span>
            </span>
            <Link to="/search" className="ml-auto text-xs font-medium text-shopee">
              Xem tất cả &gt;
            </Link>
          </div>
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="w-28 shrink-0 space-y-1.5">
                    <div className="aspect-square w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-3.5 w-20 animate-pulse rounded bg-gray-200" />
                  </div>
                ))
              : flashSaleItems.map((p) => {
                  const finalPrice = getDiscountedPrice(p.price, p.discountPercent);
                  return (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      className="w-28 shrink-0 transition-transform active:scale-95"
                    >
                      <div className="relative aspect-square overflow-hidden rounded bg-gray-100">
                        <SafeImage
                          src={p.images[0]}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        {p.discountPercent > 0 && (
                          <span className="absolute right-0 top-0 bg-yellow-300 px-1 py-0.5 text-[10px] font-bold text-shopee">
                            -{p.discountPercent}%
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-sm font-semibold text-shopee">
                        {formatVnd(finalPrice)}
                      </p>
                      <p className="text-[10px] text-gray-500">Đã bán {formatSold(p.sold)}</p>
                    </Link>
                  );
                })}
          </div>
        </div>

        <h2 className="mb-2 mt-4 text-center text-sm font-semibold uppercase tracking-wide text-gray-600">
          <span className="relative inline-block px-6">
            Gợi ý hôm nay
            <span className="absolute left-0 top-1/2 h-px w-4 bg-gray-400" />
            <span className="absolute right-0 top-1/2 h-px w-4 bg-gray-400" />
          </span>
        </h2>

        <div className="grid grid-cols-2 gap-2">
          {loading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="overflow-hidden rounded bg-white p-2 shadow-sm">
                  <div className="aspect-square w-full animate-pulse rounded bg-gray-200" />
                  <div className="mt-2 h-3 w-full animate-pulse rounded bg-gray-200" />
                  <div className="mt-1 h-4 w-2/3 animate-pulse rounded bg-gray-200" />
                </div>
              ))
            : suggestions.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
