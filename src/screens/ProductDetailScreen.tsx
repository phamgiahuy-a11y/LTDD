import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus, ShoppingCart, Store, Zap } from 'lucide-react';
import { mockApi } from '@/services/mock_api/api';
import type { Product } from '@/models/product';
import HeaderBar from '@/components/HeaderBar';
import StarRating from '@/components/StarRating';
import PriceText from '@/components/PriceText';
import QuantityStepper from '@/components/QuantityStepper';
import SafeImage from '@/components/SafeImage';
import { formatSold, formatVnd } from '@/lib/format';
import { getDiscountedPrice } from '@/lib/pricing';
import { useCartStore } from '@/state/cartStore';

export default function ProductDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [imageIdx, setImageIdx] = useState(0);
  const [colorId, setColorId] = useState<string | null>(null);
  const [sizeId, setSizeId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addedTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    let active = true;
    setProduct(null);
    setNotFound(false);
    setImageIdx(0);
    setQuantity(1);
    setAdded(false);

    mockApi.getProductById(id ?? '').then((p) => {
      if (!active) return;
      if (!p) {
        setNotFound(true);
        return;
      }
      setProduct(p);
      setColorId(p.colors[0]?.id ?? null);
      setSizeId(p.sizes[0]?.id ?? null);
    });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const selectedColor = useMemo(
    () => product?.colors.find((c) => c.id === colorId),
    [product, colorId],
  );
  const selectedSize = useMemo(
    () => product?.sizes.find((s) => s.id === sizeId),
    [product, sizeId],
  );

  if (notFound) {
    return (
      <div className="min-h-screen bg-gray-100 pb-20">
        <HeaderBar title="Chi tiết sản phẩm" showBack />
        <div className="mx-auto max-w-lg p-8 text-center text-sm text-gray-500">
          Không tìm thấy sản phẩm.
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 pb-20">
        <HeaderBar title="Chi tiết sản phẩm" showBack />
        <div className="mx-auto max-w-lg p-8 text-center text-sm text-gray-500">Đang tải...</div>
      </div>
    );
  }

  const variantDelta = (selectedColor?.priceDelta ?? 0) + (selectedSize?.priceDelta ?? 0);
  const finalPrice = getDiscountedPrice(product.price, product.discountPercent, variantDelta);
  const variantStock = (() => {
    const stocks: number[] = [];
    if (selectedColor) stocks.push(selectedColor.stock);
    if (selectedSize) stocks.push(selectedSize.stock);
    return stocks.length ? Math.min(...stocks) : 99;
  })();

  const imageCount = product.images.length;

  const handleSlide = (delta: number) => {
    if (imageCount <= 1) return;
    setImageIdx((i) => (i + delta + imageCount) % imageCount);
  };

  const handleTouchEnd = (endX: number) => {
    if (touchStartX.current === null || imageCount <= 1) return;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 35) return;
    handleSlide(diff < 0 ? 1 : -1);
  };

  const handleAdd = (buyNow: boolean) => {
    if (variantStock <= 0) return;
    addItem(
      {
        productId: product.id,
        name: product.name,
        shop: product.shop,
        image: product.images[0],
        unitPrice: finalPrice,
        colorId: selectedColor?.id,
        colorLabel: selectedColor?.label,
        sizeId: selectedSize?.id,
        sizeLabel: selectedSize?.label,
        maxStock: variantStock,
      },
      quantity,
      { selectOnly: buyNow },
    );

    if (buyNow) {
      navigate('/checkout');
      return;
    }

    setAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setAdded(false);
      addedTimerRef.current = null;
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-36">
      <HeaderBar title="Chi tiết sản phẩm" showBack />

      <div className="mx-auto max-w-lg">
        <div
          className="relative overflow-hidden bg-white"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0]?.clientX ?? 0)}
        >
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${imageIdx * 100}%)` }}
          >
            {product.images.map((src, idx) => (
              <SafeImage
                key={src + idx}
                src={src}
                alt={`${product.name} (${idx + 1})`}
                className="aspect-square w-full shrink-0 object-cover"
              />
            ))}
          </div>

          {imageCount > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() => handleSlide(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-1.5 text-white backdrop-blur-sm active:bg-black/50"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() => handleSlide(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-1.5 text-white backdrop-blur-sm active:bg-black/50"
              >
                <ChevronRight size={18} />
              </button>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white">
                {imageIdx + 1}/{imageCount}
              </span>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Ảnh ${i + 1}`}
                    onClick={() => setImageIdx(i)}
                    className={`h-2 w-2 rounded-full ${i === imageIdx ? 'bg-shopee' : 'bg-white/75'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-2 space-y-2 bg-white p-3">
          <PriceText
            price={finalPrice}
            originalPrice={product.price + variantDelta}
            discountPercent={product.discountPercent}
            size="lg"
          />
          <h2 className="text-sm font-medium leading-snug text-gray-900">{product.name}</h2>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              Đã bán {formatSold(product.sold)} · <StarRating rating={product.rating} showValue />
            </span>
            {product.flashSale && (
              <span className="flex items-center gap-1 font-semibold text-shopee">
                <Zap size={13} /> Flash Sale
              </span>
            )}
          </div>
        </div>

        <div className="mt-2 space-y-3 bg-white p-3 text-sm">
          <p className="text-xs font-semibold uppercase text-gray-400">Phân loại</p>
          {product.colors.length > 0 && (
            <div>
              <p className="mb-1 text-xs text-gray-500">Màu sắc</p>
              <div className="flex flex-wrap gap-1.5">
                {product.colors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setColorId(c.id);
                      setQuantity((q) => Math.min(q, c.stock || 1));
                    }}
                    className={`rounded border px-3 py-1 text-xs transition-colors ${
                      colorId === c.id
                        ? 'border-shopee bg-shopee-50 font-medium text-shopee'
                        : 'border-gray-300 text-gray-600'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {product.sizes.length > 0 && (
            <div>
              <p className="mb-1 text-xs text-gray-500">Kích thước</p>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSizeId(s.id);
                      setQuantity((q) => Math.min(q, s.stock || 1));
                    }}
                    className={`rounded border px-3 py-1 text-xs transition-colors ${
                      sizeId === s.id
                        ? 'border-shopee bg-shopee-50 font-medium text-shopee'
                        : 'border-gray-300 text-gray-600'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">Số lượng (còn {variantStock})</p>
            <QuantityStepper
              quantity={quantity}
              onChange={setQuantity}
              max={Math.min(variantStock, 99)}
              small
            />
          </div>
        </div>

        <div className="mt-2 bg-white p-3">
          <p className="mb-1 flex items-center gap-1.5 text-sm font-medium text-gray-900">
            <Store size={15} className="text-shopee" /> {product.shop}
          </p>
          <p className="mt-2 text-xs font-semibold uppercase text-gray-400">Mô tả sản phẩm</p>
          <p className="mt-1 text-sm leading-relaxed text-gray-700">{product.description}</p>
        </div>

        <div className="mt-2 bg-white p-3">
          <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
            Đánh giá ({product.reviews.length})
          </p>
          {product.reviews.length === 0 ? (
            <p className="text-sm text-gray-400">Chưa có đánh giá nào</p>
          ) : (
            <ul className="space-y-3">
              {product.reviews.map((r) => (
                <li key={r.id} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800">{r.author}</span>
                    <span className="text-[11px] text-gray-400">{r.date}</span>
                  </div>
                  <StarRating rating={r.rating} />
                  <p className="mt-1 text-sm text-gray-600">{r.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg border-t border-gray-200 bg-white">
        <div className="flex items-center gap-2 p-2">
          <div className="flex flex-col items-center px-1 text-[10px] text-gray-500">
            <span className="font-mono font-semibold text-gray-700">
              {formatVnd(finalPrice * quantity)}
            </span>
            <span>tạm tính</span>
          </div>
          <button
            type="button"
            onClick={() => handleAdd(false)}
            disabled={variantStock === 0}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-shopee py-2.5 text-sm font-semibold text-shopee disabled:opacity-50"
          >
            <Plus size={16} /> {added ? 'Đã thêm!' : 'Thêm vào giỏ'}
          </button>
          <button
            type="button"
            onClick={() => handleAdd(true)}
            disabled={variantStock === 0}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-shopee py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <ShoppingCart size={16} /> Mua ngay
          </button>
        </div>
      </div>
    </div>
  );
}
