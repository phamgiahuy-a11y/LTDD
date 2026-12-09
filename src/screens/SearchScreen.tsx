import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import { mockApi } from '@/services/mock_api/api';
import { CATEGORIES } from '@/services/mock_api/mock_data';
import type { Product } from '@/models/product';
import ProductCard from '@/components/ProductCard';
import { normalizeSearchText } from '@/lib/format';
import { getDiscountedPrice } from '@/lib/pricing';

type SortKey = 'popular' | 'priceAsc' | 'priceDesc';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'popular', label: 'Bán chạy' },
  { key: 'priceAsc', label: 'Giá thấp đến cao' },
  { key: 'priceDesc', label: 'Giá cao đến thấp' },
];

const PRICE_RANGES = [
  { label: 'Tất cả', min: 0, max: Infinity },
  { label: 'Dưới 100k', min: 0, max: 100000 },
  { label: '100k - 300k', min: 100000, max: 300000 },
  { label: '300k - 600k', min: 300000, max: 600000 },
  { label: 'Trên 600k', min: 600000, max: Infinity },
];

export default function SearchScreen() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const urlQuery = params.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortKey>('popular');
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    let active = true;
    mockApi.getProducts().then((list) => {
      if (!active) return;
      setProducts(list);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    updateParam('q', value.trim());
  };

  const results = useMemo(() => {
    const range = PRICE_RANGES[priceRangeIdx];
    const normalizedQuery = normalizeSearchText(query);

    const matched = products
      .map((product) => ({
        product,
        finalPrice: getDiscountedPrice(product.price, product.discountPercent),
      }))
      .filter(({ product, finalPrice }) => {
        if (category && product.category !== category) return false;
        if (finalPrice < range.min || finalPrice > range.max) return false;
        if (normalizedQuery) {
          const haystack = normalizeSearchText(
            `${product.name} ${product.shop} ${product.description}`,
          );
          if (!haystack.includes(normalizedQuery)) return false;
        }
        return true;
      });

    matched.sort((a, b) => {
      if (sort === 'popular') return b.product.sold - a.product.sold;
      if (sort === 'priceAsc') return a.finalPrice - b.finalPrice;
      return b.finalPrice - a.finalPrice;
    });

    return matched.map((m) => m.product);
  }, [products, category, query, sort, priceRangeIdx]);

  const handleBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="sticky top-0 z-30 bg-shopee px-3 py-2">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <button
            type="button"
            aria-label="Quay lại"
            onClick={handleBack}
            className="-ml-1 rounded p-1 text-white active:bg-white/10"
          >
            <ChevronLeft size={22} />
          </button>
          <div className="flex flex-1 items-center gap-2 rounded bg-white px-3 py-1.5">
            <Search size={16} className="shrink-0 text-gray-400" />
            <input
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Tìm sản phẩm, shop..."
              className="w-full text-sm outline-none placeholder:text-gray-400"
            />
            {query && (
              <button
                type="button"
                aria-label="Xóa từ khóa"
                onClick={() => handleQueryChange('')}
                className="rounded-full p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-lg space-y-3 p-3">
        <div className="rounded bg-white p-3 shadow-sm">
          <p className="mb-2 text-xs font-semibold text-gray-500">Danh mục</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => updateParam('category', '')}
              className={`rounded-full border px-3 py-1 text-xs ${
                category === ''
                  ? 'border-shopee bg-shopee text-white'
                  : 'border-gray-300 text-gray-600'
              }`}
            >
              Tất cả
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => updateParam('category', c.id)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  category === c.id
                    ? 'border-shopee bg-shopee text-white'
                    : 'border-gray-300 text-gray-600'
                }`}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>

          <p className="mb-2 mt-3 text-xs font-semibold text-gray-500">Khoảng giá</p>
          <div className="flex flex-wrap gap-1.5">
            {PRICE_RANGES.map((r, i) => (
              <button
                key={r.label}
                type="button"
                onClick={() => setPriceRangeIdx(i)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  priceRangeIdx === i
                    ? 'border-shopee bg-shopee text-white'
                    : 'border-gray-300 text-gray-600'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <p className="mb-2 mt-3 text-xs font-semibold text-gray-500">Sắp xếp</p>
          <div className="flex flex-wrap gap-1.5">
            {SORT_OPTIONS.map((o) => (
              <button
                key={o.key}
                type="button"
                onClick={() => setSort(o.key)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  sort === o.key
                    ? 'border-shopee bg-shopee text-white'
                    : 'border-gray-300 text-gray-600'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-500">
          {loading ? 'Đang tìm sản phẩm...' : `${results.length} kết quả`}
        </p>

        {loading ? (
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="rounded bg-white p-2 shadow-sm">
                <div className="aspect-square w-full animate-pulse rounded bg-gray-200" />
                <div className="mt-2 h-3 w-full animate-pulse rounded bg-gray-200" />
                <div className="mt-1 h-4 w-2/3 animate-pulse rounded bg-gray-200" />
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="rounded bg-white p-8 text-center text-sm text-gray-500 shadow-sm">
            Không tìm thấy sản phẩm phù hợp
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
