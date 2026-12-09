import { Link } from 'react-router-dom';
import type { Product } from '@/models/product';
import { formatSold } from '@/lib/format';
import { getDiscountedPrice } from '@/lib/pricing';
import PriceText from './PriceText';
import SafeImage from './SafeImage';
import StarRating from './StarRating';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const finalPrice = getDiscountedPrice(product.price, product.discountPercent);
  return (
    <Link
      to={`/product/${product.id}`}
      className="block overflow-hidden rounded bg-white shadow-sm transition-transform active:scale-[0.98] hover:shadow-md"
    >
      <div className="relative aspect-square bg-gray-100">
        <SafeImage
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {product.discountPercent > 0 && (
          <span className="absolute right-0 top-0 bg-yellow-300 px-1 py-0.5 text-[10px] font-semibold text-shopee">
            {product.discountPercent}% giảm
          </span>
        )}
        {product.flashSale && (
          <span className="absolute bottom-0 left-0 bg-shopee px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Flash Sale
          </span>
        )}
      </div>
      <div className="space-y-1 p-2">
        <p className="line-clamp-2 min-h-[2.25em] text-xs leading-snug text-gray-800">{product.name}</p>
        <PriceText
          price={finalPrice}
          originalPrice={product.price}
          discountPercent={product.discountPercent}
          size="sm"
        />
        <div className="flex items-center justify-between">
          <StarRating rating={product.rating} />
          <span className="text-[10px] text-gray-500">Đã bán {formatSold(product.sold)}</span>
        </div>
      </div>
    </Link>
  );
}
