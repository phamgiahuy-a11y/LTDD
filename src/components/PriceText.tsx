import { formatVnd } from '@/lib/format';

interface Props {
  price: number; // giá sau giảm
  originalPrice?: number; // giá gốc (nếu có giảm)
  discountPercent?: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClass = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
};

export default function PriceText({
  price,
  originalPrice,
  discountPercent = 0,
  size = 'md',
}: Props) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-1">
      {discountPercent > 0 && (
        <span className="shrink-0 rounded-sm bg-shopee px-1 py-px text-[10px] font-semibold text-white">
          -{discountPercent}%
        </span>
      )}
      <span className={`font-semibold text-shopee ${sizeClass[size]}`}>{formatVnd(price)}</span>
      {originalPrice != null && originalPrice > price && (
        <span className="text-[11px] text-gray-400 line-through">{formatVnd(originalPrice)}</span>
      )}
    </span>
  );
}
