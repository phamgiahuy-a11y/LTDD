import { Star } from 'lucide-react';

interface Props {
  rating: number; // 0..5
  size?: number;
  showValue?: boolean;
}

export default function StarRating({ rating, size = 12, showValue = false }: Props) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-gray-200 text-gray-200'
          }
        />
      ))}
      {showValue && (
        <span className="ml-1 text-[11px] text-gray-500">{rating.toFixed(1)}</span>
      )}
    </span>
  );
}
